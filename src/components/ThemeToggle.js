import React from "react";

function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      type="button"
      className="btn btn-secondary btn-sm theme-toggle"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
    >
      <span aria-hidden="true">{isDark ? "Sun" : "Moon"}</span>
      <span>{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}

export default ThemeToggle;
