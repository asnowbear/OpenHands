import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { AgentServerUIRoot } from "#/components/providers/agent-server-ui-root";
import { ThemeInput } from "#/components/features/settings/app-settings/theme-input";
import {
  AVAILABLE_COLOR_THEMES,
  DEFAULT_COLOR_THEME,
  applyColorTheme,
  getColorThemeCss,
  readPersistedColorTheme,
} from "#/themes/color-themes";

describe("ThemeInput", () => {
  afterEach(() => {
    window.localStorage.clear();
    applyColorTheme(DEFAULT_COLOR_THEME);
  });

  it("lists Fern and applies it from the color theme control", async () => {
    const user = userEvent.setup();
    window.localStorage.clear();
    applyColorTheme(DEFAULT_COLOR_THEME);

    expect(AVAILABLE_COLOR_THEMES).toEqual(
      expect.arrayContaining([{ key: "fern", label: "Fern" }]),
    );

    render(
      <AgentServerUIRoot data-testid="scope">
        <ThemeInput />
      </AgentServerUIRoot>,
    );

    const input = screen.getByTestId("color-theme-input");
    await user.click(input);
    await user.click(await screen.findByRole("option", { name: "Fern" }));

    expect(readPersistedColorTheme()).toBe("fern");
    expect(screen.getByTestId("scope")).toHaveAttribute(
      "data-color-theme",
      "fern",
    );
    expect(screen.getByTestId("scope")).toHaveAttribute(
      "data-color-scheme",
      "light",
    );
    expect(screen.getByTestId("scope").firstElementChild).toHaveClass("light");
    expect(
      document.getElementById("oh-color-theme-override")?.textContent,
    ).toBe(getColorThemeCss("fern"));
  });
});
