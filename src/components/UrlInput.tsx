import { useState, useEffect } from "react";

const STORAGE_KEY = "devicepreview_favorites";
const MAX_FAVORITES = 3;

interface Props {
  value: string;
  onChange: (url: string) => void;
  onSubmit: (url: string) => void;
}

function loadFavorites(): string[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

function saveFavorites(favs: string[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favs));
}

export default function UrlInput({ value, onChange, onSubmit }: Props) {
  const [favorites, setFavorites] = useState<string[]>(loadFavorites);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = value.trim();
    if (!url) return;
    onSubmit(url);
    // Auto-save to favorites (move to front, deduplicate, max 3)
    setFavorites((prev) => {
      const filtered = prev.filter((f) => f !== url);
      return [url, ...filtered].slice(0, MAX_FAVORITES);
    });
  };

  const removeFavorite = (fav: string) => {
    setFavorites((prev) => prev.filter((f) => f !== fav));
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://app.powerbi.com/view?r=... או כל URL אחר"
          required
          className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          style={{ direction: "ltr" }}
        />
        <button
          type="submit"
          className="px-6 py-3 rounded-xl text-white font-semibold text-sm"
          style={{ background: "#1A56DB" }}
        >
          הצג ▶
        </button>
      </form>

      {favorites.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {favorites.map((fav) => (
            <div key={fav} className="flex items-center gap-1 bg-white border border-gray-200 rounded-lg px-3 py-1 text-xs">
              <button
                onClick={() => { onChange(fav); onSubmit(fav); }}
                className="text-blue-600 hover:text-blue-800 max-w-[180px] truncate"
                title={fav}
                style={{ direction: "ltr" }}
              >
                ⭐ {new URL(fav).hostname}
              </button>
              <button
                onClick={() => removeFavorite(fav)}
                className="text-gray-400 hover:text-red-500 ml-1 font-bold"
                title="הסר"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
