"use client";

import { Button } from "@/components/ui/button";
import { List, Grid, Columns, RefreshCw } from "lucide-react";
import Link from "next/link";

type ViewMode = "list" | "grid" | "columns";

interface DashboardHeaderProps {
  totalSuggestions: number;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onRefresh: () => void;
}

export default function DashboardHeader({
  totalSuggestions,
  viewMode,
  onViewModeChange,
  onRefresh,
}: DashboardHeaderProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-slate-600 mt-1">
            {totalSuggestions}{" "}
            {totalSuggestions === 1
              ? "sugestão recebida"
              : "sugestões recebidas"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={onRefresh}
            className="hover:bg-slate-100"
          >
            <RefreshCw className="w-4 h-4" />
          </Button>

          <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="icon"
              onClick={() => onViewModeChange("list")}
              className={viewMode === "list" ? "bg-white shadow" : ""}
              title="Visualização em lista"
            >
              <List className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "columns" ? "default" : "ghost"}
              size="icon"
              onClick={() => onViewModeChange("columns")}
              className={viewMode === "columns" ? "bg-white shadow" : ""}
              title="Visualização em colunas"
            >
              <Columns className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="icon"
              onClick={() => onViewModeChange("grid")}
              className={viewMode === "grid" ? "bg-white shadow" : ""}
              title="Visualização em cards"
            >
              <Grid className="w-4 h-4" />
            </Button>
          </div>

          <Link href="/">
            <Button variant="outline">Enviar Sugestão</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
