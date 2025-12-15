"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Loader2, Save, Trash2, ArrowLeft } from "lucide-react";
import { LOCATIONS, SERVICE_TYPES } from "@/types";

export default function EditProfilePage() {
    const router = useRouter();
    const params = useParams();
    const id = params.id as string;

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [formData, setFormData] = useState<any>({
        name: "",
        serviceType: "",
        location: "",
        description: "",
        price: "",
        imageUrl: "",
        phoneNumber: "",
        websiteUrl: "",
        videoUrl: "",
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            // Verify ownership first
            const authRes = await fetch("/api/me");
            const authData = await authRes.json();

            if (!authData.user || (authData.user.id !== id && authData.user.role !== 'admin')) {
                alert("No tienes permiso para editar este perfil");
                router.push("/");
                return;
            }

            const res = await fetch(`/api/profiles?search=&type=&location=`); // We need a get by ID endpoint or filter
            // Actually our GET /api/profiles returns all. We can filter client side or add ID support to GET.
            // Let's add ID support to GET /api/profiles/route.ts first or just filter here.
            // Since we don't have GET by ID in API yet (except for the page render), let's fetch all and find.
            // Wait, the page render uses direct DB access. The API currently returns all.
            // Let's update the API to support ?id=... for GET as well.

            // For now, let's assume we can get it.
            const allRes = await fetch("/api/profiles");
            const allData = await allRes.json();
            const profile = allData.find((p: any) => p._id === id);

            if (profile) {
                setFormData({
                    name: profile.name,
                    serviceType: profile.serviceType,
                    location: profile.location,
                    description: profile.description,
                    price: profile.price,
                    imageUrl: profile.imageUrl,
                    phoneNumber: profile.phoneNumber,
                    websiteUrl: profile.websiteUrl || "",
                    videoUrl: profile.videoUrl || "",
                });
            }
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        try {
            const res = await fetch(`/api/profiles?id=${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                alert("Perfil actualizado correctamente");
                router.push(`/profile/${id}`);
            } else {
                alert("Error al actualizar");
            }
        } catch (error) {
            console.error(error);
            alert("Error de conexión");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        setShowDeleteModal(true);
    };

    const confirmDelete = async () => {
        try {
            const res = await fetch(`/api/profiles?id=${id}`, {
                method: "DELETE",
            });

            if (res.ok) {
                alert("Tu perfil ha sido eliminado");
                window.location.href = "/";
            } else {
                alert("Error al eliminar");
            }
        } catch (error) {
            console.error(error);
            alert("Error de conexión");
        } finally {
            setShowDeleteModal(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-muted/30 py-12 px-4">
            <div className="max-w-3xl mx-auto bg-card p-8 rounded-2xl shadow-lg border border-border">
                <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-4">
                        <button onClick={() => router.back()} className="p-2 hover:bg-muted rounded-full">
                            <ArrowLeft className="w-6 h-6" />
                        </button>
                        <h1 className="text-2xl font-bold">Editar Perfil</h1>
                    </div>
                    <button
                        onClick={handleDelete}
                        className="flex items-center gap-2 px-4 py-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                    >
                        <Trash2 className="w-5 h-5" />
                        Eliminar Cuenta
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium mb-2">Nombre Artístico</label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Tipo de Servicio</label>
                            <select
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                                required
                            >
                                {SERVICE_TYPES.map(t => (
                                    <option key={t} value={t}>{t}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Ubicación</label>
                            <select
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                                required
                            >
                                {LOCATIONS.map(l => (
                                    <option key={l} value={l}>{l}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Precio Base ($MXN)</label>
                            <input
                                name="price"
                                type="number"
                                value={formData.price}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Teléfono / WhatsApp</label>
                            <input
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">URL de Imagen Principal</label>
                            <input
                                name="imageUrl"
                                value={formData.imageUrl}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Descripción</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={4}
                            className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium mb-2">Sitio Web (Opcional)</label>
                            <input
                                name="websiteUrl"
                                value={formData.websiteUrl}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Video URL (YouTube) (Opcional)</label>
                            <input
                                name="videoUrl"
                                value={formData.videoUrl}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                            />
                        </div>
                    </div>

                    <div className="pt-6 border-t border-border flex justify-end gap-4">
                        <button
                            type="button"
                            onClick={() => router.back()}
                            className="px-6 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={saving}
                            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-bold hover:bg-primary/90 transition-colors flex items-center gap-2"
                        >
                            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            Guardar Cambios
                        </button>
                    </div>
                </form>
            </div>

            {/* Custom Confirmation Modal */}
            {showDeleteModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-card p-6 rounded-xl shadow-2xl max-w-sm w-full border border-border">
                        <h3 className="text-xl font-bold mb-2">¿Eliminar Cuenta?</h3>
                        <p className="text-muted-foreground mb-6">
                            Esta acción eliminará permanentemente tu perfil. ¿Estás seguro?
                        </p>
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setShowDeleteModal(false)}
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
