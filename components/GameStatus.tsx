/**
 * GameStatus Component
 * Displays current game state, scores, players, and turn controls.
 */
"use client";

import { Team, Player, Clue, PlayerRole } from "@/types/game";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface GameStatusProps {
    players: Player[];
    currentTurn: Team;
    redRemaining: number;
    blueRemaining: number;
    lastClue: Clue | null;
    guessesMade: number;  // NEW: Track guesses made this turn
    winner: Team | null;
    yourTeam: Team | null;
    yourRole: PlayerRole | null;
    onEndTurn: () => void;
    onResetGame: () => void;
}

export function GameStatus({
    players,
    currentTurn,
    redRemaining,
    blueRemaining,
    lastClue,
    guessesMade,
    winner,
    yourTeam,
    yourRole,
    onEndTurn,
    onResetGame,
}: GameStatusProps) {
    const canEndTurn =
        yourTeam === currentTurn &&
        yourRole === PlayerRole.OPERATIVE &&
        !winner;

    const getTeamBadgeColor = (team: Team) => {
        switch (team) {
            case Team.RED:
                return "bg-red-600 hover:bg-red-700";
            case Team.BLUE:
                return "bg-blue-600 hover:bg-blue-700";
            default:
                return "bg-gray-500 hover:bg-gray-600";
        }
    };

    const getRoleBadge = (role: PlayerRole) => {
        switch (role) {
            case PlayerRole.SPYMASTER:
                return "🎭 Spymaster";
            case PlayerRole.OPERATIVE:
                return "🕵️ Operative";
            default:
                return "👀 Spectator";
        }
    };

    return (
        <div className="space-y-4">
            {/* Score Display */}
            <Card className="p-4 bg-gradient-to-r from-gray-50 to-slate-50">
                <h3 className="text-lg font-bold mb-3">📊 Score</h3>
                <div className="flex gap-4 justify-center">
                    <div
                        className={cn(
                            "flex flex-col items-center p-4 rounded-lg",
                            currentTurn === Team.RED
                                ? "bg-red-100 border-2 border-red-500"
                                : "bg-red-50"
                        )}
                    >
                        <span className="text-2xl font-bold text-red-600">
                            {redRemaining}
                        </span>
                        <span className="text-sm text-gray-700">Red Team</span>
                    </div>
                    <div
                        className={cn(
                            "flex flex-col items-center p-4 rounded-lg",
                            currentTurn === Team.BLUE
                                ? "bg-blue-100 border-2 border-blue-500"
                                : "bg-blue-50"
                        )}
                    >
                        <span className="text-2xl font-bold text-blue-600">
                            {blueRemaining}
                        </span>
                        <span className="text-sm text-gray-700">Blue Team</span>
                    </div>
                </div>
            </Card>

            {/* Last Clue */}
            {lastClue && (
                <Card className="p-4 bg-yellow-50 border-yellow- 300">
                    <h3 className="text-sm font-bold mb-1 text-gray-700">
                        💡 Current Clue
                    </h3>
                    <p className="text-xl font-bold text-gray-900">
                        {lastClue.word} - {lastClue.count === -1 ? "∞" : lastClue.count}
                    </p>
                    {yourRole === PlayerRole.OPERATIVE && yourTeam === currentTurn && (
                        <div className="mt-2 p-2 bg-blue-100 rounded border border-blue-300">
                            <p className="text-sm font-semibold text-blue-800">
                                Guesses Remaining:{" "}
                                <span className="text-lg">
                                    {lastClue.guesses_remaining - guessesMade}
                                </span>
                                {" / " + lastClue.guesses_remaining}
                            </p>
                        </div>
                    )}
                </Card>
            )}

            {/* Winner Display */}
            {winner && (
                <Card className="p-4 bg-gradient-to-r from-green-100 to-emerald-100 border-2 border-green-500">
                    <h3 className="text-2xl font-bold text-center text-green-800">
                        🎉 {winner} Team Wins!
                    </h3>
                </Card>
            )}

            {/* Players List */}
            <Card className="p-4">
                <h3 className="text-lg font-bold mb-3">👥 Players</h3>
                <div className="space-y-2">
                    {players.map((player) => (
                        <div
                            key={player.id}
                            className="flex items-center justify-between p-2 rounded bg-gray-50"
                        >
                            <span className="font-medium">{player.nickname}</span>
                            <div className="flex gap-2">
                                <Badge className={getTeamBadgeColor(player.team)}>
                                    {player.team}
                                </Badge>
                                <Badge variant="outline">{getRoleBadge(player.role)}</Badge>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Turn Controls */}
            <div className="flex gap-2">
                {canEndTurn && (
                    <Button
                        onClick={onEndTurn}
                        className="flex-1 bg-orange-600 hover:bg-orange-700"
                    >
                        End Turn
                    </Button>
                )}
                {winner && (
                    <Button
                        onClick={onResetGame}
                        className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                        New Game
                    </Button>
                )}
            </div>
        </div>
    );
}
