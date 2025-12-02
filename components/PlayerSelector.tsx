'use client';

import { useEffect, useState, useMemo, useRef } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import { useClickAway } from 'react-use';

interface PlayerSelectorProps {
  onSelect: (player: string) => void;
  value?: string;
}

export default function PlayerSelector({
  onSelect,
  value = '',
}: PlayerSelectorProps) {
  const [players, setPlayers] = useState<string[]>([]);
  const [q, setQ] = useState<string>(value);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  const ref = useRef(null);
  useClickAway(ref, () => {
    setOpen(false);
  });

  useEffect(() => {
    const api = process.env.NEXT_PUBLIC_API_URL || '';
    if (!api) {
      setPlayers([]);
      setLoading(false);
      return;
    }
    fetch(`${api}/players`)
      .then((r) => r.json())
      .then((d) => {
        setPlayers(d.players || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // filtered list by typed letters
  const filtered = useMemo(() => {
    if (!q) return players;
    return players.filter((p) => p.toLowerCase().includes(q.toLowerCase()));
  }, [players, q]);

  // grouped by first letter (A-Z)
  const grouped = useMemo(() => {
    const map = new Map<string, string[]>();
    filtered.forEach((p) => {
      const key = (p[0] || '#').toUpperCase();
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(p);
    });
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [filtered]);

  if (loading) return <p className='text-slate-400'>Loading players…</p>;

  return (
    <div className='relative' ref={ref}>
      <div className='relative'>
        <input
          type='text'
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder='Type to search for a player…'
          className='w-full p-3 pr-10 bg-slate-900/50 rounded-lg border border-indigo-500/30 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400'
        />
        <FaChevronDown
          className={`absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </div>

      {open && (
        <div className='absolute z-20 w-full mt-2 max-h-64 overflow-auto bg-slate-800/80 backdrop-blur-md border border-indigo-500/30 rounded-lg shadow-lg'>
          {filtered.length === 0 ? (
            <div className='p-3 text-sm text-slate-400'>No players found.</div>
          ) : (
            grouped.map(([letter, list]) => (
              <div key={letter} className='px-2 py-1'>
                <div className='text-xs font-bold text-indigo-300 px-2 py-1 uppercase tracking-wider'>
                  {letter}
                </div>
                <ul>
                  {list.map((p) => (
                    <li
                      key={p}
                      className='px-3 py-2 text-slate-200 hover:bg-indigo-600/50 cursor-pointer rounded-md'
                      onClick={() => {
                        onSelect(p);
                        setQ(p);
                        setOpen(false);
                      }}
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
