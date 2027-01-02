import { expect, test } from "e2e";

import { openExample } from "./support/open-example";
import { swipeWithin } from "./support/swipe-within";

test.describe("Bottom sheet", () => {
  test("closes on a tap and on a press with movement after reopening", async ({
    app,
    screen,
  }) => {
    await openExample(app, screen, "demo", "bottom_sheet");
    const open = screen.getByTestId("open_bottom_sheet");
    const ready = screen.getByTestId("bottom_sheet_ready");
    const sheet = screen.getByTestId("bottom_sheet_title");
    const close = screen.getByTestId("close_bottom_sheet");

    await open.waitFor();
    await expect(sheet).not.toBeInViewport();
    await expect(close).not.toBeInViewport();
    await open.tap();
    await ready.waitFor();
    await expect(sheet).toBeInViewport();
    await expect(close).toBeInViewport();
    await close.tap();
    await expect(ready).not.toBeAttached();
    await expect(sheet).not.toBeInViewport();
    await expect(close).not.toBeInViewport();

    await open.tap();
    // Close moves while the sheet enters the viewport. Measure it after the spring.
    await ready.waitFor();
    await expect(sheet).toBeInViewport();
    await expect(close).toBeInViewport();
    await swipeWithin(screen, close, "right");

    await expect(ready).not.toBeAttached();
    await expect(sheet).not.toBeInViewport();
    await expect(close).not.toBeInViewport();
  });
});
