import { expect, test } from "e2e";

import { openExample } from "./support/open-example";

test.describe("Scaled host", () => {
  test("keeps the reaction bar at its layout width while scaling", async ({
    app,
    screen,
  }) => {
    await openExample(app, screen, "fixture", "scaled_host");

    await screen.getByTestId("context_menu_toggle").tap();

    await expect(screen.getByText("status: OK")).toBeVisible();
  });
});
