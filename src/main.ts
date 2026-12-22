import { loadConfig } from "./config";
import "gridstack/dist/gridstack.min.css";
import { GridStack } from "gridstack";

const $ = <T extends HTMLElement = HTMLElement>(id: string): T | null =>
  document.getElementById(id) as T | null;
const combar = $("com-bar");
const toolbar = $("toolbar");
const add = $("add");
const remove = $("remove");
const hide = $("hide");

const grid = GridStack.init({
  cellHeight: 80,
  minRow: 4,
  maxRow: 10,
});

let isCombar = false;
let isToolbar = true;
let isA = false;
let isH = false;
let isM = false;

function applySettings(config: any) {
  const root = document.documentElement.style;

  root.setProperty("--font", config.font);
  root.setProperty("--font-size", config.fontSize);
  root.setProperty("--font-color", config.fontColor);
  root.setProperty("--caret-color", config.caretColor);
  root.setProperty("--default-color", config.defaultColor);
  root.setProperty("--combar-left", config.combarLeft);
  root.setProperty("--combar-right", config.combarRight);
  root.setProperty("--combar-align", config.combarAlign);
  root.setProperty("--combar-height", config.combarHeight);
  root.setProperty("--combar-color", config.combarColor);
  root.setProperty("--toolbar-bg", config.toolbarBg);
  root.setProperty("--border-thickness", config.borderThickness);
  root.setProperty("--border-color", config.borderColor);
  root.setProperty("--border-style", config.borderStyle);
  root.setProperty("--corner-rounding", config.cornerRounding);
}
async function init() {
  const config = await loadConfig();
  applySettings(config);
}

init();

function comNewWidget() {
  const newWidget = grid!.addWidget({
    w: 2,
    h: 1,
    content: "Item",
  });
}

const coms = {
  ":widget new": comNewWidget,
} as const;

window.addEventListener("keydown", (e) => {
  const cmdOrCtrl = e.metaKey || e.ctrlKey;

  if (cmdOrCtrl && e.key.toLowerCase() === "p") {
    isCombar = !isCombar;

    if (isCombar) {
      combar!.style.display = "block";
      combar!.focus();
    } else {
      combar!.style.display = "none";
      combar!.blur();
    }
  } else if (e.altKey && e.key === "Enter") {
  }
});

combar?.addEventListener("keydown", (e) => {
  const trimmedComBar = combar.textContent?.trim();

  if (e.key === "Enter") {
    e.preventDefault();
    if (trimmedComBar !== undefined) {
      const runCom = coms[trimmedComBar];
      runCom();
    }
  }
});

add?.addEventListener("click", () => {
  grid!.addWidget({
    w: 2,
    h: 1,
    content: "Item",
  });
});

hide?.addEventListener("click", () => {
  isToolbar = !isToolbar;

  if (isToolbar) {
    add!.style.display = "block";
    remove!.style.display = "block";
    toolbar!.style.width = "202.5px";
    hide.textContent = "⬓";
  } else {
    add!.style.display = "none";
    remove!.style.display = "none";
    toolbar!.style.width = "67.5px";
    hide.textContent = "⬒";
  }
});
