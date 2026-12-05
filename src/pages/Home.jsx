import Header from "../components/Header.jsx";
import Body from "../components/Body.jsx";
import Footer from "../components/Footer.jsx";

// Home page: the letterhead sheet — Header (branding) on top, the sabhagruha
// donation appeal as the body, and Footer (contact) at the bottom.
export default function Home() {
  return (
    <div className="stage">
      <div className="sheet" aria-label="श्री. छत्रपती शिवाजी महाराज प्रतिष्ठान">
        <Header />

        <div className="body-area">
          <Body />
        </div>

        <Footer />
      </div>
    </div>
  );
}
