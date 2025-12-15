"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            console.log("Login response:", data);

            if (res.ok) {
                if (data.role === 'admin') {
                    alert("Login de Admin exitoso. Redirigiendo al Dashboard..."); // Debug alert
                    window.location.href = "/dashboard";
                } else if (data.role === 'artist' && data.id) {
                    window.location.href = `/profile/${data.id}`;
                } else {
                    alert("Login exitoso pero rol desconocido: " + data.role);
                    window.location.href = "/";
                }
            } else {
                alert("Error: " + (data.error || "Desconocido"));
            }
        } catch (error) {
            console.error(error);
            alert("Error de conexión");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
            <div className="w-full max-w-md bg-card p-8 rounded-2xl shadow-lg border border-border">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold mb-2">Bienvenido de nuevo</h1>
                    <p className="text-muted-foreground">Ingresa a tu cuenta para gestionar tu perfil</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            name="email"
                            required
                            onChange={handleChange}
                            type="email"
                            className="w-full px-4 py-2 rounded-lg border border-border bg-background outline-none focus:ring-2 focus:ring-primary/50"
                            placeholder="tu@email.com"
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
                            placeholder="••••••••"
                        />
                    </div>

                    <div className="pt-4">
                        <button
                            disabled={loading}
                            className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 disabled:opacity-50"
                        >
                            {loading ? "Iniciando Sesión..." : "Entrar"}
                        </button>
                    </div>
                </form>

                <div className="mt-6 text-center text-sm">
                    <span className="text-muted-foreground">¿No tienes cuenta? </span>
                    <Link href="/signup" className="text-primary font-medium hover:underline">
                        Regístrate aquí
                    </Link>
                </div>
            </div>
        </main>
    );
}
