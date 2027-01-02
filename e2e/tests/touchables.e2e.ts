import { expect, test } from "e2e";

import { openExample } from "./support/open-example";

test.describe("Touchable", () => {
  for (const id of ["gesture_handler_touchable", "react_native_touchable"]) {
    test(`${id} receives presses before, during and after teleportation`, async ({
      app,
      screen,
    }) => {
      await openExample(app, screen, "fixture", id);
      const touchable = screen.getByTestId("touchable");
      const ok = screen.getByRole("button", "OK");

      await touchable.tap();
      await ok.tap();
      await screen.getByRole("button", "NOT TOUCHED").waitFor();

      await screen.getByRole("button", /^Move to portal$/i).tap();
      await screen.getByRole("button", /^Move back$/i).waitFor();
      await screen.tapAt({ x: "10%", y: "15%" });
      await ok.tap();
      await screen.getByRole("button", "NOT TOUCHED").waitFor();

      await screen.getByRole("button", /^Move back$/i).tap();
      await touchable.tap();

      await ok.tap();

      await expect(screen.getByRole("button", "NOT TOUCHED")).toBeVisible();
    });
  }
});
