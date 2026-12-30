import React, { useRef } from "react";

function ImportExportBar({ todos, onImport, onNotify }) {
  const fileInputRef = useRef(null);

  const handleExport = () => {
    const payload = JSON.stringify(todos, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `todos-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    if (onNotify) onNotify(`Exported ${todos.length} task(s) to JSON.`);
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const count = onImport(parsed);
        if (onNotify && count > 0) {
          onNotify(`Imported ${count} task(s).`);
        }
      } catch {
        if (onNotify) {
          onNotify("Could not read JSON file. Please check its format.");
        }
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  return (
    <div className="import-export-bar">
      <button
        type="button"
        className="btn btn-secondary btn-sm"
        onClick={handleExport}
        disabled={todos.length === 0}
      >
        Export JSON
      </button>

      <button
        type="button"
        className="btn btn-secondary btn-sm"
        onClick={() => fileInputRef.current?.click()}
      >
        Import JSON
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        className="sr-only"
        onChange={handleFileChange}
        aria-label="Import tasks from JSON file"
      />
    </div>
  );
}

export default ImportExportBar;
