"use client";

import { SERVICE_TYPES, LOCATIONS } from "@/types";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";

export default function SignupPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [galleryInput, setGalleryInput] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        serviceType: "",
        location: "",
        description: "",
        imageUrl: "",
        price: "",
        email: "",
        password: "",
        websiteUrl: "",
        videoUrl: "",
        galleryImages: [] as string[],
        phoneNumber: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const addGalleryImage = () => {
        if (galleryInput && !formData.galleryImages.includes(galleryInput)) {
            setFormData({
                ...formData,
                galleryImages: [...formData.galleryImages, galleryInput]
            });
            setGalleryInput("");
        }
    };

    const removeGalleryImage = (index: number) => {
        const newGallery = [...formData.galleryImages];
        newGallery.splice(index, 1);
        setFormData({ ...formData, galleryImages: newGallery });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/profiles", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    price: Number(formData.price),
                    tags: ["Nuevo"],
                }),
            });

            const data = await res.json();

            if (res.ok) {
                alert("¡Perfil creado con éxito! Redirigiendo a tu perfil...");
                // Force hard navigation to ensure cookies are picked up and page loads fresh
                if (data.id || data._id) {
                    window.location.href = `/profile/${data.id || data._id}`;
                } else {
                    window.location.href = "/";
                }
            } else {
                alert(data.error || "Error al crear el perfil. Por favor verifica tus datos.");
            }
        } catch (error) {
            console.error(error);
            alert("Error de conexión");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-muted/30 px-4 py-10">
            <div className="w-full max-w-3xl bg-card p-8 rounded-2xl shadow-lg border border-border my-10">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold mb-2">Crea tu Perfil Profesional</h1>
                    <p className="text-muted-foreground">Completa tu información para aparecer en las búsquedas</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Info */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg border-b pb-2">Información Básica</h3>

                        <div>
                            <label className="block text-sm font-medium mb-1">Nombre Artístico / Banda</label>
                            <input
                                name="name"
                                required
                                onChange={handleChange}
                                type="text"
                                className="w-full px-4 py-2 rounded-lg border border-border bg-background outline-none focus:ring-2 focus:ring-primary/50"
                                placeholder="Ej. Mago Mysterio"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Tipo de Servicio</label>
                                <select
                                    name="serviceType"
                                    required
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg border border-border bg-background outline-none focus:ring-2 focus:ring-primary/50"
                                >
                                    <option value="">Selecciona una opción</option>
                                    {SERVICE_TYPES.map(type => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Ubicación (Estado)</label>
                                <select
                                    name="location"
                                    required
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg border border-border bg-background outline-none focus:ring-2 focus:ring-primary/50"
                                >
                                    <option value="">Selecciona una opción</option>
                                    {LOCATIONS.map(loc => (
                                        <option key={loc} value={loc}>{loc}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Descripción del Show</label>
                            <textarea
                                name="description"
                                required
                                onChange={handleChange}
                                rows={3}
                                className="w-full px-4 py-2 rounded-lg border border-border bg-background outline-none focus:ring-2 focus:ring-primary/50"
                                placeholder="Describe tu espectáculo, experiencia, etc."
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Precio por Hora ($MXN)</label>
                                <input
                                    name="price"
                                    required
                                    onChange={handleChange}
                                    type="number"
                                    className="w-full px-4 py-2 rounded-lg border border-border bg-background outline-none focus:ring-2 focus:ring-primary/50"
                                    placeholder="Ej. 1500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">WhatsApp (10 dígitos)</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2 text-muted-foreground">+52</span>
                                    <input
                                        name="phoneNumber"
                                        required
                                        onChange={handleChange}
                                        type="tel"
                                        className="w-full pl-12 px-4 py-2 rounded-lg border border-border bg-background outline-none focus:ring-2 focus:ring-primary/50"
                                        placeholder="5512345678"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Media & Links */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg border-b pb-2">Multimedia y Enlaces</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Foto de Perfil (URL)</label>
                                <input
                                    name="imageUrl"
                                    required
                                    onChange={handleChange}
                                    type="url"
                                    className="w-full px-4 py-2 rounded-lg border border-border bg-background outline-none focus:ring-2 focus:ring-primary/50"
                                    placeholder="https://..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Sitio Web (Opcional)</label>
                                <input
                                    name="websiteUrl"
                                    onChange={handleChange}
                                    type="url"
                                    className="w-full px-4 py-2 rounded-lg border border-border bg-background outline-none focus:ring-2 focus:ring-primary/50"
                                    placeholder="https://mibanda.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Video de YouTube (URL Opcional)</label>
                            <input
                                name="videoUrl"
                                onChange={handleChange}
                                type="url"
                                className="w-full px-4 py-2 rounded-lg border border-border bg-background outline-none focus:ring-2 focus:ring-primary/50"
                                placeholder="https://youtube.com/watch?v=..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Galería de Fotos (URLs)</label>
                            <div className="flex gap-2 mb-2">
                                <input
                                    value={galleryInput}
                                    onChange={(e) => setGalleryInput(e.target.value)}
                                    type="url"
                                    className="flex-1 px-4 py-2 rounded-lg border border-border bg-background outline-none focus:ring-2 focus:ring-primary/50"
                                    placeholder="https://..."
                                />
                                <button
                                    type="button"
                                    onClick={addGalleryImage}
                                    className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors"
                                >
                                    <Plus className="w-5 h-5" />
                                </button>
                            </div>

                            {formData.galleryImages.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {formData.galleryImages.map((url, index) => (
                                        <div key={index} className="relative group">
                                            <img src={url} alt="Gallery preview" className="w-20 h-20 object-cover rounded-md border border-border" />
                                            <button
                                                type="button"
                                                onClick={() => removeGalleryImage(index)}
                                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md hover:bg-red-600"
                                            >
                                                <X className="w-3 h-3" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Account Data */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg border-b pb-2">Datos de la Cuenta</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Email</label>
                                <input
                                    name="email"
                                    required
                                    onChange={handleChange}
                                    type="email"
                                    className="w-full px-4 py-2 rounded-lg border border-border bg-background outline-none focus:ring-2 focus:ring-primary/50"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Contraseña</label>
                                <input
                                    name="password"
                                    required
                                    onChange={handleChange}
                                    type="password"
                                    className="w-full px-4 py-2 rounded-lg border border-border bg-background outline-none focus:ring-2 focus:ring-primary/50"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-6">
                        <button
                            disabled={loading}
                            className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 disabled:opacity-50"
                        >
                            {loading ? "Creando Perfil..." : "Crear Cuenta Gratis por 1 Año"}
                        </button>
                        <p className="text-xs text-center text-muted-foreground mt-2">
                            Al registrarte aceptas nuestros términos y condiciones.
                        </p>
                    </div>
                </form>

                <div className="mt-6 text-center text-sm">
                    <span className="text-muted-foreground">¿Ya tienes cuenta? </span>
                    <Link href="/login" className="text-blue-600 font-bold hover:underline">
                        Inicia Sesión
                    </Link>
                </div>
            </div>
        </main>
    );
}
