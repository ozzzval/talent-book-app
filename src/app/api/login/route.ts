import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Profile from '@/models/Profile';
import { verifyPassword, createSession } from '@/lib/auth';

const ADMIN_USER = 'ozzzva@gmail';
const ADMIN_PASS = '1Atlucozoz';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password } = body;

        // Check for Admin
        console.log(`Checking Admin: Received '${email}' vs Expected '${ADMIN_USER}'`);

        if (email === ADMIN_USER) {
            if (password === ADMIN_PASS) {
                await createSession({ role: 'admin', name: 'Administrador' });
                return NextResponse.json({ success: true, role: 'admin' });
            } else {
                console.log("Admin password mismatch");
                return NextResponse.json({ error: 'Contraseña de administrador incorrecta' }, { status: 401 });
            }
        }

        await dbConnect();

        // Check for Artist
        const profile = await Profile.findOne({ email }); // Note: We need to ensure email is unique in schema
        if (!profile) {
            return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 401 });
        }

        // Verify password (assuming stored password is hashed, if not, we need to migrate)
        // For now, if it's a new user created with our new flow, it will be hashed.
        // If it's an old user with plain text, this might fail or we need a check.
        // Let's assume new flow for now.
        const isValid = await verifyPassword(password, profile.password);

        // Fallback for legacy plain text passwords (optional, but good for transition)
        if (!isValid && password === profile.password) {
            // It was plain text, we should hash it and save it back, but for now let's just allow it
            // In a real app we would upgrade the hash here.
            await createSession({ role: 'artist', id: profile._id, name: profile.name });
            return NextResponse.json({ success: true, role: 'artist' });
        }

        if (!isValid) {
            return NextResponse.json({ error: 'Contraseña incorrecta' }, { status: 401 });
        }

        await createSession({ role: 'artist', id: profile._id, name: profile.name });
        return NextResponse.json({ success: true, role: 'artist', id: profile._id });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Error en el servidor' }, { status: 500 });
    }
}
