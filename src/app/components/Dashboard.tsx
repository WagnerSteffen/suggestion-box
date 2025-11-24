"use client";

import { useState } from "react";
import { useSuggestions } from "../hooks/useSuggestions";
import DashboardHeader from "./DashboardHeader";
import SuggestionList from "./SuggestionList";
import SuggestionGrid from "./SuggestionGrid";
import SuggestionColumns from "./SuggestionColumns";
import { Loader2 } from "lucide-react";

type ViewMode = "list" | "grid" | "columns";

export default function Dashboard() {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const { suggestions, loading, error, refetch } = useSuggestions();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-purple-600 mx-auto mb-4" />
          <p className="text-slate-600">Carregando sugestões...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <p className="text-red-800 font-medium">Erro ao carregar sugestões</p>
          <p className="text-red-600 text-sm mt-2">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        <DashboardHeader
          totalSuggestions={suggestions.length}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onRefresh={refetch}
        />

        <div className="mt-6">
          {suggestions.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <p className="text-slate-400 text-lg">
                Nenhuma sugestão recebida ainda
              </p>
              <p className="text-slate-500 text-sm mt-2">
                As sugestões aparecerão aqui quando forem enviadas
              </p>
            </div>
          ) : (
            <>
              {viewMode === "list" && (
                <SuggestionList suggestions={suggestions} />
              )}
              {viewMode === "grid" && (
                <SuggestionGrid suggestions={suggestions} />
              )}
              {viewMode === "columns" && (
                <SuggestionColumns suggestions={suggestions} />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
