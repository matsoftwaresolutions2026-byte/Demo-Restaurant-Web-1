export default function HeroSection() {
  return (
    <section
      className="relative w-full"
      style={{ height: "100vh", minHeight: "560px" }}
      data-testid="section-hero"
    >
      {/* Background image (using og-image as the hero) */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/og-image.jpg')",
          filter: "brightness(0.55)",
        }}
      />
      {/* Dark overlay gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(39,41,40,0.3) 0%, rgba(39,41,40,0.2) 50%, rgba(39,41,40,0.8) 100%)",
        }}
      />

      {/* Play/pause indicator (decorative) */}
      <div className="absolute top-1/2 right-4 transform -translate-y-1/2 z-10">
        <button
          className="text-white opacity-60 hover:opacity-90 transition-opacity bg-black/30 rounded-sm p-1"
          data-testid="button-hero-playpause"
          aria-label="Play or pause background video"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <div className="max-w-2xl">
          <p
            className="text-sm uppercase tracking-widest mb-3"
            style={{ color: "#EFB530", fontFamily: "Oswald, sans-serif" }}
          >
            River North, Chicago
          </p>
          <h1
            className="text-5xl md:text-7xl font-bold mb-4 leading-none"
            style={{
              fontFamily: "Oswald, sans-serif",
              color: "#FFEFD1",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
            data-testid="text-hero-headline"
          >
            Tapas, Pintxos<br />& Sangria!
          </h1>
          <p
            className="text-base md:text-lg mb-8 max-w-md mx-auto leading-relaxed"
            style={{ color: "rgba(255,239,209,0.85)" }}
          >
            A polished landing page demo with bold visuals, smooth navigation, and reusable sections for your next project.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#reserve" className="btn-primary" data-testid="link-hero-reserve">
              Make a Reservation
            </a>
            <a href="#menus" className="btn-outline" data-testid="link-hero-menus">
              View Menus
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
