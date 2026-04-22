import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Eye, Flame, Users, ChevronRight } from "lucide-react";
import PlayerAvatar from "./PlayerAvatar";
import SpinWheel from "./SpinWheel";
import TruthDareCard from "./TruthDareCard";
import CategoryPicker from "./CategoryPicker";
import { getRandomQuestion, categories } from "@/lib/gameData";

export default function GameBoard({ players, onEndGame }) {
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [chosenType, setChosenType] = useState(null);
  const [question, setQuestion] = useState(null);
  const [round, setRound] = useState(1);

  const spinAndSelect = useCallback(() => {
    setIsSpinning(true);
    setSelectedPlayer(null);
    setSelectedCategory(null);
    setChosenType(null);
    setQuestion(null);

    setTimeout(() => {
      const randomPlayer = players[Math.floor(Math.random() * players.length)];
      setSelectedPlayer(randomPlayer);
      setIsSpinning(false);
    }, 2000);
  }, [players]);

  const handleCategoryConfirm = () => {
    if (!selectedCategory) return;
    // move to truth/dare choice — already handled by state
  };

  const handleChoice = (type) => {
    setChosenType(type);
    const q = getRandomQuestion(type, selectedPlayer.gender, selectedCategory);
    setQuestion(q);
  };

  const nextRound = () => {
    setSelectedPlayer(null);
    setSelectedCategory(null);
    setChosenType(null);
    setQuestion(null);
    setRound(r => r + 1);
    spinAndSelect();
  };

  const activeCat = categories.find(c => c.id === selectedCategory);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-lg mx-auto"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <Button
          variant="ghost"
          onClick={onEndGame}
          className="text-muted-foreground hover:text-foreground rounded-xl"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Exit
        </Button>
        <div className="px-3 py-1 rounded-full bg-primary/20 text-primary font-space font-medium text-sm">
          Round {round}
        </div>
        <div className="flex items-center gap-1 text-muted-foreground text-sm font-space">
          <Users className="w-4 h-4" />
          {players.length}
        </div>
      </div>

      {/* Players bar */}
      <div className="flex justify-center gap-3 mb-8 flex-wrap">
        <AnimatePresence>
          {players.map(player => (
            <PlayerAvatar
              key={player.id}
              player={player}
              isSelected={selectedPlayer?.id === player.id}
              size="sm"
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Game States */}
      <AnimatePresence mode="wait">

        {/* State 1: Idle — spin to pick */}
        {!selectedPlayer && !isSpinning && (
          <motion.div
            key="spin-idle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center"
          >
            <SpinWheel players={players} onSelectPlayer={spinAndSelect} isSpinning={false} />
            <p className="text-muted-foreground text-sm font-space mt-4">
              Tap to randomly select a player
            </p>
          </motion.div>
        )}

        {/* State 2: Spinning */}
        {isSpinning && (
          <motion.div
            key="spinning"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center"
          >
            <SpinWheel players={players} onSelectPlayer={spinAndSelect} isSpinning={true} />
            <p className="text-accent text-sm font-space mt-4 animate-pulse">
              Selecting a player...
            </p>
          </motion.div>
        )}

        {/* State 3: Player selected — pick category */}
        {selectedPlayer && !selectedCategory && (
          <motion.div
            key="category"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center gap-6 w-full"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="text-center"
            >
              <PlayerAvatar player={selectedPlayer} isSelected size="lg" />
              <h2 className="text-2xl font-outfit font-bold mt-3 text-foreground">
                {selectedPlayer.name}'s Turn!
              </h2>
              <p className="text-muted-foreground text-sm font-space mt-1">
                Select a category first
              </p>
            </motion.div>

            <div className="w-full">
              <CategoryPicker
                selectedCategory={selectedCategory}
                onSelect={setSelectedCategory}
              />
            </div>
          </motion.div>
        )}

        {/* State 4: Category chosen — pick Truth or Dare */}
        {selectedPlayer && selectedCategory && !chosenType && (
          <motion.div
            key="choose"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="text-center">
              <PlayerAvatar player={selectedPlayer} isSelected size="lg" />
              <h2 className="text-2xl font-outfit font-bold mt-3 text-foreground">
                {selectedPlayer.name}
              </h2>
              {activeCat && (
                <div className={`inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full text-xs font-space font-semibold bg-gradient-to-r ${activeCat.color} border ${activeCat.border} ${activeCat.text}`}>
                  <span>{activeCat.emoji}</span> {activeCat.label}
                </div>
              )}
              <p className="text-muted-foreground text-sm font-space mt-2">
                Now choose — Truth or Dare?
              </p>
            </div>

            <div className="flex gap-4 w-full">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleChoice("truth")}
                className="flex-1 py-8 rounded-2xl bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border-2 border-blue-400/30 flex flex-col items-center gap-3 hover:border-blue-400/60 transition-colors"
              >
                <Eye className="w-10 h-10 text-blue-300" />
                <span className="text-xl font-outfit font-bold text-blue-200">Truth</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleChoice("dare")}
                className="flex-1 py-8 rounded-2xl bg-gradient-to-br from-red-600/20 to-orange-600/20 border-2 border-red-400/30 flex flex-col items-center gap-3 hover:border-red-400/60 transition-colors"
              >
                <Flame className="w-10 h-10 text-red-300" />
                <span className="text-xl font-outfit font-bold text-red-200">Dare</span>
              </motion.button>
            </div>

            <button
              onClick={() => setSelectedCategory(null)}
              className="text-muted-foreground text-xs font-space underline hover:text-foreground transition-colors"
            >
              ← Change category
            </button>
          </motion.div>
        )}

        {/* State 5: Question displayed */}
        {chosenType && question && (
          <motion.div
            key="question"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="text-center">
              <span className="text-sm font-space text-muted-foreground">
                {selectedPlayer.name} ({selectedPlayer.gender === "male" ? "👨" : "👩"})
              </span>
              {activeCat && (
                <span className={`ml-2 text-xs font-space font-semibold ${activeCat.text}`}>
                  {activeCat.emoji} {activeCat.label}
                </span>
              )}
            </div>
            <TruthDareCard type={chosenType} question={question} onNext={nextRound} />
          </motion.div>
        )}

      </AnimatePresence>
    </motion.div>
  );
}