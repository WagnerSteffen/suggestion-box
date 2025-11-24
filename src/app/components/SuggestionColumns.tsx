"use client";

import { Card } from "@/components/ui/card";
import { Calendar, Clock } from "lucide-react";
import { Suggestion } from "../models/Suggestion";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface SuggestionColumnsProps {
  suggestions: Suggestion[];
}

export default function SuggestionColumns({
  suggestions,
}: SuggestionColumnsProps) {
  const formatDate = (date: Date) => {
    return format(new Date(date), "dd/MM/yyyy", { locale: ptBR });
  };

  const formatTime = (date: Date) => {
    return format(new Date(date), "HH:mm", { locale: ptBR });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {suggestions.map((suggestion) => (
        <Card
          key={suggestion._id}
          className="p-5 hover:shadow-md transition-shadow border border-slate-200"
        >
          <div className="flex gap-4">
            <div className="flex-1">
              <p className="text-slate-800 mb-3 leading-relaxed whitespace-pre-wrap">
                {suggestion.message}
              </p>
            </div>
            <div className="flex flex-col items-end text-right space-y-2 min-w-[120px]">
              <span className="text-sm text-slate-600 flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {formatDate(suggestion.date)}
              </span>
              <span className="text-sm text-slate-600 flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {formatTime(suggestion.date)}
              </span>
              <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded text-slate-500">
                #{suggestion.ipHash.slice(0, 8)}
              </span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
