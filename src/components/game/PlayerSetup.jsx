import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserPlus, Play, Sparkles } from "lucide-react";
import { Mars, Venus } from "lucide-react";
import PlayerAvatar from "./PlayerAvatar";

export default function PlayerSetup({ players, setPlayers, onStartGame }) {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("male");

  const addPlayer = () => {
    if (!name.trim()) return;
    setPlayers([...players, {
      id: Date.now(),
      name: name.trim(),
      gender
    }]);
    setName("");
  };

  const removePlayer = (id) => {
    setPlayers(players.filter(p => p.id !== id));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addPlayer();
  };

  const menCount = players.filter(p => p.gender === "male").length;
  const womenCount = players.filter(p => p.gender === "female").length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-lg mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary mb-4"
        >
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-space font-medium">Party Game</span>
        </motion.div>
        <h1 className="text-5xl font-outfit font-black bg-gradient-to-r from-primary via-pink-400 to-accent bg-clip-text text-transparent">
          Truth or Dare
        </h1>
        <p className="text-muted-foreground font-space mt-3 text-sm">
          Add your players to get the party started
        </p>
      </div>

      {/* Add Player Form */}
      <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-6 mb-6">
        {/* <div className="flex gap-2 mb-4">
          <button
            onClick={() => setGender("male")}
            className={`flex-1 py-3 rounded-xl font-space font-medium text-sm transition-all ${
              gender === "male"
                ? "bg-blue-500/20 text-blue-300 border-2 border-blue-400/50"
                : "bg-muted/50 text-muted-foreground border-2 border-transparent hover:bg-muted"
            }`}
          >
            👨 Man
          </button>
          <button
            onClick={() => setGender("female")}
            className={`flex-1 py-3 rounded-xl font-space font-medium text-sm transition-all ${
              gender === "female"
                ? "bg-pink-500/20 text-pink-300 border-2 border-pink-400/50"
                : "bg-muted/50 text-muted-foreground border-2 border-transparent hover:bg-muted"
            }`}
          >
            👩 Woman
          </button>
        </div> */}

        <div className="flex gap-2 mb-4">
          {/* MAN */}
          <button
            onClick={() => setGender("male")}
            className={`flex-1 py-3 rounded-xl font-space font-medium text-sm transition-all flex items-center justify-center gap-2 ${gender === "male"
              ? "bg-blue-500/20 text-blue-300 border-2 border-blue-400 shadow-md shadow-blue-500/20 backdrop-blur-md"
              : "bg-muted/40 text-muted-foreground border border-transparent hover:bg-muted"
              }`}
          >
            <Mars className="w-4 h-4" />
            Man
          </button>

          {/* WOMAN */}
          <button
            onClick={() => setGender("female")}
            className={`flex-1 py-3 rounded-xl font-space font-medium text-sm transition-all flex items-center justify-center gap-2 ${gender === "female"
              ? "bg-pink-500/20 text-pink-300 border-2 border-pink-400 shadow-md shadow-pink-500/20 backdrop-blur-md"
              : "bg-muted/40 text-muted-foreground border border-transparent hover:bg-muted"
              }`}
          >
            <Venus className="w-4 h-4" />
            Woman
          </button>
        </div>

        <div className="flex gap-2">
          <Input
            placeholder="Enter player name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-muted/50 border-border/50 font-space h-12 text-foreground placeholder:text-muted-foreground"
          />
          <Button
            onClick={addPlayer}
            disabled={!name.trim()}
            className="h-12 px-4 bg-primary hover:bg-primary/90 rounded-xl"
          >
            <UserPlus className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Players List */}
      {players.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-6 mb-6"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-outfit font-semibold text-foreground/90">Players</h3>
            {/* <div className="flex gap-3 text-xs font-space">
              <span className="text-blue-300">👨 {menCount} men</span>
              <span className="text-pink-300">👩 {womenCount} women</span>
            </div> */}

            <div className="flex gap-3 text-xs font-space items-center">
              <span className="text-blue-300 flex items-center gap-1">
                <Mars className="w-3 h-3" />
                {menCount} men
              </span>

              <span className="text-pink-300 flex items-center gap-1">
                <Venus className="w-3 h-3" />
                {womenCount} women
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            <AnimatePresence>
              {players.map(player => (
                <PlayerAvatar
                  key={player.id}
                  player={player}
                  onRemove={removePlayer}
                />
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      )}

      {/* Start Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: players.length >= 2 ? 1 : 0.4 }}
      >
        <Button
          onClick={onStartGame}
          disabled={players.length < 2}
          className="w-full h-14 bg-gradient-to-r from-primary to-pink-500 hover:from-primary/90 hover:to-pink-500/90 text-primary-foreground font-outfit font-bold text-lg rounded-2xl shadow-lg shadow-primary/30"
        >
          <Play className="w-5 h-5 mr-2" />
          Start Game ({players.length} players)
        </Button>
        {players.length < 2 && (
          <p className="text-center text-muted-foreground text-xs font-space mt-2">
            Add at least 2 players to start
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}