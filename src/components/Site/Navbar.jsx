/** @format */

"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaUser, FaSignOutAlt, FaThLarge } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { authClient, useSession } from "@/lib/auth-client";
import Image from "next/image";
import Logo from "../Logo";
import ThemeToggle from "../ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            window.location.href = "/auth/login";
          },
        },
      });
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Categories", href: "/categories" },
    { name: "Dashboard", href: "/dashboard" },
  ];

  const avatarSrc =
    session?.user?.image && session.user.image.trim() !== ""
      ? session.user.image
      : "https://api.dicebear.com/7.x/initials/svg?seed=" +
        (session?.user?.name || "User");

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-outline-variant/30 bg-surface px-4 py-4 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Logo />

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`font-sans text-sm font-medium transition-colors ${
                  isActive
                    ? "font-semibold text-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          {!session && (
            <div className="hidden items-center gap-3 sm:flex">
              <Link href="/auth/login">
                <button className="inline-flex h-9 items-center justify-center rounded-lg px-4 font-sans text-xs font-semibold text-on-surface-variant transition-colors hover:bg-on-surface/5 hover:text-on-surface">
                  Log in
                </button>
              </Link>
              <Link
                href="/auth/register"
                className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 font-sans text-xs font-semibold text-on-primary transition-colors hover:bg-primary/90"
              >
                Create account
              </Link>
            </div>
          )}

          {session && session?.user && (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex cursor-pointer items-center outline-none transition-opacity hover:opacity-90 focus:outline-none"
              >
                <Image
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full border border-primary object-cover"
                  src={avatarSrc}
                  alt="avatar"
                  priority
                />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 z-55 mt-3 w-56 rounded-lg border border-outline-variant/40 bg-surface-container-lowest py-2 ">
                  <div className="mb-1.5 cursor-default border-b border-outline-variant/20 px-4 py-2.5">
                    <p className="font-sans text-xs font-medium text-primary">
                      {session?.user?.role || "User"} account
                    </p>
                    <p className="mt-0.5 truncate font-sans text-sm font-semibold text-on-surface">
                      {session?.user?.name}
                    </p>
                    <p className="mt-0.5 truncate font-sans text-xs text-on-surface-variant">
                      {session?.user?.email}
                    </p>
                  </div>

                  <Link
                    href={`/dashboard/${session?.user?.role}`}
                    onClick={() => setDropdownOpen(false)}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left font-sans text-xs font-semibold text-on-surface-variant transition-colors hover:bg-on-surface/5 hover:text-on-surface"
                  >
                    <FaThLarge className="shrink-0 text-sm text-on-surface-variant" />
                    <span>My dashboard</span>
                  </Link>

                  <Link
                    href="/dashboard/profile"
                    onClick={() => setDropdownOpen(false)}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left font-sans text-xs font-semibold text-on-surface-variant transition-colors hover:bg-on-surface/5 hover:text-on-surface"
                  >
                    <FaUser className="shrink-0 text-sm text-on-surface-variant" />
                    <span>Profile settings</span>
                  </Link>

                  <div className="my-1.5 border-t border-outline-variant/20" />

                  <button
                    onClick={handleLogout}
                    className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2.5 text-left font-sans text-xs font-semibold text-error transition-colors hover:bg-error/5 hover:text-error/95"
                  >
                    <FaSignOutAlt className="shrink-0 text-sm text-error" />
                    <span>Log out</span>
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="cursor-pointer p-1.5 text-on-surface-variant transition-colors hover:text-on-surface lg:hidden"
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mt-3 rounded-lg border border-outline-variant/40 bg-surface-container-lowest p-5  lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`py-1 font-sans text-sm transition-colors ${
                  pathname === link.href
                    ? "font-semibold text-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            {!session && (
              <>
                <div className="my-1 h-px bg-outline-variant/20" />
                <div className="flex flex-col gap-3">
                  <Link
                    href="/auth/login"
                    className="rounded-lg py-2 text-center font-sans text-sm font-medium text-on-surface-variant transition-colors hover:bg-on-surface/5"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Log in
                  </Link>
                  <Link
                    href="/auth/register"
                    className="rounded-lg bg-primary py-2.5 text-center font-sans text-sm font-medium text-on-primary transition-colors hover:bg-primary/90"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Create account
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
