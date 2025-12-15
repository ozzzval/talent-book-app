"use client";

import { useState, useEffect } from "react";
import { ProfileCard } from "@/components/ui/profile-card";
import { SearchFilters } from "@/components/search-filters";
import { ServiceType, Profile } from "@/types";
import { Sparkles, Loader2 } from "lucide-react";
import Image from "next/image";

const BACKGROUND_IMAGES = [
  "https://static.wixstatic.com/media/6dcd52_f3eccb899a1144448f6f3a4d1066dc2e~mv2.png/v1/fill/w_1024,h_238,al_c,q_85,enc_avif,quality_auto/6dcd52_f3eccb899a1144448f6f3a4d1066dc2e~mv2.png",
  "https://static.wixstatic.com/media/6dcd52_0d9c34c6288b46349ac20fd23d4b5ae2~mv2.png/v1/fill/w_1024,h_579,al_c,q_90,enc_avif,quality_auto/6dcd52_0d9c34c6288b46349ac20fd23d4b5ae2~mv2.png",
  "https://static.wixstatic.com/media/6dcd52_1f06d58159264a50a89bddf48c4fbbec~mv2.png/v1/fill/w_1024,h_596,al_c,q_90,enc_avif,quality_auto/6dcd52_1f06d58159264a50a89bddf48c4fbbec~mv2.png",
  "https://static.wixstatic.com/media/6dcd52_ad463758f34e400a98cbe057c5093886~mv2.png/v1/fill/w_1024,h_615,al_c,q_90,enc_avif,quality_auto/6dcd52_ad463758f34e400a98cbe057c5093886~mv2.png"
];

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<ServiceType | "">("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchProfiles = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (searchTerm) params.append("search", searchTerm);
        if (selectedType) params.append("type", selectedType);
        if (selectedLocation) params.append("location", selectedLocation);

        const res = await fetch(`/api/profiles?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setProfiles(data);
        }
      } catch (error) {
        console.error("Failed to fetch profiles", error);
      } finally {
        setLoading(false);
      }
    };

    // Debounce search
    const timeoutId = setTimeout(() => {
      fetchProfiles();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, selectedType, selectedLocation]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted/50">
      {/* Hero Section */}
      <section className="relative py-24 px-4 md:px-6 lg:px-8 text-center overflow-hidden min-h-[600px] flex flex-col justify-center">
        {/* Background Image Slider */}
        {BACKGROUND_IMAGES.map((img, index) => (
          <div
            key={img}
            className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ease-in-out ${index === currentBgIndex ? "opacity-30" : "opacity-0"
              }`}
          >
            <Image
              src={img}
              alt="Background"
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/60 to-background" />
          </div>
        ))}

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          {/* Logo - Fixed: No circle, larger size */}
          <div className="mb-8 relative w-64 h-64 md:w-80 md:h-80 drop-shadow-2xl animate-fade-in-up">
            <Image
              src="https://static.wixstatic.com/media/6dcd52_b9f0f6df5a1248daaa183e312e3a11e9~mv2.jpg/v1/fill/w_457,h_476,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/1GGG.jpg"
              alt="Música México Espectáculos Logo"
              fill
              className="object-contain"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            <span>La plataforma #1 de talento en México</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-secondary">
            Música México Espectáculos
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Desde bandas de rock hasta magos y comediantes. Conecta directamente con los mejores artistas de México.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
            <a
              href="/signup"
              className="px-8 py-3 bg-secondary text-secondary-foreground rounded-full font-bold text-lg hover:bg-secondary/90 transition-transform hover:scale-105 shadow-lg shadow-secondary/25 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Soy Artista - Quiero Anunciarme
            </a>
            <a
              href="/login"
              className="px-8 py-3 bg-blue-600 text-white border border-blue-500 rounded-full font-bold text-lg hover:bg-blue-700 transition-transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
            >
              Ya tengo cuenta - Iniciar Sesión
            </a>
          </div>

          <SearchFilters
            onSearchChange={setSearchTerm}
            onTypeChange={setSelectedType}
            onLocationChange={setSelectedLocation}
          />
        </div>
      </section>

      {/* Results Section */}
      <section className="px-4 md:px-6 lg:px-8 pb-20 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">Resultados Destacados</h2>
          <span className="text-muted-foreground text-sm">
            {profiles.length} artistas encontrados
          </span>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : profiles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {profiles.map((profile) => (
              <ProfileCard key={profile._id || profile.id} profile={profile} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border">
            <p className="text-xl text-muted-foreground">No se encontraron artistas con esos filtros.</p>
          </div>
        )}
      </section>
    </main>
  );
}
