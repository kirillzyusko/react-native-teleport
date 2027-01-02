import { test } from "e2e";

import { openExample } from "./support/open-example";
import { expectScreenshot } from "./support/screenshots";

test.describe("Recycling", () => {
  test("teleports a second time into the remounted host", async ({
    app,
    screen,
  }) => {
    await openExample(app, screen, "fixture", "recycling");

    await screen.getByTestId("teleport_first_time").tap();
    await expectScreenshot(screen, "RecyclingFirstTeleport");
    await screen.getByTestId("unmount_host").tap();
    await expectScreenshot(screen, "RecyclingHostUnmounted");
    await screen.getByTestId("remount_host").tap();
    await screen.getByTestId("teleport_second_time").tap();

    await expectScreenshot(screen, "RecyclingSecondTeleport");
  });
});
