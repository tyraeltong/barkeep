const BASE = "/api/places";

const json = (res) => {
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  if (res.status === 204) return null;
  return res.json();
};

export const getPlaces = () => fetch(BASE).then(json);

export const createPlace = (body) =>
  fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).then(json);

export const updatePlace = (id, body) =>
  fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).then(json);

export const deletePlace = (id) =>
  fetch(`${BASE}/${id}`, { method: "DELETE" }).then(json);
