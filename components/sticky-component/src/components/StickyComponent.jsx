import React, { useRef, useState } from 'react';
import { Plus, X } from "lucide-react";
import "./styles.css";

const pastelColors = [
  "#F8BBD0", // Pastel Pink
  "#B3E5FC", // Baby Blue
  "#C8E6C9", // Mint Green
];


function StickyNote() {

  const [dragId, setDragId] = useState(null);
  const [notes, setNotes] = useState([]);
  const noteContainer = useRef(null);


  const addNote = () => {
    const pastelIndex = (notes.length % pastelColors.length);

    const newNote = {
      id: Date.now(),
      text: "",
      color: pastelColors[pastelIndex]
    };

    setNotes((prev) => [...prev, newNote]);
  }

  const setTextValue = (id, text) => {
    setNotes((prev) => prev.map((val) => {
      if (val.id === id) {
        return {
          ...val,
          text
        }
      }
      return val;
    })
    )

    // moving the updated element to the 1st list
    const container = noteContainer.current;
    const currentFirstNote = container.querySelector(".note");
    const currentUpdateElement = container.querySelector(`[data-id="${id}"`);
    if (currentFirstNote != currentUpdateElement) {
      container.insertBefore(currentUpdateElement, currentFirstNote);
    }
  }

  const onDragStart = (id) => {
    setDragId(id);
  };

  const onDragEnd = () => {
    setDragId(null);
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((val) => val.id != id));
  }

  const getClosestElement = (container, y) => {
   // We are only retuning the elemnet property from the object 

   // This fn helps to find the closes note before which we have to append the 
   // current dragging sticky note 

    const allDragabbleElements = [
      ...container.querySelectorAll(".note")
    ].filter((val) => val.dataset.id != String(dragId));
    console.log(allDragabbleElements);
    return allDragabbleElements.reduce((closest, curr) => {

      const noteBorderRect = curr.getBoundingClientRect();
      const offset = y - (noteBorderRect.top + noteBorderRect.height / 2);

      // The browser left top coner is (0,0) coordinates
      // if the offset < 0 means it found the next immediate postioned element
      // to place the current dragged value 

      // Here y gives the current vertical coordinate
      // Sum of (noteBorderRect.top + noteBorderRect.height / 2) gives the total height of the current note
      // So if the value becomes less than zero it means it has found a element below the required drop position

      //closest.offSet < offset This ensures only the immediate next note element is taken into consideration
      if (offset < 0 && closest.offSet < offset) {
        return {
          offSet: offset, element: curr
        }
      }
      return closest;
    }, {
      offSet: Number.NEGATIVE_INFINITY
    }).element;

  }

  const handleOnDragOver = (e) => {
    // Important for dragover to work 
    // Without this the browser will disable the drop event 
    e.preventDefault();
    const container = noteContainer.current;
    const afterElement = getClosestElement(container, e.clientY);
    const draggingElement = container.querySelector(`[data-id="${dragId}"]`)

    if (!afterElement) {
      container.appendChild(draggingElement);
    }
    else {
      container.insertBefore(draggingElement, afterElement);
    }
  }

  return (
    <div className="container">
      <div
        className="note-container"
        onDragOver={handleOnDragOver}
        ref={noteContainer}
        data-testid="sticky-notes-container"
      >
        {notes.map((note) =>
          <div
            className={`note ` +
              (dragId === note.id ? "dragging" : '')}
            key={note.id}
            draggable="true"
            data-id={note.id}
            onDragStart={() => onDragStart(note.id)}
            onDragEnd={onDragEnd}
            style={{
              "backgroundColor": note.color
            }}
            data-testid="sticky-note"
          >
            <button className="close-btn"
              data-testid="close-button"
              onClick={() => deleteNote(note.id)}>
              <X className="icon-close" data-testid="icon-close" />
            </button>
            <textarea
              data-testid="note-textarea"
              placeholder="Enter Text"
              value={note.text}
              onChange={(e) => setTextValue(note.id, e.target.value)}
              className="note-textarea" />
          </div>)}
      </div>
      <button onClick={addNote}
        data-testid="add-note-button"
        className="add-note-btn">
        <Plus className="icon-add" data-testid="icon-add" />
      </button>
    </div >
  );
}

export default StickyNote;
