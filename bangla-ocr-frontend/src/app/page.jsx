"use client";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Components (We will create these next)
import WelcomeScreen from "@/components/screens/WelcomeScreen";
import PromptScreen from "@/components/screens/PromptScreen";
import CameraScreen from "@/components/screens/CameraScreen";

export default function BanglaOCRApp() {
  const [step, setStep] = useState(null);
  const [isClient, setIsClient] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    setIsClient(true);
    const hasSeenWelcome = localStorage.getItem("banglaOCR_hasSeenWelcome");
    setStep(hasSeenWelcome ? "prompt" : "welcome");
  }, []);

  const handleNext = (dataUpdate = {}) => {
    setFormData(prev => ({ ...prev, ...dataUpdate }));
    
    if (step === "welcome") {
      localStorage.setItem("banglaOCR_hasSeenWelcome", "true");
      setStep("prompt");
    } else if (step === "prompt") {
      setStep("camera");
    } else if (step === "camera") {
      // Logic for metadata or submission goes here
      console.log("Image Captured!", dataUpdate);
    }
  };

  if (!isClient || !step) return <div className="min-h-screen bg-slate-950" />;

  return (
    <main className="max-w-md mx-auto min-h-screen relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          {step === "welcome" && <WelcomeScreen onStart={() => handleNext()} />}
          {step === "prompt" && <PromptScreen onNext={() => handleNext()} />}
          {step === "camera" && <CameraScreen onCapture={(img) => handleNext({ image: img })} />}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}