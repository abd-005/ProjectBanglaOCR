"use client";
import { useState } from "react";
import { Camera, Image as ImageIcon } from "lucide-react";

export default function CameraScreen({ onCapture }) {
  const [preview, setPreview] = useState(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <h2 className="text-2xl font-bold mb-8">ছবির নমুনা দিন</h2>
      
      {!preview ? (
        <div className="grid grid-cols-1 gap-4 w-full">
          <label className="flex flex-col items-center justify-center h-48 bg-slate-900 border-2 border-dashed border-slate-700 rounded-3xl cursor-pointer hover:border-indigo-500">
            <Camera className="w-10 h-10 mb-2 text-indigo-500" />
            <span>সরাসরি ছবি তুলুন</span>
            <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFile} />
          </label>
          <label className="flex flex-col items-center justify-center h-24 bg-slate-900 border border-slate-800 rounded-3xl cursor-pointer">
            <div className="flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-slate-400" />
              <span>গ্যালারি থেকে নিন</span>
            </div>
            <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
          </label>
        </div>
      ) : (
        <div className="w-full">
          <img src={preview} className="rounded-3xl mb-6 w-full border border-slate-700 shadow-2xl" alt="Preview" />
          <div className="flex gap-3">
            <button onClick={() => setPreview(null)} className="flex-1 py-4 bg-slate-800 rounded-2xl">আবার ছবি নিন</button>
            <button onClick={() => onCapture(preview)} className="flex-1 py-4 bg-indigo-600 rounded-2xl font-bold">জমা দিন</button>
          </div>
        </div>
      )}
    </div>
  );
}