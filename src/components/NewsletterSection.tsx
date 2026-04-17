import { useState } from "react";

export default function NewsletterSection() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    zip: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="newsletter"
      className="w-full py-14 px-4"
      style={{ backgroundColor: "#1e2020" }}
      data-testid="section-newsletter"
    >
      <div className="max-w-2xl mx-auto text-center">
        <p
          className="text-xs uppercase tracking-widest mb-1"
          style={{
            fontFamily: "Oswald, sans-serif",
            color: "rgba(255,239,209,0.6)",
            letterSpacing: "0.35em",
          }}
        >
          Get the
        </p>
        <h2
          className="text-4xl md:text-5xl font-bold mb-6"
          style={{
            fontFamily: "Dancing Script, cursive",
            color: "#EFB530",
            letterSpacing: "0.02em",
          }}
          data-testid="text-newsletter-heading"
        >
          e-news letter
        </h2>

        <p
          className="text-sm mb-8 leading-relaxed"
          style={{ color: "rgba(255,239,209,0.8)" }}
          data-testid="text-newsletter-description"
        >
          Stay up to date on new deals, seasonal menu changes, special events,
          and more.
        </p>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="space-y-3"
            data-testid="form-newsletter"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="First Name *"
                value={form.firstName}
                onChange={(e) =>
                  setForm((f) => ({ ...f, firstName: e.target.value }))
                }
                required
                className="px-4 py-2 text-sm w-full"
                style={{
                  backgroundColor: "#FFEFD1",
                  color: "#272928",
                  border: "none",
                  fontFamily: "Lato, sans-serif",
                  outline: "none",
                }}
                data-testid="input-newsletter-firstname"
              />
              <input
                type="text"
                placeholder="Last Name *"
                value={form.lastName}
                onChange={(e) =>
                  setForm((f) => ({ ...f, lastName: e.target.value }))
                }
                required
                className="px-4 py-2 text-sm w-full"
                style={{
                  backgroundColor: "#FFEFD1",
                  color: "#272928",
                  border: "none",
                  fontFamily: "Lato, sans-serif",
                  outline: "none",
                }}
                data-testid="input-newsletter-lastname"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="email"
                placeholder="Email *"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                required
                className="px-4 py-2 text-sm w-full"
                style={{
                  backgroundColor: "#FFEFD1",
                  color: "#272928",
                  border: "none",
                  fontFamily: "Lato, sans-serif",
                  outline: "none",
                }}
                data-testid="input-newsletter-email"
              />
              <input
                type="text"
                placeholder="Zip Code *"
                value={form.zip}
                onChange={(e) =>
                  setForm((f) => ({ ...f, zip: e.target.value }))
                }
                required
                className="px-4 py-2 text-sm w-full"
                style={{
                  backgroundColor: "#FFEFD1",
                  color: "#272928",
                  border: "none",
                  fontFamily: "Lato, sans-serif",
                  outline: "none",
                }}
                data-testid="input-newsletter-zip"
              />
            </div>
            <button
              type="submit"
              className="btn-primary px-12 py-3 w-full sm:w-auto mt-2"
              data-testid="button-newsletter-submit"
            >
              Subscribe
            </button>
          </form>
        ) : (
          <div
            className="py-4 px-6"
            style={{
              backgroundColor: "rgba(239,181,48,0.15)",
              border: "1px solid #EFB530",
            }}
            data-testid="text-newsletter-success"
          >
            <p
              style={{
                color: "#EFB530",
                fontFamily: "Oswald, sans-serif",
                letterSpacing: "0.1em",
              }}
            >
              You're on the list! Stay tuned for news and offers.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
