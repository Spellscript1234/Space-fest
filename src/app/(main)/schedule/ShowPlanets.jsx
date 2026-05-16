"use client";
import style from "./style.module.css";

const ShowPlanets = ({ eventData, activeEvent, setActiveEvent }) => {
  const getCoordinates = (timeStr) => {
    const [hours, minutes] = timeStr.split(":").map(Number);
    const radius = 250;

    const adjustedHour = hours >= 12 ? hours - 12 : hours;
    const timeDecimal = adjustedHour + minutes / 60;

    const angle = timeDecimal * 30 - 90;
    const radians = (angle * Math.PI) / 180;

    const x = radius * Math.cos(radians);
    const y = radius * Math.sin(radians);

    return { x, y };
  };

  return (
    <>
      {eventData.map((event) => {
        const { x, y } = getCoordinates(event.time);
        const isActive = activeEvent?.id === event.id;

        return (
          <div
            key={event.id}
            // Combine default class with an active class when selected
            className={`${style.orbitItem} ${isActive ? style.activePlanet : ""}`}
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
            }}
            onClick={() => setActiveEvent(event)}
          >
            <div className={style.planet}>
              <span className={style.iconWrapper}>
                {event.type === "moon" ? (
                  <img
                    className={style.moon}
                    src="https://img.icons8.com/?size=100&id=81745&format=png&color=000000"
                    alt={event.event}
                  />
                ) : (
                  <img
                    className={style.icon}
                    src="https://img.icons8.com/?size=100&id=21106&format=png&color=000000"
                    alt={event.event}
                  />
                )}
              </span>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default ShowPlanets;