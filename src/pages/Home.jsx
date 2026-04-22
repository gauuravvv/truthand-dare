import React, { useState } from "react";
import { motion } from "framer-motion";
import PlayerSetup from "@/components/game/PlayerSetup";
import GameBoard from "@/components/game/GameBoard";

export default function Home() {
  const [players, setPlayers] = useState([]);
  const [gameStarted, setGameStarted] = useState(false);

  const startGame = () => {
    if (players.length >= 2) {
      setGameStarted(true);
    }
  };

  const endGame = () => {
    setGameStarted(false);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent/3 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 px-4 py-8 md:py-16">
        <motion.div
          key={gameStarted ? "game" : "setup"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {!gameStarted ? (
            <PlayerSetup
              players={players}
              setPlayers={setPlayers}
              onStartGame={startGame}
            />
          ) : (
            <GameBoard
              players={players}
              onEndGame={endGame}
            />
          )}
        </motion.div>
      </div>
    </div>
  );
}