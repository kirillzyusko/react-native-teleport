import { test } from "e2e";

import { openExample } from "./support/open-example";
import { expectScreenshot } from "./support/screenshots";

test.describe("Dynamic children", () => {
  test("adds a child in the host and removes it back at the source", async ({
    app,
    screen,
  }) => {
    await openExample(app, screen, "fixture", "dynamic_children");
    await expectScreenshot(screen, "DynamicChildrenInitial");

    await screen.getByRole("button", /^Move to portal$/i).tap();
    await screen.getByRole("button", /^Add child$/i).tap();
    await expectScreenshot(screen, "DynamicChildrenAddedAndTeleported");

    await screen.getByRole("button", /^Move back$/i).tap();
    await expectScreenshot(screen, "DynamicChildrenAdded");
    await screen.getByRole("button", /^Remove child$/i).tap();

    await expectScreenshot(screen, "DynamicChildrenInitial");
  });
});
