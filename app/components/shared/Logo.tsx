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
        <Link href={href} className={`flex items-center py-3 ${className}`}>
            <Image
                src={LogoImage}
                alt="resell.hub Logo"
                width={140}
                height={40}
                className="h-9 w-auto object-contain"
                priority
            />
        </Link>
    );
};

export default Logo;
