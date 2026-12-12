'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavLinkProps {
    href: string;
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
}

const NavLink = ({ href, children, onClick, className = '' }: NavLinkProps) => {
    const pathname = usePathname();
    const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);

    return (
        <Link
            href={href}
            onClick={onClick}
            className={`relative py-5 text-sm font-medium transition-colors ${
                isActive
                    ? 'text-gray-900'
                    : 'text-gray-500 hover:text-gray-900'
            } ${className}`}
        >
            {children}
            {isActive && (
                <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-[#1E4631]"
                />
            )}
        </Link>
    );
};

export default NavLink;
