'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/neon-button';
import { useRouter } from 'next/navigation';

export function AuthForm({ mode = 'login' }: { mode?: 'login' | 'signup' }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'customer' | 'worker'>('customer');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();
  const router = useRouter();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { name, role },
          },
        });
        if (error) throw error;
        alert('Check your email for the confirmation link!');
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        
        // Check role and redirect
        const { data: profile } = await supabase.from('profiles').select('role').single();
        if (profile?.role === 'worker') router.push('/worker');
        else if (profile?.role === 'admin') router.push('/admin');
        else router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleAuth} className="space-y-4 w-full max-w-sm mx-auto p-8 bg-zinc-900/50 rounded-3xl border border-white/10 backdrop-blur-xl">
      <h2 className="text-2xl font-bold text-center mb-6">{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
      
      {mode === 'signup' && (
        <>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">I am a</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as any)}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors"
            >
              <option value="customer">Customer</option>
              <option value="worker">Technician / Worker</option>
            </select>
          </div>
        </>
      )}

      <div>
        <label className="block text-sm font-medium text-zinc-400 mb-1">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-400 mb-1">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors"
          required
        />
      </div>

      {error && <p className="text-red-500 text-xs">{error}</p>}

      <Button variant="solid" className="w-full py-3 rounded-xl mt-4" disabled={loading}>
        {loading ? 'Processing...' : mode === 'login' ? 'Login' : 'Sign Up'}
      </Button>

      <p className="text-center text-sm text-zinc-500 mt-4">
        {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
        <button
          type="button"
          onClick={() => router.push(mode === 'login' ? '/auth/signup' : '/auth/login')}
          className="text-blue-500 hover:underline"
        >
          {mode === 'login' ? 'Sign Up' : 'Login'}
        </button>
      </p>
    </form>
  );
}
