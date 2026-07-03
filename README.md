# Videoke Frontend

Online party karaoke — React + Tailwind + Zustand + TanStack Query.

## Architecture

Feature-based structure with separated concerns:

```
src/
├── core/                    # Shared infrastructure
│   ├── api/httpClient.ts    # HTTP abstraction
│   ├── parsers/             # Strategy: YouTubeUrlParser
│   └── session/             # Browser session persistence
├── features/room/           # Room feature module
│   ├── api/roomRepository.ts  # Repository pattern
│   ├── hooks/                 # Composable business logic
│   ├── store/                 # Zustand (domain + UI state)
│   ├── services/              # WS message dispatcher
│   ├── components/
│   └── types.ts
└── pages/                     # Thin route containers
```

| Pattern | Application |
|---------|-------------|
| **Repository** | `RoomRepository` isolates API from UI |
| **Strategy** | `YouTubeUrlParser`, `WsMessageHandler` |
| **SRP** | `roomStore` (domain) vs `uiStore` (ephemeral UI) |
| **Thin pages** | Pages compose hooks + components only |

## Setup

```bash
npm install
```

## Run

Start the backend first, then:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).
