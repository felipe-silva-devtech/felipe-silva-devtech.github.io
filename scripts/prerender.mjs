import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputPath = resolve(projectRoot, "dist", "index.html");
const mountPoint = '<div id="root"></div>';

const vite = await createServer({
  configFile: resolve(projectRoot, "vite.config.js"),
  root: projectRoot,
  appType: "custom",
  server: {
    middlewareMode: true,
    open: false,
  },
});

try {
  const { App } = await vite.ssrLoadModule("/src/App.tsx");
  const html = await readFile(outputPath, "utf8");
  const mountPointIndex = html.indexOf(mountPoint);

  if (
    mountPointIndex === -1 ||
    html.indexOf(mountPoint, mountPointIndex + 1) !== -1
  ) {
    throw new Error(`Expected one empty React mount point in ${outputPath}.`);
  }

  const renderedApp = renderToString(createElement(App));
  const prerenderedHtml = html.replace(
    mountPoint,
    `<div id="root">${renderedApp}</div>`,
  );

  await writeFile(outputPath, prerenderedHtml);
  console.log("Pre-rendered dist/index.html");
} finally {
  await vite.close();
}
