// Scrolling donor ticker shown at the top of the home page.
//
// The list is configurable without a code change: set the GitHub repository
// variable DONORS (Settings → Secrets and variables → Actions → Variables).
// The deploy workflow passes it to the build as VITE_DONORS, which Vite inlines
// here. One donor per line, "Name | Amount" (the amount is optional). The
// amount is shown exactly as written, so include the ₹ symbol if you want it:
//
//   श्री. समीर सीताराम धुलप | ₹ २००००
//   श्री. प्रतिक शि. वाघरे | ₹ ५०००
//
// Setting DONORS to an empty value hides the banner entirely — that is the
// off switch. The fallback list below is used only when the variable is not
// defined at all (local dev, or before it has ever been configured).
const DEFAULT_DONORS = `श्री. चंद्रकांत के. मांडवकर | ₹ ५०००
कै. केशव ता. मांडवकर यांच्या स्मरणार्थ श्री. चंद्रकांत के. मांडवकर यांजकडून | ₹ ५१५१
श्री. समिर स. मांडवकर | ₹ १००००
कै. मालती मा. शिंके यांच्या स्मरणार्थ श्री. रविंद्र मा. शिंके यांजकडून | ₹ ५०००
श्री. समीर सीताराम धुलप | ₹ २००००
श्री. प्रतिक शि. वाघरे | ₹ ५०००`;

function parseDonors(raw) {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const i = line.lastIndexOf("|");
      return i === -1
        ? { name: line, amount: "" }
        : { name: line.slice(0, i).trim(), amount: line.slice(i + 1).trim() };
    });
}

export default function DonorBanner() {
  // Distinguish "not configured" (undefined → use fallback) from "configured
  // empty" ("" → hide): an empty variable yields no donors, so nothing renders.
  const configured = import.meta.env.VITE_DONORS;
  const raw = configured === undefined ? DEFAULT_DONORS : configured;
  const donors = parseDonors(raw);
  if (!donors.length) return null;

  // The track holds two identical copies of the list; the marquee animation
  // translates it by -50% for a seamless, gapless loop.
  const run = (keyPrefix) =>
    donors.map((d, i) => (
      <span className="donor-item" key={`${keyPrefix}-${i}`}>
        <span className="donor-name">{d.name}</span>
        {d.amount && <span className="donor-amt"> — {d.amount} मिळाले</span>}
        <span className="donor-thanks"> · धन्यवाद!</span>
        <span className="donor-sep" aria-hidden="true">
          ◆
        </span>
      </span>
    ));

  return (
    <div className="donor-banner" aria-label="देणगीदार · Donors">
      <span className="donor-banner-label">🙏 देणगीदार</span>
      <div className="donor-viewport">
        <div className="donor-track">
          {run("a")}
          {run("b")}
        </div>
      </div>
    </div>
  );
}
