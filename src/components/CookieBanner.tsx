import { useState } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="cookie-banner" data-testid="cookie-banner">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
        <p
          className="text-xs leading-relaxed flex-1"
          style={{ color: "rgba(255,239,209,0.8)" }}
          data-testid="text-cookie-message"
        >
          We use cookies to provide the best experience on our website. By
          continuing to use our site you agree to our updated{" "}
          <a
            href="#"
            className="underline"
            style={{ color: "#FFEFD1" }}
            data-testid="link-cookie-privacy"
          >
            Privacy Policy
          </a>{" "}
          and{" "}
          <a
            href="#"
            className="underline"
            style={{ color: "#FFEFD1" }}
            data-testid="link-cookie-terms"
          >
            Terms of Use
          </a>
          .
        </p>
        <div className="flex flex-wrap gap-2 flex-shrink-0">
          <button
            onClick={() => setVisible(false)}
            className="btn-outline text-xs px-5 py-2"
            data-testid="button-cookie-accept-all"
          >
            Accept All
          </button>
          <button
            onClick={() => setVisible(false)}
            className="btn-outline text-xs px-5 py-2"
            data-testid="button-cookie-only-necessary"
          >
            Only Necessary
          </button>
          <button
            className="btn-outline text-xs px-5 py-2"
            data-testid="button-cookie-customize"
          >
            Customize
          </button>
        </div>
      </div>
    </div>
  );
}
