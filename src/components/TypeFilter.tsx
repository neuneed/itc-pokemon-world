'use client';

import Link from 'next/link';

interface TypeFilterProps {
    types: string[];
    selectedTypes: string[];
}

export function TypeFilter({ types, selectedTypes }: TypeFilterProps) {
    const getHref = (type: string) => {
        const isSelected = selectedTypes.includes(type);
        const newTypes = isSelected
            ? selectedTypes.filter(t => t !== type)
            : [...selectedTypes, type];

        const params = new URLSearchParams();
        if (newTypes.length) params.set('type', newTypes.join(','));
        params.set('page', '1');

        return `/?${params.toString()}`;
    };

    return (
        <div className="mb-5">
            <div className="flex items-center gap-4 flex-wrap">
                <span className="text-base">Types:</span>
                {types.map((type) => {
                    const isSelected = selectedTypes.includes(type);
                    return (
                        <Link
                            key={type}
                            href={getHref(type)}
                            scroll={false}
                            className={`
                                px-4 py-4 text-base border transition-colors
                                ${isSelected
                                    ? 'bg-blue-500 text-white border-blue-500'
                                    : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                                }
                            `}
                        >
                            {type}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
