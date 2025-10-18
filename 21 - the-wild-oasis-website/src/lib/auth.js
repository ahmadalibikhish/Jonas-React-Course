import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import { createGuest, getGuest } from './data-service';

const authConfig = {
    providers: [
        Google({
            client: process.env.AUTH_GOOGLE_ID,
            clientSecret: process.env.AUTH_GOOGLE_SECRET,
        }),
    ],
    callbacks: {
        authorized({ auth, request }) {
            return !!auth?.user;
        },
        async signIn({ user, account, profile }) {
            try {
                const guest = await getGuest(user.email);

                if (!guest) await createGuest({ email: user.email, full_name: user.name });

                return true;
            } catch (error) {
                return false;
            }
        },
        async session({ session, user }) {
            const guest = await getGuest(session.user.email);

            session.user.guest_id = guest.id;

            return session;
        },
    },
    pages: {
        signIn: '/login',
    },
};

export const {
    auth,
    signIn,
    signOut,
    handlers: { GET, POST },
} = NextAuth(authConfig);
