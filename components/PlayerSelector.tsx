"use client";

import { useEffect, useState } from "react";

interface PlayerSelectorProps {
  onSelect: (player: string) => void;
}

export default function PlayerSelector({ onSelect }: PlayerSelectorProps) {
  const [players, setPlayers] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const api = process.env.NEXT_PUBLIC_API_URL;
    fetch(`${api}/players`)
      .then((res) => res.json())
      .then((data) => {
        setPlayers(data.players || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-black">Loading players…</p>;

  return (
    <div className="mb-6">
      <label className="block mb-2 text-sm font-medium text-black">
        Select a Player
      </label>

      <select
        onChange={(e) => onSelect(e.target.value)}
        className="w-full p-3 border rounded-md bg-white shadow-sm text-black"
      >
        <option value="">-- Choose Player --</option>
        {players.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
    </div>
  );
}
