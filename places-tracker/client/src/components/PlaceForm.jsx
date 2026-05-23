import React, { useState, useEffect } from "react";
import CategoryBadge from "./CategoryBadge";
import "../styles/PlaceForm.css";

const CATEGORIES = ["restaurant", "park", "museum", "bar", "cafe", "shop", "landmark", "other"];

const EMPTY = {
  name: "",
  date_visited: "",
  address: "",
  category: "other",
  notes: "",
};

export default function PlaceForm({ mode, initial, onSubmit, onClose }) {
  const [fields, setFields] = useState(EMPTY);
  const [geocodeResult, setGeocodeResult] = useState(null);
  const [geocoding, setGeocoding] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initial) {
      setFields({
        name: initial.name || "",
        date_visited: initial.date_visited || "",
        address: initial.address || "",
        category: initial.category || "other",
        notes: initial.notes || "",
      });
      if (initial.lat && initial.lng) {
        setGeocodeResult({ lat: initial.lat, lng: initial.lng });
      } else {
        setGeocodeResult(null);
      }
    } else {
      setFields(EMPTY);
      setGeocodeResult(null);
    }
  }, [initial]);

  useEffect(() => {
    const addr = fields.address;
    if (!addr || addr.length < 5) return;
    if (initial && initial.address === addr && initial.lat) return;

    const timer = setTimeout(async () => {
      setGeocoding(true);
      try {
        const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(addr)}&format=json&limit=1`;
        const res = await fetch(url, {
          headers: { "Accept-Language": "en", "User-Agent": "places-tracker" },
        });
        const data = await res.json();
        if (data.length > 0) {
          setGeocodeResult({ lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) });
        } else {
          setGeocodeResult(null);
        }
      } catch {
        setGeocodeResult(null);
      } finally {
        setGeocoding(false);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [fields.address]);

  const set = (key) => (e) => setFields((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit({
        ...fields,
        lat: geocodeResult?.lat ?? null,
        lng: geocodeResult?.lng ?? null,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2>{mode === "add" ? "Add a Place" : "Edit Place"}</h2>
          <button className="modal__close" onClick={onClose}>✕</button>
        </div>
        <form className="place-form" onSubmit={handleSubmit}>
          <label>
            Place name *
            <input
              type="text"
              value={fields.name}
              onChange={set("name")}
              placeholder="e.g. Eiffel Tower"
              required
            />
          </label>

          <label>
            Date visited *
            <input
              type="date"
              value={fields.date_visited}
              onChange={set("date_visited")}
              required
            />
          </label>

          <label>
            Address / location *
            <input
              type="text"
              value={fields.address}
              onChange={set("address")}
              placeholder="e.g. Paris, France"
              required
            />
            {geocoding && <span className="geocode-status geocode-status--loading">Locating…</span>}
            {!geocoding && geocodeResult && (
              <span className="geocode-status geocode-status--ok">
                ✓ Pinned at {geocodeResult.lat.toFixed(4)}, {geocodeResult.lng.toFixed(4)}
              </span>
            )}
            {!geocoding && fields.address.length >= 5 && !geocodeResult && (
              <span className="geocode-status geocode-status--warn">
                ⚠ Could not locate — place will be saved without a map pin
              </span>
            )}
          </label>

          <label>
            Category *
            <div className="category-select">
              <select value={fields.category} onChange={set("category")} required>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <CategoryBadge category={fields.category} />
            </div>
          </label>

          <label>
            Notes
            <textarea
              value={fields.notes}
              onChange={set("notes")}
              rows={3}
              placeholder="What did you think?"
            />
          </label>

          <div className="modal__footer">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary" disabled={submitting}>
              {submitting ? "Saving…" : mode === "add" ? "Add Place" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
