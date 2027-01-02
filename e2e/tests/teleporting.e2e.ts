import { test } from "e2e";

import { openExample } from "./support/open-example";
import { expectScreenshot } from "./support/screenshots";

test.describe("Teleporting", () => {
  test("moves the touchable to the host and back", async ({ app, screen }) => {
    await openExample(app, screen, "fixture", "gesture_handler_touchable");
    await expectScreenshot(screen, "NotTeleported");

    await screen.getByRole("button", /^Move to portal$/i).tap();
    await expectScreenshot(screen, "Teleported");
    await screen.getByRole("button", /^Move back$/i).tap();

    await expectScreenshot(screen, "NotTeleported");
  });
});
