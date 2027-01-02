import { expect } from "e2e";

import type { Screen } from "e2e";

export async function expectScreenshot(
  screen: Screen,
  name: string,
  maxDiffPixelRatio = 0.003,
) {
  await expect(screen).toHaveScreenshot(name, {
    threshold: 0.1,
    maxDiffPixelRatio,
    timeout: 15000,
  });
}
