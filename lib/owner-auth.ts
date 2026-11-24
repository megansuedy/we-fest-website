import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import { trackerEditorEmail } from './page-tracker';

export const ownerAuthConfigured = Boolean(
  process.env.AUTH_SECRET && process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET,
);

export const { auth, handlers } = NextAuth({
  providers: [Google],
  callbacks: {
    signIn({ profile }) {
      return (
        profile?.email_verified === true &&
        profile.email?.toLowerCase() === trackerEditorEmail
      );
    },
  },
});

export async function getOwner() {
  if (!ownerAuthConfigured) return null;
  const session = await auth();
  if (session?.user?.email?.toLowerCase() !== trackerEditorEmail) return null;
  return { displayName: session.user.name || trackerEditorEmail };
}

export function ownerSignInPath(returnTo: '/page-tracker' | '/media-library') {
  return '/api/auth/signin?callbackUrl=' + encodeURIComponent(returnTo);
}
