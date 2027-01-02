import type { App, Screen } from "e2e";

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
