import React, { useState } from "react";
import { motion } from "framer-motion";
import { Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SpinWheel({ players, onSelectPlayer, isSpinning }) {
  return (
    <div className="flex flex-col items-center gap-6">
      <motion.div
        animate={isSpinning ? { rotate: 1080 } : {}}
        transition={{ duration: 2, ease: "easeOut" }}
        className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/30 via-pink-500/30 to-accent/30 border-2 border-primary/40 flex items-center justify-center relative"
      >
        <div className="absolute inset-2 rounded-full bg-card/80 flex items-center justify-center">
          <Shuffle className="w-10 h-10 text-primary" />
        </div>
        {isSpinning && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-accent/50"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
          />
        )}
      </motion.div>

      <Button
        onClick={onSelectPlayer}
        disabled={isSpinning}
        className="bg-gradient-to-r from-primary to-pink-500 hover:from-primary/90 hover:to-pink-500/90 text-primary-foreground font-outfit font-bold rounded-2xl px-8 h-12 shadow-lg shadow-primary/20"
      >
        <Shuffle className="w-4 h-4 mr-2" />
        {isSpinning ? "Spinning..." : "Spin to Select"}
      </Button>
    </div>
  );
}