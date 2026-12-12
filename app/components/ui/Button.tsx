import React from 'react';
import Link from 'next/link';

type ButtonVariant = 'primary' | 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
    children: React.ReactNode;
    href?: string;
    onClick?: () => void;
    variant?: ButtonVariant;
    size?: ButtonSize;
    className?: string;
    type?: 'button' | 'submit' | 'reset';
}

const variantClasses: Record<ButtonVariant, string> = {
    primary: 'bg-[#1E4631] text-white hover:bg-[#163525] shadow-xs',
    ghost: 'text-gray-800 hover:bg-gray-100 hover:text-gray-950',
    outline: 'border border-gray-300 text-gray-800 hover:bg-gray-50',
};

const sizeClasses: Record<ButtonSize, string> = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
};

const Button = ({
    children,
    href,
    onClick,
    variant = 'primary',
    size = 'md',
    className = '',
    type = 'button',
}: ButtonProps) => {
    const baseClasses =
        'inline-flex items-center justify-center gap-1.5 rounded-md font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4631]';
    const combined = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

    if (href) {
        return (
            <Link href={href} onClick={onClick} className={combined}>
                {children}
            </Link>
        );
    }

    return (
        <button type={type} onClick={onClick} className={combined}>
            {children}
        </button>
    );
};

export default Button;
