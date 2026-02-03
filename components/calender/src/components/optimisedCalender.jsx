import { useCallback, useMemo, useState } from "react";
import "./styles.css";

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const CalendarApp = () => {
  const today = new Date();
  const [events, setEvents] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [validationError, setValidationError] = useState([]);
  const [currMonth, setCurrMonth] = useState(today.getMonth());
  const [currYear, setCurrYear] = useState(today.getFullYear());

  /** ─────────────────────────────────────────────
   * 🔧 Utility: Format date consistently
   * ─────────────────────────────────────────────*/
  const formatDateKey = useCallback((year, month, day) => {
    const mm = String(month + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    return `${year}-${mm}-${dd}`;
  }, []);

  /** ─────────────────────────────────────────────
   * 📆 Calendar Controls
   * ─────────────────────────────────────────────*/
  const goToPreviousMonth = () => {
    setCurrMonth((prev) => {
      if (prev === 0) {
        setCurrYear((y) => y - 1);
        return 11;
      }
      return prev - 1;
    })
  };

  const goToNextMonth = () => {
    setCurrMonth((prev) => {
      if (prev === 11) {
        setCurrYear((y) => y + 1);
        return 0;
      }
      return prev + 1;
    });
  };

  /** ─────────────────────────────────────────────
   * 🧹 Modal Helpers
   * ─────────────────────────────────────────────*/
  const modalCleanUp = useCallback(() => {
    setShowModal(false);
    setValidationError([]);
    setEventTitle("");
    setEventDate("");
  }, []);

  const openAddEventModal = () => setShowModal(true);
  const closeModal = modalCleanUp;

  /** ─────────────────────────────────────────────
   * 💾 Event Operations
   * ─────────────────────────────────────────────*/
  const saveEvent = () => {
    const errors = [];
    if (!eventTitle.trim()) errors.push("Please enter event title");
    if (!eventDate) errors.push("Please select event date");

    if (errors.length > 0) {
      setValidationError(errors);
      return;
    }

    setEvents((prev) => ({
      ...prev,
      [eventDate]: [...(prev[eventDate] || []), { eventTitle, eventDate }],
    }));

    modalCleanUp();
  };

  const deleteEvent = useCallback((eventId, day) => {
    const key = formatDateKey(currYear, currMonth, day);
    setEvents((prev) => ({
      ...prev,
      [key]: prev[key]?.filter((_, id) => id !== eventId) || [],
    }));
  }, [currYear, currMonth, formatDateKey]);

  const isToday = useCallback(
    (day) => formatDateKey(currYear, currMonth, day) === formatDateKey(today.getFullYear(), today.getMonth(), today.getDate()),
    [currMonth, currYear, today, formatDateKey]
  );

  const getEventsForDay = useCallback(
    (day) => events[formatDateKey(currYear, currMonth, day)] || [],
    [events, currMonth, currYear, formatDateKey]
  );

  /** ─────────────────────────────────────────────
   * 🗓️ Calendar Days Rendering
   * ─────────────────────────────────────────────*/
  const calendarDays = useMemo(() => {
    const totalDays = new Date(currYear, currMonth + 1, 0).getDate();
    const firstDayOfWeek = new Date(currYear, currMonth, 1).getDay();

    const emptySlots = Array.from({ length: firstDayOfWeek }, (_, i) => (
      <div key={`empty-${i}`} className="calendar-day empty" />
    ));

    const days = Array.from({ length: totalDays }, (_, i) => {
      const day = i + 1;
      return (
        <div
          key={day}
          className={`calendar-day ${isToday(day) ? "today" : ""}`}
        >
          <div className="day-number">{day}</div>
          {getEventsForDay(day).map((event, idx) => (
            <div key={idx} className="event-item">
              <p>{event.eventTitle}</p>
              <button
                className="delete-btn"
                onClick={() => deleteEvent(idx, day)}
              >
                X
              </button>
            </div>
          ))}
        </div>
      );
    });

    return [...emptySlots, ...days];
  }, [currMonth, currYear, isToday, getEventsForDay, deleteEvent]);

  /** ─────────────────────────────────────────────
   * 🖼️ Render UI
   * ─────────────────────────────────────────────*/
  return (
    <div className="calendar-app">
      <div className="calendar-header">
        <button className="nav-btn" onClick={goToPreviousMonth}>&lt;</button>
        <span>{monthNames[currMonth]} {currYear}</span>
        <button className="nav-btn" onClick={goToNextMonth}>&gt;</button>
      </div>

      <button className="add-event-btn" onClick={openAddEventModal}>
        + Add Event
      </button>

      <div className="calendar-grid">
        <div className="weekdays">
          {weekDays.map((day) => (
            <div key={day} className="weekday">{day}</div>
          ))}
        </div>
        <div className="days-grid">{calendarDays}</div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <section className="modal">
            <div className="modal-header">
              <p>Add Event</p>
              <button className="close-btn" onClick={closeModal}>X</button>
            </div>

            <div className="form-group modal-body">
              {validationError.map((err, i) => (
                <div key={i} className="error-message">{err}</div>
              ))}

              <label>Event Title:</label>
              <input
                value={eventTitle}
                onChange={(e) => setEventTitle(e.target.value)}
                placeholder="Event title"
              />

              <label>Event Date:</label>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
              />
            </div>

            <div className="modal-footer">
              <button className="save-btn" onClick={saveEvent}>Save Event</button>
              <button className="cancel-btn" onClick={closeModal}>Cancel</button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default CalendarApp;
