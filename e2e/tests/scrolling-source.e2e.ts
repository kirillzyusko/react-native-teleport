import { expect, test } from "e2e";

import { openExample } from "./support/open-example";
import { swipeWithin } from "./support/swipe-within";

test.describe("Scrolling portal source", () => {
  test("keeps presses and measurements aligned across host placements", async ({
    app,
    screen,
  }) => {
    await openExample(app, screen, "fixture", "scrolling_source");
    await screen.getByText("Presses: 0").waitFor();

    const increment = screen.getByTestId("increment-portal");
    const delta = screen.getByText(/^Delta: -?0(\.\d)?, -?0(\.\d)?$/);
    let presses = 0;

    await increment.waitFor();

    async function press() {
      // A stationary tap misses Pressability's bounds check. Moving left
      // also avoids starting the iOS back gesture.
      await swipeWithin(screen, increment, "left");
      presses += 1;
      await screen.getByText(`Presses: ${presses}`).waitFor();
      await delta.waitFor();
    }

    await press();
    await screen.getByTestId("scroll-source").tap();
    await press();
    await screen.getByTestId("reset-source").tap();
    await press();

    await screen.getByTestId("placement-scroller").tap();
    await press();
    await screen.getByTestId("scroll-host").tap();
    await press();
    await screen.getByTestId("scroll-source").tap();
    await press();

    await screen.getByTestId("placement-root").tap();
    await screen.getByTestId("reset-source").tap();
    await press();
    await screen.getByTestId("placement-middle").tap();
    await screen.getByTestId("scroll-source").tap();
    await press();
    await screen.getByTestId("placement-inline").tap();
    await press();
    await screen.getByTestId("reset-source").tap();
    await swipeWithin(screen, increment, "left");

    await expect(screen.getByText("Presses: 10")).toBeVisible();
    await expect(delta).toBeVisible();
  });
});
