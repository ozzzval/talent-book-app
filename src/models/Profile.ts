import mongoose, { Schema, Document } from 'mongoose';
import { SERVICE_TYPES } from '@/types';

export interface IProfile extends Document {
    name: string;
    serviceType: string;
    location: string;
    description: string;
    imageUrl: string;
    price: number;
    rating: number;
    genre?: string;
    tags: string[];
    websiteUrl?: string;
    videoUrl?: string;
    galleryImages: string[];
    phoneNumber: string;
    email: string;
    password?: string;
    createdAt: Date;
}

const ProfileSchema: Schema = new Schema({
    name: { type: String, required: true },
    serviceType: { type: String, required: true }, // Enum removed to fix validation issues
    location: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String, required: true },
    price: { type: Number, required: true },
    rating: { type: Number, default: 0 },
    genre: { type: String },
    tags: { type: [String], default: [] },
    websiteUrl: { type: String },
    videoUrl: { type: String },
    galleryImages: { type: [String], default: [] },
    phoneNumber: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Profile || mongoose.model<IProfile>('Profile', ProfileSchema);
