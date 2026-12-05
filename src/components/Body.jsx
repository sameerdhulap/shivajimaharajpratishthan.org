import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import Filmstrip from "./Filmstrip.jsx";

// Donation appeal for the सभागृह repair: title, photo, message, progress,
// a UPI "Donate" button + scannable QR, and the work-in-progress film strip.
const UPI_ID = "9067615771@ibl";
const PAYEE = "Shri Chhatrapati Shivaji Maharaj Pratishthan";
// Keep the UPI note ASCII — many UPI apps render non-ASCII (Devanagari)
// notes as raw hex bytes. The on-page QR caption stays in Marathi.
const NOTE = "Donation - Sabhagruha";
const UPI_LINK = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(
  PAYEE
)}&cu=INR&tn=${encodeURIComponent(NOTE)}`;

export default function Body() {
  const [copied, setCopied] = useState(false);

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable — the ID is shown in full, so people can copy it manually
    }
  };

  return (
    <section className="appeal" aria-label="सभागृह दुरुस्ती देणगी आवाहन">
      <h2 className="appeal-title">
        श्री छत्रपती शिवाजी महाराज सभागृहाच्या दुरुस्ती
      </h2>
      <div className="title-ornament">
        <span className="dot">◦</span>
        <span className="diamond">◆</span>
        <span className="dot">◦</span>
      </div>

      <div className="appeal-grid">
        <figure className="appeal-photo">
          <img src="/assets/sabhagruha.jpg" alt="श्री छत्रपती शिवाजी महाराज सभागृह" />
          <figcaption>श्री छत्रपती शिवाजी महाराज सभागृह</figcaption>
        </figure>
        <div className="appeal-body">
          <p className="appeal-lead">
            श्री छत्रपती सभागृह हे आपल्या गावाच्या एकतेचे, अस्मितेचे आणि पुढच्या
            पिढ्यांसाठीच्या योगदानाचे प्रतीक आहे. चला, एकत्र राहून, पारदर्शकता आणि
            विश्वास जपत हे काम पूर्ण करूया.
          </p>
          <div className="progress-head">
            <span className="started">Work has started</span>
            <span className="pct">80% finished</span>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={80}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Repair progress"
          >
            <div className="progress-fill" style={{ width: "80%" }}>
              <span>80%</span>
            </div>
          </div>
          <p className="appeal-cta-text">
            Support this by making a generous donation.
          </p>
        </div>
      </div>

      <div className="donate-area">
        <a className="donate-btn" href={UPI_LINK}>
          🙏 देणगी द्या · Donate via UPI
        </a>
        <div className="upi-row">
          <div className="qr">
            <QRCodeSVG value={UPI_LINK} size={160} level="M" marginSize={2} />
            <span className="qr-caption">देणगी · सभागृह</span>
          </div>
          <div className="upi-meta">
            <span className="upi-label">UPI ID</span>
            <button
              type="button"
              className="upi-id"
              onClick={copyId}
              aria-label="Copy UPI ID"
            >
              <span>{UPI_ID}</span>
              <i className="copy-ic">{copied ? "✓ Copied" : "Copy"}</i>
            </button>
            <span className="upi-hint">
              Scan with any UPI app — GPay, PhonePe, Paytm, BHIM.
            </span>
          </div>
        </div>
      </div>

      <Filmstrip />
    </section>
  );
}
