/**
 * SpymasterControls Component
 * Only visible to Spymasters. Allows submitting clues.
 */
"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Team } from "@/types/game";

interface SpymasterControlsProps {
    yourTeam: Team;
    currentTurn: Team;
    onSubmitClue: (word: string, count: number) => void;
}

export function SpymasterControls({
    yourTeam,
    currentTurn,
    onSubmitClue,
}: SpymasterControlsProps) {
    const [word, setWord] = useState("");
    const [count, setCount] = useState(1);

    const canSubmitClue = yourTeam === currentTurn;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (word.trim() && count > 0 && canSubmitClue) {
            onSubmitClue(word.trim().toUpperCase(), count);
            setWord("");
            setCount(1);
        }
    };

    return (
        <Card className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 border-2 border-purple-300">
            <h3 className="text-lg font-bold mb-3 text-purple-900">
                🎭 Spymaster Controls
            </h3>
            <form onSubmit={handleSubmit} className="flex gap-3">
                <Input
                    type="text"
                    placeholder="Enter clue word..."
                    value={word}
                    onChange={(e) => setWord(e.target.value)}
                    disabled={!canSubmitClue}
                    className="flex-1"
                />
                <Input
                    type="number"
                    min="1"
                    max="9"
                    value={count}
                    onChange={(e) => setCount(parseInt(e.target.value) || 1)}
                    disabled={!canSubmitClue}
                    className="w-20"
                />
                <Button
                    type="submit"
                    disabled={!canSubmitClue || !word.trim()}
                    className="bg-purple-600 hover:bg-purple-700"
                >
                    Send Clue
                </Button>
            </form>
            {!canSubmitClue && (
                <p className="text-sm text-gray-600 mt-2">
                    Wait for your team&apos;s turn to give a clue.
                </p>
            )}
        </Card>
    );
}
