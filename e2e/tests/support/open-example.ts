import type { App, Screen } from "e2e";

export async function openExample(
  app: App,
  screen: Screen,
  category: "demo" | "fixture",
  id: string,
) {
  await app.open();
  await screen.getByTestId(category).tap();

  const list = screen.getByTestId("main_scroll_view");
  const example = screen.getByTestId(id);

  await list.waitFor();
  await screen.scrollUntilVisible(example);

  // A row counts as visible even when only a few pixels at the bottom are on screen.
  const viewport = await list.boundingBox();
  const row = await example.boundingBox();

  if (viewport && row && row.y + row.height >= viewport.y + viewport.height) {
    await screen.swipe({ direction: "down" });
  }

  await example.tap();
}
