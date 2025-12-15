import { notFound } from "next/navigation";
import Image from "next/image";
import { MapPin, Star, Check, Globe, PlayCircle, MessageCircle } from "lucide-react";
import dbConnect from "@/lib/db";
import Profile from "@/models/Profile";
import { getSession } from "@/lib/auth";
import ClientLogoutButton from "@/components/ui/client-logout-button";

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    await dbConnect();
    const session: any = await getSession();
    const isOwner = session && session.role === 'artist' && session.id === id;

    let profile;
    try {
        profile = await Profile.findById(id);
    } catch (error) {
        notFound();
    }

    if (!profile) {
        notFound();
    }

    // Format WhatsApp number
    const rawPhone = profile.phoneNumber ? profile.phoneNumber.replace(/\D/g, '') : '';
    const whatsappNumber = rawPhone.length === 10 ? `52${rawPhone}` : rawPhone;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hola%20${encodeURIComponent(profile.name)},%20vi%20tu%20perfil%20en%20Música%20México%20Espectáculos%20y%20me%20interesa%20cotizar%20un%20evento.`;

    return (
        <main className="min-h-screen bg-background pb-20">
            {/* Hero / Cover */}
            <div className="h-[300px] md:h-[400px] relative w-full">
                <Image
                    src={profile.imageUrl}
                    alt={profile.name}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 container mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                        <div>
                            <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium mb-2 inline-block">
                                {profile.serviceType}
                            </span>
                            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-2">{profile.name}</h1>
                            <div className="flex items-center text-muted-foreground text-lg">
                                <MapPin className="w-5 h-5 mr-2" />
                                {profile.location}
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-3">
                            <div className="flex items-center gap-2 bg-card/80 backdrop-blur-md p-3 rounded-xl border border-border">
                                <Star className="w-6 h-6 text-yellow-500 fill-current" />
                                <span className="text-2xl font-bold">{profile.rating}</span>
                                <span className="text-muted-foreground text-sm">(24 reseñas)</span>
                            </div>

                            {/* Owner Controls */}
                            {isOwner && (
                                <div className="flex gap-2">
                                    <a
                                        href={`/profile/${id}/edit`}
                                        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                                    >
                                        Editar Perfil
                                    </a>
                                    <ClientLogoutButton />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-6 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <section className="bg-card p-6 rounded-xl border border-border shadow-sm">
                        <h2 className="text-2xl font-bold mb-4">Acerca de</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
                            {profile.description}
                        </p>

                        {profile.websiteUrl && (
                            <a
                                href={profile.websiteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center mt-4 text-primary hover:underline font-medium"
                            >
                                <Globe className="w-5 h-5 mr-2" />
                                Visitar Sitio Web
                            </a>
                        )}

                        <div className="mt-6 flex flex-wrap gap-2">
                            {profile.tags.map((tag: string) => (
                                <span key={tag} className="px-3 py-1 bg-secondary/10 text-secondary-foreground dark:text-secondary rounded-full text-sm">
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </section>

                    {profile.videoUrl && (
                        <section className="bg-card p-6 rounded-xl border border-border shadow-sm">
                            <h2 className="text-2xl font-bold mb-4 flex items-center">
                                <PlayCircle className="w-6 h-6 mr-2 text-primary" />
                                Video Presentación
                            </h2>
                            <div className="aspect-video relative rounded-lg overflow-hidden bg-black">
                                {profile.videoUrl.includes("youtube.com") || profile.videoUrl.includes("youtu.be") ? (
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        src={profile.videoUrl.replace("watch?v=", "embed/").replace("youtu.be/", "youtube.com/embed/")}
                                        title="YouTube video player"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        className="absolute inset-0"
                                    />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-white">
                                        <a href={profile.videoUrl} target="_blank" rel="noopener noreferrer" className="underline">
                                            Ver video en enlace externo
                                        </a>
                                    </div>
                                )}
                            </div>
                        </section>
                    )}

                    <section className="bg-card p-6 rounded-xl border border-border shadow-sm">
                        <h2 className="text-2xl font-bold mb-4">Galería</h2>
                        {profile.galleryImages && profile.galleryImages.length > 0 ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {profile.galleryImages.map((img: string, i: number) => (
                                    <div key={i} className="aspect-square relative rounded-lg overflow-hidden bg-muted group">
                                        <Image
                                            src={img}
                                            alt={`Gallery ${i + 1}`}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-muted-foreground">Este artista aún no ha subido fotos a su galería.</p>
                        )}
                    </section>
                </div>

                {/* Sidebar / Booking */}
                <div className="space-y-6">
                    <div className="bg-card p-6 rounded-xl border border-border shadow-lg sticky top-6">
                        <div className="text-3xl font-bold text-primary mb-1">
                            ${profile.price} <span className="text-base font-normal text-muted-foreground">/ hora</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-6">Precio base estimado</p>

                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-3 bg-[#25D366] text-white rounded-xl font-bold text-lg hover:bg-[#128C7E] transition-colors shadow-lg shadow-green-500/25 flex items-center justify-center gap-2"
                        >
                            <MessageCircle className="w-6 h-6" />
                            Contactar por WhatsApp
                        </a>

                        <div className="mt-6 space-y-4 pt-6 border-t border-border">
                            <div className="flex items-center text-muted-foreground">
                                <Check className="w-5 h-5 text-green-500 mr-3" />
                                <span>Trato directo con el artista</span>
                            </div>
                            <div className="flex items-center text-muted-foreground">
                                <Check className="w-5 h-5 text-green-500 mr-3" />
                                <span>Negociación segura</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
