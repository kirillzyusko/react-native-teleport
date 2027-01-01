import { expect, test } from "e2e";

import { openExample, swipeWithin } from "./support/examples";

test.describe("Bottom sheet", () => {
  test("closes on a tap and on a press with movement after reopening", async ({
    app,
    screen,
  }) => {
    await openExample(app, screen, "demo", "bottom_sheet");
    const open = screen.getByTestId("open_bottom_sheet");
    const sheet = screen.getByTestId("bottom_sheet_title");
    const close = screen.getByTestId("close_bottom_sheet");

    await open.waitFor();
    await expect(sheet).not.toBeInViewport();
    await expect(close).not.toBeInViewport();
    await open.tap();
    await expect(sheet).toBeInViewport();
    await expect(close).toBeInViewport();
    await close.tap();
    await expect(sheet).not.toBeInViewport();
    await expect(close).not.toBeInViewport();

    await open.tap();
    await expect(sheet).toBeInViewport();
    await expect(close).toBeInViewport();
    await swipeWithin(screen, close, "right");

    await expect(sheet).not.toBeInViewport();
    await expect(close).not.toBeInViewport();
  });
});
