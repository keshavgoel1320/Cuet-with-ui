import { encode } from 'next-auth/jwt';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const secret = process.env.NEXTAUTH_SECRET || "your-secret-here";

async function main() {
    const salt = "authjs.session-token"; // or maybe "next-auth.session-token"
    
    const token = await encode({
        token: { id: "test-id", name: "Test User" },
        secret,
        salt,
    });
    console.log("Token:", token);
}

main().catch(console.error);
