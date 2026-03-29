import React, { useState } from 'react';
import { X, Plus, Trash2, Palette as PaletteIcon } from 'lucide-react';

interface CreatePaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (name: string, colors: string[]) => void;
}

const getRandomColor = (): string => {
  const colors = [
    '#EF476F', '#FFD166', '#06D6A0', '#118AB2', '#073B4C',
    '#9D4EDD', '#FF006E', '#3A86FF', '#8338EC', '#FB5607',
    '#FFBE0B', '#FF0040', '#540D6E', '#EE4266', '#FFD23F',
    '#3BCEAC', '#0EADC9', '#142850', '#27496D', '#52796F',
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

export const CreatePaletteModal: React.FC<CreatePaletteModalProps> = ({ isOpen, onClose, onCreate }) => {
  const [paletteName, setPaletteName] = useState('');
  const [colors, setColors] = useState<string[]>(['#EF476F', '#FFD166', '#06D6A0', '#118AB2']);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleAddColor = () => {
    if (colors.length < 4) {
      setColors([...colors, getRandomColor()]);
    }
  };

  const handleRemoveColor = (index: number) => {
    if (colors.length > 2) {
      setColors(colors.filter((_, i) => i !== index));
    }
  };

  const handleColorChange = (index: number, newColor: string) => {
    const newColors = [...colors];
    newColors[index] = newColor;
    setColors(newColors);
  };

  const handleGenerateRandom = () => {
    const newColors = Array.from({ length: colors.length }, () => getRandomColor());
    setColors(newColors);
  };

  const handleCreate = () => {
    if (!paletteName.trim()) {
      setError('Please enter a palette name');
      return;
    }
    if (colors.length !== 4) {
      setError('Palette must have exactly 4 colors');
      return;
    }
    onCreate(paletteName.trim(), colors);
    setPaletteName('');
    setColors(['#EF476F', '#FFD166', '#06D6A0', '#118AB2']);
    setError('');
    onClose();
  };

  const handleClose = () => {
    setPaletteName('');
    setColors(['#EF476F', '#FFD166', '#06D6A0', '#118AB2']);
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-gradient-to-br from-black/70 via-purple-900/50 to-black/70 backdrop-blur-xl flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl rounded-3xl shadow-2xl shadow-purple-500/20 w-full max-w-lg overflow-hidden animate-slideUp border border-white/20 dark:border-gray-800/50">
        {/* Header */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 via-purple-500/10 to-pink-500/10"></div>
          <div className="flex items-center justify-between p-6 border-b border-gray-200/60 dark:border-gray-800/60 relative z-10">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl blur-md opacity-50 animate-pulse"></div>
                <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
                  <PaletteIcon size={22} className="text-white" />
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Create New Palette
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Design your perfect color scheme</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="relative group p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all duration-300"
            >
              <X size={20} className="text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200" />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-red-500/0 to-red-500/0 group-hover:from-red-500/10 group-hover:to-red-500/10 transition-all duration-300"></div>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Name Input */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
              <div className="w-1 h-4 bg-gradient-to-b from-violet-500 to-purple-500 rounded-full"></div>
              Palette Name
            </label>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 via-purple-500/20 to-pink-500/20 rounded-xl blur opacity-0 group-focus-within:opacity-100 transition-opacity duration-300"></div>
              <input
                type="text"
                value={paletteName}
                onChange={(e) => {
                  setPaletteName(e.target.value);
                  setError('');
                }}
                placeholder="e.g., Sunset Dreams"
                className="relative w-full px-4 py-3 bg-gray-50/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/60 dark:border-gray-700/60 rounded-xl focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-300 font-medium"
                autoFocus
              />
            </div>
          </div>

          {/* Colors Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                <div className="w-1 h-4 bg-gradient-to-b from-violet-500 to-purple-500 rounded-full"></div>
                Colors
                <span className="px-2 py-0.5 text-xs font-bold bg-gradient-to-r from-violet-500 to-purple-500 text-white rounded-full">
                  {colors.length}
                </span>
              </label>
              <div className="flex gap-2">
                <button
                  onClick={handleGenerateRandom}
                  className="px-3 py-1.5 text-xs font-semibold bg-gradient-to-r from-violet-500/10 via-purple-500/10 to-pink-500/10 hover:from-violet-500/20 hover:via-purple-500/20 hover:to-pink-500/20 text-violet-600 dark:text-violet-400 rounded-lg transition-all duration-300 border border-violet-200/50 dark:border-violet-800/50 hover:border-violet-300 dark:hover:border-violet-700 hover:shadow-md hover:shadow-violet-500/20"
                >
                  Randomize
                </button>
                {colors.length < 4 && (
                  <button
                    onClick={handleAddColor}
                    className="px-3 py-1.5 text-xs font-semibold bg-gradient-to-r from-green-500/10 to-emerald-500/10 hover:from-green-500/20 hover:to-emerald-500/20 text-green-600 dark:text-green-400 rounded-lg transition-all duration-300 border border-green-200/50 dark:border-green-800/50 hover:border-green-300 dark:hover:border-green-700 hover:shadow-md hover:shadow-green-500/20 flex items-center gap-1.5"
                  >
                    <Plus size={14} className="group-hover:rotate-90 transition-transform duration-300" />
                    Add
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 bg-gradient-to-br from-gray-50/80 via-gray-100/50 to-gray-50/80 dark:from-gray-800/50 dark:via-gray-900/30 dark:to-gray-800/50 rounded-2xl border border-gray-200/50 dark:border-gray-700/50">
              {colors.map((color, index) => (
                <div key={index} className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-violet-500/20 group-hover:via-purple-500/20 group-hover:to-pink-500/20 rounded-2xl transition-all duration-300 blur-sm"></div>
                  <div className="relative">
                    <input
                      type="color"
                      value={color}
                      onChange={(e) => handleColorChange(index, e.target.value)}
                      className="w-full aspect-square rounded-2xl cursor-pointer border-2 border-gray-200 dark:border-gray-700 hover:border-violet-400 dark:hover:border-violet-500 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/30 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:scale-105"
                      style={{ backgroundColor: color }}
                    />
                    {colors.length > 2 && (
                      <button
                        onClick={() => handleRemoveColor(index)}
                        className="absolute -top-2 -right-2 p-1.5 bg-gradient-to-br from-red-500 to-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 hover:shadow-lg shadow-red-500/30 border-2 border-white dark:border-gray-800"
                        title="Remove color"
                      >
                        <Trash2 size={12} />
                      </button>
                    )}
                    <div className="text-center mt-2">
                      <span className="text-xs font-mono font-semibold text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700">
                        {color.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-orange-500/20 to-red-500/20 blur-lg"></div>
              <div className="relative p-4 bg-gradient-to-r from-red-50 via-orange-50 to-red-50 dark:from-red-900/30 dark:via-orange-900/30 dark:to-red-900/30 border border-red-200/60 dark:border-red-800/60 rounded-xl">
                <div className="flex items-center gap-2">
                  <span className="text-lg">⚠️</span>
                  <p className="text-sm font-medium text-red-600 dark:text-red-400">{error}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/5 via-purple-500/5 to-pink-500/5"></div>
          <div className="flex gap-3 p-6 border-t border-gray-200/60 dark:border-gray-800/60 relative z-10">
            <button
              onClick={handleClose}
              className="flex-1 px-4 py-3 text-gray-700 dark:text-gray-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/60 dark:border-gray-700/60 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 hover:shadow-md"
            >
              Cancel
            </button>
            <button
              onClick={handleCreate}
              disabled={colors.length !== 4 || !paletteName.trim()}
              className={`group relative flex-1 px-4 py-3 text-white overflow-hidden rounded-xl font-semibold transition-all duration-300 ${
                colors.length !== 4 || !paletteName.trim()
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover:shadow-2xl hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600"></div>
              <div className={`absolute inset-0 bg-gradient-to-r from-violet-400 via-purple-400 to-pink-400 transition-opacity duration-300 ${
                colors.length !== 4 || !paletteName.trim() ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'
              }`}></div>
              <span className="relative">
                Create Palette
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
