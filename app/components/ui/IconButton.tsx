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
        'inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-950';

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
