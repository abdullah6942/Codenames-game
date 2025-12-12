/**
 * RulesModal Component
 * Modal displaying game rules with collapsible sections
 */
"use client";

import { useState } from "react";
import { X, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RulesModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface RuleSection {
    id: string;
    title: string;
    icon: string;
    content: React.ReactNode;
    defaultOpen?: boolean;
}

export function RulesModal({ isOpen, onClose }: RulesModalProps) {
    const [openSections, setOpenSections] = useState<string[]>([
        "setup",
        "spymasters",
    ]);

    if (!isOpen) return null;

    const toggleSection = (sectionId: string) => {
        setOpenSections((prev) =>
            prev.includes(sectionId)
                ? prev.filter((id) => id !== sectionId)
                : [...prev, sectionId]
        );
    };

    const sections: RuleSection[] = [
        {
            id: "setup",
            title: "SETUP AND ROLES",
            icon: "🎭",
            content: (
                <div className="space-y-2 text-white text-center">
                    <p>• Players split into two teams: <strong>Blue</strong> and <strong>Red</strong>.</p>
                    <p>• Each team has at least one <strong>Spymaster</strong> and <strong>Operative</strong>.</p>
                    <p>• A 5x5 grid of <strong>25 codename cards</strong> is shown on the table.</p>
                </div>
            ),
        },
        {
            id: "spymasters",
            title: "SPYMASTERS",
            icon: "🕵️",
            content: (
                <div className="grid md:grid-cols-2 gap-4 text-white">
                    <div>
                        <p>• See which cards belong to each team - these cards are <strong>secret</strong> to Operatives.</p>
                    </div>
                    <div>
                        <p>• Give <strong>one-word</strong> clues and a number to help teammates guess their team's cards.</p>
                    </div>
                </div>
            ),
        },
        {
            id: "operatives",
            title: "OPERATIVES",
            icon: "🔍",
            content: (
                <div className="grid md:grid-cols-2 gap-4 text-white">
                    <div>
                        <p>• Don't know which cards belong to which team.</p>
                    </div>
                    <div>
                        <p>• Work together to guess the right cards based on the Spymaster's clue.</p>
                    </div>
                </div>
            ),
        },
        {
            id: "cardTypes",
            title: "CARD TYPES",
            icon: "📋",
            content: (
                <div className="space-y-3 text-white">
                    <p className="text-center">
                        <strong>Each word on the grid is secretly assigned to one of four categories:</strong>
                    </p>
                    <p>• <strong className="text-blue-400">Blue cards</strong> - Blue team must contact these.</p>
                    <p>• <strong className="text-red-400">Red cards</strong> - Red team must contact these.</p>
                    <p>• <strong>Innocent bystanders (White cards)</strong> - Safe but end your turn.</p>
                    <p>• <strong>The Assassin (Black card)</strong> - If contacted, your team instantly loses!</p>
                </div>
            ),
        },
        {
            id: "givingClues",
            title: "GIVING CLUES (SPYMASTER)",
            icon: "💬",
            content: (
                <div className="space-y-4 text-white">
                    <p className="text-center"><strong>When it's your turn:</strong></p>
                    <div className="space-y-2">
                        <p><strong>1.</strong> Try to find a <strong>one-word clue</strong> that connects to at least one, but ideally more of your team's cards.</p>
                        <p><strong>2.</strong> Add a <strong>number</strong> that tells how many of your team's cards are hinted by the clue.</p>
                        <p><strong>3.</strong> Share your clue with your Operatives.</p>
                    </div>
                    <p className="text-center mt-4"><strong>Spymasters must:</strong></p>
                    <div className="space-y-2">
                        <p>• Not say or hint anything beyond the clue.</p>
                        <p>• Not react to anything the other players say or do.</p>
                        <p>• Not give clues based on spelling, letters, or card position.</p>
                    </div>
                </div>
            ),
        },
        {
            id: "validClues",
            title: "VALID CLUES",
            icon: "💗",
            content: (
                <div className="space-y-4 text-white">
                    <p className="text-center">To keep the game fair and fun</p>

                    <div className="space-y-2">
                        <p className="flex items-center gap-2">
                            <span className="text-green-400 text-xl">✓</span>
                            <strong>Clues must:</strong>
                        </p>
                        <p className="ml-6">• Be a single word (unless agreed otherwise, e.g. "New York").</p>
                        <p className="ml-6">• Relate to the meaning of the target words.</p>
                    </div>

                    <div className="space-y-2 mt-4">
                        <p className="flex items-center gap-2">
                            <span className="text-red-400 text-xl">✗</span>
                            <strong>Clues must not:</strong>
                        </p>
                        <p className="ml-6">• Include any word on the grid (or obvious variants of them).</p>
                        <p className="ml-6">• Use foreign languages unless agreed on.</p>
                        <p className="ml-6">• Reference spelling, number of letters, or card positions.</p>
                    </div>

                    <p className="mt-4 flex items-start gap-2">
                        <span className="text-yellow-400 text-xl">💡</span>
                        <span>Not sure if a clue is allowed? Ask the opposing Spymaster privately — they are the final judge.</span>
                    </p>
                </div>
            ),
        },
        {
            id: "guessingOperatives",
            title: "GUESSING (OPERATIVES)",
            icon: "🎯",
            content: (
                <div className="space-y-4 text-white">
                    <p className="text-center"><strong>After receiving a clue, the Operatives:</strong></p>

                    <div className="space-y-2">
                        <p><strong>1. Discuss</strong> the clue and which cards might match it.</p>
                        <p><strong>2. Suggest</strong> guesses by tapping a card once.</p>
                        <p><strong>3. Confirm</strong> guesses and contact cards by tapping the guess button.</p>
                    </div>

                    <p className="mt-4 flex items-start gap-2">
                        <span className="text-green-400 text-xl">●</span>
                        <span>If the guess is correct (you hit the card that has your team's color): <strong>You may continue guessing.</strong></span>
                    </p>

                    <p className="flex items-start gap-2">
                        <span className="text-purple-400 text-xl">●</span>
                        <span>You may guess up to the number in the clue, plus one extra card. The extra guess may be used to find a card you missed in an earlier round.</span>
                    </p>

                    <p className="mt-4 flex items-start gap-2">
                        <span className="text-red-400 text-xl">●</span>
                        <span><strong>If you contact a card that's:</strong></span>
                    </p>
                    <div className="ml-6 space-y-2">
                        <p><strong>Innocent bystander</strong> - your turn ends.</p>
                        <p><strong>Opponent's color</strong> - your turn ends (and you've helped the opposing team).</p>
                        <p><strong>The Assassin</strong> - your team loses the game.</p>
                    </div>

                    <p className="mt-4">
                        You can end your turn manually if you're unsure about what to guess, or if you think that you have guessed all you could.
                    </p>
                </div>
            ),
        },
        {
            id: "specialClueNumbers",
            title: "SPECIAL CLUE NUMBERS",
            icon: "🧩",
            content: (
                <div className="space-y-3 text-white">
                    <p>• <strong>0</strong> - The clue relates to <strong>zero</strong> of your cards. Use this when you want to warn your team away from the opponent's cards.</p>
                    <p>• <strong>Unlimited</strong> - The clue relates to <strong>all</strong> remaining cards of your color. Risky but can win the game quickly!</p>
                </div>
            ),
        },
        {
            id: "gameFlow",
            title: "GAME FLOW",
            icon: "📊",
            content: (
                <div className="space-y-3 text-white">
                    <p>• Teams alternate turns.</p>
                    <p>• The team that started first needs to find <strong>9 cards</strong>, the other team finds <strong>8 cards</strong>.</p>
                    <p>• <strong>Win Condition:</strong> The first team to contact all their cards wins!</p>
                    <p>• <strong>Lose Condition:</strong> Contact the Assassin and your team loses immediately.</p>
                    <p>• The game continues until one team wins or loses.</p>
                </div>
            ),
        },
    ];

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/70 z-50"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                <div
                    className="bg-neutral-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden pointer-events-auto shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="relative bg-neutral-700 px-6 py-5 flex items-center justify-center">
                        <h1 className="text-2xl font-bold text-white">HOW TO PLAY</h1>
                        <button
                            onClick={onClose}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-neutral-300 transition-colors"
                        >
                            <X size={28} />
                        </button>
                    </div>

                    {/* Intro */}
                    <div className="px-6 py-6 text-center text-white bg-neutral-750">
                        <p>
                            Codenames is a game of word association and teamwork for two opposing teams:{" "}
                            <strong className="text-blue-400">Blue</strong> and{" "}
                            <strong className="text-red-400">Red</strong>.
                        </p>
                        <p className="mt-2">
                            Each team tries to guess their own hidden words before the other team does — but one wrong guess could lead to disaster!
                        </p>
                    </div>

                    {/* Scrollable Content */}
                    <div className="overflow-y-auto max-h-[60vh] px-6 py-4">
                        <div className="space-y-3">
                            {sections.map((section) => {
                                const isOpen = openSections.includes(section.id);
                                return (
                                    <div key={section.id}>
                                        <button
                                            onClick={() => toggleSection(section.id)}
                                            className={`w-full px-6 py-4 rounded-xl flex items-center justify-between transition-all ${isOpen
                                                    ? "bg-green-600 hover:bg-green-700"
                                                    : "bg-neutral-900 hover:bg-neutral-950"
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <span className="text-xl">{section.icon}</span>
                                                <span className="text-white font-bold text-lg">
                                                    {section.title}
                                                </span>
                                            </div>
                                            {isOpen ? (
                                                <ChevronUp className="text-white" size={24} />
                                            ) : (
                                                <ChevronDown className="text-white" size={24} />
                                            )}
                                        </button>

                                        {isOpen && (
                                            <div className="bg-neutral-700 rounded-xl mt-2 px-6 py-5">
                                                {section.content}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
