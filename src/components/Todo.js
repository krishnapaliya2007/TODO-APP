import React, { useEffect, useMemo, useRef, useState } from "react";
import { FILTERS, SORT_OPTIONS } from "../constants/todoConstants";
import { useTodos } from "../hooks/useTodos";
import { getVisibleTodos } from "../utils/todoFilters";
import { computeTodoStats } from "../utils/todoStats";
import TodoStats from "./TodoStats";
import TodoForm from "./TodoForm";
import SearchBar from "./SearchBar";
import FilterBar from "./FilterBar";
import TodoItem from "./TodoItem";
import EmptyState from "./EmptyState";
import Footer from "./Footer";
import Toast from "./Toast";
import ImportExportBar from "./ImportExportBar";
import ConfirmDialog from "./ConfirmDialog";

function Todo() {
  const {
    todos,
    error,
    lastDeleted,
    clearError,
    addTodo,
    toggleTodo,
    toggleAll,
    updateTodo,
    deleteTodo,
    undoDelete,
    dismissUndo,
    importTodos,
    clearCompleted,
    clearAll,
  } = useTodos();

  const [statusFilter, setStatusFilter] = useState(FILTERS.ALL);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState(SORT_OPTIONS.CREATED_DESC);
  const [notice, setNotice] = useState("");
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const taskInputRef = useRef(null);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        taskInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const stats = useMemo(() => computeTodoStats(todos), [todos]);
  const visibleTodos = useMemo(
    () =>
      getVisibleTodos(todos, {
        status: statusFilter,
        category: categoryFilter,
        query: searchQuery,
        sortBy,
      }),
    [todos, statusFilter, categoryFilter, searchQuery, sortBy]
  );

  const resetFilters = () => {
    setStatusFilter(FILTERS.ALL);
    setCategoryFilter("All");
    setSearchQuery("");
  };

  const handleConfirmClearAll = () => {
    clearAll();
    setConfirmClearOpen(false);
    setNotice("All tasks cleared.");
  };

  return (
    <div className="todo-workspace">
      <TodoStats stats={stats} />

      <TodoForm onAdd={addTodo} inputRef={taskInputRef} />

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={clearError}
            aria-label="Dismiss error"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="controls-section">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <FilterBar
          status={statusFilter}
          onStatusChange={setStatusFilter}
          category={categoryFilter}
          onCategoryChange={setCategoryFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
      </div>

      {visibleTodos.length === 0 ? (
        <EmptyState
          hasTodos={todos.length > 0}
          onResetFilters={resetFilters}
        />
      ) : (
        <ul className="todo-list" aria-label="Tasks">
          {visibleTodos.map((item) => (
            <TodoItem
              key={item.id}
              todo={item}
              onToggle={toggleTodo}
              onUpdate={updateTodo}
              onDelete={deleteTodo}
            />
          ))}
        </ul>
      )}

      <Footer
        totalCount={stats.total}
        activeCount={stats.active}
        completedCount={stats.completed}
        onToggleAll={toggleAll}
        onClearCompleted={clearCompleted}
        onRequestClearAll={() => setConfirmClearOpen(true)}
      />

      <ImportExportBar
        todos={todos}
        onImport={importTodos}
        onNotify={setNotice}
      />

      <p className="shortcuts-hint">
        Tip: Press <kbd>Ctrl</kbd>+<kbd>K</kbd> to focus task input, or
        double-click any task to edit.
      </p>

      <ConfirmDialog
        open={confirmClearOpen}
        title="Clear all tasks?"
        message={`This will permanently remove all ${stats.total} task(s).`}
        confirmLabel="Clear all"
        onConfirm={handleConfirmClearAll}
        onCancel={() => setConfirmClearOpen(false)}
      />

      <Toast
        message={lastDeleted ? `Deleted "${lastDeleted.todo.text}"` : notice}
        actionLabel={lastDeleted ? "Undo" : undefined}
        onAction={lastDeleted ? undoDelete : undefined}
        onDismiss={() => {
          if (lastDeleted) dismissUndo();
          if (notice) setNotice("");
        }}
      />
    </div>
  );
}

export default Todo;
