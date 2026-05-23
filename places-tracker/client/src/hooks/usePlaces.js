import { useState, useEffect, useCallback } from "react";
import * as api from "../api";

export function usePlaces() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    try {
      const data = await api.getPlaces();
      setPlaces(data.places);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addPlace = async (data) => {
    await api.createPlace(data);
    await refresh();
  };

  const updatePlace = async (id, data) => {
    await api.updatePlace(id, data);
    await refresh();
  };

  const deletePlace = async (id) => {
    await api.deletePlace(id);
    await refresh();
  };

  return { places, loading, error, addPlace, updatePlace, deletePlace };
}
