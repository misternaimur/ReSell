import React from 'react';
import Link from 'next/link';

interface IconButtonProps {
    children: React.ReactNode;
    ariaLabel: string;
    href?: string;
    onClick?: () => void;
    className?: string;
}

const IconButton = ({
    children,
    ariaLabel,
    href,
    onClick,
    className = '',
}: IconButtonProps) => {
    const baseClasses =
        'inline-flex h-11 w-11 items-center justify-center rounded-lg border border-transparent text-[#4a4f48] transition-colors duration-150 ease-out hover:border-[#c3c7be]/70 hover:bg-[#f0f2eb] hover:text-[#146b35]';

    if (href) {
        return (
            <Link
                href={href}
                aria-label={ariaLabel}
                onClick={onClick}
                className={`${baseClasses} ${className}`}
            >
                {children}
            </Link>
        );
    }

    return (
        <button
            type="button"
            aria-label={ariaLabel}
            onClick={onClick}
            className={`${baseClasses} ${className}`}
        >
            {children}
        </button>
    );
};

export default IconButton;
