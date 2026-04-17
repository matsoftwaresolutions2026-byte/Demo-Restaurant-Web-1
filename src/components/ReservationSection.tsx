import { useState } from "react";

export default function ReservationSection() {
  const today = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const [time, setTime] = useState("7:00 PM");
  const [guests, setGuests] = useState("2 people");

  const timeSlots = [
    "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
    "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
    "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
    "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
    "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM",
    "9:00 PM", "9:30 PM", "10:00 PM", "10:30 PM",
  ];

  const guestOptions = Array.from({ length: 20 }, (_, i) =>
    i === 0 ? "1 person" : `${i + 1} people`
  );

  return (
    <section
      id="reserve"
      className="w-full py-14 px-4"
      style={{ backgroundColor: "#1e2020" }}
      data-testid="section-reservation"
    >
      <div className="max-w-xl mx-auto text-center">
        <h2
          className="text-3xl md:text-4xl font-bold mb-2"
          style={{
            fontFamily: "Oswald, sans-serif",
            color: "#FFEFD1",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
          }}
          data-testid="text-reservation-heading"
        >
          Make a Reservation
        </h2>
        <div className="section-divider mb-6" />

        <div className="flex flex-col sm:flex-row items-center gap-3 justify-center mb-4">
          {/* Date (static display) */}
          <div
            className="flex items-center gap-2 px-4 py-2 text-sm"
            style={{
              backgroundColor: "#FFEFD1",
              color: "#272928",
              fontFamily: "Lato, sans-serif",
              minWidth: "160px",
            }}
            data-testid="text-reservation-date"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>{today}</span>
          </div>

          {/* Time select */}
          <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="reserve-select"
            data-testid="select-reservation-time"
          >
            {timeSlots.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          {/* Guests select */}
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="reserve-select"
            data-testid="select-reservation-guests"
          >
            {guestOptions.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <a
          href="#newsletter"
          className="btn-primary w-full sm:w-auto px-12 py-3 text-sm tracking-widest inline-block"
          data-testid="button-reservation-submit"
        >
          Reserve
        </a>

        {/* Order Online link */}
        <div className="mt-8">
          <a
            href="#newsletter"
            className="btn-outline inline-flex flex-col items-center leading-tight px-8 py-3"
            data-testid="link-order-online"
          >
            <span style={{ fontSize: "0.7rem", letterSpacing: "0.2em" }}>ORDER</span>
            <span style={{ fontSize: "0.7rem", letterSpacing: "0.2em" }}>ONLINE</span>
          </a>
        </div>
      </div>
    </section>
  );
}
