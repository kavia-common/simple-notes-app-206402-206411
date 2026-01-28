import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * PUBLIC_INTERFACE
 * Note editor form used for creating and editing notes.
 */
export default function NoteEditor({
  mode,
  initialNote,
  onCancel,
  onSave,
  autoFocus = false,
}) {
  const [title, setTitle] = useState(initialNote?.title ?? "");
  const [content, setContent] = useState(initialNote?.content ?? "");
  const [touched, setTouched] = useState(false);

  const titleRef = useRef(null);

  useEffect(() => {
    setTitle(initialNote?.title ?? "");
    setContent(initialNote?.content ?? "");
    setTouched(false);
  }, [initialNote?.id]); // key off ID for stable resets

  useEffect(() => {
    if (autoFocus && titleRef.current) titleRef.current.focus();
  }, [autoFocus]);

  const titleTrimmed = useMemo(() => title.trim(), [title]);
  const contentTrimmed = useMemo(() => content.trim(), [content]);

  const canSave = titleTrimmed.length > 0 || contentTrimmed.length > 0;
  const showError = touched && !canSave;

  return (
    <form
      className="panel editor"
      onSubmit={(e) => {
        e.preventDefault();
        setTouched(true);
        if (!canSave) return;
        onSave({
          title: titleTrimmed,
          content: contentTrimmed,
        });
      }}
    >
      <div className="panelHeader">
        <div className="panelTitle">
          {mode === "edit" ? "Edit Note" : "New Note"}
        </div>
        <div className="panelHint">
          {mode === "edit"
            ? "Update your note, then save."
            : "Type something and hit Add."}
        </div>
      </div>

      <div className="formGrid">
        <div className="field">
          <label className="label" htmlFor="noteTitle">
            Title
          </label>
          <input
            id="noteTitle"
            ref={titleRef}
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Grocery list"
            maxLength={80}
            onBlur={() => setTouched(true)}
          />
        </div>

        <div className="field">
          <label className="label" htmlFor="noteContent">
            Note
          </label>
          <textarea
            id="noteContent"
            className="textarea"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your note…"
            rows={6}
            onBlur={() => setTouched(true)}
          />
        </div>

        {showError ? (
          <div className="inlineError" role="alert">
            Please enter a title or some note text.
          </div>
        ) : null}

        <div className="actionsRow">
          {mode === "edit" ? (
            <>
              <button className="btn btnPrimary" type="submit">
                Save
              </button>
              <button className="btn btnGhost" type="button" onClick={onCancel}>
                Cancel
              </button>
            </>
          ) : (
            <button className="btn btnPrimary" type="submit">
              Add Note
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
