
import { auth, db } from '@/lib/firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { email, password, name, role, mode } = await req.json();

  try {
    if (mode === 'signup') {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      await setDoc(doc(db, 'profiles', user.uid), {
        id: user.uid,
        email,
        name,
        role,
        created_at: new Date().toISOString(),
      });

      return NextResponse.json({ message: 'User signed up successfully' });
    } else {
      await signInWithEmailAndPassword(auth, email, password);
      return NextResponse.json({ message: 'User signed in successfully' });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
