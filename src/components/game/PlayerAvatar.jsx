import React from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

export default function PlayerAvatar({ player, onRemove, isSelected, size = "md" }) {
  const sizeClasses = {
    sm: "w-10 h-10 text-sm",
    md: "w-14 h-14 text-lg",
    lg: "w-20 h-20 text-2xl"
  };

  const isMale = player.gender === "male";

  return (
    <motion.div
      className="relative flex flex-col items-center gap-1"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      whileHover={{ scale: 1.05 }}
    >
      <div
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-outfit font-bold uppercase relative
          ${isSelected
            ? "ring-4 ring-accent shadow-lg shadow-accent/30"
            : isMale
              ? "ring-2 ring-blue-400/50"
              : "ring-2 ring-pink-400/50"
          }
          ${isMale
            ? "bg-gradient-to-br from-blue-500/30 to-blue-700/30 text-blue-300"
            : "bg-gradient-to-br from-pink-500/30 to-pink-700/30 text-pink-300"
          }`}
      >
        {player.name.charAt(0)}
        {isSelected && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-accent"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
      </div>
      <span className="text-xs font-space text-foreground/80 truncate max-w-16 text-center">
        {player.name}
      </span>
      {onRemove && (
        <button
          onClick={(e) => { e.stopPropagation(); onRemove(player.id); }}
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center hover:scale-110 transition-transform"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </motion.div>
  );
}