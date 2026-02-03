import React, { useRef, useState, useCallback } from 'react';
import { Plus, X } from "lucide-react";
import "./styles.css";

const pastelColors = ["#F8BBD0", "#B3E5FC", "#C8E6C9"]; // Pastel Pink, Baby Blue, Mint Green

function StickyNote() {
  const [notes, setNotes] = useState([]);
  const [dragId, setDragId] = useState(null);
  const noteContainer = useRef(null);

  // Add new note
  const addNote = useCallback(() => {
    const newNote = {
      id: Date.now(),
      text: "",
      color: pastelColors[notes.length % pastelColors.length],
    };
    setNotes((prev) => [newNote, ...prev]); // Add new note to top directly
  }, [notes.length]);

  // Update note text
  const setTextValue = useCallback((id, text) => {
    setNotes((prev) => {
      return prev.map((note) => (note.id === id ? { ...note, text } : note));
    });
  }, []);

  // Delete note
  const deleteNote = useCallback((id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }, []);

  // Drag functions
  const onDragStart = useCallback((id) => setDragId(id), []);
  const onDragEnd = useCallback(() => setDragId(null), []);

  const getClosestElement = useCallback((container, y) => {
    const draggableNotes = [...container.querySelectorAll(".note")]
      .filter((el) => el.dataset.id !== String(dragId));

    return draggableNotes.reduce(
      (closest, curr) => {
        const rect = curr.getBoundingClientRect();
        const offset = y - rect.top - rect.height / 2;
        if (offset < 0 && offset > closest.offset) {
          return { offset, element: curr };
        }
        return closest;
      },
      { offset: Number.NEGATIVE_INFINITY, element: null }
    ).element;
  }, [dragId]);

  const handleOnDragOver = useCallback(
    (e) => {
      e.preventDefault(); // Important for dragover to work
      const container = noteContainer.current;
      if (!container) return;

      const draggingElement = container.querySelector(`[data-id="${dragId}"]`);
      const afterElement = getClosestElement(container, e.clientY);

      if (!draggingElement) return;
      if (!afterElement) container.appendChild(draggingElement);
      else container.insertBefore(draggingElement, afterElement);
    },
    [dragId, getClosestElement]
  );

  return (
    <div className="container">
      <div
        className="note-container"
        onDragOver={handleOnDragOver}
        ref={noteContainer}
        data-testid="sticky-notes-container"
      >
        {notes.map((note) => (
          <div
            key={note.id}
            className={`note ${dragId === note.id ? "dragging" : ""}`}
            draggable
            data-id={note.id}
            onDragStart={() => onDragStart(note.id)}
            onDragEnd={onDragEnd}
            style={{ backgroundColor: note.color }}
            data-testid="sticky-note"
          >
            <button
              className="close-btn"
              onClick={() => deleteNote(note.id)}
              data-testid="close-button"
            >
              <X className="icon-close" data-testid="icon-close" />
            </button>
            <textarea
              value={note.text}
              onChange={(e) => setTextValue(note.id, e.target.value)}
              placeholder="Enter Text"
              className="note-textarea"
              data-testid="note-textarea"
            />
          </div>
        ))}
      </div>

      <button
        onClick={addNote}
        className="add-note-btn"
        data-testid="add-note-button"
      >
        <Plus className="icon-add" data-testid="icon-add" />
      </button>
    </div>
  );
}

export default StickyNote;
