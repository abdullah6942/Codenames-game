/**
 * RoleCard Component
 * Elegant card design inspired by the "School of the Wolf" card
 * Displays players in a specific role with decorative borders
 */
"use client";

import { Player } from "@/types/game";
import { Button } from "@/components/ui/button";

interface RoleCardProps {
    title: string;
    players: Player[];
    teamColor: "blue" | "red";
    onJoinClick: () => void;
}

export function RoleCard({ title, players, teamColor, onJoinClick }: RoleCardProps) {
    const isBlue = teamColor === "blue";

    return (
        <div className="role-card-wrapper">
            {/* Main Card Container */}
            <div className={`role-card ${isBlue ? 'role-card-blue' : 'role-card-red'}`}>
                {/* Decorative corners */}
                <div className="role-card-corner role-card-corner-tl" />
                <div className="role-card-corner role-card-corner-tr" />
                <div className="role-card-corner role-card-corner-bl" />
                <div className="role-card-corner role-card-corner-br" />

                {/* Title */}
                <div className="role-card-title">
                    <span className="role-card-title-text">{title}</span>
                </div>

                {/* Players Section */}
                <div className="role-card-content">
                    {players.length > 0 ? (
                        <div className="role-card-players">
                            {players.map((p) => (
                                <div key={p.id} className="role-card-player-name">
                                    {p.nickname}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="role-card-empty">
                            No players yet
                        </div>
                    )}
                </div>

                {/* Join Button */}
                <Button
                    onClick={onJoinClick}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold rounded-full mt-4"
                >
                    JOIN TEAM
                </Button>
            </div>

            {/* CSS Styles */}
            <style jsx>{`
                .role-card-wrapper {
                    position: relative;
                }
                
                .role-card {
                    position: relative;
                    background: linear-gradient(135deg, rgba(30, 30, 30, 0.95) 0%, rgba(20, 20, 20, 0.98) 100%);
                    border: 2px solid;
                    border-radius: 16px;
                    padding: 24px;
                    overflow: hidden;
                }
                
                .role-card-blue {
                    border-color: rgba(59, 130, 246, 0.5);
                    box-shadow: 0 0 30px rgba(59, 130, 246, 0.2), inset 0 0 20px rgba(59, 130, 246, 0.05);
                }
                
                .role-card-red {
                    border-color: rgba(239, 68, 68, 0.5);
                    box-shadow: 0 0 30px rgba(239, 68, 68, 0.2), inset 0 0 20px rgba(239, 68, 68, 0.05);
                }
                
                /* Decorative Corners */
                .role-card-corner {
                    position: absolute;
                    width: 60px;
                    height: 60px;
                    border-style: solid;
                    border-color: #d4af37;
                    opacity: 0.8;
                }
                
                .role-card-corner-tl {
                    top: 8px;
                    left: 8px;
                    border-width: 2px 0 0 2px;
                    border-radius: 0 0 4px 0;
                }
                
                .role-card-corner-tr {
                    top: 8px;
                    right: 8px;
                    border-width: 2px 2px 0 0;
                    border-radius: 0 0 0 4px;
                }
                
                .role-card-corner-bl {
                    bottom: 8px;
                    left: 8px;
                    border-width: 0 0 2px 2px;
                    border-radius: 0 4px 0 0;
                }
                
                .role-card-corner-br {
                    bottom: 8px;
                    right: 8px;
                    border-width: 0 2px 2px 0;
                    border-radius: 4px 0 0 0;
                }
                
                /* Title */
                .role-card-title {
                    text-align: center;
                    border-top: 1px solid #d4af37;
                    border-bottom: 1px solid #d4af37;
                    padding: 12px 0;
                    margin: 0 20px 24px;
                }
                
                .role-card-title-text {
                    font-family: 'Georgia', serif;
                    font-size: 16px;
                    letter-spacing: 4px;
                    color: #d4af37;
                    font-weight: 600;
                    text-transform: uppercase;
                }
                
                /* Content Area */
                .role-card-content {
                    min-height: 120px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 16px;
                }
                
                .role-card-players {
                    width: 100%;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }
                
                .role-card-player-name {
                    color: #d4af37;
                    font-size: 18px;
                    font-family: 'Georgia', serif;
                    text-align: center;
                    padding: 8px 16px;
                    background: rgba(212, 175, 55, 0.1);
                    border-radius: 8px;
                    border: 1px solid rgba(212, 175, 55, 0.3);
                }
                
                .role-card-empty {
                    color: rgba(212, 175, 55, 0.4);
                    font-size: 14px;
                    font-family: 'Georgia', serif;
                    font-style: italic;
                    text-align: center;
                }
            `}</style>
        </div>
    );
}
