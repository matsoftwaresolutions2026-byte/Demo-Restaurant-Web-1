import { useState } from "react";

export default function MobileClubSection() {
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="mobile-club"
      className="w-full py-14 px-4"
      style={{ backgroundColor: "#272928" }}
      data-testid="section-mobile-club"
    >
      <div className="max-w-2xl mx-auto text-center">
        {/* Decorative heading style matching original */}
        <p
          className="text-xs uppercase tracking-widest mb-1"
          style={{
            fontFamily: "Oswald, sans-serif",
            color: "rgba(255,239,209,0.6)",
            letterSpacing: "0.35em",
          }}
        >
          Join our
        </p>
        <h2
          className="text-4xl md:text-5xl font-bold mb-6"
          style={{
            fontFamily: "Dancing Script, cursive",
            color: "#EFB530",
            letterSpacing: "0.02em",
          }}
          data-testid="text-mobile-club-heading"
        >
          mobile club
        </h2>

        <p
          className="text-sm mb-6 leading-relaxed"
          style={{ color: "rgba(255,239,209,0.8)" }}
          data-testid="text-mobile-club-description"
        >
          Text <strong style={{ color: "#EFB530" }}>LBBR</strong> to{" "}
          <strong style={{ color: "#EFB530" }}>70717</strong> or tap the button
          below to join our mobile club and get a free dessert at your next
          visit!
        </p>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 justify-center mb-4"
            data-testid="form-mobile-club"
          >
            <input
              type="tel"
              placeholder="Phone *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="px-4 py-2 text-sm flex-1"
              style={{
                backgroundColor: "#FFEFD1",
                color: "#272928",
                border: "none",
                fontFamily: "Lato, sans-serif",
                outline: "none",
              }}
              data-testid="input-mobile-club-phone"
            />
            <input
              type="text"
              placeholder="Date of Birth *"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
              className="px-4 py-2 text-sm flex-1"
              style={{
                backgroundColor: "#FFEFD1",
                color: "#272928",
                border: "none",
                fontFamily: "Lato, sans-serif",
                outline: "none",
              }}
              data-testid="input-mobile-club-dob"
            />
            <button
              type="submit"
              className="btn-primary px-6"
              data-testid="button-mobile-club-submit"
            >
              Tap to Join
            </button>
          </form>
        ) : (
          <div
            className="py-4 px-6 mb-4"
            style={{
              backgroundColor: "rgba(239,181,48,0.15)",
              border: "1px solid #EFB530",
            }}
            data-testid="text-mobile-club-success"
          >
            <p style={{ color: "#EFB530", fontFamily: "Oswald, sans-serif", letterSpacing: "0.1em" }}>
              Thanks for joining! Your free dessert awaits.
            </p>
          </div>
        )}

        <p
          className="text-xs mt-4"
          style={{ color: "rgba(255,239,209,0.45)", lineHeight: 1.6 }}
        >
          Standard message and data rates of your carrier may apply, you can
          expect recurring messages monthly. Text STOP to cancel or HELP for
          help at any time. Consent not required for purchase.
        </p>
      </div>
    </section>
  );
}
