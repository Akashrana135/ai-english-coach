import { motion } from "framer-motion";

const MessageBubble = ({ message }) => {
  const isBot = message.sender === "bot";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`flex ${isBot ? "justify-start" : "justify-end"} mb-6`}
    >
      <div
        className={`max-w-[80%] px-6 py-4 rounded-2xl backdrop-blur-md transition-all ${
          isBot
            ? "bg-gray-800/50 border border-gray-700 text-gray-100 rounded-bl-none"
            : "bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg rounded-br-none"
        }`}
      >
        <p className="text-sm leading-relaxed">{message.text}</p>
      </div>
    </motion.div>
  );
};

export default MessageBubble;