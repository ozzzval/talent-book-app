"use client";

import { LOCATIONS, SERVICE_TYPES, ServiceType } from "@/types";
import { Search } from "lucide-react";

interface SearchFiltersProps {
    onSearchChange: (term: string) => void;
    onTypeChange: (type: ServiceType | "") => void;
    onLocationChange: (location: string) => void;
}

export function SearchFilters({ onSearchChange, onTypeChange, onLocationChange }: SearchFiltersProps) {
    return (
        <div className="bg-card p-6 rounded-2xl shadow-lg border border-border/50 mb-10 backdrop-blur-sm bg-opacity-90">
            <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="flex-1 w-full relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5 group-focus-within:text-primary transition-colors" />
                    <input
                        type="text"
                        placeholder="¿Qué estás buscando? (Ej. Mariachi, Payaso...)"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background/50 focus:bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <select
                        className="px-4 py-3 rounded-xl border border-border bg-background/50 focus:bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 min-w-[160px] cursor-pointer hover:bg-background/80 transition-colors"
                        onChange={(e) => onTypeChange(e.target.value as ServiceType | "")}
                    >
                        <option value="">Todos los Servicios</option>
                        {SERVICE_TYPES.map(type => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>

                    <select
                        className="px-4 py-3 rounded-xl border border-border bg-background/50 focus:bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 min-w-[160px] cursor-pointer hover:bg-background/80 transition-colors"
                        onChange={(e) => onLocationChange(e.target.value)}
                    >
                        <option value="">Todo México</option>
                        {LOCATIONS.map(loc => (
                            <option key={loc} value={loc}>{loc}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
}
