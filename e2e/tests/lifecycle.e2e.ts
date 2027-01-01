import { test } from "e2e";

import { openExample } from "./support/examples";
import { expectScreenshot } from "./support/screenshots";

test.describe("Navigation lifecycle", () => {
  test("restores the portal after remounting and returning to the screen", async ({
    app,
    screen,
  }) => {
    await openExample(app, screen, "fixture", "navigation-lifecycle");
    await expectScreenshot(screen, "NavigationScreen1Mounted");

    await screen.getByTestId("unmount").tap();
    await expectScreenshot(screen, "NavigationScreen1Unmounted");
    await screen.getByTestId("mount").tap();
    await expectScreenshot(screen, "NavigationScreen1Mounted");

    await screen.getByTestId("go_next").tap();
    await expectScreenshot(screen, "NavigationScreen2");
    await screen.getByTestId("go_back").tap();

    await expectScreenshot(screen, "NavigationScreen1Mounted");
  });
});
