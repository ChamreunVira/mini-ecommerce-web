'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { ArrowRight, Lock, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { authService } from '@/services/auth-service';
import { AuthPaylaod } from '@/types';
import { setToken } from '@/utils/tokenManager';
import AUHT_ILLUSTRATION from '@/public/assets/auth_illustration.png';
import BRAND_LOGO from '@/public/assets/estore.png';
import Image from 'next/image';

type LoginErrors = Partial<Record<'email' | 'password', string>>;

const LoginPage = () => {
  const [authData, setAuthData] = useState<AuthPaylaod>({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<LoginErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAuthData((prev) => ({ ...prev, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  };

  const validate = (): LoginErrors => {
    const nextErrors: LoginErrors = {};
    if (!authData.email.trim()) nextErrors.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authData.email)) nextErrors.email = 'Enter a valid email address.';
    if (!authData.password) nextErrors.password = 'Password is required.';
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const response = await authService.login(authData);
      if (response.success) {
        setToken(response.data.token);
        toast.success('Login successful.');
        router.replace('/');
      }
    } catch {
      toast.error('Login failed. Check your email and password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-50/60 p-4 sm:p-6">
      {/* Background ambient glow */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 size-96 rounded-full bg-orange-400/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-md border border-slate-100 bg-white md:grid-cols-2">
        <section className="hidden items-center justify-center bg-orange-50 p-10 md:flex">
          <div className="max-w-sm text-center">
            <Image
              src={AUHT_ILLUSTRATION}
              alt="Secure account login illustration"
              className="mx-auto mb-8 w-full max-w-xs"
            />
            <h2 className="text-2xl font-bold text-slate-900">Your store, securely.</h2>
            <p className="mt-2 text-sm text-slate-600">Sign in to manage your orders and pick up where you left off.</p>
          </div>
        </section>
        <section className="p-8 sm:p-10">
          {/* Brand Header */}
          <div className="text-center pb-6">
            <Link href="/" className="inline-flex items-center gap-2 mb-3">
              <Image src={BRAND_LOGO} alt="auth illustration" className="h-12 w-12" />
            </Link>
            <h1 className="text-xl font-bold text-slate-900">Welcome Back</h1>
            <p className="mt-1 text-xs text-slate-500">Sign in to access your orders, cart, and profile.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  id="login-email"
                  placeholder="virachamreun@gmail.com"
                  onChange={handleChange}
                  name="email"
                  value={authData.email}
                  type="email"
                  className="w-full rounded-md border border-slate-200 bg-slate-50/60 pl-10 pr-4 py-2.5 text-sm focus:border-orange-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-600/20"
                  aria-invalid={Boolean(errors.email)}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs font-medium text-rose-600" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Password <span className="text-rose-500">*</span>
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-medium text-primary hover:text-primary/90 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  id="login-password"
                  onChange={handleChange}
                  type="password"
                  placeholder="••••••••"
                  name="password"
                  value={authData.password}
                  className="w-full rounded-md border border-slate-200 bg-slate-50/60 pl-10 pr-4 py-2.5 text-sm focus:border-orange-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-600/20"
                  aria-invalid={Boolean(errors.password)}
                />
              </div>
              {errors.password && (
                <p className="mt-1 text-xs font-medium text-primary" role="alert">
                  {errors.password}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              size="lg"
              className="w-full rounded-md bg-primary font-semibold text-white hover:bg-orange-700 mt-2 cursor-pointer gap-2"
            >
              {isSubmitting ? 'Signing in...' : 'Sign In'}
              <ArrowRight className="size-4" />
            </Button>

            <p className="pt-2 text-center text-xs text-slate-500">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="font-bold text-primary hover:underline">
                Create an account
              </Link>
            </p>
          </form>
        </section>
      </div>
    </div>
  );
};

export default LoginPage;
