export default function PromptScreen({ onNext }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <h2 className="text-xl font-medium text-slate-400 mb-2">ধাপ ১: খাতায় লিখুন</h2>
      <div className="w-full p-8 bg-slate-900 border border-slate-800 rounded-[2rem] shadow-inner mb-8">
        <p className="text-2xl text-center leading-relaxed text-indigo-100">
          "পদ্মা নদীর উপরে বিশাল সেতু আমাদের অহংকার।"
        </p>
      </div>
      <p className="text-sm text-slate-500 mb-10 text-center">
        উপরের বাক্যটি একটি সাদা কাগজে লিখে নিচের বাটনে ক্লিক করুন।
      </p>
      <button 
        onClick={onNext}
        className="w-full py-4 bg-white text-black hover:bg-slate-200 rounded-2xl font-bold transition-all"
      >
        আমি লিখেছি, ছবি তুলব
      </button>
    </div>
  );
}