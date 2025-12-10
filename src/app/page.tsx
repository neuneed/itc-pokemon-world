import { Suspense } from 'react';
import {
  getPokemonList,
  getPokemonByTypes,
  getPokemonTypes,
} from '@/lib/pokemon-service';
import { PAGE_SIZE } from '@/lib/constants';
import {
  PokemonCard,
  PokemonSkeleton,
  Pagination,
  TypeFilter,
} from '@/components';

interface PageProps {
  searchParams: Promise<{ page?: string; type?: string }>;
}

function PageLayout({
  totalCount,
  filter,
  children
}: {
  totalCount: React.ReactNode;
  filter: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <p className="text-base text-gray-800 mb-4">Total: {totalCount}</p>
      {filter}
      {children}
    </>
  );
}

async function PokemonGrid({ page, types, allTypes }: { page: number; types: string[]; allTypes: string[] }) {
  const data = types.length > 0
    ? await getPokemonByTypes(types, page)
    : await getPokemonList(page);

  const totalPages = Math.ceil(data.count / PAGE_SIZE);

  if (data.results.length === 0) {
    return (
      <PageLayout
        totalCount={data.count}
        filter={<TypeFilter types={allTypes} selectedTypes={types} />}
      >
        <div className="text-center py-24 text-gray-500">
          <p>No Pokémon found for this filter.</p>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout
      totalCount={data.count}
      filter={<TypeFilter types={allTypes} selectedTypes={types} />}
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5 mb-8">
        {data.results.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        selectedTypes={types}
      />
    </PageLayout>
  );
}

function GridSkeleton({ types, allTypes }: { types: string[]; allTypes: string[] }) {
  return (
    <PageLayout
      totalCount="..."
      filter={<TypeFilter types={allTypes} selectedTypes={types} />}
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5 mb-8">
        {Array.from({ length: 24 }).map((_, i) => (
          <PokemonSkeleton key={i} />
        ))}
      </div>
    </PageLayout>
  );
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page || '1', 10) || 1);
  const selectedTypes = params.type ? params.type.split(',').filter(Boolean) : [];

  const types = await getPokemonTypes();

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-6xl mx-auto px-5 py-5">
        <h1 className="text-lg font-normal text-gray-800 mb-12 text-center">
          Welcome to Pokemon world
        </h1>

        <Suspense
          key={`${page}-${selectedTypes.join(',')}`}
          fallback={<GridSkeleton types={selectedTypes} allTypes={types} />}
        >
          <PokemonGrid page={page} types={selectedTypes} allTypes={types} />
        </Suspense>
      </main>
    </div>
  );
}
