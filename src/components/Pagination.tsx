'use client';

import Link from 'next/link';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    selectedTypes: string[];
}

function buildPageUrl(page: number, types: string[]): string {
    const params = new URLSearchParams();
    params.set('page', page.toString());
    if (types.length > 0) {
        params.set('type', types.join(','));
    }
    return `/?${params.toString()}`;
}

export function Pagination({
    currentPage,
    totalPages,
    selectedTypes,
}: PaginationProps) {
    const hasPrev = currentPage > 1;
    const hasNext = currentPage < totalPages;

    return (
        <div className="flex justify-center items-center gap-4 py-5">
            {hasPrev && (
                <Link
                    href={buildPageUrl(currentPage - 1, selectedTypes)}
                    className="rounded bg-blue-500 px-4 py-2 text-white"
                    scroll={false}
                >
                    Previous
                </Link>
            )}

            {hasNext && (
                <Link
                    href={buildPageUrl(currentPage + 1, selectedTypes)}
                    className="rounded bg-blue-500 px-4 py-2 text-white"
                    scroll={false}
                >
                    Next
                </Link>
            )}
        </div>
    );
}
