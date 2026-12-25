const { execFile } = require("child_process");
const fs = require("fs");
const http = require("http");
const path = require("path");

const pixelmatch = require("pixelmatch").default;
const { PNG } = require("pngjs");

// CI starts this server before `platform-tools` get into `PATH`.
const ADB = process.env.ANDROID_HOME
  ? path.join(process.env.ANDROID_HOME, "platform-tools", "adb")
  : "adb";

const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json");
  let body = "";

  req.on("data", (chunk) => {
    body += chunk.toString();
  });
  req.on("end", async () => {
    if (req.url === "/font-scale") {
      return setFontScale(JSON.parse(body).scale, res);
    }

    const { base, target, flow, diff: threshold = 0.3 } = JSON.parse(body);

    console.log("Request to compare images: ", base, target);

    if (!base || !target || !flow) {
      res.statusCode = 400;

      return res.end(
        JSON.stringify({ error: "Missing base, target or flow parameter" }),
      );
    }

    try {
      const basePath = path.resolve(__dirname, base);
      const targetPath = path.resolve(
        __dirname,
        "reports",
        "debug",
        flow,
        "takeScreenshot",
        "e2e",
        `${target}.png`,
      );

      console.log("Comparing images: ", basePath, targetPath);
      const img1 = await readPngFile(`${basePath}.png`);
      const img2 = await readPngFile(targetPath);

      if (img1.width !== img2.width || img1.height !== img2.height) {
        res.statusCode = 400;
        console.log(
          "Image size mismatch: ",
          img1.width,
          img2.width,
          img1.height,
          img2.height,
        );
        fs.copyFileSync(
          `${basePath}.png`,
          path.join(__dirname, "reports", `${target}-base.png`),
        );
        fs.copyFileSync(
          targetPath,
          path.join(__dirname, "reports", `${target}-new.png`),
        );

        return res.end(
          JSON.stringify({ error: "Images have different dimensions" }),
        );
      }

      const diff = new PNG({ width: img1.width, height: img1.height });
      const numDiffPixels = pixelmatch(
        img1.data,
        img2.data,
        diff.data,
        img1.width,
        img1.height,
        { threshold: 0.1 },
      );

      const totalPixels = img1.width * img1.height;
      const diffPercent = (numDiffPixels / totalPixels) * 100;
      const matches = diffPercent <= parseFloat(threshold);

      console.log("Image diff: ", matches, threshold, diffPercent);
      const result = {
        matches,
        diff: diffPercent,
      };

      if (!matches) {
        const diffPath = path.join(__dirname, "reports", `${target}-diff.png`);

        fs.writeFileSync(diffPath, PNG.sync.write(diff));
        fs.copyFileSync(
          `${basePath}.png`,
          path.join(__dirname, "reports", `${target}-base.png`),
        );
        fs.copyFileSync(
          targetPath,
          path.join(__dirname, "reports", `${target}-new.png`),
        );
      }

      res.end(JSON.stringify(result));
    } catch (error) {
      console.error(error);
      res.statusCode = 500;
      res.end(JSON.stringify({ matches: false, error: error.message }));
    }
  });
});

// Changes the text size of the Android system. The example app doesn't
// handle this configuration change, so its activity is recreated: a flow
// has no other way to stop a React surface of a running app.
function setFontScale(scale, res) {
  console.log("Request to set font scale: ", scale);

  if (!/^\d(\.\d+)?$/.test(scale)) {
    res.statusCode = 400;

    return res.end(JSON.stringify({ error: "Invalid scale parameter" }));
  }

  execFile(
    ADB,
    ["shell", "settings", "put", "system", "font_scale", scale],
    (error) => {
      if (error) {
        console.error(error);
        res.statusCode = 500;

        return res.end(JSON.stringify({ error: error.message }));
      }

      res.end(JSON.stringify({ scale }));
    },
  );
}

function readPngFile(filePath) {
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(PNG.sync.read(data));
      }
    });
  });
}

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Snapshot engine running on port ${PORT}`);
});
