import { Profile } from "@/types";
import { MapPin, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProfileCardProps {
    profile: Profile;
}

export function ProfileCard({ profile }: ProfileCardProps) {
    return (
        <div className="group relative overflow-hidden rounded-xl bg-card text-card-foreground shadow-md transition-all hover:shadow-xl border border-border/50 flex flex-col h-full">
            <div className="aspect-[4/3] relative overflow-hidden bg-muted">
                <Image
                    src={profile.imageUrl}
                    alt={profile.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded-md text-xs font-medium backdrop-blur-sm">
                    {profile.serviceType}
                </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg truncate pr-2">{profile.name}</h3>
                    <div className="flex items-center text-yellow-500 text-sm shrink-0">
                        <Star className="w-4 h-4 fill-current mr-1" />
                        <span>{profile.rating}</span>
                    </div>
                </div>

                <div className="flex items-center text-muted-foreground text-sm mb-3">
                    <MapPin className="w-4 h-4 mr-1 shrink-0" />
                    <span className="truncate">{profile.location}</span>
                </div>

                <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-grow">
                    {profile.description}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                    {profile.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-secondary/10 text-secondary-foreground dark:text-secondary text-xs rounded-full font-medium">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="flex items-center justify-between mt-auto pt-3 border-t border-border/50">
                    <div className="font-bold text-primary text-lg">
                        ${profile.price} <span className="text-xs text-muted-foreground font-normal">/ hr</span>
                    </div>
                    <Link
                        href={`/profile/${profile._id || profile.id}`}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm hover:shadow-md"
                    >
                        Ver Perfil
                    </Link>
                </div>
            </div>
        </div>
    );
}
