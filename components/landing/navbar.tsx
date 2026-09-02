"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 shadow-sm transition-transform group-hover:scale-105">
            <Image
              src="/logo.png"
              alt="Workvero logo"
              width={24}
              height={24}
              className="rounded-md object-contain"
              priority
            />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Workvero
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex md:items-center md:gap-8">
          <Link
            href="#product"
            className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
          >
            Product
          </Link>
          <Link
            href="#features"
            className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
          >
            Features
          </Link>
          <Link
            href="#platforms"
            className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
          >
            Platforms
          </Link>
          <Link
            href="#pricing"
            className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
          >
            Pricing
          </Link>
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex md:items-center md:gap-4">
          <Link
            href="/login"
            className="text-sm font-semibold text-slate-700 transition hover:text-slate-900"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow active:scale-[0.98]"
          >
            <span>Start Automating</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex md:hidden">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100"
            onClick={() => setMobileMenuOpen(true)}
            aria-expanded={mobileMenuOpen}
            aria-label="Open main menu"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 right-0 z-50 w-full max-w-xs overflow-y-auto bg-white px-6 py-4 shadow-2xl ring-1 ring-slate-900/10 transition">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <Link
                href="/"
                className="flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-600">
                  <Image
                    src="/logo.png"
                    alt="Workvero"
                    width={20}
                    height={20}
                    className="rounded"
                  />
                </div>
                <span className="text-lg font-bold text-slate-900">Workvero</span>
              </Link>
              <button
                type="button"
                className="rounded-lg p-2 text-slate-700 hover:bg-slate-100"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flex flex-col space-y-4">
              <Link
                href="#product"
                className="text-base font-medium text-slate-700 hover:text-indigo-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                Product
              </Link>
              <Link
                href="#features"
                className="text-base font-medium text-slate-700 hover:text-indigo-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                Features
              </Link>
              <Link
                href="#platforms"
                className="text-base font-medium text-slate-700 hover:text-indigo-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                Platforms
              </Link>
              <Link
                href="#pricing"
                className="text-base font-medium text-slate-700 hover:text-indigo-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                Pricing
              </Link>
              <div className="border-t border-slate-100 pt-4 flex flex-col gap-3">
                <Link
                  href="/login"
                  className="w-full rounded-lg border border-slate-200 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  className="w-full rounded-lg bg-indigo-600 py-2.5 text-center text-sm font-semibold text-white shadow hover:bg-indigo-700"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Start Automating
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
