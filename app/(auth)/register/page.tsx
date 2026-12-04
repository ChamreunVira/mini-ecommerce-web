'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { ArrowRight, Lock, Mail, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { authService } from '@/services/auth-service';
import { RegisterPayload } from '@/types';
import { setToken } from '@/utils/tokenManager';
import AUTH_ILLUSTRATION from '@/public/assets/auth_illustration.png';
import BRAND_LOGO from '@/public/assets/estore.png';

type RegisterErrors = Partial<Record<'name' | 'email' | 'password', string>>;

const RegisterPage = () => {
  const [registerData, setRegisterData] = useState<RegisterPayload>({
    name: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setRegisterData((prev) => ({ ...prev, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  };

  const validate = (): RegisterErrors => {
    const nextErrors: RegisterErrors = {};

    if (registerData.name.trim().length < 3) {
      nextErrors.name = 'Name must be at least 3 characters.';
    }

    if (!registerData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registerData.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (registerData.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);

    try {
      const response = await authService.register(registerData);

      if (response.success) {
        setToken(response.data.token);
        toast.success('Registration successful. You can now log in.');
        router.replace('/login');
      }
    } catch {
      toast.error('Registration failed. Please check your details.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName =
    'w-full rounded-md border border-slate-200 bg-slate-50/60 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-600/20';

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-slate-50/60 p-4 sm:p-6">
      {/* Background ambient glow */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 size-96 -translate-x-1/2 rounded-full bg-orange-400/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-md border border-slate-100 bg-white md:grid-cols-2">
        <section className="hidden items-center justify-center bg-orange-50 p-10 md:flex">
          <div className="max-w-sm text-center">
            <Image
              src={AUTH_ILLUSTRATION}
              alt="Create account illustration"
              className="mx-auto mb-8 w-full max-w-xs"
            />
            <h2 className="text-2xl font-bold text-slate-900">Start shopping with ease.</h2>
            <p className="mt-2 text-sm text-slate-600">
              Create an account to make checkout faster and keep track of your orders.
            </p>
          </div>
        </section>

        <section className="p-8 sm:p-10">
          {/* Brand Header */}
          <div className="pb-6 text-center">
            <Link href="/" className="mb-3 inline-flex items-center gap-2">
              <Image src={BRAND_LOGO} alt="vStore logo" className="h-12 w-12" />
            </Link>
            <h1 className="text-xl font-bold text-slate-900">Create Your Account</h1>
            <p className="mt-1 text-xs text-slate-500">Join vStore for fast checkout and order tracking.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="register-name" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User
                  className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="register-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Chamreun Vira"
                  value={registerData.name}
                  onChange={handleChange}
                  className={inputClassName}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'register-name-error' : undefined}
                />
              </div>
              {errors.name && (
                <p id="register-name-error" className="mt-1 text-xs font-medium text-rose-600" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="register-email" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="register-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={registerData.email}
                  onChange={handleChange}
                  className={inputClassName}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'register-email-error' : undefined}
                />
              </div>
              {errors.email && (
                <p id="register-email-error" className="mt-1 text-xs font-medium text-rose-600" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="register-password" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="register-password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="••••••••"
                  value={registerData.password}
                  onChange={handleChange}
                  className={inputClassName}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'register-password-error' : undefined}
                />
              </div>
              {errors.password && (
                <p id="register-password-error" className="mt-1 text-xs font-medium text-rose-600" role="alert">
                  {errors.password}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              size="lg"
              className="mt-2 w-full cursor-pointer gap-2 rounded-md bg-primary font-semibold text-white hover:bg-orange-700"
            >
              {isSubmitting ? 'Creating account...' : 'Create Account'}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>

            <p className="pt-2 text-center text-xs text-slate-500">
              Already have an account?{' '}
              <Link href="/login" className="font-bold text-primary hover:underline">
                Sign in
              </Link>
            </p>
          </form>
        </section>
      </div>
    </main>
  );
};

export default RegisterPage;
