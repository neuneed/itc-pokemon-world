import { NormalizedPokemon } from '@/types/pokemon';
import Image from 'next/image';

interface PokemonCardProps {
    pokemon: NormalizedPokemon;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
    return (
        <div className="bg-white border border-gray-300 p-4 text-center hover:shadow-lg transition-shadow">
            <h3 className="text-base text-gray-800 lowercase mb-1">
                {pokemon.name}
            </h3>
            <div className="flex justify-center items-center h-20 mb-2">
                <Image
                    src={pokemon.imageUrl}
                    alt={pokemon.name}
                    width={80}
                    height={80}
                    className="w-20"
                    loading="lazy"
                    style={{ color: 'transparent' }}
                />
            </div>
            <p className="text-sm">Number: {pokemon.id}</p>
        </div>
    );
}
