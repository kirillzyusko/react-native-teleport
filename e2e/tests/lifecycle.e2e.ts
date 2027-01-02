import { expect } from "e2e";

import { test } from "./support/fixtures";
import { openExample } from "./support/open-example";
import { expectScreenshot } from "./support/screenshots";

test.describe("Navigation lifecycle", () => {
  test("restores the portal after remounting and returning to the screen", async ({
    app,
    browser,
    screen,
  }) => {
    await openExample(app, screen, "fixture", "navigation-lifecycle");
    await expectScreenshot(screen, "NavigationScreen1Mounted");

    await screen.getByTestId("unmount").tap();
    await expectScreenshot(screen, "NavigationScreen1Unmounted");
    await screen.getByTestId("mount").tap();
    await expectScreenshot(screen, "NavigationScreen1Mounted");

    // On Web a leaked, empty portal container is invisible in the screenshot.
    if (browser) {
      const containers = browser.locator(
        'div:has(> div > [data-testid="teleported_view"]) > div',
      );

      await expect(containers).toHaveCount(1);
    }

    await screen.getByTestId("go_next").tap();
    await expectScreenshot(screen, "NavigationScreen2");
    await screen.getByTestId("go_back").tap();

    await expectScreenshot(screen, "NavigationScreen1Mounted");
  });
});
