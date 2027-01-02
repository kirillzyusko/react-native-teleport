import { test } from "e2e";

import { openExample } from "./support/open-example";
import { expectScreenshot } from "./support/screenshots";

test.describe("Persisted portal", () => {
  test("follows a host through mount, unmount and remount", async ({
    app,
    screen,
  }) => {
    await openExample(app, screen, "fixture", "persisted_portal");
    const toggle = screen.getByTestId("persisted_portal_toggle_host");

    await expectScreenshot(screen, "PersistedPortalWithoutHost");
    await toggle.tap();
    await expectScreenshot(screen, "PersistedPortalWithHost");

    // The label includes a different toggle count on the second cycle.
    await toggle.tap();
    await expectScreenshot(screen, "PersistedPortalWithoutHost", 0.004);
    await toggle.tap();

    await expectScreenshot(screen, "PersistedPortalWithHost", 0.004);
  });
});
