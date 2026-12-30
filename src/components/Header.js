import React from "react";

function Header({ title = "Todo App", subtitle, action }) {
  return (
    <header className="app-header">
      <div>
        <h1 className="app-title">{title}</h1>
        {subtitle && <p className="app-subtitle">{subtitle}</p>}
      </div>
      {action}
    </header>
  );
}

export default Header;
