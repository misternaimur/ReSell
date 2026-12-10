"use client";

import Link from "next/link";
import { Link as HeroLink } from "@heroui/react";
import {
  LogoFacebook,
  LogoLinkedin,
  LogoGithub,
  Envelope,
  Handset,
  Pin,
} from "@gravity-ui/icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-outline-variant bg-surface text-on-surface">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* BRAND COLUMN */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 no-underline">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-on-primary">
                <span className="font-display text-base font-semibold tracking-tight">
                  N
                </span>
              </div>
              <span className="font-display text-lg font-semibold tracking-tight text-on-surface">
                NaiSell
              </span>
            </Link>

            <p className="max-w-xs font-sans text-sm leading-7 text-on-surface-variant">
              A marketplace for second-hand goods, built around verified sellers
              and keeping useful things in use.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <HeroLink
                as={Link}
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant transition-colors duration-200 hover:border-primary hover:text-primary"
              >
                <LogoFacebook className="h-4 w-4" />
              </HeroLink>

              <Link
                href="#"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant transition-colors duration-200 hover:border-primary hover:text-primary"
              >
                <LogoGithub className="h-4 w-4" />
              </Link>

              <Link
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant transition-colors duration-200 hover:border-primary hover:text-primary"
              >
                <LogoLinkedin className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* MARKETPLACE LINKS */}
          <div>
            <h3 className="mb-6 font-sans text-xs font-semibold text-on-surface">
              Marketplace
            </h3>
            <ul className="space-y-3 font-sans text-sm text-on-surface-variant">
              <li>
                <Link
                  href="/products"
                  className="transition-colors duration-200 hover:text-on-surface"
                >
                  Browse products
                </Link>
              </li>
              <li>
                <Link
                  href="/categories"
                  className="transition-colors duration-200 hover:text-on-surface"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/verification"
                  className="transition-colors duration-200 hover:text-on-surface"
                >
                  Trust &amp; safety
                </Link>
              </li>
            </ul>
          </div>

          {/* NAVIGATION LINKS */}
          <div>
            <h3 className="mb-6 font-sans text-xs font-semibold text-on-surface">
              Navigation
            </h3>
            <ul className="space-y-3 font-sans text-sm text-on-surface-variant">
              <li>
                <Link
                  href="/help"
                  className="transition-colors duration-200 hover:text-on-surface"
                >
                  Help center
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="transition-colors duration-200 hover:text-on-surface"
                >
                  Become a seller
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors duration-200 hover:text-on-surface"
                >
                  Contact support
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h3 className="mb-6 font-sans text-xs font-semibold text-on-surface">
              Contact
            </h3>
            <ul className="space-y-3 font-sans text-sm text-on-surface-variant">
              <li className="flex items-center gap-2">
                <Envelope className="h-4 w-4 text-primary" /> hello@naisell.com
              </li>
              <li className="flex items-center gap-2">
                <Handset className="h-4 w-4 text-primary" /> +880 1700 000 000
              </li>
              <li className="flex items-center gap-2">
                <Pin className="h-4 w-4 text-primary" /> Dhaka, Bangladesh
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM LEGAL BAR */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-outline-variant pt-8 font-sans text-xs text-on-surface-variant md:flex-row">
          <p>Copyright {currentYear} — NaiSell. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/terms"
              className="transition-colors duration-200 hover:text-on-surface"
            >
              Terms of service
            </Link>
            <Link
              href="/privacy"
              className="transition-colors duration-200 hover:text-on-surface"
            >
              Privacy guidelines
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
