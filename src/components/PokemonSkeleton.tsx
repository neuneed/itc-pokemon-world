export function PokemonSkeleton() {
    return (
        <div className="bg-white border border-gray-300 rounded-lg p-4 text-center">
            <div className="w-full h-28 mb-2 bg-gray-200 rounded animate-pulse" />
            <div className="h-5 w-3/4 mx-auto mb-2 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 w-1/2 mx-auto bg-gray-200 rounded animate-pulse" />
        </div>
    );
}
