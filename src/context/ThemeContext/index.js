import React, { useCallback, useEffect, useMemo, useState } from "react";
import { DEFAULT_THEME, THEMES } from "./data";

const ThemeContext = React.createContext();

// The site keeps one theme while it is being read. Pointing at a skill previews
// that technology's colors, and leaving it goes back to the default.
const ThemeProvider = ({ children }) => {
  const [type, setType] = useState(DEFAULT_THEME);

  const changeTheme = useCallback((next) => setType(THEMES[next] ? next : DEFAULT_THEME), []);
  const resetTheme = useCallback(() => setType(DEFAULT_THEME), []);

  useEffect(() => {
    const { style } = document.documentElement;
    style.setProperty("--primary-color", THEMES[type].primaryColor);
    style.setProperty("--accent-text", THEMES[type].textColor);
    style.setProperty("--on-primary", THEMES[type].onPrimary);
  }, [type]);

  const value = useMemo(() => ({ ...THEMES[type], type, changeTheme, resetTheme }), [type, changeTheme, resetTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export { ThemeProvider, ThemeContext };
