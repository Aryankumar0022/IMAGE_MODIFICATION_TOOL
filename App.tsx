
import React, { useState, useCallback, useRef } from 'react';
import Header from './components/Header';
import ImageEditor from './components/ImageEditor';
import { ImageState, ProcessingState } from './types';
import { editImageWithPrompt } from './services/gemini';

const App: React.FC = () => {
  const [imageState, setImageState] = useState<ImageState>({
    original: null,
    edited: null,
    history: [],
  });

  const [processing, setProcessing] = useState<ProcessingState>({
    isLoading: false,
    status: 'Standby',
    error: null,
  });

  const handleUpload = (base64: string) => {
    setImageState(prev => ({
      ...prev,
      original: base64,
      edited: null,
      history: base64 ? [base64] : prev.history,
    }));
    setProcessing(prev => ({ ...prev, error: null }));
  };

  const handleEdit = async (prompt: string) => {
    if (!imageState.original && !imageState.edited) {
      setProcessing(prev => ({ ...prev, error: "No image provided." }));
      return;
    }

    const sourceImage = imageState.edited || imageState.original;
    if (!sourceImage) return;

    setProcessing({ isLoading: true, status: 'Analyzing thermal signature...', error: null });

    try {
      const result = await editImageWithPrompt(sourceImage, prompt);
      setImageState(prev => ({
        ...prev,
        edited: result,
        history: [...prev.history, result],
      }));
      setProcessing({ isLoading: false, status: 'Target Updated', error: null });
    } catch (err: any) {
      setProcessing({ isLoading: false, status: 'System Failure', error: err.message });
    }
  };

  const handleReset = () => {
    setImageState({ original: null, edited: null, history: [] });
    setProcessing({ isLoading: false, status: 'Standby', error: null });
  };

  return (
    <div className="min-h-screen flex flex-col relative font-mono">
      <div className="scanline" />
      
      <Header />

      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col items-center justify-center">
        <ImageEditor 
          imageState={imageState}
          processing={processing}
          onUpload={handleUpload}
          onEdit={handleEdit}
          onReset={handleReset}
        />
      </main>

      <footer className="p-4 bg-black/50 border-t border-emerald-900/30 text-xs text-emerald-800/60 flex justify-between items-center">
        <div>ALTITUDE: 1500FT | VELOCITY: 45KTS</div>
        <div>LAT: 47.6062° N | LON: 122.3321° W</div>
        <div>SESSION_ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</div>
      </footer>
    </div>
  );
};

export default App;
