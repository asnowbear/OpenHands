import { describe, expect, it } from "vitest";
import {
  solarizedlight,
  vs,
  vscDarkPlus,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import { getSyntaxHighlighterTheme } from "#/themes/syntax-highlighter-themes";

const luminance = (hex: string) => {
  const channels = [1, 3, 5].map((offset) => {
    const channel = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
};

function hue(hex: string): number {
  const channels = [1, 3, 5].map(
    (offset) => Number.parseInt(hex.slice(offset, offset + 2), 16) / 255,
  );
  const [r, g, b] = channels;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max === min) return 0;
  const delta = max - min;
  const sector =
    max === r
      ? ((g - b) / delta) % 6
      : max === g
        ? (b - r) / delta + 2
        : (r - g) / delta + 4;
  const degrees = sector * 60;
  return degrees < 0 ? degrees + 360 : degrees;
}

describe("getSyntaxHighlighterTheme", () => {
  it("maps the app themes to matching Prism palettes", () => {
    expect(getSyntaxHighlighterTheme("light-plus")).toBe(vs);
    expect(getSyntaxHighlighterTheme("solarized-light")).toBe(solarizedlight);
    expect(getSyntaxHighlighterTheme("openhands-neutral")).toBe(vscDarkPlus);
  });

  it.each(["paper", "cobalt", "fern"] as const)(
    "keeps %s syntax text readable on its code surface",
    (theme) => {
      const palette = getSyntaxHighlighterTheme(theme);
      const background = palette['pre[class*="language-"]'].backgroundColor;
      expect(background).toMatch(/^#[0-9a-f]{6}$/i);
      const surface = luminance(background as string);
      for (const [token, style] of Object.entries(palette)) {
        if (!style.color) continue;
        const ink = luminance(style.color as string);
        expect(
          (Math.max(ink, surface) + 0.05) / (Math.min(ink, surface) + 0.05),
          token,
        ).toBeGreaterThanOrEqual(4.5);
      }
    },
  );

  it("prints Fern numbers in red and reserved words and strings in green", () => {
    const palette = getSyntaxHighlighterTheme("fern");
    expect(hue(palette.number.color as string)).toBeLessThan(20);
    expect(hue(palette.keyword.color as string)).toBeGreaterThan(120);
    expect(hue(palette.string.color as string)).toBeGreaterThan(120);
  });
});
