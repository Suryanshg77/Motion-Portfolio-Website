"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { audioManager } from "@/lib/audio/AudioManager";

type SoundContextType = {
  isSoundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  playSound: (type: Parameters<typeof audioManager.play>[0]) => void;
  initAudio: () => void;
};

const SoundContext = createContext<SoundContextType>({
  isSoundEnabled: false,
  setSoundEnabled: () => {},
  playSound: () => {},
  initAudio: () => {},
});

export const SoundProvider = ({ children }: { children: React.ReactNode }) => {
  const [isSoundEnabled, setIsSoundEnabled] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("mahatvakaju_sound");
    if (saved === "true") {
      setIsSoundEnabled(true);
      audioManager.setMuted(false);
    } else {
      setIsSoundEnabled(false);
      audioManager.setMuted(true);
    }
  }, []);

  const setSoundEnabled = useCallback((enabled: boolean) => {
    setIsSoundEnabled(enabled);
    audioManager.setMuted(!enabled);
    localStorage.setItem("mahatvakaju_sound", enabled.toString());
    
    // If enabling sound, we must initialize the context
    if (enabled) {
      audioManager.init();
    }
  }, []);

  const initAudio = useCallback(() => {
    if (isSoundEnabled) {
      audioManager.init();
    }
  }, [isSoundEnabled]);

  const playSound = useCallback((type: Parameters<typeof audioManager.play>[0]) => {
    if (isSoundEnabled) {
      audioManager.play(type);
    }
  }, [isSoundEnabled]);

  return (
    <SoundContext.Provider value={{ isSoundEnabled, setSoundEnabled, playSound, initAudio }}>
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => useContext(SoundContext);
