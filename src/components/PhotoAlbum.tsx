import React, { useState, useRef } from 'react';
import { PhotoItem } from '../types';
import { PRESET_GALLERY_OPTIONS } from '../data/defaultContent';
import {
  Image,
  Plus,
  Heart,
  Calendar,
  MapPin,
  Trash2,
  Edit2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Upload,
  Layers,
  Grid,
  Check,
  X,
  Smile
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { romanticAudio } from '../utils/audioSynth';

interface PhotoAlbumProps {
  photos: PhotoItem[];
  onAddPhoto: (photo: PhotoItem) => void;
  onUpdatePhoto: (id: string, updated: Partial<PhotoItem>) => void;
  onDeletePhoto: (id: string) => void;
  onSelectPhotoModal?: (photo: PhotoItem) => void;
}

export const PhotoAlbum: React.FC<PhotoAlbumProps> = ({
  photos,
  onAddPhoto,
  onUpdatePhoto,
  onDeletePhoto,
}) => {
  const [viewMode, setViewMode] = useState<'polaroid' | 'grid'>('polaroid');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPickerOpen, setIsPickerOpen] = useState<boolean>(false);
  const [editingPhoto, setEditingPhoto] = useState<PhotoItem | null>(null);
  const [selectedPreview, setSelectedPreview] = useState<PhotoItem | null>(null);

  // New photo form state
  const [newUrl, setNewUrl] = useState<string>('');
  const [newCaption, setNewCaption] = useState<string>('');
  const [newDate, setNewDate] = useState<string>('');
  const [newLocation, setNewLocation] = useState<string>('');
  const [newSticker, setNewSticker] = useState<string>('💖');
  const [newFilter, setNewFilter] = useState<PhotoItem['filter']>('romantic');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const STICKERS = ['💖', '🎂', '🧸', '✨', '🌹', '💌', '💫', '🥂', '🌸', '💍', '🎈', '🥰'];
  const FILTERS: { id: PhotoItem['filter']; label: string }[] = [
    { id: 'none', label: 'Original' },
    { id: 'romantic', label: 'Romantic Pink' },
    { id: 'warm', label: 'Warm Sunset' },
    { id: 'vintage', label: 'Vintage Film' },
    { id: 'dreamy', label: 'Dreamy Glow' },
    { id: 'bw', label: 'Monochrome' },
  ];

  const getFilterStyle = (filter?: PhotoItem['filter']) => {
    switch (filter) {
      case 'romantic':
        return 'contrast-105 saturate-125 sepia-[0.15] hue-rotate-[-10deg]';
      case 'warm':
        return 'contrast-105 saturate-120 sepia-[0.25]';
      case 'vintage':
        return 'contrast-115 brightness-95 sepia-[0.4]';
      case 'dreamy':
        return 'contrast-100 brightness-110 saturate-110 blur-[0.3px]';
      case 'bw':
        return 'grayscale contrast-120';
      default:
        return '';
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setNewUrl(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreatePhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl) return;

    const photo: PhotoItem = {
      id: 'photo_' + Date.now(),
      url: newUrl,
      caption: newCaption || 'A Precious Memory with You ❤️',
      date: newDate || 'Special Day',
      location: newLocation || 'In My Heart',
      sticker: newSticker,
      filter: newFilter,
      rotation: (Math.random() - 0.5) * 6,
      isLiked: true
    };

    onAddPhoto(photo);
    romanticAudio.playChime(698.46);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 }
    });

    // Reset Form
    setNewUrl('');
    setNewCaption('');
    setNewDate('');
    setNewLocation('');
    setIsPickerOpen(false);
  };

  const handleLikeToggle = (photo: PhotoItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const nextState = !photo.isLiked;
    onUpdatePhoto(photo.id, { isLiked: nextState });

    if (nextState) {
      romanticAudio.playChime(783.99);
      confetti({
        particleCount: 25,
        spread: 40,
        origin: { x: 0.5, y: 0.6 },
        colors: ['#f43f5e', '#fb7185', '#ffffff']
      });
    }
  };

  const currentPhoto = photos[activeIndex] || photos[0];

  return (
    <div className="relative w-full rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-950/80 to-purple-950/40 border border-rose-500/30 p-6 sm:p-8 md:p-10 shadow-2xl backdrop-blur-xl">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-rose-500/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-500 flex items-center justify-center text-white shadow-lg shadow-pink-500/30">
            <Image className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-rose-100">
                Pyara sa Photo Album 📸
              </h2>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-sans border border-rose-500/30">
                {photos.length} Memories
              </span>
            </div>
            <p className="text-xs text-rose-300/70">
              Preserving our most beautiful smiles & unforgettable moments
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* View toggle */}
          <div className="flex items-center rounded-xl bg-slate-800/80 p-1 border border-slate-700">
            <button
              onClick={() => setViewMode('polaroid')}
              className={`p-1.5 rounded-lg text-xs flex items-center gap-1 transition-all ${
                viewMode === 'polaroid' ? 'bg-rose-500 text-white shadow' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Polaroid Slider"
            >
              <Layers className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg text-xs flex items-center gap-1 transition-all ${
                viewMode === 'grid' ? 'bg-rose-500 text-white shadow' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Grid Album"
            >
              <Grid className="w-4 h-4" />
            </button>
          </div>

          {/* Add / Choose Photo Button */}
          <button
            onClick={() => setIsPickerOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs sm:text-sm font-medium shadow-lg shadow-rose-500/30 hover:scale-105 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add / Choose Photo</span>
          </button>
        </div>
      </div>

      {/* Main Content Area: Polaroid Slider or Grid */}
      <div className="my-8">
        {photos.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-rose-500/30 rounded-3xl p-6">
            <p className="text-slate-400 mb-4 font-sans">No photos in the album yet.</p>
            <button
              onClick={() => setIsPickerOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-rose-500 text-white text-sm font-medium hover:bg-rose-600 transition-all"
            >
              Add First Photo ❤️
            </button>
          </div>
        ) : viewMode === 'polaroid' ? (
          /* Single Polaroid Showcase with Next/Prev navigation */
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-full max-w-md">
              {/* Polaroid Frame */}
              <motion.div
                key={currentPhoto?.id}
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-white text-slate-800 p-4 sm:p-5 pb-6 sm:pb-8 rounded-2xl shadow-2xl border border-slate-200 cursor-pointer"
                style={{
                  transform: `rotate(${currentPhoto?.rotation || 0}deg)`
                }}
                onClick={() => setSelectedPreview(currentPhoto)}
              >
                {/* Cute Sticker */}
                {currentPhoto?.sticker && (
                  <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-rose-50 border-2 border-rose-300 flex items-center justify-center text-xl shadow-md z-10 animate-bounce">
                    {currentPhoto.sticker}
                  </div>
                )}

                {/* Like Button */}
                <button
                  onClick={(e) => handleLikeToggle(currentPhoto, e)}
                  className="absolute top-6 left-6 p-2 rounded-full bg-slate-900/60 text-white backdrop-blur-md hover:scale-110 transition-all z-10"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      currentPhoto?.isLiked ? 'fill-rose-500 text-rose-500' : 'text-white'
                    }`}
                  />
                </button>

                {/* Photo Image with Filter */}
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 shadow-inner">
                  <img
                    src={currentPhoto?.url}
                    alt={currentPhoto?.caption}
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${getFilterStyle(
                      currentPhoto?.filter
                    )}`}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Handwritten Caption */}
                <div className="mt-4 text-center">
                  <p className="font-casual text-xl sm:text-2xl font-bold text-slate-800 tracking-wide">
                    {currentPhoto?.caption}
                  </p>
                  <div className="flex items-center justify-center gap-4 mt-2 text-xs text-slate-500 font-sans">
                    {currentPhoto?.date && (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-rose-500" />
                        {currentPhoto.date}
                      </span>
                    )}
                    {currentPhoto?.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-rose-500" />
                        {currentPhoto.location}
                      </span>
                    )}
                  </div>
                </div>

                {/* Hover actions */}
                <div className="mt-3 flex items-center justify-center gap-2 pt-2 border-t border-slate-100 opacity-90">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingPhoto(currentPhoto);
                    }}
                    className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-medium flex items-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeletePhoto(currentPhoto.id);
                    }}
                    className="px-3 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-medium flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" /> Delete
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPreview(currentPhoto);
                    }}
                    className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-medium flex items-center gap-1"
                  >
                    <Maximize2 className="w-3 h-3" /> Zoom
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Slider Navigation Bar */}
            <div className="flex items-center gap-4 mt-6">
              <button
                onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : photos.length - 1))}
                className="p-2.5 rounded-full bg-slate-800/80 hover:bg-rose-500 text-white border border-slate-700 shadow-md transition-all active:scale-95"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-1.5">
                {photos.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`h-2 rounded-full transition-all ${
                      activeIndex === i ? 'w-6 bg-rose-500' : 'w-2 bg-slate-700 hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => setActiveIndex((prev) => (prev < photos.length - 1 ? prev + 1 : 0))}
                className="p-2.5 rounded-full bg-slate-800/80 hover:bg-rose-500 text-white border border-slate-700 shadow-md transition-all active:scale-95"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          /* Grid View */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedPreview(photo)}
                className="group relative bg-white text-slate-800 p-4 rounded-2xl shadow-lg border border-slate-200 cursor-pointer hover:shadow-2xl transition-all hover:-translate-y-1"
              >
                {photo.sticker && (
                  <div className="absolute top-2 right-2 w-8 h-8 rounded-full bg-rose-50 border border-rose-300 flex items-center justify-center text-sm shadow z-10">
                    {photo.sticker}
                  </div>
                )}
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 mb-3">
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${getFilterStyle(
                      photo.filter
                    )}`}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="font-casual text-lg font-bold text-slate-800 line-clamp-1">
                  {photo.caption}
                </h4>
                <div className="flex items-center justify-between text-xs text-slate-500 mt-1">
                  <span>{photo.date || 'Sweet Memory'}</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => handleLikeToggle(photo, e)}
                      className="p-1 text-rose-500 hover:scale-110"
                    >
                      <Heart
                        className={`w-4 h-4 ${photo.isLiked ? 'fill-rose-500 text-rose-500' : ''}`}
                      />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingPhoto(photo);
                      }}
                      className="p-1 text-slate-400 hover:text-slate-600"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeletePhoto(photo.id);
                      }}
                      className="p-1 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL 1: Choose / Upload Photo Picker */}
      <AnimatePresence>
        {isPickerOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 border border-rose-500/30 p-6 sm:p-8 shadow-2xl text-slate-100"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-rose-400" />
                  <h3 className="text-xl font-bold font-heading text-rose-100">
                    Add Photo to Memory Album
                  </h3>
                </div>
                <button
                  onClick={() => setIsPickerOpen(false)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreatePhoto} className="mt-6 space-y-5">
                {/* Method A: Upload File or choose preset */}
                <div>
                  <label className="block text-xs font-semibold text-rose-300 uppercase tracking-wider mb-2">
                    Step 1: Choose Photo (Upload from Device or Select Aesthetic Preset)
                  </label>

                  {/* Device File Input */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="p-4 rounded-2xl border-2 border-dashed border-rose-500/40 hover:border-rose-400 bg-rose-500/10 hover:bg-rose-500/20 text-rose-200 flex flex-col items-center justify-center gap-2 transition-all"
                    >
                      <Upload className="w-6 h-6 text-rose-400" />
                      <span className="text-sm font-medium">Upload from Computer / Phone</span>
                      <span className="text-[11px] text-slate-400">JPG, PNG, WebP supported</span>
                    </button>

                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      accept="image/*"
                      className="hidden"
                    />

                    {/* Or URL input */}
                    <div className="flex flex-col justify-center gap-1.5 p-3 rounded-2xl bg-slate-800/60 border border-slate-700">
                      <span className="text-xs text-slate-300 font-medium">Or Paste Image URL</span>
                      <input
                        type="url"
                        placeholder="https://images.unsplash.com/..."
                        value={newUrl}
                        onChange={(e) => setNewUrl(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
                      />
                    </div>
                  </div>

                  {/* Curated Preset Moments */}
                  <div className="mb-4">
                    <span className="text-xs text-slate-400 block mb-2 font-medium">
                      Or Pick a Romantic Aesthetic Preset:
                    </span>
                    <div className="grid grid-cols-4 sm:grid-cols-4 gap-2">
                      {PRESET_GALLERY_OPTIONS.map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setNewUrl(item.url)}
                          className={`relative rounded-xl overflow-hidden aspect-[4/3] border-2 transition-all group ${
                            newUrl === item.url ? 'border-rose-500 ring-2 ring-rose-500/40 scale-105' : 'border-slate-800 hover:border-rose-400'
                          }`}
                        >
                          <img
                            src={item.url}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <span className="absolute inset-x-0 bottom-0 p-1 bg-black/70 text-[10px] text-white truncate text-center">
                            {item.tag}
                          </span>
                          {newUrl === item.url && (
                            <div className="absolute top-1 right-1 p-0.5 rounded-full bg-rose-500 text-white">
                              <Check className="w-3 h-3" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Live preview */}
                  {newUrl && (
                    <div className="relative w-full h-40 rounded-2xl overflow-hidden border border-rose-500/40 bg-slate-950 flex items-center justify-center mb-4">
                      <img
                        src={newUrl}
                        alt="Preview"
                        className={`w-full h-full object-cover ${getFilterStyle(newFilter)}`}
                      />
                      <span className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-black/60 text-[11px] text-rose-200 backdrop-blur-md">
                        Selected Photo Preview
                      </span>
                    </div>
                  )}
                </div>

                {/* Step 2: Details */}
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-rose-300 uppercase tracking-wider">
                    Step 2: Caption & Romantic Memories
                  </label>

                  <div>
                    <input
                      type="text"
                      placeholder="Write a sweet caption (e.g., That beautiful birthday smile ❤️)"
                      value={newCaption}
                      onChange={(e) => setNewCaption(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Date (e.g. 14 Feb / Birthday Night)"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
                    />
                    <input
                      type="text"
                      placeholder="Location (e.g. Sunset Point / My Heart)"
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
                    />
                  </div>

                  {/* Stickers */}
                  <div>
                    <span className="text-xs text-slate-400 block mb-1.5 font-medium">
                      Select Cute Sticker:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {STICKERS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setNewSticker(s)}
                          className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg transition-all ${
                            newSticker === s
                              ? 'bg-rose-500 text-white scale-110 shadow-md'
                              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Filters */}
                  <div>
                    <span className="text-xs text-slate-400 block mb-1.5 font-medium">
                      Choose Romantic Filter:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {FILTERS.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setNewFilter(f.id)}
                          className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                            newFilter === f.id
                              ? 'bg-rose-500 text-white shadow'
                              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Submit button */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsPickerOpen(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm hover:bg-slate-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!newUrl}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-semibold shadow-lg shadow-rose-500/30 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none transition-all"
                  >
                    Save to Album ❤️
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: Edit Photo Details */}
      <AnimatePresence>
        {editingPhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-3xl bg-slate-900 border border-rose-500/30 p-6 shadow-2xl text-slate-100"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                <h3 className="text-lg font-bold text-rose-100">Edit Photo Details</h3>
                <button
                  onClick={() => setEditingPhoto(null)}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Caption</label>
                  <input
                    type="text"
                    value={editingPhoto.caption}
                    onChange={(e) => setEditingPhoto({ ...editingPhoto, caption: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-100"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Date</label>
                    <input
                      type="text"
                      value={editingPhoto.date || ''}
                      onChange={(e) => setEditingPhoto({ ...editingPhoto, date: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Location</label>
                    <input
                      type="text"
                      value={editingPhoto.location || ''}
                      onChange={(e) => setEditingPhoto({ ...editingPhoto, location: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-400 block mb-1.5">Sticker</label>
                  <div className="flex flex-wrap gap-2">
                    {STICKERS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setEditingPhoto({ ...editingPhoto, sticker: s })}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-base ${
                          editingPhoto.sticker === s ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                  <button
                    onClick={() => setEditingPhoto(null)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      onUpdatePhoto(editingPhoto.id, editingPhoto);
                      setEditingPhoto(null);
                    }}
                    className="px-5 py-2 rounded-xl bg-rose-500 text-white text-xs font-semibold hover:bg-rose-600"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 3: Fullscreen Zoom Lightbox */}
      <AnimatePresence>
        {selectedPreview && (
          <div
            onClick={() => setSelectedPreview(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg cursor-pointer"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-slate-900 rounded-3xl overflow-hidden border border-rose-500/30 shadow-2xl p-4 sm:p-6"
            >
              <button
                onClick={() => setSelectedPreview(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-rose-500 z-10 transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full max-h-[70vh] rounded-2xl overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={selectedPreview.url}
                  alt={selectedPreview.caption}
                  className={`w-full max-h-[70vh] object-contain ${getFilterStyle(selectedPreview.filter)}`}
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-slate-200">
                <div>
                  <h3 className="font-casual text-2xl sm:text-3xl font-bold text-rose-100">
                    {selectedPreview.caption} {selectedPreview.sticker}
                  </h3>
                  <p className="text-xs text-rose-300/80 font-sans mt-1">
                    {selectedPreview.date} • {selectedPreview.location}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => handleLikeToggle(selectedPreview, e)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-medium"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        selectedPreview.isLiked ? 'fill-rose-500 text-rose-500' : ''
                      }`}
                    />
                    <span>{selectedPreview.isLiked ? 'Loved' : 'Love'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
