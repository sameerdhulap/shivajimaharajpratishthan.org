import Home from "./pages/Home.jsx";

export default function App() {
  return (
    <>
      <div className="toolbar">
        <button type="button" onClick={() => window.print()}>
          🖨️ Print / Save PDF
        </button>
      </div>
      <Home />
    </>
  );
}
