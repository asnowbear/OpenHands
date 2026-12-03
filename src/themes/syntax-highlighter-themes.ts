import {
  solarizedlight,
  vs,
  vscDarkPlus,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import type { ColorThemeKey } from "#/themes/color-themes";

// Paper sets code like a printed listing: reserved words in bold ink,
// literals in the spot red and the status inks, comments faded italic.
const paper: typeof vs = {
  'code[class*="language-"]': {
    ...vs['code[class*="language-"]'],
    color: "#241c17",
  },
  'pre[class*="language-"]': {
    ...vs['pre[class*="language-"]'],
    color: "#241c17",
    backgroundColor: "#f8f0e1",
    border: "1px solid #cabca6",
  },
  comment: { color: "#615448", fontStyle: "italic" },
  prolog: { color: "#615448" },
  doctype: { color: "#615448" },
  cdata: { color: "#615448" },
  punctuation: { color: "#453b33" },
  operator: { color: "#453b33" },
  keyword: { color: "#241c17", fontWeight: "bold" },
  atrule: { color: "#241c17", fontWeight: "bold" },
  tag: { color: "#241c17", fontWeight: "bold" },
  deleted: { color: "#9a2616" },
  string: { color: "#45572f" },
  char: { color: "#45572f" },
  inserted: { color: "#45572f" },
  "attr-value": { color: "#45572f" },
  number: { color: "#9a2616" },
  boolean: { color: "#9a2616" },
  constant: { color: "#9a2616" },
  symbol: { color: "#9a2616" },
  function: { color: "#6a3b56" },
  "class-name": { color: "#6a3b56" },
  builtin: { color: "#6a3b56" },
  selector: { color: "#5b4130" },
  property: { color: "#5b4130" },
  "attr-name": { color: "#5b4130" },
  url: { color: "#9a2616" },
  regex: { color: "#724d16" },
  important: { color: "#724d16", fontWeight: "bold" },
  bold: { fontWeight: "bold" },
  italic: { fontStyle: "italic" },
};

// Crimson sets code on lacquer: rose text, scarlet keywords, mint strings.
const crimson: typeof vs = {
  'code[class*="language-"]': {
    ...vs['code[class*="language-"]'],
    color: "#FFF5F6",
  },
  'pre[class*="language-"]': {
    ...vs['pre[class*="language-"]'],
    color: "#FFF5F6",
    backgroundColor: "#540018",
    border: "1px solid #7A2436",
  },
  comment: { color: "#E4A8B4", fontStyle: "italic" },
  prolog: { color: "#E4A8B4" },
  doctype: { color: "#E4A8B4" },
  cdata: { color: "#E4A8B4" },
  punctuation: { color: "#FFD4DC" },
  operator: { color: "#FFD4DC" },
  keyword: { color: "#FF8AA0", fontWeight: "bold" },
  atrule: { color: "#FF8AA0", fontWeight: "bold" },
  tag: { color: "#FF8AA0", fontWeight: "bold" },
  deleted: { color: "#FFC8D4" },
  string: { color: "#CFF6D8" },
  char: { color: "#CFF6D8" },
  inserted: { color: "#CFF6D8" },
  "attr-value": { color: "#CFF6D8" },
  number: { color: "#FFE6A6" },
  boolean: { color: "#FFE6A6" },
  constant: { color: "#FFE6A6" },
  symbol: { color: "#FFE6A6" },
  function: { color: "#FFD0E8" },
  "class-name": { color: "#FFD0E8" },
  builtin: { color: "#FFD0E8" },
  selector: { color: "#FFD4BC" },
  property: { color: "#FFD4BC" },
  "attr-name": { color: "#FFD4BC" },
  url: { color: "#FFE4E8" },
  regex: { color: "#FFE6A6" },
  important: { color: "#FFE6A6", fontWeight: "bold" },
  bold: { fontWeight: "bold" },
  italic: { fontStyle: "italic" },
};

// Exhaustive: adding a Canvas theme requires an explicit syntax palette.
const SYNTAX_THEMES: Record<ColorThemeKey, typeof vs> = {
  "openhands-deepsea": vscDarkPlus,
  "openhands-neutral": vscDarkPlus,
  "openhands-neo": vscDarkPlus,
  "light-plus": vs,
  "solarized-light": solarizedlight,
  paper,
  crimson,
};

export function getSyntaxHighlighterTheme(theme: ColorThemeKey) {
  return SYNTAX_THEMES[theme];
}
