import { parse } from "jsonc-parser";
import { exists, mkdir, readTextFile, writeTextFile, BaseDirectory } from "@tauri-apps/plugin-fs";

const DEFAULT_CONFIG_TEXT = `{
  // true, false
  "autoSave": true,

  // monospace, Arial, url("path/to/font.woff")
  "font": "monospace",
  "fontSize": "0.9rem",
  "caretColor": "white",

  "defaultColor": "white",
  
  "fontColor": "#000000",
  
  "combarLeft": "7px",
  "combarRight": "7px",
  // left, right, center
  "combarAlign": "left",
  "combarHeight": "3",
  "combarBg": "black",
  "combarColor": "white",

  "toolbarBg": "rgb(111, 63, 166)",

  "borderThickness": "3px",
  "borderColor": "#40156e",
  // none, dotted, dashed, solid, double, groove, ridge, inset, outset
  "borderStyle": "solid",

  "cornerRounding": "5px"
}`;

const DEFAULT_CONFIG = parse(DEFAULT_CONFIG_TEXT);

const FOLDER = ".torusterm";
const CONFIG_FILE = `${FOLDER}/config.jsonc`;

export async function loadConfig() {
  const folderExists = await exists(FOLDER, { baseDir: BaseDirectory.Home });
  if (!folderExists) {
    await mkdir(FOLDER, { baseDir: BaseDirectory.Home, recursive: true });
  }

  const fileExists = await exists(CONFIG_FILE, { baseDir: BaseDirectory.Home });
  if (!fileExists) {
    await writeTextFile(CONFIG_FILE, DEFAULT_CONFIG_TEXT, { baseDir: BaseDirectory.Home });
    return parse(DEFAULT_CONFIG_TEXT);
  }

  const contents = await readTextFile(CONFIG_FILE, { baseDir: BaseDirectory.Home });
  return { ...DEFAULT_CONFIG, ...parse(contents) };
}

export async function saveConfig(config: any) {
  const json = JSON.stringify(config, null, 2);
  await writeTextFile(CONFIG_FILE, json, { baseDir: BaseDirectory.Home });
}
