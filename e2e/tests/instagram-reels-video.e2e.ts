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

    // The title and playback clock can advance before the first frame is painted.
    if (browser) {
      await browser.evaluate(() => {
        const video = document.querySelector<HTMLVideoElement>(
          '[data-testid="post-1"] video',
        );

        if (!video) {
          throw new Error("The first post has no video");
        }

        return new Promise<number>((resolve) => {
          video.requestVideoFrameCallback(() => requestAnimationFrame(resolve));
        });
      });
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
