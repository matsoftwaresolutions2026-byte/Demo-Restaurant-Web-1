import { useState } from "react";
import { X, Menu } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Reserve", href: "#reserve" },
    { label: "Order Online", href: "#newsletter" },
    { label: "Menus", href: "#menus" },
    { label: "Parties & Catering", href: "#parties" },
    { label: "Offers", href: "#offers" },
    { label: "Merch", href: "#merch" },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3"
        style={{ backgroundColor: "rgba(39,41,40,0.97)" }}
        data-testid="navbar"
      >
        <a href="#top" className="flex-shrink-0" data-testid="link-logo">
          <span
            className="text-xl md:text-2xl font-bold uppercase tracking-[0.18em]"
            style={{ fontFamily: "Oswald, sans-serif", color: "#FFEFD1" }}
          >
            Demo Website
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-6 list-none">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="nav-link"
                data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden text-white p-1"
          onClick={() => setMobileOpen(true)}
          data-testid="button-mobile-menu-open"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </nav>

      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div
        className={`mobile-menu ${mobileOpen ? "open" : ""}`}
        data-testid="mobile-menu"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <span
            className="text-lg font-bold uppercase tracking-[0.16em]"
            style={{ fontFamily: "Oswald, sans-serif", color: "#FFEFD1" }}
          >
            Demo Website
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            className="text-white p-1"
            data-testid="button-mobile-menu-close"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>
        <ul className="list-none px-6 py-4 space-y-4">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="nav-link text-base block py-1"
                onClick={() => setMobileOpen(false)}
                data-testid={`link-mobile-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
