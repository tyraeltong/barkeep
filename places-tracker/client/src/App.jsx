import React, { useState } from "react";
import { usePlaces } from "./hooks/usePlaces";
import PlaceList from "./components/PlaceList";
import MapView from "./components/MapView";
import PlaceForm from "./components/PlaceForm";

export default function App() {
  const { places, loading, error, addPlace, updatePlace, deletePlace } = usePlaces();
  const [selected, setSelected] = useState(null);
  const [formMode, setFormMode] = useState(null);
  const [editTarget, setEditTarget] = useState(null);

  const openAdd = () => {
    setEditTarget(null);
    setFormMode("add");
  };

  const openEdit = (place) => {
    setEditTarget(place);
    setFormMode("edit");
  };

  const closeForm = () => {
    setFormMode(null);
    setEditTarget(null);
  };

  const handleSubmit = async (data) => {
    if (formMode === "add") {
      await addPlace(data);
    } else {
      await updatePlace(editTarget.id, data);
    }
    closeForm();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this place?")) return;
    await deletePlace(id);
    if (selected === id) setSelected(null);
  };

  if (loading) {
    return <div className="app-loading">Loading…</div>;
  }

  if (error) {
    return <div className="app-error">Failed to load places: {error}</div>;
  }

  return (
    <div className="app">
      <PlaceList
        places={places}
        selected={selected}
        onSelect={setSelected}
        onAdd={openAdd}
        onEdit={openEdit}
        onDelete={handleDelete}
      />
      <MapView
        places={places}
        selected={selected}
        onSelect={setSelected}
        onEdit={openEdit}
        onDelete={handleDelete}
      />
      {formMode && (
        <PlaceForm
          mode={formMode}
          initial={editTarget}
          onSubmit={handleSubmit}
          onClose={closeForm}
        />
      )}
    </div>
  );
}
