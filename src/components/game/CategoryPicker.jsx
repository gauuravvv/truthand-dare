import React from "react";
import { motion } from "framer-motion";
import { categories } from "@/lib/gameData";

export default function CategoryPicker({ selectedCategory, onSelect }) {
  return (
    <div className="w-full">
      <h3 className="text-center font-outfit font-semibold text-foreground/80 text-sm mb-4 uppercase tracking-widest">
        Pick a Category
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {categories.map((cat, i) => {
          const isActive = selectedCategory === cat.id;
          return (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onSelect(cat.id)}
              className={`py-4 px-2 rounded-2xl flex flex-col items-center gap-2 border-2 transition-all
                bg-gradient-to-br ${cat.color}
                ${isActive ? `${cat.border} shadow-lg` : "border-border/30 hover:border-border/60"}
              `}
            >
              <span className="text-2xl">{cat.emoji}</span>
              <span className={`text-xs font-space font-semibold ${isActive ? cat.text : "text-muted-foreground"}`}>
                {cat.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="cat-indicator"
                  className="w-1.5 h-1.5 rounded-full bg-current"
                  style={{ opacity: 1 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}