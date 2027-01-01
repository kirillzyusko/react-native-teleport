"""Apply https://github.com/mobile-dev-inc/Maestro/pull/3708 to Maestro 2.10.0."""

# cspell:ignore androidx

import sys
from hashlib import sha256
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

DRIVER = "maestro/drivers/AndroidDriver.class"
STOCK_SHA256 = "fe81b4683464003262e83ddb9a9ab13b3fb8218662dedebc051f6d851fbb1b6e"
FOREGROUND_SHA256 = "52719512d1eab9ab4810a066195d7a3aa635afbc3121ebd8cb4d555d87aa5946"


def string_constant(value: bytes) -> bytes:
    # A JVM UTF-8 constant has a one-byte tag and a two-byte length.
    return b"\x01" + len(value).to_bytes(2, "big") + value


def patch(jar: Path) -> None:
    with TemporaryDirectory(dir=jar.parent) as directory:
        output = Path(directory) / jar.name
        with ZipFile(jar) as source:
            if source.namelist().count(DRIVER) != 1:
                raise ValueError("Expected exactly one AndroidDriver class")
            if any(
                name.startswith("META-INF/") and name.endswith((".SF", ".RSA", ".DSA", ".EC"))
                for name in source.namelist()
            ):
                raise ValueError("Expected the unsigned Maestro client JAR")

            driver = source.read(DRIVER)
            digest = sha256(driver).hexdigest()
            if digest == FOREGROUND_SHA256:
                return
            if digest != STOCK_SHA256:
                raise ValueError(
                    f"Expected Maestro 2.10.0 AndroidDriver, got SHA-256 {digest}"
                )

            # With "&", instrumentation keeps the output pipes open after the shell
            # exits. Android kills the ADB daemon after 10 minutes of zombie state.
            runner = b"dev.mobile.maestro.test/androidx.test.runner.AndroidJUnitRunner"
            patched = driver.replace(
                string_constant(runner + b" &\n"), string_constant(runner + b"\n")
            )
            if sha256(patched).hexdigest() != FOREGROUND_SHA256:
                raise ValueError("Unexpected foreground AndroidDriver")

            with ZipFile(output, "w") as archive:
                archive.comment = source.comment
                for entry in source.infolist():
                    data = patched if entry.filename == DRIVER else source.read(entry)
                    archive.writestr(entry, data)

        with ZipFile(output) as archive:
            if archive.read(DRIVER) != patched or archive.testzip() is not None:
                raise ValueError("Failed to verify the patched Maestro JAR")
        output.chmod(jar.stat().st_mode & 0o777)
        output.replace(jar)


if __name__ == "__main__":
    patch(Path(sys.argv[1]))
