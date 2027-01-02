import { execFileSync } from "node:child_process";

import { expect } from "e2e";

import { test } from "./support/fixtures";
import { openExample } from "./support/open-example";

test.describe("Instagram Reels", () => {
  test("returns to the feed without a blank video frame", async ({
    app,
    browser,
    screen,
  }) => {
    await openExample(app, screen, "demo", "reels");
    const feed = screen.getByText("Magic forest");
    const postId = "post-1";
    const post = screen.getByTestId(postId);
    const reels = screen.getByText("Reels");

    await feed.waitFor();
    // The video post exposes its test ID once playback has advanced.
    await post.waitFor();

    // Chromium can advance the playback clock before it paints the video.
    await browser?.evaluate((id) => {
      const video = document.querySelector<HTMLVideoElement>(
        `[data-testid="${id}"] video`,
      );

      if (!video) {
        throw new Error("The first post has no video");
      }

      return new Promise<number>((resolve) => {
        video.requestVideoFrameCallback(() => requestAnimationFrame(resolve));
      });
    }, postId);

    // Capture the rendered feed before starting the screencast.
    await app.screenshot("feed-before-reels");
    await app.startRecording({ name: "instagram-reels" });
    await post.tap();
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
