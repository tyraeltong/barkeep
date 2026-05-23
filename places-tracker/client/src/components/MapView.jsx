import React, { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import CategoryBadge from "./CategoryBadge";
import "../styles/MapView.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function BoundsController({ places }) {
  const map = useMap();
  useEffect(() => {
    const pinned = places.filter((p) => p.lat && p.lng);
    if (pinned.length === 0) return;
    const bounds = pinned.map((p) => [p.lat, p.lng]);
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
  }, [places, map]);
  return null;
}

function SelectedController({ places, selected }) {
  const map = useMap();
  useEffect(() => {
    if (!selected) return;
    const place = places.find((p) => p.id === selected);
    if (place?.lat && place?.lng) {
      map.setView([place.lat, place.lng], Math.max(map.getZoom(), 14), { animate: true });
    }
  }, [selected, places, map]);
  return null;
}

export default function MapView({ places, selected, onSelect, onEdit, onDelete }) {
  const markerRefs = useRef(new Map());

  useEffect(() => {
    if (!selected) return;
    const ref = markerRefs.current.get(selected);
    if (ref) ref.openPopup();
  }, [selected]);

  const pinned = places.filter((p) => p.lat && p.lng);

  return (
    <div className="map-container">
      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <BoundsController places={places} />
        <SelectedController places={places} selected={selected} />
        {pinned.map((place) => (
          <Marker
            key={place.id}
            position={[place.lat, place.lng]}
            ref={(ref) => {
              if (ref) markerRefs.current.set(place.id, ref);
              else markerRefs.current.delete(place.id);
            }}
            eventHandlers={{ click: () => onSelect(place.id) }}
          >
            <Popup>
              <div className="map-popup">
                <strong>{place.name}</strong>
                <div className="map-popup__meta">
                  <span>{place.date_visited}</span>
                  <CategoryBadge category={place.category} />
                </div>
                {place.address && <div className="map-popup__address">{place.address}</div>}
                {place.notes && <p className="map-popup__notes">{place.notes}</p>}
                <div className="map-popup__actions">
                  <button className="btn btn--small btn--ghost" onClick={() => onEdit(place)}>
                    Edit
                  </button>
                  <button
                    className="btn btn--small btn--danger"
                    onClick={() => onDelete(place.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      {pinned.length === 0 && places.length > 0 && (
        <div className="map-no-pins">
          {places.length} place{places.length > 1 ? "s" : ""} saved — addresses couldn't be located on the map
        </div>
      )}
    </div>
  );
}
