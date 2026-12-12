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
            className={`relative inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-[15px] font-medium transition-colors duration-150 ease-out ${
                isActive
                    ? 'bg-[#146b35]/10 text-[#146b35]'
                    : 'text-[#4a4f48] hover:bg-[#f0f2eb] hover:text-[#151817]'
            } ${className}`}
        >
            {children}
        </Link>
    );
};

export default NavLink;
