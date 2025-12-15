import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Profile from '@/models/Profile';
import { hashPassword, getSession, createSession } from '@/lib/auth';

export async function GET(request: Request) {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const type = searchParams.get('type');
    const location = searchParams.get('location');

    const query: any = {};

    if (search) {
        query.$or = [
            { name: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
            { tags: { $in: [new RegExp(search, 'i')] } }
        ];
    }

    if (type) {
        query.serviceType = type;
    }

    if (location) {
        query.location = location;
    }

    const profiles = await Profile.find(query).sort({ createdAt: -1 });
    return NextResponse.json(profiles);
}

export async function POST(request: Request) {
    try {
        await dbConnect();
        const body = await request.json();
        console.log("Received profile data:", body);

        // Hash password before saving
        if (body.password) {
            body.password = await hashPassword(body.password);
        }

        const profile: any = await Profile.create(body);
        console.log("Profile created:", profile);

        // Auto-login: Create session for the new user
        await createSession({ role: 'artist', id: profile._id, name: profile.name });

        return NextResponse.json({ ...profile.toObject(), id: profile._id }, { status: 201 });
    } catch (error: any) {
        console.error("Error creating profile:", error);
        return NextResponse.json({ error: error.message || 'Error creating profile' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const session: any = await getSession();
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ error: 'ID required' }, { status: 400 });
        }

        // Admin can delete anyone
        if (session.role === 'admin') {
            await Profile.findByIdAndDelete(id);
            return NextResponse.json({ success: true });
        }

        // Users can only delete themselves
        if (session.role === 'artist' && session.id === id) {
            await Profile.findByIdAndDelete(id);
            return NextResponse.json({ success: true });
        }

        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}

export async function PUT(request: Request) {
    try {
        const session: any = await getSession();
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        const body = await request.json();

        if (!id) {
            return NextResponse.json({ error: 'ID required' }, { status: 400 });
        }

        // Check permissions
        if (session.role !== 'admin' && session.id !== id) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        // Prevent updating email/password via this route for simplicity, or handle it carefully
        // For now, let's exclude them from the update to prevent account takeover or errors
        delete body.email;
        delete body.password;
        delete body._id;

        const updatedProfile = await Profile.findByIdAndUpdate(id, body, { new: true });

        if (!updatedProfile) {
            return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
        }

        return NextResponse.json(updatedProfile);

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}
