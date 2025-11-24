import { useState, useEffect } from "react";
import { Suggestion } from "../models/Suggestion";

export function useSuggestions() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSuggestions = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/suggestions");
      const data = await response.json();

      if (data.success) {
        setSuggestions(data.data);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError("Erro ao carregar sugestões");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuggestions();
  }, []);

  return { suggestions, loading, error, refetch: fetchSuggestions };
}
