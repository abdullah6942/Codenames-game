/**
 * Dynamic Game Page - Main entry point for Codenames gameplay
 * Handles three phases: Lobby (nickname), Setup (team/role), Playing (game)
 * Route: /game/[slug]
 */
"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useSocket } from "@/hooks/useSocket";
import {
    GameState,
    GamePhase,
    Team,
    PlayerRole,
    JoinRoomPayload,
    SetRolePayload,
    SendCluePayload,
    RevealCardPayload,
    EndTurnPayload,
    ResetGamePayload,
} from "@/types/game";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { GameBoard } from "@/components/GameBoard";
import { SpymasterControls } from "@/components/SpymasterControls";
import { GameStatus } from "@/components/GameStatus";
import { BackgroundBeams } from "@/components/ui/background-beams";

export default function GamePage() {
    const params = useParams();
    const slug = params.slug as string;
    const { socket, connected, emit, on, off } = useSocket();

    // Game state
    const [gameState, setGameState] = useState<GameState | null>(null);
    const [nickname, setNickname] = useState("");
    const [joined, setJoined] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Listen for game state updates
    useEffect(() => {
        if (!socket) return;

        const handleGameState = (state: GameState) => {
            setGameState(state);
            setError(null);
        };

        const handleError = (payload: { message: string }) => {
            setError(payload.message);
        };

        on("game_state", handleGameState);
        on("error", handleError);

        return () => {
            off("game_state", handleGameState);
            off("error", handleError);
        };
    }, [socket, on, off]);

    // Join room
    const handleJoinRoom = (e: React.FormEvent) => {
        e.preventDefault();
        if (!nickname.trim() || !connected) return;

        const payload: JoinRoomPayload = {
            slug: slug,
            nickname: nickname.trim(),
        };

        emit("join_room", payload);
        setJoined(true);
    };

    // Set role (during setup phase)
    const handleSetRole = (team: Team, role: PlayerRole) => {
        const payload: SetRolePayload = {
            slug: slug,
            team: team,
            role: role,
        };

        emit("set_role", payload);
    };

    // Start game
    const handleStartGame = () => {
        emit("start_game", { slug });
    };

    // Submit clue (Spymaster only)
    const handleSubmitClue = (word: string, count: number) => {
        const payload: SendCluePayload = {
            slug: slug,
            word: word,
            count: count,
        };

        emit("send_clue", payload);
    };

    // Reveal card (Operative only)
    const handleRevealCard = (cardIndex: number) => {
        const payload: RevealCardPayload = {
            slug: slug,
            card_index: cardIndex,
        };

        emit("reveal_card", payload);
    };

    // End turn
    const handleEndTurn = () => {
        const payload: EndTurnPayload = {
            slug: slug,
        };

        emit("end_turn", payload);
    };

    // Reset game
    const handleResetGame = () => {
        const payload: ResetGamePayload = {
            slug: slug,
        };

        emit("reset_game", payload);
    };

    // ====================================================================
    // RENDER PHASES
    // ====================================================================

    // Loading state
    if (!connected) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-neutral-950 relative">
                <Card className="p-8 max-w-md w-full text-center bg-neutral-900/80 border-neutral-800 relative z-10">
                    <div className="animate-pulse">
                        <div className="text-4xl mb-4">🔌</div>
                        <h2 className="text-xl font-bold text-neutral-200">Connecting to server...</h2>
                    </div>
                </Card>
                <BackgroundBeams />
            </div>
        );
    }

    // LOBBY PHASE: Enter nickname
    if (!joined || !gameState) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-neutral-950 relative p-4">
                <Card className="p-8 max-w-md w-full bg-neutral-900/80 border-neutral-800 relative z-10">
                    <div className="text-center mb-6">
                        <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600">
                            🕵️ Codenames
                        </h1>
                        <p className="text-neutral-500">
                            Room: <Badge variant="outline" className="border-neutral-700 text-neutral-300">{slug}</Badge>
                        </p>
                    </div>

                    {error && (
                        <Alert variant="destructive" className="mb-4">
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}

                    <form onSubmit={handleJoinRoom} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2 text-neutral-300">
                                Enter your nickname
                            </label>
                            <Input
                                type="text"
                                placeholder="Agent 007..."
                                value={nickname}
                                onChange={(e) => setNickname(e.target.value)}
                                required
                                maxLength={20}
                                className="text-lg bg-neutral-950 border-neutral-800 text-neutral-200 placeholder:text-neutral-700 focus:ring-2 focus:ring-teal-500"
                            />
                        </div>
                        <Button
                            type="submit"
                            className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-lg text-white"
                            disabled={!nickname.trim()}
                        >
                            Join Game
                        </Button>
                    </form>
                </Card>
                <BackgroundBeams />
            </div>
        );
    }

    // SETUP PHASE: Select team and role
    if (gameState.phase === GamePhase.LOBBY || gameState.phase === GamePhase.SETUP) {
        // Filter players by team and role
        const blueOperatives = gameState.players.filter(p => p.team === Team.BLUE && p.role === PlayerRole.OPERATIVE);
        const blueSpymasters = gameState.players.filter(p => p.team === Team.BLUE && p.role === PlayerRole.SPYMASTER);
        const redOperatives = gameState.players.filter(p => p.team === Team.RED && p.role === PlayerRole.OPERATIVE);
        const redSpymasters = gameState.players.filter(p => p.team === Team.RED && p.role === PlayerRole.SPYMASTER);
        const spectators = gameState.players.filter(p => p.team === Team.SPECTATOR);

        return (
            <div className="min-h-screen bg-neutral-950 relative p-4">
                {/* Top Navigation Bar */}
                <div className="max-w-7xl mx-auto relative z-10 mb-4">
                    <div className="flex justify-between items-center">
                        <div className="flex gap-2">
                            <Badge className="bg-neutral-800 text-neutral-300 border-neutral-700 px-4 py-2">
                                Admin 👑
                            </Badge>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" className="border-neutral-700 text-neutral-300 hover:bg-neutral-800" disabled>
                                News
                            </Button>
                            <Button variant="outline" className="border-neutral-700 text-neutral-300 hover:bg-neutral-800" disabled>
                                📖 Rules
                            </Button>
                            <Button variant="outline" className="border-neutral-700 text-neutral-300 hover:bg-neutral-800" disabled>
                                ⚙️ Settings
                            </Button>
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="max-w-7xl mx-auto relative z-10 mb-4">
                        <Alert variant="destructive">
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    </div>
                )}

                {/* Main 3-Column Layout */}
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid lg:grid-cols-[1fr_1.5fr_1fr] gap-4">
                        {/* LEFT COLUMN - BLUE TEAM */}
                        <div className="space-y-4">
                            <div className="bg-neutral-800 rounded-2xl px-4 py-2 text-center">
                                <span className="text-blue-400 font-bold">BLUE TEAM</span>
                            </div>

                            {/* Blue Operatives */}
                            <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-0 rounded-2xl p-4">
                                <h3 className="text-white font-bold mb-3">OPERATIVES</h3>
                                <div className="bg-blue-500/30 rounded-xl min-h-[100px] p-3 mb-3">
                                    {blueOperatives.length > 0 ? (
                                        <div className="flex flex-wrap gap-2">
                                            {blueOperatives.map(p => (
                                                <div key={p.id} className="bg-white/20 rounded-full px-3 py-1 text-white text-sm">
                                                    {p.nickname}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center text-white/50 text-sm py-8">
                                            No operatives yet
                                        </div>
                                    )}
                                </div>
                                <Button
                                    onClick={() => handleSetRole(Team.BLUE, PlayerRole.OPERATIVE)}
                                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold rounded-full"
                                >
                                    JOIN TEAM
                                </Button>
                            </Card>

                            {/* Blue Spymasters */}
                            <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-0 rounded-2xl p-4">
                                <h3 className="text-white font-bold mb-3">SPYMASTERS</h3>
                                <div className="bg-blue-500/30 rounded-xl min-h-[100px] p-3 mb-3">
                                    {blueSpymasters.length > 0 ? (
                                        <div className="flex flex-wrap gap-2">
                                            {blueSpymasters.map(p => (
                                                <div key={p.id} className="bg-white/20 rounded-full px-3 py-1 text-white text-sm">
                                                    🎭 {p.nickname}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center text-white/50 text-sm py-8">
                                            No spymasters yet
                                        </div>
                                    )}
                                </div>
                                <Button
                                    onClick={() => handleSetRole(Team.BLUE, PlayerRole.SPYMASTER)}
                                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold rounded-full"
                                >
                                    JOIN TEAM
                                </Button>
                            </Card>
                        </div>

                        {/* CENTER COLUMN - GAME SETTINGS */}
                        <div className="space-y-4">
                            {/* Spectators */}
                            <div className="text-center">
                                <div className="inline-flex items-center gap-2 bg-neutral-800 rounded-full px-4 py-2">
                                    <span className="text-neutral-300 font-bold">Spectators 👁️</span>
                                    <Badge className="bg-neutral-700">{spectators.length}</Badge>
                                </div>
                            </div>

                            {/* Game Settings Card */}
                            <Card className="bg-neutral-800 border-neutral-700 rounded-2xl p-6">
                                <h2 className="text-neutral-200 font-bold text-xl mb-4 text-center">GAME SETTINGS</h2>

                                {/* Game Mode */}
                                <div className="mb-4">
                                    <div className="flex gap-2">
                                        <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-6">
                                            <div className="text-center">
                                                <div className="font-bold">CLASSIC</div>
                                                <div className="text-xs opacity-80">4+ PLAYERS</div>
                                            </div>
                                        </Button>
                                        <Button variant="outline" className="flex-1 border-neutral-600 text-neutral-400 rounded-xl py-6" disabled>
                                            <div className="text-center">
                                                <div className="font-bold">DUET</div>
                                                <div className="text-xs opacity-60">2+ PLAYERS</div>
                                            </div>
                                        </Button>
                                    </div>
                                </div>

                                {/* Word Packs & Language */}
                                <div className="mb-4">
                                    <Button variant="outline" className="w-full border-neutral-600 text-neutral-300 hover:bg-neutral-700 rounded-xl py-4 justify-start" disabled>
                                        <div className="flex items-center gap-2">
                                            <div className="bg-orange-500 rounded px-2 py-1 text-white text-xs font-bold">ENGLISH</div>
                                            <div>
                                                <div className="font-bold text-sm">WORD PACKS & LANGUAGE</div>
                                                <div className="text-xs text-neutral-400">CODENAMES, CODENAMES: DUET</div>
                                            </div>
                                        </div>
                                    </Button>
                                </div>

                                {/* Timer */}
                                <div className="mb-4">
                                    <Button variant="outline" className="w-full border-neutral-600 text-neutral-300 hover:bg-neutral-700 rounded-xl py-4 justify-start" disabled>
                                        <div className="flex items-center gap-3">
                                            <div className="text-2xl">⏱️</div>
                                            <div>
                                                <div className="font-bold text-sm">TIMER</div>
                                                <div className="text-xs text-neutral-400">OFF</div>
                                            </div>
                                        </div>
                                    </Button>
                                </div>

                                {/* Team Management Buttons */}
                                <div className="flex gap-2 mb-4">
                                    <Button variant="outline" className="flex-1 border-neutral-600 text-neutral-300 hover:bg-neutral-700 rounded-xl" disabled>
                                        Reset Teams
                                    </Button>
                                    <Button variant="outline" className="flex-1 border-neutral-600 text-neutral-300 hover:bg-neutral-700 rounded-xl" disabled>
                                        Randomize Teams
                                    </Button>
                                </div>
                            </Card>

                            {/* Start Game Button */}
                            {gameState.players.length >= 2 ? (
                                <Button
                                    onClick={handleStartGame}
                                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold text-xl py-8 rounded-2xl"
                                >
                                    START GAME
                                </Button>
                            ) : (
                                <div className="text-center text-neutral-500 py-4">
                                    Waiting for at least 2 players to start...
                                </div>
                            )}
                        </div>

                        {/* RIGHT COLUMN - RED TEAM */}
                        <div className="space-y-4">
                            <div className="bg-neutral-800 rounded-2xl px-4 py-2 text-center">
                                <span className="text-red-400 font-bold">RED TEAM</span>
                            </div>

                            {/* Red Operatives */}
                            <Card className="bg-gradient-to-br from-red-600 to-red-700 border-0 rounded-2xl p-4">
                                <h3 className="text-white font-bold mb-3">OPERATIVES</h3>
                                <div className="bg-red-500/30 rounded-xl min-h-[100px] p-3 mb-3">
                                    {redOperatives.length > 0 ? (
                                        <div className="flex flex-wrap gap-2">
                                            {redOperatives.map(p => (
                                                <div key={p.id} className="bg-white/20 rounded-full px-3 py-1 text-white text-sm">
                                                    {p.nickname}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center text-white/50 text-sm py-8">
                                            No operatives yet
                                        </div>
                                    )}
                                </div>
                                <Button
                                    onClick={() => handleSetRole(Team.RED, PlayerRole.OPERATIVE)}
                                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold rounded-full"
                                >
                                    JOIN TEAM
                                </Button>
                            </Card>

                            {/* Red Spymasters */}
                            <Card className="bg-gradient-to-br from-red-600 to-red-700 border-0 rounded-2xl p-4">
                                <h3 className="text-white font-bold mb-3">SPYMASTERS</h3>
                                <div className="bg-red-500/30 rounded-xl min-h-[100px] p-3 mb-3">
                                    {redSpymasters.length > 0 ? (
                                        <div className="flex flex-wrap gap-2">
                                            {redSpymasters.map(p => (
                                                <div key={p.id} className="bg-white/20 rounded-full px-3 py-1 text-white text-sm">
                                                    🎭 {p.nickname}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center text-white/50 text-sm py-8">
                                            No spymasters yet
                                        </div>
                                    )}
                                </div>
                                <Button
                                    onClick={() => handleSetRole(Team.RED, PlayerRole.SPYMASTER)}
                                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold rounded-full"
                                >
                                    JOIN TEAM
                                </Button>
                            </Card>
                        </div>
                    </div>
                </div>
                <BackgroundBeams />
            </div>
        );
    }

    // PLAYING PHASE: Active game
    return (
        <div className="min-h-screen bg-neutral-950 relative p-4">
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-6">
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600">
                        🕵️ Codenames
                    </h1>
                    <p className="text-neutral-500">
                        Room: <Badge variant="outline" className="border-neutral-700 text-neutral-300">{slug}</Badge> • You are{" "}
                        <Badge className="bg-neutral-800 text-neutral-200">{gameState.your_team}</Badge>{" "}
                        <Badge variant="outline" className="border-neutral-700 text-neutral-300">
                            {gameState.your_role === PlayerRole.SPYMASTER
                                ? "🎭 Spymaster"
                                : gameState.your_role === PlayerRole.OPERATIVE
                                    ? "🕵️ Operative"
                                    : "👀 Spectator"}
                        </Badge>
                    </p>
                </div>

                {error && (
                    <Alert variant="destructive" className="mb-4">
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Main Board - 2/3 width */}
                    <div className="lg:col-span-2 space-y-4">
                        <GameBoard
                            board={gameState.board}
                            yourRole={gameState.your_role}
                            yourTeam={gameState.your_team}
                            currentTurn={gameState.current_turn}
                            onCardClick={handleRevealCard}
                            gameEnded={gameState.phase === GamePhase.ENDED}
                        />

                        {/* Spymaster Controls (only for spymasters) */}
                        {gameState.your_role === PlayerRole.SPYMASTER && !gameState.winner && (
                            <SpymasterControls
                                yourTeam={gameState.your_team!}
                                currentTurn={gameState.current_turn}
                                onSubmitClue={handleSubmitClue}
                            />
                        )}
                    </div>

                    {/* Sidebar - 1/3 width */}
                    <div>
                        <GameStatus
                            players={gameState.players}
                            currentTurn={gameState.current_turn}
                            redRemaining={gameState.red_remaining}
                            blueRemaining={gameState.blue_remaining}
                            lastClue={gameState.last_clue}
                            winner={gameState.winner}
                            yourTeam={gameState.your_team}
                            yourRole={gameState.your_role}
                            onEndTurn={handleEndTurn}
                            onResetGame={handleResetGame}
                        />
                    </div>
                </div>
            </div>
            <BackgroundBeams />
        </div>
    );
}
