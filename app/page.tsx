"use client";

import { useState, useEffect } from "react";
import PlayerSelector from "@/components/PlayerSelector";
import PlayerCharts from "@/components/PlayerCharts";
import { PlayerReport } from "@/types/report";


export default function HomePage() {
  const [selectedPlayer, setSelectedPlayer] = useState<string>("");
  const [report, setReport] = useState<PlayerReport | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

useEffect(() => {
  if (!selectedPlayer) return;

  let cancelled = false; // cleanup guard
  setLoading(true);

  const api = process.env.NEXT_PUBLIC_API_URL;

  const load = async () => {
    try {
      const res = await fetch(`${api}/report?batter=${encodeURIComponent(selectedPlayer)}`);
      if (!cancelled) {
        const data = await res.json();
        setReport(data);
      }
    } catch (err) {
      if (!cancelled) console.error(err);
    } finally {
      if (!cancelled) setLoading(false);
    }
  };

  load();

  return () => {
    cancelled = true;
  };
}, [selectedPlayer]);


  return (
    <div className="max-w-4xl mx-auto p-8 space-y-10">
      <h1 className="text-3xl font-bold mb-4">Cricket Analytics Guru</h1>

      <PlayerSelector onSelect={setSelectedPlayer} />

      {loading && <p className="text-gray-500">Loading report…</p>}

      {report && <PlayerCharts report={report} />}
    </div>
  );
}
