"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2, LogOut } from "lucide-react";

export default function Dashboard() {
    const router = useRouter();
    const [profiles, setProfiles] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);

    const [deleteId, setDeleteId] = useState<string | null>(null);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const res = await fetch("/api/me");
            const data = await res.json();

            if (!data.user || data.user.role !== 'admin') {
                router.push("/login"); // Or home
                return;
            }

            setIsAdmin(true);
            fetchProfiles();
        } catch (error) {
            console.error(error);
            router.push("/login");
        }
    };

    const fetchProfiles = async () => {
        try {
            const res = await fetch("/api/profiles");
            const data = await res.json();
            setProfiles(data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    const confirmDelete = async () => {
        if (!deleteId) return;

        try {
            const res = await fetch(`/api/profiles?id=${deleteId}`, {
                method: "DELETE",
            });

            if (res.ok) {
                alert("Perfil eliminado correctamente");
                fetchProfiles(); // Refresh list
            } else {
                const data = await res.json();
                alert("Error: " + (data.error || "No tienes permiso para eliminar este perfil"));
            }
        } catch (error) {
            console.error("Delete exception:", error);
            alert("Error de conexión al eliminar");
        } finally {
            setDeleteId(null); // Close modal
        }
    };

    const handleLogout = async () => {
        // Simple logout by redirecting, real logout would hit an API to clear cookie
        // For now, let's just go home.
        router.push("/");
    };

    if (loading || !isAdmin) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-muted/30 p-8 relative">
            <div className="max-w-5xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Panel de Administración</h1>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90"
                    >
                        <LogOut className="w-4 h-4" />
                        Cerrar Sesión
                    </button>
                </div>

                <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-muted">
                            <tr>
                                <th className="p-4 font-medium">Nombre</th>
                                <th className="p-4 font-medium">Servicio</th>
                                <th className="p-4 font-medium">Email</th>
                                <th className="p-4 font-medium text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {profiles.map((profile) => (
                                <tr key={profile._id} className="border-t border-border hover:bg-muted/50">
                                    <td className="p-4 font-medium">{profile.name}</td>
                                    <td className="p-4">{profile.serviceType}</td>
                                    <td className="p-4 text-muted-foreground">{profile.email || "N/A"}</td>
                                    <td className="p-4 text-right">
                                        <button
                                            onClick={() => setDeleteId(profile._id)}
                                            className="p-2 text-destructive hover:bg-destructive/10 rounded-full transition-colors"
                                            title="Eliminar Perfil"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {profiles.length === 0 && (
                        <div className="p-8 text-center text-muted-foreground">
                            No hay perfiles registrados.
                        </div>
                    )}
                </div>
            </div>

            {/* Custom Confirmation Modal */}
            {deleteId && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-card p-6 rounded-xl shadow-2xl max-w-sm w-full border border-border">
                        <h3 className="text-xl font-bold mb-2">¿Eliminar Perfil?</h3>
                        <p className="text-muted-foreground mb-6">
                            Esta acción no se puede deshacer. ¿Estás seguro de que quieres continuar?
                        </p>
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setDeleteId(null)}
                                className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90 transition-colors"
                            >
                                Sí, Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
