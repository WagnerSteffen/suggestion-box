"use client";

import { Card } from "@/components/ui/card";
import { Calendar, Clock } from "lucide-react";
import { Suggestion } from "../models/Suggestion";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface SuggestionGridProps {
  suggestions: Suggestion[];
}

export default function SuggestionGrid({ suggestions }: SuggestionGridProps) {
  const formatDate = (date: Date) => {
    return format(new Date(date), "dd/MM/yyyy", { locale: ptBR });
  };

  const formatTime = (date: Date) => {
    return format(new Date(date), "HH:mm", { locale: ptBR });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {suggestions.map((suggestion) => (
        <Card
          key={suggestion._id}
          className="p-5 hover:shadow-lg transition-all border border-slate-200 flex flex-col"
        >
          <p className="text-slate-800 mb-auto leading-relaxed flex-1 whitespace-pre-wrap">
            {suggestion.message}
          </p>
          <div className="mt-4 pt-4 border-t border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Calendar className="w-4 h-4" />
              {formatDate(suggestion.date)}
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Clock className="w-4 h-4" />
              {formatTime(suggestion.date)}
            </div>
            <div className="font-mono text-xs text-slate-400">
              #{suggestion.ipHash.slice(0, 8)}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
