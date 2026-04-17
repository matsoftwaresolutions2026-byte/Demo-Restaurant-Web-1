import { useState } from "react";

const instagramPosts = [
  {
    id: "post-1",
    imageUrl: "https://images.unsplash.com/photo-1567529684892-09290a1b2d05?w=400&q=80",
    caption: "Spring called, and we answered. Our new dishes are officially live! Meet the latest additions: Hokkaido Scallops, Pulpo a la Gallega, Hanger Steak, and more.",
  },
  {
    id: "post-2",
    imageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80",
    caption: "Friday lunch is coming. Mark your calendar for May 1, because Summer Fridays are almost here!",
  },
  {
    id: "post-3",
    imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
    caption: "How to Easter Brunch like a pro: grab your crew, grab a pitcher, and make it a day.",
  },
  {
    id: "post-4",
    imageUrl: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80",
    caption: "Spring, if you're listening… we're ready for ya.",
  },
  {
    id: "post-5",
    imageUrl: "https://images.unsplash.com/photo-1586816001966-79b736744398?w=400&q=80",
    caption: "There's no better way to spend a Sunday than surrounded by tapas, friends, and pitchers of Sangria.",
  },
  {
    id: "post-6",
    imageUrl: "https://images.unsplash.com/photo-1574966739987-65a8da43bd75?w=400&q=80",
    caption: "New week, new reasons to gather. Come find your table.",
  },
  {
    id: "post-7",
    imageUrl: "https://images.unsplash.com/photo-1515669097368-22e68427d265?w=400&q=80",
    caption: "Sangria weather starts now. The patio is calling.",
  },
  {
    id: "post-8",
    imageUrl: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80",
    caption: "Our Paella is the stuff of legend. Come taste it for yourself.",
  },
];

export default function InstagramSection() {
  const [visible, setVisible] = useState(8);
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section
      id="instagram"
      className="w-full"
      style={{ backgroundColor: "#1e2020" }}
      data-testid="section-instagram"
    >
      {/* Paella illustration */}
      <div className="flex justify-center pt-10 pb-2">
        <svg
          width="80"
          height="50"
          viewBox="0 0 160 100"
          style={{ opacity: 0.75 }}
          data-testid="img-paella-decoration"
        >
          <ellipse cx="80" cy="60" rx="70" ry="18" fill="#B8472B" />
          <ellipse cx="80" cy="54" rx="70" ry="18" fill="#9e3c23" />
          <ellipse cx="80" cy="48" rx="65" ry="16" fill="#c0522e" />
          <circle cx="60" cy="46" r="5" fill="#EFB530" />
          <circle cx="80" cy="42" r="5" fill="#EFB530" />
          <circle cx="100" cy="46" r="5" fill="#EFB530" />
          <line x1="10" y1="54" x2="10" y2="20" stroke="#FFEFD1" strokeWidth="3" strokeLinecap="round" />
          <line x1="150" y1="54" x2="150" y2="20" stroke="#FFEFD1" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>

      <div className="text-center px-4 pb-8">
        <h2
          className="text-3xl md:text-4xl font-bold mb-2"
          style={{
            fontFamily: "Oswald, sans-serif",
            color: "#FFEFD1",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
          }}
          data-testid="text-instagram-heading"
        >
          Follow Us on Instagram
        </h2>
        <div className="section-divider" />
      </div>

      {/* Instagram Grid */}
      <div className="instagram-grid" data-testid="grid-instagram">
        {instagramPosts.slice(0, visible).map((post) => (
          <a
            key={post.id}
            href="#instagram"
                        className="relative overflow-hidden block"
            style={{ paddingBottom: "100%" }}
            onMouseEnter={() => setHovered(post.id)}
            onMouseLeave={() => setHovered(null)}
            data-testid={`link-instagram-${post.id}`}
          >
            <img
              src={post.imageUrl}
              alt={post.caption}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
              style={{
                transform: hovered === post.id ? "scale(1.06)" : "scale(1)",
              }}
              data-testid={`img-instagram-${post.id}`}
            />
            {/* Hover overlay */}
            <div
              className="absolute inset-0 flex items-center justify-center p-4 transition-opacity duration-300"
              style={{
                backgroundColor: "rgba(184,71,43,0.82)",
                opacity: hovered === post.id ? 1 : 0,
              }}
            >
              <p
                className="text-center text-xs leading-relaxed"
                style={{ color: "#FFEFD1", fontFamily: "Lato, sans-serif" }}
              >
                {post.caption}
              </p>
            </div>
          </a>
        ))}
      </div>

      <div className="text-center py-8 px-4 flex flex-col sm:flex-row items-center justify-center gap-4">
        {visible < instagramPosts.length && (
          <button
            className="btn-outline text-xs"
            onClick={() => setVisible((v) => v + 4)}
            data-testid="button-instagram-load-more"
          >
            Load More
          </button>
        )}
        <a
          href="#instagram"
          className="btn-primary text-xs"
          data-testid="link-instagram-follow"
        >
          Follow on Instagram
        </a>
      </div>
    </section>
  );
}
