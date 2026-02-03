import { useCallback, useState } from 'react';
import "./styles.css";

const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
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
  const [currYear, setCurrYear] = useState(
    today.getFullYear()
  )



  // TODO: Calculate daysInMonth & firstDayOfMonth

  const goToPreviousMonth = () => {
    // TODO

    if (currMonth - 1 < 0) {
      setCurrMonth(11)// Initialising the month to last year last month that is dec 
      setCurrYear((prev) => prev - 1);
    }
    else {
      setCurrMonth((curr) => curr - 1);
    }

  };

  const goToNextMonth = () => {
    // TODO
    if (currMonth + 1 > 11) {
      setCurrMonth(0)// Initialising the month to next year first month that is jan
      setCurrYear((prev) => prev + 1);
    }
    else {
      setCurrMonth((curr) => curr + 1);
    }
  };

  const openAddEventModal = () => {
    // TODO
    setShowModal((prev) => !prev)
  };

  const modalCleanUp = () => {
    setShowModal(false);
    setValidationError([]);
    setEventTitle("");
    setEventDate("");
  }
  const closeModal = () => {
    // TODO
    modalCleanUp();
  };

  const saveEvent = () => {

    if (eventTitle.length === 0) {
      setValidationError((prev) => [...prev, "Please enter event title"])
    }

    if (eventDate.length === 0) {
      {
        setValidationError((prev) => [...prev, "Please select event date"])
      }
    }

    if (eventDate.length > 0 && eventTitle.length > 0) {
      const key = eventDate;
      setEvents((prev) => ({
        ...prev,
        [key]: [...(prev?.[key] || []), {
          eventDate,
          eventTitle
        }]
      }))
      modalCleanUp();
    }

  };

  const deleteEvent = (eventId, day) => {
    // TODO
    const modifiedDay = day <= 9 ? `0${day}` : day
    const modifiedMonth = currMonth <= 8 ? `0${currMonth + 1}` : currMonth + 1;
    const key = currYear + "-" + (modifiedMonth) + "-" + modifiedDay;

    const temp = events[key]?.filter((_, id) => id != eventId);
    setEvents((prev) => ({
      ...prev,
      [key]: [...(temp || [])]
    }))
  };

  const isToday = (day) => {
    // TODO
    const key = currYear + "-" + currMonth + "-" + day;

    const currentDay = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`
    return key === currentDay;
  };

  const getEventsForDay = useCallback((day) => {
    // TODO
    const modifiedMonth = currMonth <= 8 ? `0${currMonth + 1}` : currMonth + 1;
    const modifiedDay = day <= 9 ? `0${day}` : day
    const key = currYear + "-" + modifiedMonth + "-" + modifiedDay;
    // The current month is different than the one we get in Date class
    //The day has a 0 before for the values in calender 
    if (events[key]) {
      return events[key];
    }
  }, [events,currMonth,currYear]);

  const renderCalendarDays = useCallback(() => {
    const days = [];

    const totalDays = new Date(currYear, currMonth + 1, 0).getDate();

    for (let day = 1; day <= totalDays; day++) {
      const date = new Date(currYear, currMonth, day);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      days.push({ day: dayName, date: day });
    }


    // Get index of the first day in weekDays
    const firstDayIndex = weekDays.indexOf(days[0].day);

    // Add empty slots before the first day
    // This not an optimal method as it involves using extra plcaeholders
    const emptySlots = Array.from({ length: firstDayIndex }, (_, i) => (
      <div key={`empty-${i}`} className="calendar-day empty"></div>
    ));

    // Optiomal Methed by using gridColumStart
    const result = days.map((day, i) => <div className={"calendar-day  " + (isToday(day.date) ? "today" : "")}

    >{day.date}
      {(getEventsForDay(day.date) || []).map((event, idx) => (
        <div className="event-item"><p data-testid="event-item" key={idx}>{event.eventTitle}</p>
          <button className="delete-btn"
            data-testid="delete-event-btn"
            onClick={() => deleteEvent(idx, day.date)}>X</button>
        </div>
      ))}
    </div>)


    // TODO
    return [...emptySlots, ...result];


  }, [currMonth, currYear, events]);

  return (
    <div className="calendar-app" data-testid="calendar-container">
      <div className="calendar-header">
        <button
          data-testid="prev-month-btn"
          className="nav-btn"
          onClick={goToPreviousMonth}
        >
          &lt;
        </button>
        <span data-testid="month-year-display">
          {monthNames[currMonth]} {currYear}
        </span>
        <button
          data-testid="next-month-btn"
          className="nav-btn"
          onClick={goToNextMonth}
        >
          &gt;
        </button>
      </div>

      <button
        data-testid="add-event-btn"
        className="add-event-btn"
        onClick={openAddEventModal}
      >
        + Add Event
      </button>

      <div className="calendar-grid">
        <div className="weekdays">
          {weekDays.map((d) => (
            <div key={d} className="weekday">
              {d}
            </div>
          ))}
        </div>

        <div className="days-grid">
          {renderCalendarDays()}
        </div>

      </div>

      {showModal && (
        <div className="modal-overlay">
          <section className="modal">
            <div className="modal-header">
              <p>Add Event</p>
              <button className='close-btn' onClick={closeModal}>X</button>
            </div>
            <div className="form-group modal-body" data-testid="event-modal">
              {validationError && (
                validationError?.map((error) => (<div
                  className='error-message'
                  data-testid="validation-error">{error}</div>))
              )}
              <label>Event Title:</label>
              <input
                data-testid="event-title-input"
                value={eventTitle}
                onChange={(e) => setEventTitle(e.target.value)}
                placeholder="Event title"
              />
              <label>Event Date</label>
              <input
                type="date"
                data-testid="event-date-input"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
              />
            </div>
            <div className="modal-footer">
              <button className='save-btn'
                data-testid="save-event-btn" onClick={saveEvent}>
                Save Event
              </button>
              <button className="cancel-btn" data-testid="close-modal-btn" onClick={closeModal}>
                Cancel
              </button></div>
          </section>
        </div>
      )}
    </div>
  );
};

export default CalendarApp;
