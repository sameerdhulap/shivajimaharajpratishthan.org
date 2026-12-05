// Letterhead header: left emblem (Shivaji Maharaj medallion), centred
// organisation name + location banner, right logo (hands emblem), and the
// gold rule beneath. The place name is marked notranslate so browser
// auto-translate leaves the proper noun as-is.
export default function Header() {
  return (
    <>
      <div className="lh-top">
        <div className="logo-wrap logo-left">
          <img
            src="/assets/emblem.jpg"
            alt="श्री. छत्रपती शिवाजी महाराज प्रतिष्ठान emblem"
          />
        </div>
        <div className="head-text">
          <h1 className="org-name">श्री. छत्रपती शिवाजी महाराज प्रतिष्ठान</h1>
          <div className="title-ornament">
            <span className="dot">◦</span>
            <span className="diamond">◆</span>
            <span className="dot">◦</span>
          </div>
          <div className="loc-pill notranslate" translate="no">
            धुळपवाडी - ओमळी ता. चिपळूण जि. रत्नागिरी
          </div>
        </div>
        <div className="logo-wrap logo-right">
          <img
            src="/assets/logo.jpg"
            alt="श्री. छत्रपती शिवाजी महाराज प्रतिष्ठान logo"
          />
        </div>
      </div>
      <div className="head-rule"></div>
    </>
  );
}
