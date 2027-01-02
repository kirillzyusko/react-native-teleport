import { expect } from "e2e";

import { test } from "./support/fixtures";
import { openExample } from "./support/open-example";

test.describe("Navigation view ownership", () => {
  test("returns to the examples list with the editor teleported", async ({
    app,
    device,
    screen,
  }) => {
    await openExample(app, screen, "demo", "rich_text_editor");
    const editor = screen.getByText("Pre-loaded Editor");

    await screen.getByTestId("rich_text_editor_preloaded").tap();
    await editor.waitFor();

    // Let the native stack finish dismissing the host before checking the list.
    if (device) {
      await device.back();
    } else {
      await screen.getByTestId("go_back").tap();
    }

    await expect(editor).toBeHidden();
    await expect(screen.getByTestId("rich_text_editor")).toBeVisible();
  });

  test("moves the portal card out of a screen during its removal", async ({
    app,
    screen,
  }) => {
    await openExample(app, screen, "fixture", "transition_reparent");
    const open = screen.getByTestId("open-transition-reparent");
    const card = screen.getByText("Portal card");

    await open.tap();
    await screen.getByTestId("transition-reparent-screen").waitFor();
    await card.waitFor();
    await screen.getByTestId("trigger-transition-reparent").tap();

    await expect(open).toBeVisible();
    await expect(card).toBeVisible();
  });

  test("remounts the host throughout the navigation sequence", async ({
    app,
    screen,
  }) => {
    await openExample(app, screen, "fixture", "stable_host_remount");
    await screen.getByTestId("repro_run").tap();

    await expect(screen.getByTestId("repro_complete")).toBeVisible({
      timeout: 30000,
    });
  });
});
