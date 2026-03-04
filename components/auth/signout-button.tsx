'use client';

import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/neon-button';

export function SignOutButton() {
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut(auth);
    // Clear the authentication cookie by calling an API route
    await fetch('/api/clear-auth-cookie', {
      method: 'POST',
    });
    router.push('/auth/login');
  };

  return <Button onClick={handleSignOut}>Sign Out</Button>;
}
