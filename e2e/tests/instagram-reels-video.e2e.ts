import { execFileSync } from "node:child_process";

import { expect, test } from "e2e";

import { openExample } from "./support/examples";

test.describe("Instagram Reels", () => {
  test("returns to the feed without a blank video frame", async ({
    app,
    screen,
  }) => {
    await openExample(app, screen, "demo", "reels");
    const feed = screen.getByText("Magic forest");
    const post = screen.getByTestId("post-1");
    const reels = screen.getByText("Reels");

    await feed.waitFor();
    // The video post exposes its test ID once playback has advanced.
    await post.waitFor();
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
