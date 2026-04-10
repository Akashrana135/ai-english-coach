import { Mic, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const MicButton = ({ isListening, onClick, isLoading }) => {
  return (
    <div className="flex flex-col items-center gap-4">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onClick}
        disabled={isLoading}
        className={`relative p-6 rounded-full transition-all duration-500 ${
          isListening 
            ? "bg-red-500 shadow-[0_0_20px_rgba(239,68,68,0.6)]" 
            : "bg-gradient-to-tr from-purple-600 to-blue-500 shadow-[0_0_15px_rgba(139,92,246,0.4)]"
        }`}
      >
        {isListening && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0.5 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="absolute inset-0 rounded-full bg-red-500"
          />
        )}
        {isLoading ? (
          <Loader2 className="w-8 h-8 text-white animate-spin" />
        ) : (
          <Mic className="w-8 h-8 text-white relative z-10" />
        )}
      </motion.button>
      <span className="text-sm font-medium tracking-widest text-gray-400 uppercase">
        {isListening ? "Listening..." : isLoading ? "Processing..." : "Tap to Speak"}
      </span>
    </div>
  );
};

export default MicButton;