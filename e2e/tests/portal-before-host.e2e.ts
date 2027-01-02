import { test } from "e2e";

import { openExample } from "./support/open-example";
import { expectScreenshot } from "./support/screenshots";

test.describe("Portal before host", () => {
  test("moves the red square to a host mounted after the portal", async ({
    app,
    screen,
  }) => {
    await openExample(app, screen, "fixture", "portal_before_host");

    await expectScreenshot(screen, "PortalBeforeHost");
  });
});
