import { loadConfig } from "./config";

const $ = <T extends HTMLElement = HTMLElement>(id: string): T | null =>
  document.getElementById(id) as T | null;
const workspace = $("workspace");
const combar = $("com-bar");

function applySettings(config: any) {
  const root = document.documentElement.style;

  root.setProperty("--font", config.font);
  root.setProperty("--font-size", config.fontSize);
  root.setProperty("--font-color", config.fontColor);
  root.setProperty("--caret-color", config.caretColor);
  root.setProperty("--combar-left", config.combarLeft);
  root.setProperty("--combar-right", config.combarRight);
  root.setProperty("--combar-align", config.combarAlign);
  root.setProperty("--combar-height", config.combarHeight);
  root.setProperty("--combar-color", config.combarColor);
  root.setProperty("--outline-thickness", config.outlineThickness);
  root.setProperty("--outline-color", config.outlineColor);
  root.setProperty("--outline-style", config.outlineStyle);
}
async function init() {
  const config = await loadConfig();
  applySettings(config);
}

init();

function comSettings() {}

const coms = {
  ":settings": comSettings,
} as const;

let isCombar = false;

window.addEventListener("keydown", (e) => {
  const cmdOrCtrl = e.metaKey || e.ctrlKey;

  if (cmdOrCtrl && e.key.toLowerCase() === "p") {
    isCombar = !isCombar;

    if (isCombar) {
      combar!.style.display = "block";
      combar!.focus();
    } else {
      combar!.style.display = "none";
    }
  }
});
