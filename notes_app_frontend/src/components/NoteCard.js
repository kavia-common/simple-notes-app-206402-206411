import React from "react";

/**
 * PUBLIC_INTERFACE
 * Single note display card with actions.
 */
export default function NoteCard({ note, isActive, onSelect, onDelete }) {
  const updated = new Date(note.updatedAt);

  return (
    <article
      className={`noteCard ${isActive ? "active" : ""}`}
      onClick={() => onSelect(note.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(note.id);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Open note ${note.title || "Untitled"}`}
    >
      <div className="noteCardTop">
        <div className="noteTitle">{note.title || "Untitled"}</div>
        <button
          className="iconBtn"
          type="button"
          aria-label="Delete note"
          title="Delete"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(note.id);
          }}
        >
          ×
        </button>
      </div>

      <div className="noteSnippet">
        {note.content ? note.content : <span className="muted">No content</span>}
      </div>

      <div className="noteMeta">
        Updated{" "}
        <time dateTime={updated.toISOString()}>
          {updated.toLocaleString()}
        </time>
      </div>
    </article>
  );
}
