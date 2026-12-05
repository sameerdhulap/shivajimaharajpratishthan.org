import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

// Printable blank letterhead: Header, a date line, a blank writing area and
// Footer. Use the Print / Save PDF button to print or export an A4 PDF.
export default function Letterhead() {
  return (
    <>
      <div className="toolbar">
        <button type="button" onClick={() => window.print()}>
          🖨️ Print / Save PDF
        </button>
      </div>

      <div className="stage">
        <div
          className="sheet"
          role="img"
          aria-label="श्री. छत्रपती शिवाजी महाराज प्रतिष्ठान letterhead"
        >
          <Header />

          <div className="date-row">
            <span className="date-label">दिनांक :</span>
            <span className="date-line"></span>
          </div>

          <div className="body-area"></div>

          <Footer />
        </div>
      </div>
    </>
  );
}
