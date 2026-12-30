import React from "react";
import "./App.css";
import { useTheme } from "./hooks/useTheme";
import ErrorBoundary from "./components/ErrorBoundary";
import Header from "./components/Header";
import ThemeToggle from "./components/ThemeToggle";
import Todo from "./components/Todo";

function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="app-shell">
      <main className="container">
        <Header
          title="Todo App"
          subtitle="Organize tasks with priorities, categories, and due dates."
          action={<ThemeToggle isDark={isDark} onToggle={toggleTheme} />}
        />
        <ErrorBoundary>
          <Todo />
        </ErrorBoundary>
      </main>
    </div>
  );
}

export default App;
