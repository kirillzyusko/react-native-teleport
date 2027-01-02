import { expect, test } from "e2e";

import { openExample } from "./support/open-example";

test.describe("Nested portal touches", () => {
  test("keeps the sheet open when the nested portal has no children", async ({
    app,
    screen,
  }) => {
    await openExample(app, screen, "fixture", "nested_portal_touches");
    const open = screen.getByTestId("nested-portal-touches-open");
    const increment = screen.getByTestId("nested-portal-touches-increment");
    const backdrop = screen.getByTestId("nested-portal-touches-backdrop");

    await open.tap();
    await increment.tap();
    await expect(screen.getByText("Pressed 1 times")).toBeVisible();
    await backdrop.tap();

    await expect(increment).toBeHidden();
    await expect(open).toBeVisible();
  });
});
