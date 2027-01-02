import { test } from "e2e";

import { openExample } from "./support/open-example";
import { expectScreenshot } from "./support/screenshots";

test.describe("Instant root", () => {
  test("accepts presses in the root host and after moving back", async ({
    app,
    screen,
  }) => {
    await openExample(app, screen, "fixture", "instant_root");
    await screen.getByRole("button", /^Move back$/i).waitFor();
    await screen.tapAt({ x: "10%", y: "15%" });
    await screen.getByRole("button", "OK").tap();
    await expectScreenshot(screen, "InstantRootInitial");

    await screen.getByRole("button", /^Move back$/i).tap();
    await screen.getByTestId("touchable").tap();
    await screen.getByRole("button", "OK").tap();

    await expectScreenshot(screen, "InstantRootTeleportedBack");
  });
});
