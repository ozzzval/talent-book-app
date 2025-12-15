export type ServiceType = 'Músico' | 'Payaso' | 'Mago' | 'Comediante' | 'Imitador';

export interface Profile {
    _id?: string;
    id?: string;
    name: string;
    serviceType: ServiceType;
    location: string; // State
    description: string;
    imageUrl: string;
    price: number;
    rating: number;
    genre?: string; // For musicians
    tags: string[];
    websiteUrl?: string;
    videoUrl?: string;
    galleryImages?: string[];
    phoneNumber?: string;
}

export const SERVICE_TYPES: ServiceType[] = [
    'Músico',
    'Payaso',
    'Mago',
    'Comediante',
    'Imitador',
];

export const LOCATIONS = [
    'Aguascalientes',
    'Baja California',
    'Baja California Sur',
    'Campeche',
    'Chiapas',
    'Chihuahua',
    'Ciudad de México',
    'Coahuila',
    'Colima',
    'Durango',
    'Estado de México',
    'Guanajuato',
    'Guerrero',
    'Hidalgo',
    'Jalisco',
    'Michoacán',
    'Morelos',
    'Nayarit',
    'Nuevo León',
    'Oaxaca',
    'Puebla',
    'Querétaro',
    'Quintana Roo',
    'San Luis Potosí',
    'Sinaloa',
    'Sonora',
    'Tabasco',
    'Tamaulipas',
    'Tlaxcala',
    'Veracruz',
    'Yucatán',
    'Zacatecas'
];
