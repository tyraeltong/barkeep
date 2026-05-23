import React from "react";
import PlaceCard from "./PlaceCard";
import "../styles/PlaceList.css";

export default function PlaceList({ places, selected, onSelect, onAdd, onEdit, onDelete }) {
  return (
    <aside className="place-list">
      <div className="place-list__header">
        <h1 className="place-list__title">Places I've Been</h1>
        <button className="btn btn--primary" onClick={onAdd}>
          + Add Place
        </button>
      </div>
      <div className="place-list__count">
        {places.length} {places.length === 1 ? "place" : "places"} recorded
      </div>
      <div className="place-list__items">
        {places.length === 0 ? (
          <div className="place-list__empty">
            No places yet. Click <strong>+ Add Place</strong> to get started!
          </div>
        ) : (
          places.map((p) => (
            <PlaceCard
              key={p.id}
              place={p}
              selected={selected === p.id}
              onSelect={onSelect}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </aside>
  );
}
