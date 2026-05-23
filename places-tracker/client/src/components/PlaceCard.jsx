import React from "react";
import CategoryBadge from "./CategoryBadge";
import "../styles/PlaceCard.css";

export default function PlaceCard({ place, selected, onSelect, onEdit, onDelete }) {
  return (
    <div
      className={`place-card${selected ? " place-card--selected" : ""}`}
      onClick={() => onSelect(place.id)}
    >
      <div className="place-card__header">
        <span className="place-card__name">{place.name}</span>
        <CategoryBadge category={place.category} />
      </div>
      <div className="place-card__meta">
        <span className="place-card__date">{place.date_visited}</span>
        {place.address && (
          <span className="place-card__address">{place.address}</span>
        )}
      </div>
      {place.notes && <p className="place-card__notes">{place.notes}</p>}
      <div className="place-card__actions">
        <button
          className="btn btn--small btn--ghost"
          onClick={(e) => { e.stopPropagation(); onEdit(place); }}
        >
          Edit
        </button>
        <button
          className="btn btn--small btn--danger"
          onClick={(e) => { e.stopPropagation(); onDelete(place.id); }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
