"use client";

import { LogOut } from "lucide-react";

export default function ClientLogoutButton() {
    const handleLogout = async () => {
        await fetch('/api/logout', { method: 'POST' });
        window.location.reload();
    };

    return (
        <button
            onClick={handleLogout}
            className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/80 transition-colors flex items-center gap-2"
        >
            <LogOut className="w-4 h-4" />
            Cerrar Sesión (Ver como visitante)
        </button>
    );
}
