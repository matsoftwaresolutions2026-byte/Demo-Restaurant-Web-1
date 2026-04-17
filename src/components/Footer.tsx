export default function Footer() {
  return (
    <footer
      className="w-full py-10 px-4"
      style={{ backgroundColor: "#181a19", borderTop: "1px solid #2e3130" }}
      data-testid="footer"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div className="sm:col-span-1">
            <h3
              className="text-2xl font-bold mb-4 uppercase tracking-[0.18em]"
              style={{ fontFamily: "Oswald, sans-serif", color: "#FFEFD1" }}
            >
              Demo Website
            </h3>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "rgba(255,239,209,0.55)" }}
            >
              A polished demo landing page built for testing, learning, and deployment.
            </p>
          </div>

          <div>
            <h4
              className="text-sm font-bold mb-3"
              style={{
                fontFamily: "Oswald, sans-serif",
                color: "#EFB530",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
              }}
            >
              Explore
            </h4>
            <ul className="space-y-2 list-none">
              {[
                ["Reserve", "#reserve"],
                ["Menus", "#menus"],
                ["Events", "#events"],
                ["Parties & Catering", "#parties"],
                ["Newsletter", "#newsletter"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-xs transition-colors"
                    style={{ color: "rgba(255,239,209,0.6)" }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLElement).style.color = "#FFEFD1")
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLElement).style.color =
                        "rgba(255,239,209,0.6)")
                    }
                    data-testid={`link-footer-${label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="text-sm font-bold mb-3"
              style={{
                fontFamily: "Oswald, sans-serif",
                color: "#EFB530",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
              }}
            >
              Visit Us
            </h4>
            <address
              className="text-xs not-italic leading-relaxed"
              style={{ color: "rgba(255,239,209,0.6)" }}
              data-testid="text-footer-address"
            >
              123 Demo Street
              <br />
              Sample City, ST 00000
              <br />
              <br />
              <a
                href="tel:+10000000000"
                className="hover:underline"
                style={{ color: "rgba(255,239,209,0.6)" }}
                data-testid="link-footer-phone"
              >
                (000) 000-0000
              </a>
            </address>

            <div className="flex gap-3 mt-4">
              <a
                href="#instagram"
                className="text-xs uppercase tracking-widest transition-colors"
                style={{
                  fontFamily: "Oswald, sans-serif",
                  color: "rgba(255,239,209,0.55)",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "#EFB530")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color =
                    "rgba(255,239,209,0.55)")
                }
                data-testid="link-footer-instagram"
              >
                Gallery
              </a>
              <span style={{ color: "rgba(255,239,209,0.3)" }}>|</span>
              <a
                href="#footer"
                className="text-xs uppercase tracking-widest transition-colors"
                style={{
                  fontFamily: "Oswald, sans-serif",
                  color: "rgba(255,239,209,0.55)",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "#EFB530")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color =
                    "rgba(255,239,209,0.55)")
                }
                data-testid="link-footer-facebook"
              >
                Contact
              </a>
            </div>
          </div>
        </div>

        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2"
          style={{ borderTop: "1px solid #2e3130" }}
        >
          <p
            className="text-xs"
            style={{ color: "rgba(255,239,209,0.35)" }}
            data-testid="text-footer-copyright"
          >
            © 2026 Demo Website. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-xs hover:underline"
              style={{ color: "rgba(255,239,209,0.35)" }}
              data-testid="link-footer-privacy"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs hover:underline"
              style={{ color: "rgba(255,239,209,0.35)" }}
              data-testid="link-footer-terms"
            >
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
