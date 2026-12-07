# Codenames (real-time multiplayer client)

A browser client for a real-time, multiplayer take on the word-guessing party game Codenames. Players open a room by its URL, choose a team and a role, and play together live. The server is the single source of truth, and every client renders whatever game state it pushes.

This repository contains the frontend. It talks to a separate Socket.IO game server whose Pydantic models are mirrored in `types/game.ts`.

## Features

- **Rooms by URL.** Quick start generates a room such as `/game/swift-fox`, or you can join a named room.
- **Teams and roles.** Red or blue, spymaster or operative, plus a spectator mode.
- **Role-aware board.** Operatives never receive the colours of unrevealed cards, so the server hides them from them.
- **Full turn flow.** The spymaster gives a clue, operatives reveal cards, and the team can end its turn. The server enforces the rules, the client shows the winner, and a room can be reset.
- **Typed socket layer.** `useSocket` wraps Socket.IO with reconnection and typed emit/on helpers.

## Socket events

| Client → server | Server → client |
|---|---|
| `join_room`, `set_role`, `start_game`, `send_clue`, `reveal_card`, `end_turn`, `reset_game` | `game_state`, `error` |

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Socket.IO client · Motion · shadcn/ui

## Run locally

```bash
npm install
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000 npm run dev
```

`NEXT_PUBLIC_BACKEND_URL` points at the game server and defaults to `http://localhost:8000`.

## Docker

```bash
docker build -t codenames-client .
docker run -p 3000:3000 codenames-client
```

The image uses a multi-stage Node 20 Alpine build and runs as a non-root user. It uses the `standalone` output set in `next.config.ts`.

---

A fan-made personal project. Codenames is a trademark of Czech Games Edition, and this project has no affiliation with it.
