import { execFileSync } from "node:child_process";

import { expect } from "e2e";

import { test } from "./support/fixtures";

import type { App, Screen } from "e2e";

async function repeatLayoutLoop(
  app: App,
  screen: Screen,
  leaveScreen: (iteration: number) => Promise<void>,
) {
  await app.open();
  await screen.getByTestId("fixture").tap();
  const loop = screen.getByTestId("layout_loop");
  const teleported = screen.getByText("Teleported");

  for (let iteration = 0; iteration < 12; iteration++) {
    await screen.scrollUntilVisible(loop);
    await loop.tap();
    await teleported.waitFor();
    await leaveScreen(iteration);
    await expect(teleported).toBeHidden();
    await expect(screen.getByTestId("main_scroll_view")).toBeVisible();
  }
}

test.describe("Layout loop", () => {
  test(
    "recreates the activity while the portal is being laid out",
    { platforms: ["android"], timeout: 300000 },
    async ({ app, device, screen }) => {
      const { deviceId } = device.unstable_raw;
      const shell = (...args: string[]) =>
        execFileSync("adb", ["-s", deviceId, "shell", ...args], {
          encoding: "utf8",
        }).trim();
      const original = shell("settings", "get", "system", "font_scale");
      const [first, second] =
        original === "1.3" ? ["1.0", "1.3"] : ["1.3", "1.0"];

      try {
        await repeatLayoutLoop(app, screen, async (iteration) => {
          const scale = iteration % 2 === 0 ? first : second;

          // Recreate the activity without relaunching the app. A relaunch
          // would hide a blocked JS thread.
          shell("settings", "put", "system", "font_scale", scale);

          // Wait for the new window before querying its accessibility tree.
          await expect
            .poll(
              () =>
                shell("dumpsys", "window", "teleport.example").includes(
                  `mLastReportedConfiguration={${scale} `,
                ),
              { timeout: 15000 },
            )
            .toBe(true);

          // A recreated activity starts on the home screen.
          const fixtures = screen.getByTestId("fixture");

          await expect(fixtures).toBeVisible({ timeout: 15000 });
          await fixtures.tap();
        });
      } finally {
        if (original === "null") {
          shell("settings", "delete", "system", "font_scale");
        } else {
          shell("settings", "put", "system", "font_scale", original);
        }
      }
    },
  );

  test(
    "unmounts the screen while the portal is being laid out",
    { platforms: ["ios", "web"], timeout: 300000 },
    async ({ app, screen }) => {
      await repeatLayoutLoop(app, screen, () =>
        screen.getByTestId("go_back").tap(),
      );
    },
  );
});
