import { expect, test } from "e2e";

import { openExample } from "./support/open-example";

test.describe("Menu", () => {
  test("selects a country on every reopen", async ({ app, screen }) => {
    await openExample(app, screen, "demo", "menu");
    const trigger = screen.getByTestId("select-trigger");

    await screen.getByText("Selected: none").waitFor();
    await expect(trigger).toHaveAccessibleName(/^Choose a country/);

    for (const country of ["portugal", "france", "italy"]) {
      await trigger.tap();
      await screen.getByTestId(`select-option-${country}`).tap();
      await screen.getByText(`Selected: ${country}`).waitFor();
      await expect(trigger).toHaveAccessibleName(new RegExp(`^${country}`));
    }

    await expect(screen.getByTestId("select-content")).toBeHidden();
  });
});
