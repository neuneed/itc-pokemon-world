export interface NamedResource {
    name: string;
    url: string;
}

/** Pokemon 列表响应 */
export interface PokemonListResponse {
    count: number;
    results: NamedResource[];
}

/** Pokemon 详情响应 */
export interface PokemonDetailResponse {
    id: number;
    name: string;
    types: PokemonType[];
    sprites: PokemonSprites;
    height: number;
    weight: number;
}

/** Pokemon 类型信息 */
export interface PokemonType {
    slot: number;
    type: NamedResource;
}

/** Pokemon 精灵图 */
export interface PokemonSprites {
    front_default: string;
    // 如果后续需要其他图片，可以扩展
    front_shiny?: string;
    back_default?: string;
}

/** 类型列表响应 */
export interface TypeListResponse {
    results: NamedResource[];
}

/** 类型详情响应 */
export interface TypeDetailResponse {
    pokemon: TypePokemonEntry[];
}

/** 类型中的 Pokemon 条目 */
export interface TypePokemonEntry {
    pokemon: NamedResource;
    slot?: number; // 如果 API 有这个字段
}

/** 标准化的 Pokemon 数据（用于 UI 展示） */
export interface NormalizedPokemon {
    id: number;
    name: string;
    types: string[];
    imageUrl: string;
}

/** 分页 */
export interface PaginatedResponse<T> {
    count: number;
    next?: string | null;
    previous?: string | null;
    results: T[];
}
