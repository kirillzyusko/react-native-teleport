import type { App, Locator, Screen } from "e2e";

export async function openExample(
  app: App,
  screen: Screen,
  category: "demo" | "fixture",
  id: string,
) {
  await app.open();
  await screen.getByTestId(category).tap();
  await screen.getByTestId("main_scroll_view").waitFor();

  const example = screen.getByTestId(id);

  await screen.scrollUntilVisible(example);
  await example.tap();
}

export async function swipeWithin(
  screen: Screen,
  target: Locator,
  direction: "left" | "right",
) {
  const bounds = await target.boundingBox();

  if (!bounds) {
    throw new Error("Cannot swipe inside a control without visible bounds");
  }

  const { x, y, width, height } = bounds;
  const middle = y + height / 2;
  const start = direction === "left" ? 0.7 : 0.3;

  await screen.swipe({
    from: { x: x + width * start, y: middle },
    to: { x: x + width * (1 - start), y: middle },
    duration: 3000,
  });
}
