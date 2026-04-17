export default function IntroSection() {
  return (
    <section
      id="about"
      className="w-full py-16 px-4"
      style={{ backgroundColor: "#272928" }}
      data-testid="section-intro"
    >
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Bull illustration */}
        <div className="flex-shrink-0 flex justify-center md:justify-start">
          <img
            src="/favicon.png"
            alt="Demo illustration"
            className="w-48 md:w-64"
            style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.6))" }}
            data-testid="img-bull"
          />
        </div>

        {/* Text content */}
        <div className="flex-1 text-center md:text-left">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4 leading-tight"
            style={{
              fontFamily: "Oswald, sans-serif",
              color: "#FFEFD1",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
            data-testid="text-intro-heading"
          >
            Tapas, Pintxos<br />& Sangria!
          </h2>

          <p
            className="text-base leading-relaxed mb-6 max-w-lg"
            style={{ color: "rgba(255,239,209,0.8)" }}
            data-testid="text-intro-description"
          >
            Welcome to Demo Website, a customizable sample landing page built
            to showcase strong visuals, smooth navigation, and flexible content
            sections. Use it as a starting point for demos, practice projects,
            or your own branded deployment.
          </p>

          <a
            href="#menus"
            className="btn-primary"
            data-testid="link-intro-menus"
          >
            Menus
          </a>
        </div>

        {/* "Chicago's Original Tapas Bar" badge */}
        <div
          className="flex-shrink-0 text-center hidden lg:flex flex-col items-center"
          style={{ minWidth: "140px" }}
          data-testid="text-badge-since"
        >
          <p
            style={{
              fontFamily: "Oswald, sans-serif",
              color: "#FFEFD1",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              lineHeight: 1.4,
            }}
          >
            Chicago's<br />Original
          </p>
          <p
            style={{
              fontFamily: "Dancing Script, cursive",
              color: "#EFB530",
              fontSize: "2.6rem",
              lineHeight: 1.1,
              fontWeight: 700,
            }}
          >
            Tapas<br />Bar
          </p>
          <div
            style={{
              width: "1px",
              height: "28px",
              backgroundColor: "#FFEFD1",
              margin: "6px auto",
            }}
          />
          <p
            style={{
              fontFamily: "Oswald, sans-serif",
              color: "#FFEFD1",
              fontSize: "0.7rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            Since 1985
          </p>
        </div>
      </div>
    </section>
  );
}
