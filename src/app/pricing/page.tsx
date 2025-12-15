import { Check } from "lucide-react";
import Link from "next/link";

export default function PricingPage() {
    return (
        <main className="min-h-screen bg-background py-20 px-4 flex items-center justify-center">
            <div className="max-w-3xl mx-auto text-center w-full">
                <h1 className="text-4xl font-bold mb-4">Anúnciate y consigue más clientes</h1>
                <p className="text-xl text-muted-foreground mb-12">
                    Únete a la plataforma de talento más grande de México por un precio increíble.
                </p>

                <div className="bg-card border-2 border-primary rounded-2xl p-8 shadow-2xl relative overflow-hidden max-w-md mx-auto hover:scale-105 transition-transform duration-300">
                    <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-sm font-bold rounded-bl-xl">
                        POPULAR
                    </div>

                    <h2 className="text-2xl font-bold mb-2">Plan Artista Pro</h2>
                    <div className="text-5xl font-extrabold text-primary mb-2">
                        $50 <span className="text-xl text-muted-foreground font-normal">MXN / mes</span>
                    </div>
                    <p className="text-muted-foreground mb-8">Todo lo que necesitas para brillar.</p>

                    <ul className="space-y-4 text-left max-w-xs mx-auto mb-8">
                        {[
                            "Perfil verificado",
                            "Galería de fotos ilimitada",
                            "Aparición en búsquedas",
                            "Enlace directo a WhatsApp",
                            "Sin comisiones ocultas"
                        ].map((feature) => (
                            <li key={feature} className="flex items-center">
                                <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>

                    <Link
                        href="/signup?plan=pro"
                        className="block w-full py-4 bg-primary text-primary-foreground rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25"
                    >
                        Crear mi Perfil
                    </Link>
                    <p className="mt-4 text-xs text-muted-foreground">Cancela cuando quieras.</p>
                </div>
            </div>
        </main>
    );
}
