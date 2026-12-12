'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Logo from './Logo';
import NavLink from '../ui/NavLink';
import Button from '../ui/Button';
import IconButton from '../ui/IconButton';
import SearchInput from '../ui/SearchInput';

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Explore products', href: '/products' },
    { label: 'Categories', href: '/categories' },
    { label: 'Our story', href: '/our-story' },
];

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const closeMobileMenu = () => setMobileMenuOpen(false);

    return (
        <header className="sticky top-0 z-50 w-full bg-[#ffffff]">
            

            {/* Main Navigation Bar */}
            <div className="border-b border-[#e2e4dc]">
                <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-8 lg:gap-6 lg:px-12">
                    {/* Left: Brand Logo + Desktop Navigation Links */}
                    <div className="flex items-center gap-8">
                        <Logo />

                        <nav aria-label="Main navigation" className="hidden items-center gap-1.5 lg:flex">
                            {navLinks.map((link) => (
                                <NavLink key={link.href} href={link.href}>
                                    {link.label}
                                </NavLink>
                            ))}
                        </nav>
                    </div>

                    {/* Center: Search Bar (Tablet & Desktop) */}
                    <div className="hidden max-w-xs flex-1 md:block xl:max-w-sm">
                        <SearchInput />
                    </div>

                    {/* Right: Utility Icons + Divider + Auth & CTA (Desktop) */}
                    <div className="hidden items-center gap-1.5 lg:flex">
                        <IconButton href="/wishlist" ariaLabel="Wishlist">
                            <svg
                                className="h-5 w-5"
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

                        <IconButton href="/cart" ariaLabel="Shopping bag" className="relative">
                            <svg
                                className="h-5 w-5"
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
                            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#a8ef16] ring-2 ring-[#ffffff]" />
                        </IconButton>

                        <span
                            aria-hidden="true"
                            className="mx-2 h-6 w-px bg-[#c3c7be]"
                        />

                        <Button href="/login" variant="ghost">
                            Log in
                        </Button>

                        <Button href="/sell" variant="primary" className="group">
                            Start selling
                            <svg
                                className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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

                    {/* Mobile & Tablet Menu Button */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileMenuOpen}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#e2e4dc] text-[#151817] transition-colors duration-150 ease-out hover:bg-[#f0f2eb] lg:hidden"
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
                </div>
            </div>

            {/* Mobile & Tablet Dropdown Menu */}
            {mobileMenuOpen && (
                <nav
                    aria-label="Mobile navigation"
                    className="border-b border-[#e2e4dc] bg-[#f5f6ef] px-4 py-4 shadow-sm lg:hidden"
                >
                    <div className="mx-auto flex max-w-[1440px] flex-col gap-2 sm:px-4">
                        {/* Search bar only for mobile (since md+ shows it in top bar) */}
                        <div className="mb-1 md:hidden">
                            <SearchInput />
                        </div>

                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={closeMobileMenu}
                                className="rounded-lg px-3.5 py-2.5 text-base font-medium text-[#151817] transition-colors duration-150 ease-out hover:bg-[#e2e4dc] hover:text-[#146b35]"
                            >
                                {link.label}
                            </Link>
                        ))}

                        <hr className="my-1.5 border-[#c3c7be]/70" />

                        <div className="flex items-center gap-2 px-1 py-1">
                            <IconButton
                                href="/wishlist"
                                ariaLabel="Wishlist"
                                onClick={closeMobileMenu}
                            >
                                <svg
                                    className="h-5 w-5"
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
                                onClick={closeMobileMenu}
                                className="relative"
                            >
                                <svg
                                    className="h-5 w-5"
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
                                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#a8ef16] ring-2 ring-[#f5f6ef]" />
                            </IconButton>
                        </div>

                        <div className="flex flex-col gap-2 sm:flex-row">
                            <Button
                                href="/login"
                                variant="outline"
                                onClick={closeMobileMenu}
                                className="w-full"
                            >
                                Log in
                            </Button>
                            <Button
                                href="/sell"
                                variant="primary"
                                onClick={closeMobileMenu}
                                className="group w-full"
                            >
                                Start selling
                                <svg
                                    className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
                </nav>
            )}
        </header>
    );
};

export default Navbar;