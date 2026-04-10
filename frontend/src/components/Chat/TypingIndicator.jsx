export default function TypingIndicator() {
  return (
    <div className="flex justify-start mb-4">
      <div className="bg-gray-800/40 p-4 rounded-2xl rounded-bl-none flex gap-1">
        <span className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" />
        <span className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:0.2s]" />
        <span className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:0.4s]" />
      </div>
    </div>
  );
}