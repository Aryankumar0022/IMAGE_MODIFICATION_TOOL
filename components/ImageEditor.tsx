
import React, { useState } from 'react';
import { ImageState, ProcessingState } from '../types';

interface ImageEditorProps {
  imageState: ImageState;
  processing: ProcessingState;
  onUpload: (base64: string) => void;
  onEdit: (prompt: string) => void;
  onReset: () => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ 
  imageState, 
  processing, 
  onUpload, 
  onEdit,
  onReset 
}) => {
  const [prompt, setPrompt] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpload(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !processing.isLoading) {
      onEdit(prompt);
      setPrompt('');
    }
  };

  const currentView = imageState.edited || imageState.original;

  return (
    <div className="w-full max-w-5xl flex flex-col gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Panel: Preview */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="relative aspect-video bg-black border border-emerald-900/30 rounded-lg overflow-hidden flex items-center justify-center group">
            {currentView ? (
              <>
                <img 
                  src={currentView} 
                  alt="Feed" 
                  className="w-full h-full object-contain"
                />
                {/* Overlay details */}
                <div className="absolute inset-0 pointer-events-none p-4 flex flex-col justify-between">
                  <div className="flex justify-between items-start text-[10px] text-emerald-500/70 font-bold">
                    <div>
                      [CAM_01]<br />
                      F: 1.8<br />
                      ISO: 800
                    </div>
                    <div className="text-right">
                      UTC: {new Date().toISOString().split('T')[1].slice(0, 8)}<br />
                      BAT: 92%
                    </div>
                  </div>
                  <div className="flex justify-center items-center">
                    <div className="w-48 h-48 border border-emerald-500/20 rounded-full flex items-center justify-center">
                       <div className="w-1 h-32 bg-emerald-500/10 absolute rotate-90" />
                       <div className="w-1 h-32 bg-emerald-500/10 absolute" />
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <label className="cursor-pointer flex flex-col items-center gap-4 p-12 text-emerald-700 hover:text-emerald-500 transition-colors">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm font-bold uppercase tracking-widest">Upload Aerial Imagery</span>
                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
              </label>
            )}

            {/* Loading Overlay */}
            {processing.isLoading && (
              <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-4 z-10">
                <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                <div className="text-emerald-500 text-xs font-bold animate-pulse uppercase">
                  {processing.status}
                </div>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex gap-4">
             <button 
               onClick={onReset}
               className="px-6 py-2 border border-red-900/50 bg-red-900/10 text-red-500 text-xs font-bold uppercase hover:bg-red-900/20 transition-all"
             >
               Reset System
             </button>
             {currentView && (
               <a 
                 href={currentView} 
                 download="recon_intel.png"
                 className="px-6 py-2 border border-emerald-900/50 bg-emerald-900/10 text-emerald-500 text-xs font-bold uppercase hover:bg-emerald-900/20 transition-all flex items-center gap-2"
               >
                 Archive Intel
               </a>
             )}
          </div>
        </div>

        {/* Right Panel: Prompts & History */}
        <div className="flex flex-col gap-6">
          <div className="p-6 bg-emerald-950/10 border border-emerald-900/30 rounded-lg flex flex-col gap-4">
            <h2 className="text-emerald-500 text-xs font-bold uppercase tracking-widest border-b border-emerald-900/30 pb-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full" />
              Modification Protocol
            </h2>
            
            <form onSubmit={handlePromptSubmit} className="flex flex-col gap-4">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ex: 'Add a massive creature in the tree line', 'Retro 1980s VHS filter', 'Increase moonlight fog'..."
                className="w-full h-32 bg-black border border-emerald-900/50 rounded p-3 text-emerald-400 text-xs focus:ring-1 focus:ring-emerald-500 outline-none resize-none placeholder:text-emerald-900"
              />
              <button 
                type="submit"
                disabled={!currentView || processing.isLoading || !prompt.trim()}
                className="w-full py-3 bg-emerald-600 text-black font-bold uppercase text-xs tracking-widest hover:bg-emerald-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                Execute Command
              </button>
            </form>

            {processing.error && (
              <div className="p-3 bg-red-950/20 border border-red-900/50 text-red-500 text-[10px] font-bold uppercase">
                ERROR: {processing.error}
              </div>
            )}
          </div>

          <div className="flex-grow p-6 bg-emerald-950/5 border border-emerald-900/30 rounded-lg flex flex-col gap-4">
            <h2 className="text-emerald-700 text-xs font-bold uppercase tracking-widest border-b border-emerald-900/30 pb-2">
              Mission History
            </h2>
            <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
              {imageState.history.map((img, idx) => (
                <div 
                  key={idx} 
                  className="w-20 h-20 border border-emerald-900/30 bg-black cursor-pointer hover:border-emerald-500 transition-colors overflow-hidden"
                  onClick={() => {
                    // Logic to swap back to history item could go here
                  }}
                >
                  <img src={img} alt={`History ${idx}`} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all opacity-50 hover:opacity-100" />
                </div>
              ))}
              {imageState.history.length === 0 && (
                <div className="text-[10px] text-emerald-900 uppercase font-bold italic">No prior logs found...</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;
