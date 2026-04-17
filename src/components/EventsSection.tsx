export default function EventsSection() {
  const events = [
    {
      id: "mothers-day",
      title: "Mother's Day",
      image: "/og-image.jpg",
      description:
        "Celebrate special occasions with Demo Website and showcase featured promotions, seasonal offers, or announcements in this section.",
      link: "#events",
    },
    {
      id: "parties-catering",
      title: "Parties & Catering",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
      description:
        "Demo Website is designed as a stylish sample landing page with flexible sections for events, promotions, and highlights that you can customize for any brand.",
      link: "#parties",
    },
  ];

  return (
    <section
      id="events"
      className="w-full py-14 px-4"
      style={{ backgroundColor: "#272928" }}
      data-testid="section-events"
    >
      <div className="max-w-5xl mx-auto">
        {/* Octopus decoration */}
        <div className="flex justify-center mb-6">
          <svg
            width="60"
            height="60"
            viewBox="0 0 100 100"
            style={{ opacity: 0.7 }}
            data-testid="img-octopus-decoration"
          >
            <ellipse cx="50" cy="35" rx="22" ry="18" fill="#B8472B" />
            <circle cx="42" cy="30" r="4" fill="#FFEFD1" />
            <circle cx="58" cy="30" r="4" fill="#FFEFD1" />
            <circle cx="42" cy="30" r="2" fill="#272928" />
            <circle cx="58" cy="30" r="2" fill="#272928" />
            {[30, 40, 50, 60, 70].map((x, i) => (
              <path
                key={i}
                d={`M${x} 52 Q${x - 5 + i * 2} 70 ${x - 3 + i} 85`}
                stroke="#B8472B"
                strokeWidth="5"
                fill="none"
                strokeLinecap="round"
              />
            ))}
          </svg>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event) => (
            <article key={event.id} className="group" data-testid={`card-event-${event.id}`}>
              {/* Image */}
              <div className="overflow-hidden mb-4" style={{ height: "220px" }}>
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  data-testid={`img-event-${event.id}`}
                />
              </div>

              <h3
                className="text-2xl font-bold mb-3"
                style={{
                  fontFamily: "Oswald, sans-serif",
                  color: "#FFEFD1",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
                data-testid={`text-event-title-${event.id}`}
              >
                {event.title}
              </h3>

              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: "rgba(255,239,209,0.75)" }}
                data-testid={`text-event-description-${event.id}`}
              >
                {event.description}
              </p>

              <a
                href={event.link}
                className="btn-primary text-xs"
                data-testid={`link-event-readmore-${event.id}`}
              >
                Read More
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
