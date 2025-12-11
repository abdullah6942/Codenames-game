/**
 * GameBoard Component
 * Renders the 5x5 grid of Codenames cards with role-based visibility.
 */
"use client";

import { Card as GameCard, CardColor, PlayerRole, Team } from "@/types/game";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface GameBoardProps {
    board: GameCard[];
    yourRole: PlayerRole | null;
    yourTeam: Team | null;
    currentTurn: Team;
    onCardClick: (index: number) => void;
    gameEnded: boolean;
}

export function GameBoard({
    board,
    yourRole,
    yourTeam,
    currentTurn,
    onCardClick,
    gameEnded,
}: GameBoardProps) {
    const canClickCard = (card: GameCard, index: number): boolean => {
        if (gameEnded) return false;
        if (card.revealed) return false;
        if (yourRole !== PlayerRole.OPERATIVE) return false;
        if (yourTeam !== currentTurn) return false;
        return true;
    };

    const getCardColor = (card: GameCard): string => {
        // If revealed, always show the color
        if (card.revealed) {
            switch (card.color) {
                case CardColor.RED:
                    return "bg-red-600 text-white border-red-700";
                case CardColor.BLUE:
                    return "bg-blue-600 text-white border-blue-700";
                case CardColor.NEUTRAL:
                    return "bg-amber-100 text-gray-800 border-amber-200";
                case CardColor.ASSASSIN:
                    return "bg-black text-white border-gray-900";
                default:
                    return "bg-gray-300 text-gray-800";
            }
        }

        // If spymaster, show the colors even if unrevealed
        if (yourRole === PlayerRole.SPYMASTER && card.color) {
            switch (card.color) {
                case CardColor.RED:
                    return "bg-red-100 border-red-300 text-gray-900";
                case CardColor.BLUE:
                    return "bg-blue-100 border-blue-300 text-gray-900";
                case CardColor.NEUTRAL:
                    return "bg-gray-100 border-gray-300 text-gray-900";
                case CardColor.ASSASSIN:
                    return "bg-gray-900 border-black text-white";
                default:
                    return "bg-white border-gray-300 text-gray-900";
            }
        }

        // Operative or spectator: hide unrevealed colors
        return "bg-amber-50 border-amber-300 text-gray-900 hover:bg-amber-100";
    };

    return (
        <div className="grid grid-cols-5 gap-3 p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg shadow-lg">
            {board.map((card, index) => {
                const clickable = canClickCard(card, index);
                const colorClass = getCardColor(card);

                return (
                    <Card
                        key={index}
                        onClick={() => clickable && onCardClick(index)}
                        className={cn(
                            "relative aspect-[3/2] flex items-center justify-center",
                            "transition-all duration-300 cursor-default",
                            "border-2 p-4",
                            colorClass,
                            clickable && "cursor-pointer hover:scale-105 hover:shadow-xl",
                            card.revealed && "opacity-80"
                        )}
                    >
                        <span className="text-center font-semibold text-sm md:text-base uppercase tracking-wide">
                            {card.word}
                        </span>

                        {/* Revealed indicator */}
                        {card.revealed && (
                            <div className="absolute top-1 right-1 w-3 h-3 bg-white rounded-full border border-gray-400" />
                        )}
                    </Card>
                );
            })}
        </div>
    );
}
