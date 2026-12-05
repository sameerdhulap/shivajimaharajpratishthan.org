// Work-in-progress gallery, styled as a film strip. Photos scroll sideways;
// each frame links to the full-size image. Add or reorder entries here.
const PHOTOS = [
  "/assets/progress/01.jpg",
  "/assets/progress/02.jpg",
  "/assets/progress/03.jpg",
  "/assets/progress/04.jpg",
  "/assets/progress/05.jpg",
  "/assets/progress/06.jpg",
  "/assets/progress/07.jpg",
  "/assets/progress/08.jpg",
  "/assets/progress/09.jpg",
];

export default function Filmstrip() {
  return (
    <div className="strip-section">
      <div className="strip-heading">
        <span className="diamond">◆</span> कामाची प्रगती · Work in progress{" "}
        <span className="diamond">◆</span>
      </div>
      <div className="filmstrip">
        <div className="filmstrip-track">
          {PHOTOS.map((src, i) => (
            <a
              key={src}
              className="frame"
              href={src}
              target="_blank"
              rel="noreferrer"
            >
              <img src={src} alt={`कामाची प्रगती — टप्पा ${i + 1}`} loading="lazy" />
            </a>
          ))}
        </div>
      </div>
      <div className="strip-note">← scroll to see all stages →</div>
    </div>
  );
}
