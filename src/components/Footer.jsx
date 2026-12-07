// Letterhead footer: a top rule, a small ornament, and the contact line
// (address, phone, email, website). The address proper noun is marked
// notranslate for consistent rendering under browser auto-translate.
export default function Footer() {
  return (
    <div className="lh-foot">
      <div className="foot-top-rule"></div>
      <div className="foot-ornament">
        <span className="diamond">◆</span>
      </div>
      <div className="foot-contact">
        पत्ता :{" "}
        <span className="notranslate" translate="no">
          धुळपवाडी - ओमळी, ता. चिपळूण, जि. रत्नागिरी
        </span>
        <span className="sep">|</span> संपर्क : +91 98673 07669
        <span className="sep">|</span> ई-मेल : contact.shivajimaharajpratishthan@gmail.com
        <span className="sep">|</span> वेबसाइट : www.shivajimaharajpratishthan.org
      </div>
    </div>
  );
}
