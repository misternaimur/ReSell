import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import LogoImage from '../assets/Logo.png';

interface LogoProps {
    href?: string;
    className?: string;
}

const Logo = ({ href = '/', className = '' }: LogoProps) => {
    return (
        <Link
            href={href}
            aria-label="ReSell Hub Home"
            className={`flex items-center py-3 ${className}`}
        >
            <span className="relative block h-12 w-56 overflow-hidden">
                <Image
                    src={LogoImage}
                    alt="ReSell Hub Logo"
                    width={448}
                    height={112}
                    priority
                    className="pointer-events-none absolute top-1/2 left-1/2 h-28 w-auto max-w-none -translate-x-1/2 -translate-y-1/2 object-contain"
                    style={{
                        filter: 'brightness(0) saturate(100%) invert(26%) sepia(62%) saturate(730%) hue-rotate(101deg) brightness(93%) contrast(92%)',
                    }}
                />
            </span>
        </Link>
    );
};

export default Logo;
