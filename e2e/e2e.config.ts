import { htmlReporter } from "@e2e-dev/html-reporter";
import { mobile } from "@e2e-dev/mobile";
import { web } from "@e2e-dev/web";

import type { E2EConfig } from "e2e";

const app = { bundleId: "teleport.example" };

export default {
  targets: [
    {
      name: process.env.E2E_IOS_TARGET ?? "ios",
      engine: mobile({
        platform: "ios",
        device: process.env.E2E_IOS_DEVICE ?? "iPhone 16 Pro",
        videoTouches: false,
      }),
      app,
    },
    {
      name: "android",
      engine: mobile({
        platform: "android",
        device: process.env.E2E_ANDROID_DEVICE ?? process.env.ANDROID_SERIAL,
        videoTouches: false,
      }),
      app,
    },
    {
      name: "web",
      engine: web({ viewport: { width: 1024, height: 625 } }),
      app: {
        url: process.env.E2E_WEB_URL ?? "http://127.0.0.1:8080",
        command: process.env.E2E_WEB_URL
          ? undefined
          : {
              executable: "http-server",
              args: [
                "../example/dist",
                "-a",
                "127.0.0.1",
                "-p",
                "8080",
                "--silent",
              ],
            },
      },
    },
  ],
  workers: 1,
  retries: 0,
  reporters: ["list", "junit", htmlReporter()],
} as const satisfies E2EConfig;
