import React from "react";
import NoteCard from "./NoteCard";

/**
 * PUBLIC_INTERFACE
 * List of notes.
 */
export default function NotesList({
  notes,
  activeId,
  onSelect,
  onDelete,
  emptyMessage,
}) {
  if (!notes.length) {
    return (
      <div className="emptyState" role="status" aria-live="polite">
        <div className="emptyTitle">Nothing here yet</div>
        <div className="emptyHint">{emptyMessage}</div>
      </div>
    );
  }

  return (
    <div className="notesList" role="list">
      {notes.map((n) => (
        <div key={n.id} role="listitem">
          <NoteCard
            note={n}
            isActive={n.id === activeId}
            onSelect={onSelect}
            onDelete={onDelete}
          />
        </div>
      ))}
    </div>
  );
}
