import DonorBanner from "../components/DonorBanner.jsx";
import Header from "../components/Header.jsx";
import Body from "../components/Body.jsx";
import Footer from "../components/Footer.jsx";

// Home page: a scrolling donor ticker on top, then the letterhead sheet —
// Header (branding), the sabhagruha donation appeal as the body, and Footer
// (contact) at the bottom.
export default function Home() {
  return (
    <>
      <DonorBanner />
      <div className="stage">
        <div className="sheet" aria-label="श्री. छत्रपती शिवाजी महाराज प्रतिष्ठान">
          <Header />

          <div className="body-area">
            <Body />
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
}
