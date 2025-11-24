"use client";

import { Card } from "@/components/ui/card";
import { Calendar, Clock } from "lucide-react";
import { Suggestion } from "../models/Suggestion";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface SuggestionListProps {
  suggestions: Suggestion[];
}

export default function SuggestionList({ suggestions }: SuggestionListProps) {
  const formatDate = (date: Date) => {
    return format(new Date(date), "dd/MM/yyyy", { locale: ptBR });
  };

  const formatTime = (date: Date) => {
    return format(new Date(date), "HH:mm", { locale: ptBR });
  };

  return (
    <div className="space-y-3">
      {suggestions.map((suggestion) => (
        <Card
          key={suggestion._id}
          className="p-5 hover:shadow-md transition-shadow border border-slate-200"
        >
          <p className="text-slate-800 mb-3 leading-relaxed whitespace-pre-wrap">
            {suggestion.message}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {formatDate(suggestion.date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {formatTime(suggestion.date)}
            </span>
            <span className="ml-auto font-mono text-xs bg-slate-100 px-2 py-1 rounded">
              #{suggestion.ipHash.slice(0, 8)}
            </span>
          </div>
        </Card>
      ))}
    </div>
  );
}
