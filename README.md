# ITC Pokemon World

A streamlined, high-performance Pokémon explorer built with Next.js 16.0.8 (App Router).

[Live Preview](https://itc-pokemon-ssr.vercel.app/)

## 🏗 Architecture

The project follows a modern Server Component architecture to minimize client-side JavaScript and optimize data fetching.

```mermaid
graph TD
    subgraph Client [Client Side]
        Browser[Browser Request]
        FilterInteraction[User Filtering]
    end

    subgraph Server [Next.js Server]
        Page["HomePage (Server Component)"]
        Grid["PokemonGrid (Async Component)"]
        Service[Pokemon Service]
        Cache[Data Cache]
    end

    subgraph External [External API]
        PokeAPI[PokeAPI v2]
    end

    Browser -->|"GET /?page=1&type=fire"| Page
    FilterInteraction -->|Link Navigation| Page

    Page -->|Parse Params| Grid
    Grid -->|Request Data| Service

    Service -->|Check Cache| Cache
    Service -->|Fetch if Stale| PokeAPI

    Grid -->|Render HTML| Browser
```

## 🚀 Features

- **Server-Side Rendering (SSR)**: All initial data fetching happens on the server.
- **Efficient Pagination**: Only fetches the necessary data slice.
- **Type Filtering**: Supports multi-type intersection filtering.
- **Optimized Images**: Uses Next.js Image component for lazy loading + add imageset for optimize.
- **Strongly typed**: Strongly typed with TypeScript, separation of concerns.

## 🛠 Project Structure

- `src/lib/pokemon-service.ts`: Core business logic and API integration.
- `src/app/page.tsx`: Main entry point, orchestrating data and UI.
- `src/components/`: Reusable UI components (`PokemonCard`, `TypeFilter`, etc.).
- `src/types/`: Shared TypeScript definitions.

## 📦 Getting Started

```bash
npm install
npm run dev
# Open http://localhost:3000
```
