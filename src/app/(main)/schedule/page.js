"use client";
import { useEffect, useState } from "react";
import styles from "./page.module.css";
import ShowPlanets from "./ShowPlanets";
import Buttons from "./days";

const day0 = [
  { id: 1, time: "01:00", event: "Opening Ceremony", type: "moon" },
  { id: 2, time: "21:00", event: "Stargazing Session", type: "moon" },
  { id: 3, time: "05:00", event: "Lift-off", type: "sun" },
];

const day1 = [
  { id: 1, time: "06:00", event: "Sunrise", type: "sun" },
  { id: 2, time: "08:50", event: "Data Analytics", type: "sun" },
  { id: 3, time: "11:00", event: "Lift-off", type: "sun" },
  { id: 4, time: "11:30", event: "Space-quiz", type: "sun" },
  { id: 5, time: "03:30", event: "Eggstravaganza", type: "moon" }
];

const day2 = [
  { id: 1, time: "07:00", event: "Pitch the cosmos", type: "sun" },
  { id: 2, time: "09:00", event: "Cosmomath", type:"sun"},
  { id: 3, time: "18:00", event: "Closing ceremony", type: "moon" },
];

export default function SchedulePage() {
  const [time, setTime] = useState("");
  const [dayChoice, setDayChoice] = useState(0);
  const [activeEvent, setActiveEvent] = useState(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });
      setTime(formatted);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setActiveEvent(null);
  }, [dayChoice]);

  const selectedDay =
    dayChoice === 0 ? day0 :
    dayChoice === 1 ? day1 :
    day2;

  return (
    <main className={styles.schedule}>
      <div className={styles.central}>
        <div className={styles.buttons}>
          <Buttons day={0} setDayChoice={setDayChoice} />
          <Buttons day={1} setDayChoice={setDayChoice} />
          <Buttons day={2} setDayChoice={setDayChoice} />
        </div>
        
        <div className={styles.overlay}></div>
        <div className={styles.orbitCircle}></div>
        <img src="/earth.png" alt="Earth" className={styles.earth} />
        
        <div className={styles.clock} suppressHydrationWarning>
          {time}
        </div>
        
        <ShowPlanets 
          eventData={selectedDay} 
          activeEvent={activeEvent}
          setActiveEvent={setActiveEvent}
        />
      </div>

      {/* RIGHT SIDEBAR */}
      <div className={styles.right}>
        <h1>Today's Events</h1>
        
        {activeEvent ? (
          <div className={styles.focusedEventCard}>
            <h3>Active Event Details</h3>
            <h2>{activeEvent.event}</h2>
            <p>Time Scheduled: {activeEvent.time}</p>
            <button className={styles.more}>View more</button>
          </div>
        ) : (
          <p className={styles.placeholderText}>Click an orbital asset to see info details.</p>
        )}

        <hr className={styles.divider} />

        <ul className={styles.eventList}>
          {selectedDay.map((event) => {
            const isTargeted = activeEvent?.id === event.id;
            return (
              <li 
                key={event.id} 
                onClick={() => setActiveEvent(event)}
                className={`${styles.eventListItem} ${isTargeted ? styles.activeListItem : ""}`}
              >
                <span>{event.event}</span>
                <strong>{event.time} {event.type==="moon"? <span>pm</span>:<span>am</span>}</strong>
                
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}