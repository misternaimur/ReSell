'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Logo from './Logo';
import NavLink from '../ui/NavLink';
import Button from '../ui/Button';
import IconButton from '../ui/IconButton';

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Explore products', href: '/products' },
    { label: 'Categories', href: '/categories' },
    { label: 'Our story', href: '/our-story' },
];

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-t-[3px] border-t-[#1E4631] border-b border-b-gray-200 bg-white">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Left: Brand Logo + Navigation Links */}
                <div className="flex items-center gap-10">
                    <Logo />

                    {/* Desktop Navigation */}
                    <div className="hidden items-center gap-7 md:flex">
                        {navLinks.map((link) => (
                            <NavLink key={link.href} href={link.href}>
                                {link.label}
                            </NavLink>
                        ))}
                    </div>
                </div>

                {/* Right: Utility Icons + Divider + Auth & CTA */}
                <div className="hidden items-center gap-2 md:flex">
                    <IconButton ariaLabel="Toggle dark mode">
                        <svg
                            className="h-4.5 w-4.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={1.75}
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"
                            />
                        </svg>
                    </IconButton>

                    <IconButton href="/wishlist" ariaLabel="Wishlist">
                        <svg
                            className="h-4.5 w-4.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={1.75}
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
                            />
                        </svg>
                    </IconButton>

                    <IconButton href="/cart" ariaLabel="Shopping bag">
                        <svg
                            className="h-4.5 w-4.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={1.75}
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"
                            />
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3 6h18M16 10a4 4 0 01-8 0"
                            />
                        </svg>
                    </IconButton>

                    <span
                        aria-hidden="true"
                        className="mx-2 h-5 w-px bg-gray-200"
                    />

                    <Button href="/login" variant="ghost">
                        Log in
                    </Button>

                    <Button href="/sell" variant="primary" className="px-4 py-2.5">
                        Start selling
                        <svg
                            className="h-3.5 w-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M7 17L17 7M7 7h10v10"
                            />
                        </svg>
                    </Button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setMobileMenuOpen((prev) => !prev)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={mobileMenuOpen}
                    className="inline-flex items-center justify-center rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-950 md:hidden"
                >
                    <svg
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        {mobileMenuOpen ? (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        ) : (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        )}
                    </svg>
                </button>
            </nav>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="border-t border-gray-200 bg-white px-4 py-4 md:hidden">
                    <div className="flex flex-col gap-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="rounded-lg px-3 py-2 text-base font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-950"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <hr className="my-2 border-gray-200" />
                        <div className="flex items-center gap-2 px-1 py-1">
                            <IconButton ariaLabel="Toggle dark mode">
                                <svg
                                    className="h-4.5 w-4.5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={1.75}
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"
                                    />
                                </svg>
                            </IconButton>
                            <IconButton
                                href="/wishlist"
                                ariaLabel="Wishlist"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <svg
                                    className="h-4.5 w-4.5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={1.75}
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
                                    />
                                </svg>
                            </IconButton>
                            <IconButton
                                href="/cart"
                                ariaLabel="Shopping bag"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <svg
                                    className="h-4.5 w-4.5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={1.75}
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M3 6h18M16 10a4 4 0 01-8 0"
                                    />
                                </svg>
                            </IconButton>
                        </div>
                        <Button
                            href="/login"
                            variant="ghost"
                            onClick={() => setMobileMenuOpen(false)}
                            className="justify-start"
                        >
                            Log in
                        </Button>
                        <Button
                            href="/sell"
                            variant="primary"
                            onClick={() => setMobileMenuOpen(false)}
                            className="w-full py-2.5"
                        >
                            Start selling
                            <svg
                                className="h-3.5 w-3.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M7 17L17 7M7 7h10v10"
                                />
                            </svg>
                        </Button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
