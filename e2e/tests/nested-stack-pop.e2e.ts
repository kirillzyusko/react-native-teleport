import { expect, test } from "e2e";

import { openExample } from "./support/open-example";

test.describe("Nested stack pop", () => {
  test("returns the persistent child when both screens unmount", async ({
    app,
    screen,
  }) => {
    await openExample(app, screen, "fixture", "nested_stack_pop");
    const open = screen.getByTestId("nested-stack-pop-open");
    const close = screen.getByTestId("nested-stack-pop-close");
    const child = screen.getByText("Persistent portal child");

    await open.tap();
    await close.waitFor();
    await child.waitFor();
    await close.tap();

    await expect(open).toBeVisible();
    await expect(child).toBeVisible();
  });
});
