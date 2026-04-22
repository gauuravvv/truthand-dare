import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Eye, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TruthDareCard({ type, question, onNext }) {
  const isTruth = type === "truth";

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question}
        initial={{ rotateY: 90, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        exit={{ rotateY: -90, opacity: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`w-full rounded-3xl p-8 min-h-64 flex flex-col items-center justify-center text-center relative overflow-hidden ${
          isTruth
            ? "bg-gradient-to-br from-blue-600/20 via-indigo-600/20 to-purple-600/20 border-2 border-blue-400/30"
            : "bg-gradient-to-br from-red-600/20 via-orange-600/20 to-yellow-600/20 border-2 border-red-400/30"
        }`}
      >
        {/* Background glow */}
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full blur-3xl opacity-20 ${
          isTruth ? "bg-blue-500" : "bg-red-500"
        }`} />

        {/* Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
          className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
            isTruth
              ? "bg-blue-500/20 text-blue-300"
              : "bg-red-500/20 text-red-300"
          }`}
        >
          {isTruth ? <Eye className="w-8 h-8" /> : <Flame className="w-8 h-8" />}
        </motion.div>

        {/* Type label */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`text-sm font-space font-bold uppercase tracking-widest mb-3 ${
            isTruth ? "text-blue-300" : "text-red-300"
          }`}
        >
          {type}
        </motion.span>

        {/* Question */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl font-outfit font-semibold text-foreground leading-relaxed max-w-md relative z-10"
        >
          {question}
        </motion.p>

        {/* Next button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <Button
            onClick={onNext}
            variant="outline"
            className="rounded-xl font-space border-border/50 hover:bg-muted/50 text-foreground"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Next Round
          </Button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}