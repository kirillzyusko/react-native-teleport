import { expect } from "e2e";

import { test } from "./support/fixtures";
import { openExample } from "./support/open-example";
import { expectScreenshot } from "./support/screenshots";

const viewports = {
  "portrait": { width: 625, height: 1024 },
  "landscape-left": { width: 1024, height: 625 },
};

// The iOS home indicator can fade over 11 × 491 pixels of an 874 × 1900 capture.
const landscapeDiffRatio = 0.0033;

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
    const root = screen.getByTestId("app_root");
    const player = screen.getByTestId("orientation_toggle");
    const edge = screen.getByTestId("orientation_right_edge");

    async function expectFullscreen(orientation: keyof typeof viewports) {
      await expect(edge).toBeInViewport();
      // The Android navigation bar can occupy the right or bottom edge.
      // Compare with the app window, which also accounts for the status bar.
      const window = await root.boundingBox();

      if (!window) {
        throw new Error("The app window is not visible");
      }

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
        .toEqual({
          left: window.x,
          width: window.width,
          bottom: window.y + window.height,
        });
      await expectScreenshot(
        screen,
        orientation === "portrait"
          ? "OrientationPortraitFullscreen"
          : "OrientationLandscapeFullscreen",
        orientation === "landscape-left" ? landscapeDiffRatio : undefined,
      );
    }

    await player.waitFor();
    await expect(edge).toBeInViewport();
    await expectScreenshot(screen, "OrientationPortrait");

    // Rotate before going fullscreen.
    await rotate("landscape-left");
    await expectScreenshot(screen, "OrientationLandscape", landscapeDiffRatio);
    await player.tap();
    await expectFullscreen("landscape-left");
    await player.tap();
    await player.waitFor();
    await expectScreenshot(screen, "OrientationLandscape", landscapeDiffRatio);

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
