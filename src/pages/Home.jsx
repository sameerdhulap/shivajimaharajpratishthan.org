import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

// Home page: the full-screen letterhead sheet composed from the Header and
// Footer components, with the date field and a blank writing area between
// them. Add future page content inside .body-area.
export default function Home() {
  return (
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
  );
}
