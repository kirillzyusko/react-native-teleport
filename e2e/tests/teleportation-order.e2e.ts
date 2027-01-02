import { expect, test } from "e2e";

import { openExample } from "./support/open-example";
import { swipeWithin } from "./support/swipe-within";

test.describe("Teleported dialogs", () => {
  test.beforeEach(async ({ app, screen }) => {
    await openExample(app, screen, "demo", "teleportation_order");
    await screen.getByTestId("open_first_dialog").tap();
    await screen.getByText("First Dialog").waitFor();
  });

  test("closes the topmost dialog first", async ({ screen }) => {
    const first = screen.getByText("First Dialog");
    const second = screen.getByText("Second Dialog");
    const third = screen.getByText("Third Dialog");

    await screen.getByTestId("open_second_dialog").tap();
    await second.waitFor();
    await screen.getByTestId("open_third_dialog").tap();
    await third.waitFor();

    await screen.getByTestId("close_third_dialog").tap();
    await second.waitFor();
    await third.waitFor({ state: "hidden" });
    await screen.getByTestId("close_second_dialog").tap();
    await first.waitFor();
    await second.waitFor({ state: "hidden" });
    await screen.getByTestId("close_first_dialog").tap();

    await expect(first).toBeHidden();
    await expect(second).toBeHidden();
    await expect(third).toBeHidden();
  });

  test("keeps the press when the finger moves within Close", async ({
    screen,
  }) => {
    await swipeWithin(
      screen,
      screen.getByTestId("close_first_dialog"),
      "right",
    );

    await expect(screen.getByText("First Dialog")).toBeHidden();
  });
});
