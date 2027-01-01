import { execFileSync } from "node:child_process";

import { expect } from "e2e";

import { openExample } from "./support/examples";
import { test } from "./support/fixtures";

test.describe("Instagram Reels", () => {
  test("returns to the feed without a blank video frame", async ({
    app,
    browser,
    screen,
  }) => {
    await openExample(app, screen, "demo", "reels");
    const feed = screen.getByText("Magic forest");
    const reels = screen.getByText("Reels");

    await feed.waitFor();

    // The title can appear before Chromium has decoded the first frame.
    if (browser) {
      await expect
        .poll(() =>
          browser.evaluate(() => {
            const video = document.querySelector("video");

            return Boolean(
              video && video.readyState >= 2 && video.currentTime > 0,
            );
          }),
        )
        .toBe(true);
    }

    await app.startRecording({ name: "instagram-reels" });
    await screen.getByTestId("post-1").tap();
    await expect(reels).toBeVisible({ timeout: 10000 });
    // The title appears while the video is still moving through the overlay.
    await screen.getByTestId("reels_ready").waitFor();
    await screen.getByTestId("go_back").tap();
    await expect(reels).toBeHidden();
    await expect(feed).toBeVisible();
    const [video] = await app.stopRecording();

    if ("path" in video) {
      execFileSync(process.execPath, [
        "scripts/check-glitches.mjs",
        video.path,
      ]);
    } else {
      throw new Error("Frame analysis requires a local video");
    }
  });
});
