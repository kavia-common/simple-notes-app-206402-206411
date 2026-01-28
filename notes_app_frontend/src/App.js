import React, { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import NoteEditor from "./components/NoteEditor";
import NotesList from "./components/NotesList";
import SearchBar from "./components/SearchBar";
import { loadNotes, saveNotes } from "./utils/storage";
import { createId } from "./utils/id";

/**
 * PUBLIC_INTERFACE
 * Main application component for the retro-themed Notes app.
 * - Create notes
 * - Edit notes
 * - Delete notes
 * - Persist to localStorage
 */
function App() {
  const [theme, setTheme] = useState("retro"); // single theme, but keep toggle pattern for extensibility
  const [notes, setNotes] = useState(() => loadNotes());
  const [activeId, setActiveId] = useState(() => (loadNotes()[0]?.id ?? null));
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState(null);

  const didInitRef = useRef(false);

  // Apply theme attribute (kept from template, but now "retro" only).
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Persist notes on changes.
  useEffect(() => {
    // Avoid double-load quirks: we load initial state in initializers already.
    if (!didInitRef.current) {
      didInitRef.current = true;
      return;
    }
    saveNotes(notes);
  }, [notes]);

  // Keep activeId valid when notes list changes (e.g., delete).
  useEffect(() => {
    if (!notes.length) {
      setActiveId(null);
      setEditingId(null);
      return;
    }
    const exists = activeId && notes.some((n) => n.id === activeId);
    if (!exists) setActiveId(notes[0].id);
  }, [notes, activeId]);

  const activeNote = useMemo(
    () => notes.find((n) => n.id === activeId) ?? null,
    [notes, activeId]
  );

  const editingNote = useMemo(
    () => notes.find((n) => n.id === editingId) ?? null,
    [notes, editingId]
  );

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter((n) => {
      const hay = `${n.title}\n${n.content}`.toLowerCase();
      return hay.includes(q);
    });
  }, [notes, query]);

  const sortedFilteredNotes = useMemo(() => {
    // Sort by updatedAt desc for quick recent access.
    return [...filteredNotes].sort((a, b) => b.updatedAt - a.updatedAt);
  }, [filteredNotes]);

  // PUBLIC_INTERFACE
  const toggleTheme = () => {
    // Retro theme is the default; allow a "dark retro" mode for accessibility.
    setTheme((t) => (t === "retro" ? "retro-dark" : "retro"));
  };

  // PUBLIC_INTERFACE
  const addNote = ({ title, content }) => {
    const now = Date.now();
    const newNote = {
      id: createId(),
      title,
      content,
      createdAt: now,
      updatedAt: now,
    };
    setNotes((prev) => [newNote, ...prev]);
    setActiveId(newNote.id);
    setEditingId(newNote.id); // jump straight into edit for convenience
  };

  // PUBLIC_INTERFACE
  const startEdit = (id) => {
    setActiveId(id);
    setEditingId(id);
  };

  // PUBLIC_INTERFACE
  const saveEdit = ({ title, content }) => {
    if (!editingId) return;
    const now = Date.now();
    setNotes((prev) =>
      prev.map((n) =>
        n.id === editingId ? { ...n, title, content, updatedAt: now } : n
      )
    );
    setEditingId(null);
  };

  // PUBLIC_INTERFACE
  const deleteNote = (id) => {
    // eslint-disable-next-line no-alert
    const ok = window.confirm("Delete this note? This cannot be undone.");
    if (!ok) return;

    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const stats = useMemo(() => {
    const count = notes.length;
    const words = notes.reduce((acc, n) => {
      const w = `${n.title} ${n.content}`.trim().split(/\s+/).filter(Boolean);
      return acc + (w.length ? w.length : 0);
    }, 0);
    return { count, words };
  }, [notes]);

  return (
    <div className="App">
      <header className="topBar">
        <div className="brand">
          <div className="brandMark" aria-hidden="true">
            NOTE.EXE
          </div>
          <div className="brandText">
            <div className="brandTitle">Retro Notes</div>
            <div className="brandSub">
              {stats.count} note{stats.count === 1 ? "" : "s"} • {stats.words}{" "}
              word{stats.words === 1 ? "" : "s"}
            </div>
          </div>
        </div>

        <div className="topBarActions">
          <button
            className="btn btnGhost"
            onClick={toggleTheme}
            aria-label={`Switch to ${
              theme === "retro" ? "dark" : "light"
            } theme`}
            type="button"
          >
            {theme === "retro" ? "Dark Mode" : "Light Mode"}
          </button>
        </div>
      </header>

      <main className="layout">
        <section className="leftCol" aria-label="Notes list">
          <div className="panel listPanel">
            <div className="panelHeader rowBetween">
              <div>
                <div className="panelTitle">Your Notes</div>
                <div className="panelHint">
                  Click a note to open it. Use × to delete.
                </div>
              </div>
              <div className="kbdHint" title="Keyboard hint">
                Tip: Enter opens
              </div>
            </div>

            <SearchBar value={query} onChange={setQuery} />

            <NotesList
              notes={sortedFilteredNotes}
              activeId={activeId}
              onSelect={(id) => startEdit(id)}
              onDelete={deleteNote}
              emptyMessage={
                query.trim()
                  ? "No notes match your search."
                  : "Create your first note on the right."
              }
            />
          </div>
        </section>

        <section className="rightCol" aria-label="Editor">
          <div className="stack">
            <NoteEditor
              mode="create"
              onSave={addNote}
              autoFocus={true}
              initialNote={null}
              onCancel={() => {}}
            />

            <div className="panel viewer">
              <div className="panelHeader rowBetween">
                <div>
                  <div className="panelTitle">Selected</div>
                  <div className="panelHint">
                    {activeNote
                      ? "Review or edit your selected note."
                      : "Select a note from the list."}
                  </div>
                </div>

                <div className="viewerActions">
                  {activeNote ? (
                    <>
                      <button
                        className="btn btnSecondary"
                        type="button"
                        onClick={() => startEdit(activeNote.id)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btnDanger"
                        type="button"
                        onClick={() => deleteNote(activeNote.id)}
                      >
                        Delete
                      </button>
                    </>
                  ) : null}
                </div>
              </div>

              {!activeNote ? (
                <div className="emptyState" role="status" aria-live="polite">
                  <div className="emptyTitle">No note selected</div>
                  <div className="emptyHint">
                    Pick one from the list, or create a new one above.
                  </div>
                </div>
              ) : editingId && editingNote ? (
                <NoteEditor
                  mode="edit"
                  initialNote={editingNote}
                  onCancel={() => setEditingId(null)}
                  onSave={saveEdit}
                />
              ) : (
                <div className="noteView">
                  <h2 className="noteViewTitle">
                    {activeNote.title || "Untitled"}
                  </h2>
                  <div className="noteViewMeta">
                    Last updated{" "}
                    <time dateTime={new Date(activeNote.updatedAt).toISOString()}>
                      {new Date(activeNote.updatedAt).toLocaleString()}
                    </time>
                  </div>
                  <div className="noteViewBody">
                    {activeNote.content ? (
                      activeNote.content.split("\n").map((line, idx) => (
                        <p key={idx}>{line || "\u00A0"}</p>
                      ))
                    ) : (
                      <p className="muted">This note is empty.</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footerInner">
          <span className="muted">
            Saved locally in your browser (localStorage).
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
