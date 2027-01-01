import { expect } from "e2e";

import { openExample } from "./support/examples";
import { test } from "./support/fixtures";
import { expectScreenshot } from "./support/screenshots";

const viewports = {
  "portrait": { width: 625, height: 1024 },
  "landscape-left": { width: 1024, height: 625 },
};

test.describe("Orientation", () => {
  test.beforeEach(async ({ browser }) => {
    await browser?.setViewport(viewports.portrait);
  });

  test.afterEach(async ({ device }) => {
    await device?.setOrientation("portrait");
  });

  test("restores the player bounds after rotation and fullscreen", async ({
    app,
    browser,
    device,
    screen,
  }) => {
    async function rotate(orientation: keyof typeof viewports) {
      if (browser) {
        await browser.setViewport(viewports[orientation]);
      } else {
        await device.setOrientation(orientation);
      }
    }

    await openExample(app, screen, "fixture", "orientation");
    const player = screen.getByTestId("orientation_toggle");
    const edge = screen.getByTestId("orientation_right_edge");
    const portrait = browser ? viewports.portrait : await device.viewport();
    const landscape = { width: portrait.height, height: portrait.width };

    async function expectFullscreen(orientation: keyof typeof viewports) {
      const size = orientation === "portrait" ? portrait : landscape;

      await expect(edge).toBeInViewport();
      // Android clips accessibility bounds under the status bar.
      await expect
        .poll(async () => {
          const bounds = await player.boundingBox();

          return (
            bounds && {
              left: bounds.x,
              width: bounds.width,
              bottom: bounds.y + bounds.height,
            }
          );
        })
        .toEqual({ left: 0, width: size.width, bottom: size.height });
      await expectScreenshot(
        screen,
        orientation === "portrait"
          ? "OrientationPortraitFullscreen"
          : "OrientationLandscapeFullscreen",
      );
    }

    await player.waitFor();
    await expect(edge).toBeInViewport();
    await expectScreenshot(screen, "OrientationPortrait");

    // Rotate before going fullscreen.
    await rotate("landscape-left");
    await expectScreenshot(screen, "OrientationLandscape");
    await player.tap();
    await expectFullscreen("landscape-left");
    await player.tap();
    await player.waitFor();
    await expectScreenshot(screen, "OrientationLandscape");

    // Rotate repeatedly while the player is teleported.
    await rotate("portrait");
    await expect(edge).toBeInViewport();
    await expectScreenshot(screen, "OrientationPortrait");
    await player.tap();
    await expectFullscreen("portrait");

    await rotate("landscape-left");
    await expectFullscreen("landscape-left");
    await rotate("portrait");
    await expectFullscreen("portrait");
    await rotate("landscape-left");
    await expectFullscreen("landscape-left");

    await player.tap();
    await player.waitFor();
    await rotate("portrait");
    await expect(edge).toBeInViewport();

    await expectScreenshot(screen, "OrientationPortrait");
  });
});
