'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

interface SearchInputProps {
    placeholder?: string;
    className?: string;
}

const SearchInput = ({
    placeholder = 'Search pre-loved items...',
    className = '',
}: SearchInputProps) => {
    const [query, setQuery] = useState('');
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = query.trim();
        if (trimmed) {
            router.push(`/products?q=${encodeURIComponent(trimmed)}`);
        } else {
            router.push('/products');
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            role="search"
            className={`relative flex items-center ${className}`}
        >
            <svg
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#5f655c]"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                viewBox="0 0 24 24"
                aria-hidden="true"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                />
            </svg>
            <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                aria-label="Search products"
                className="h-10 w-full rounded-lg border border-[#c3c7be] bg-[#f0f2eb] pr-10 pl-10 text-sm text-[#151817] placeholder-[#5f655c] transition-colors duration-150 ease-out focus:border-[#146b35] focus:bg-[#ffffff] focus:outline-none"
            />
            {query && (
                <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 inline-flex h-6 w-6 items-center justify-center rounded text-[#5f655c] transition-colors hover:bg-[#e2e4dc] hover:text-[#151817]"
                >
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
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                </button>
            )}
        </form>
    );
};

export default SearchInput;
