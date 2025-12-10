import {
    PokemonListResponse,
    PokemonDetailResponse,
    NormalizedPokemon,
    TypeListResponse,
    TypeDetailResponse,
    NamedResource,
} from '@/types/pokemon';
import { POKEAPI_BASE, PAGE_SIZE } from './constants';

const CACHE_TTL = 3600;

async function fetchJson<T>(endpoint: string): Promise<T> {
    const url = endpoint.startsWith('http') ? endpoint : `${POKEAPI_BASE}${endpoint}`;
    const res = await fetch(url, { next: { revalidate: CACHE_TTL } });
    if (!res.ok) throw new Error(`Fetch failed: ${url}`);
    return res.json();
}

/** 获取单个 Pokemon 详情并标准化 */
async function normalizePokemon(url: string): Promise<NormalizedPokemon> {
    const data = await fetchJson<PokemonDetailResponse>(url);
    return {
        id: data.id,
        name: data.name,
        types: data.types.map(t => t.type.name),
        imageUrl: data.sprites.front_default,
    };
}

async function resolvePokemonList(
    list: NamedResource[],
    page: number
): Promise<{ count: number; results: NormalizedPokemon[] }> {
    const start = (page - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE;
    const pageItems = list.slice(start, end);

    const results = await Promise.all(pageItems.map(p => normalizePokemon(p.url)));

    return { count: list.length, results };
}

export async function getPokemonTypes() {
    const data = await fetchJson<TypeListResponse>('/type');
    return data.results.map(r => r.name);
}

export async function getPokemonList(page: number) {
    const offset = (page - 1) * PAGE_SIZE;
    const data = await fetchJson<PokemonListResponse>(`/pokemon?offset=${offset}&limit=${PAGE_SIZE}`);

    const results = await Promise.all(data.results.map(p => normalizePokemon(p.url)));

    return { count: data.count, results };
}


/** 根据类型筛选 Pokemon（支持多选） */
export async function getPokemonByTypes(types: string[], page: number) {
    if (!types.length) return getPokemonList(page);

    const typeResponses = await Promise.all(
        types.map(type => fetchJson<TypeDetailResponse>(`/type/${type}`))
    );

    const pokemonLists = typeResponses.map(r => new Set(r.pokemon.map(p => p.pokemon.name)));
    const intersection = [...pokemonLists[0]].filter(name =>
        pokemonLists.every(set => set.has(name))
    );

    // 提取匹配的 Pokemon 资源
    const matched = typeResponses[0].pokemon
        .map(p => p.pokemon)
        .filter(p => intersection.includes(p.name));

    return resolvePokemonList(matched, page);
}
