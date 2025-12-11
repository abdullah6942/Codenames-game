"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { BackgroundGradient } from "@/components/ui/background-gradient";

export default function Home() {
  const router = useRouter();
  const [customSlug, setCustomSlug] = useState("");

  const generateRandomSlug = () => {
    const adjectives = ["happy", "brave", "clever", "swift", "silent", "wise", "bold", "quick"];
    const animals = ["lion", "eagle", "shark", "wolf", "hawk", "tiger", "bear", "fox"];
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const animal = animals[Math.floor(Math.random() * animals.length)];
    return `${adj}-${animal}`;
  };

  const handleQuickStart = () => {
    const slug = generateRandomSlug();
    router.push(`/game/${slug}`);
  };

  const handleJoinRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (customSlug.trim()) {
      const slug = customSlug.trim().toLowerCase().replace(/\s+/g, "-");
      router.push(`/game/${slug}`);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 relative flex items-center justify-center p-4">
      <div className="max-w-2xl w-full relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600 drop-shadow-lg">
            🕵️ Codenames
          </h1>
          <p className="text-xl text-neutral-400">
            Play the classic word-guessing game with your friends online
          </p>
        </div>

        <BackgroundGradient className="rounded-[22px] mb-6">
          <Card className="p-6 bg-neutral-900 backdrop-blur border-0 rounded-[22px]">
            <h2 className="text-2xl font-bold mb-4 text-neutral-200">Quick Start</h2>
            <p className="text-neutral-400 mb-4">
              Create a new game room with a random name
            </p>
            <Button
              onClick={handleQuickStart}
              className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-lg py-6 text-white mt-0"
            >
              🚀 Create New Game
            </Button>
          </Card>
        </BackgroundGradient>

        <BackgroundGradient className="rounded-[22px] mb-6">
          <Card className="p-6 bg-neutral-900 backdrop-blur border-0 rounded-[22px]">
            <h2 className="text-2xl font-bold mb-4 text-neutral-200">Join Existing Game</h2>
            <p className="text-neutral-400 mb-4">
              Enter a room name to join your friends
            </p>
            <form onSubmit={handleJoinRoom} className="space-y-3 mb-0">
              <Input
                type="text"
                placeholder="e.g., happy-lion, my-game-room"
                value={customSlug}
                onChange={(e) => setCustomSlug(e.target.value)}
                className="text-lg bg-neutral-950 border-neutral-800 text-neutral-200 placeholder:text-neutral-700 focus:ring-2 focus:ring-teal-500"
              />
              <Button
                type="submit"
                disabled={!customSlug.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6 text-white"
              >
                Join Game
              </Button>
            </form>
          </Card>
        </BackgroundGradient>

        <BackgroundGradient className="rounded-[22px]">
          <Card className="p-6 bg-neutral-900 backdrop-blur border-0 rounded-[22px]">
            <h3 className="font-bold mb-2 text-neutral-200">How to Play</h3>
            <ul className="text-sm text-neutral-400 space-y-1">
              <li>• <strong className="text-neutral-300">Teams:</strong> Divide into Red and Blue teams</li>
              <li>• <strong className="text-neutral-300">Spymasters:</strong> Give one-word clues to help your team guess cards</li>
              <li>• <strong className="text-neutral-300">Operatives:</strong> Guess cards based on your Spymaster&apos;s clues</li>
              <li>• <strong className="text-neutral-300">Goal:</strong> Find all your team&apos;s cards before the other team. Avoid the assassin!</li>
            </ul>
          </Card>
        </BackgroundGradient>
      </div>
      <BackgroundBeams />
    </div>
  );
}
