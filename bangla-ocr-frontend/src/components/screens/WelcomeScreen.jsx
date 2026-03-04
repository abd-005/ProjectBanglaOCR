export default function WelcomeScreen({ onStart }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <div className="w-20 h-20 bg-indigo-600 rounded-3xl mb-8 flex items-center justify-center shadow-[0_0_50px_rgba(79,70,229,0.3)]">
        <span className="text-4xl text-white font-bold">অ</span>
      </div>
      <h1 className="text-3xl font-bold text-center mb-4">স্বাগতম!</h1>
      <p className="text-slate-400 text-center mb-10 leading-relaxed">
        আমরা বাংলা হাতের লেখা চেনার জন্য একটি AI তৈরি করছি। শুরু করতে নিচের বাটনে ক্লিক করুন।
      </p>
      <button 
        onClick={onStart}
        className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 rounded-2xl font-bold transition-all"
      >
        শুরু করুন
      </button>
    </div>
  );
}