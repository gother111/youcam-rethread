import { useMemo, useState } from "react";
import { Chevron, Heart, Layers, Measure, Shirt, Tape, Texture, Walk } from "./components/Icons";
import { Modal } from "./components/Modal";
import { garmentById, garments, type GarmentId } from "./data/garments";
import { requestLiveTryOn } from "./lib/liveTryOn";
import "./styles.css";

type PreviewState = "idle" | "generating" | "ready" | "error";
type ModalName = "saved" | "sell" | "how" | null;

const liveMode = import.meta.env.VITE_YOUCAM_LIVE === "true";

export default function App() {
  const [selectedId, setSelectedId] = useState<GarmentId>("indigo");
  const [view, setView] = useState<"original" | "tryon">("original");
  const [previewState, setPreviewState] = useState<PreviewState>("idle");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<Set<GarmentId>>(() => new Set());
  const [modal, setModal] = useState<ModalName>(null);

  const selected = useMemo(() => garmentById(selectedId), [selectedId]);
  const shownImage = view === "tryon" && previewUrl ? previewUrl : "/assets/model-original.png";

  function chooseGarment(id: GarmentId) {
    setSelectedId(id);
    setView("original");
    setPreviewState("idle");
    setPreviewUrl(null);
    setError(null);
  }

  async function visualize() {
    setPreviewState("generating");
    setError(null);
    setView("original");
    try {
      const result = liveMode
        ? await requestLiveTryOn(selected.id)
        : await new Promise<string>((resolve) => window.setTimeout(() => resolve(selected.fixtureResult), 1_200));
      setPreviewUrl(result);
      setPreviewState("ready");
      setView("tryon");
    } catch (reason) {
      setPreviewState("error");
      setError(reason instanceof Error ? reason.message : "Preview failed safely");
    }
  }

  function toggleSaved() {
    setSaved((current) => {
      const next = new Set(current);
      if (next.has(selected.id)) next.delete(selected.id);
      else next.add(selected.id);
      return next;
    });
  }

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#try-on">ReThread</a>
        <nav aria-label="Primary navigation">
          <a className="active" href="#try-on">Try-on</a>
          <button type="button" onClick={() => setModal("saved")}>Saved looks</button>
          <button type="button" onClick={() => setModal("sell")}>Sell a garment</button>
        </nav>
        <button type="button" className="how-link" onClick={() => setModal("how")}>How it works</button>
      </header>

      <main>
        <section className="intro" aria-labelledby="page-title">
          <h1 id="page-title">Give one-of-one clothes a second chance.</h1>
          <p>See a pre-owned garment on you before it ships. Visual preview and fit facts, kept honestly separate.</p>
        </section>

        <section className="workspace" id="try-on" aria-label="Virtual try-on workspace">
          <aside className="catalog" aria-labelledby="catalog-title">
            <h2 id="catalog-title">Available pieces</h2>
            <div className="catalog-list">
              {garments.map((garment) => (
                <button
                  type="button"
                  key={garment.id}
                  className={`garment-row ${selected.id === garment.id ? "selected" : ""}`}
                  onClick={() => chooseGarment(garment.id)}
                  aria-pressed={selected.id === garment.id}
                >
                  <img src={garment.productImage} alt="" />
                  <span><strong>{garment.name}</strong><small>{garment.price}</small></span>
                  <Chevron />
                </button>
              ))}
            </div>
          </aside>

          <div className="preview-column">
            <div className="preview-frame">
              <div className="view-toggle" aria-label="Preview view">
                <button type="button" className={view === "original" ? "active" : ""} onClick={() => setView("original")}>Original</button>
                <button type="button" className={view === "tryon" ? "active" : ""} onClick={() => previewUrl && setView("tryon")} disabled={!previewUrl}>Virtual try-on</button>
              </div>
              <img src={shownImage} alt={view === "tryon" ? `Synthetic model previewing ${selected.name}` : "Synthetic model in an original plain outfit"} />
              {previewState === "generating" && (
                <div className="generating" role="status"><span className="spinner" /> Preparing the preview</div>
              )}
            </div>
            <div className={`preview-status ${previewState}`} aria-live="polite">
              <span className="status-dot" />
              {previewState === "ready" && (liveMode ? "YouCam preview returned" : "Fixture preview ready • live YouCam call not yet verified")}
              {previewState === "idle" && (liveMode ? "Live YouCam mode" : "Fixture mode • no API call or personal upload")}
              {previewState === "generating" && (liveMode ? "YouCam task running" : "Rehearsing the preview flow")}
              {previewState === "error" && (error ?? "Preview failed safely")}
              <button type="button" className="save-look" onClick={toggleSaved} aria-pressed={saved.has(selected.id)}>
                <Heart /> {saved.has(selected.id) ? "Saved" : "Save look"}
              </button>
            </div>
          </div>

          <aside className="facts" aria-labelledby="facts-title">
            <h2 id="facts-title">Fit facts</h2>
            <p className="seller-label">Seller measured</p>
            <dl>
              <div><dt>Chest</dt><dd>{selected.facts.chest}</dd></div>
              <div><dt>Length</dt><dd>{selected.facts.length}</dd></div>
              <div><dt>Condition</dt><dd>{selected.facts.condition}</dd></div>
              <div><dt>Material</dt><dd>{selected.facts.material}</dd></div>
              <div><dt>Return window</dt><dd>{selected.facts.returns}</dd></div>
            </dl>
            <button type="button" className="primary-action" onClick={visualize} disabled={previewState === "generating"}>
              {previewState === "generating" ? "Preparing preview…" : "Visualize this piece"}
            </button>
            <p className="honesty-note">The preview shows appearance, not exact physical fit.</p>
          </aside>
        </section>

        <section className="evidence-band" aria-label="Preview and measurement evidence">
          <div>
            <h2>What the preview helps with</h2>
            <ul>
              <li><Shirt /><span>Overall look and silhouette</span></li>
              <li><Texture /><span>Color, texture and material drape</span></li>
              <li><Layers /><span>How it styles with your wardrobe</span></li>
            </ul>
          </div>
          <div>
            <h2>What measurements decide</h2>
            <ul>
              <li><Tape /><span>Ease across chest and shoulders</span></li>
              <li><Measure /><span>Length and coverage</span></li>
              <li><Walk /><span>Mobility and range of movement</span></li>
            </ul>
          </div>
        </section>
      </main>

      {modal === "saved" && (
        <Modal title="Saved looks" onClose={() => setModal(null)}>
          {saved.size === 0 ? <p>No saved looks yet. Save a garment from the try-on workspace.</p> : (
            <ul className="saved-list">{[...saved].map((id) => <li key={id}>{garmentById(id).name} <span>{garmentById(id).price}</span></li>)}</ul>
          )}
        </Modal>
      )}
      {modal === "sell" && (
        <Modal title="Sell a garment" onClose={() => setModal(null)}>
          <p>Seller intake is outside this focused competition demo. ReThread currently demonstrates the buyer’s evidence-aware try-on flow.</p>
        </Modal>
      )}
      {modal === "how" && (
        <Modal title="How it works" onClose={() => setModal(null)}>
          <ol className="how-list"><li>Choose a one-of-one garment.</li><li>Generate a visual appearance preview.</li><li>Use seller measurements to decide physical fit.</li></ol>
          <p>Fixture mode uses only synthetic, project-owned images. A live deployment keeps the YouCam key server-side.</p>
        </Modal>
      )}
    </>
  );
}
