import React from "react";

function DaysBar({ forecast, activeDay, setActiveDay }) {

  const weekDays = ["Вс","Пн","Вт","Ср","Чт","Пт","Сб"];

  const today = new Date();
  const todayDay = weekDays[today.getDay()];

  return (
    <div className="days">

      <div
        className={`day ${activeDay === -1 ? "active" : ""}`}
        onClick={() => setActiveDay(-1)}
      >
        <div>{todayDay}</div>
        <div>Сегодня</div>
      </div>

      {forecast.map((day, index) => {

        const date = new Date();
        date.setDate(today.getDate() + index + 1);

        const frontDate =
          `${date.getDate()}.${(date.getMonth()+1)
            .toString()
            .padStart(2,'0')}`;

        let apiDate = "";

        if (day.date) {
          const api = new Date(day.date);
          apiDate =
            `${api.getDate()}.${(api.getMonth()+1)
              .toString()
              .padStart(2,'0')}`;
        }

        return (
          <div
            key={index}
            className={`day ${activeDay === index ? "active" : ""}`}
            onClick={() => setActiveDay(index)}
          >
            <div>{weekDays[date.getDay()]}</div>

            <div>{frontDate}</div>
          </div>
        );
      })}

    </div>
  );
}

export default DaysBar;