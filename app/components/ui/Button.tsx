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
    primary: 'bg-[#146b35] text-white hover:bg-[#146b35]/90',
    ghost: 'text-[#151817] hover:bg-[#f0f2eb] hover:text-[#146b35]',
    outline: 'border border-[#5f655c] text-[#151817] hover:bg-[#f0f2eb]',
};

const sizeClasses: Record<ButtonSize, string> = {
    sm: 'min-h-[38px] px-3.5 py-2 text-sm',
    md: 'min-h-[44px] px-5 py-2.5 text-[15px]',
    lg: 'min-h-[48px] px-6 py-3 text-base',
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
        'group inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#146b35]';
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
