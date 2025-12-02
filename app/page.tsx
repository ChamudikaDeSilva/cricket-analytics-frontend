'use client';

import { useEffect, useState } from 'react';
import PlayerSelector from '@/components/PlayerSelector';
import PlayerCharts from '@/components/PlayerCharts';
import SummaryCard from '@/components/SummaryCard';
// Assuming you have a Spinner component
import { PlayerReport } from '@/types/report';
import { FaBolt, FaTachometerAlt, FaChartLine, FaSkull } from 'react-icons/fa';
import Spinner from './Spinner';

export default function HomePage() {
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);
  const [report, setReport] = useState<PlayerReport | null>(null);
  const [loading, setLoading] = useState(false);
  const api = process.env.NEXT_PUBLIC_API_URL || '';

  useEffect(() => {
    if (!selectedPlayer) return;
    setLoading(true);
    setReport(null); // Reset previous report

    let cancelled = false;
    fetch(`${api}/report?batter=${encodeURIComponent(selectedPlayer)}`)
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled) setReport(d);
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedPlayer, api]);

  return (
    <div className='min-h-screen bg-gradient-to-br from-indigo-900 to-purple-900 text-slate-200'>
      <main className='max-w-7xl mx-auto p-4 sm:p-6 lg:p-8'>
        <header className='mb-8'>
          <h1 className='text-4xl font-extrabold text-white tracking-tight'>
            WPL Cricket Analytics
          </h1>
          <p className='text-lg text-slate-300 mt-2'>
            Player-level insights and risk analysis for 2023-2025
          </p>
        </header>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8'>
          <div className='lg:col-span-2 bg-black/20 backdrop-blur-sm p-6 rounded-xl border border-indigo-500/30 shadow-lg'>
            <h2 className='text-xl font-semibold mb-4 text-slate-200'>
              Select a Player
            </h2>
            <PlayerSelector onSelect={setSelectedPlayer} />
          </div>

          <div className='space-y-6 flex flex-col justify-around'>
            <SummaryCard
              title='Selected Player'
              value={selectedPlayer || '—'}
              subtitle='Currently viewing'
              accent='bg-blue-500'
            >
              <FaTachometerAlt className='text-white' size={20} />
            </SummaryCard>

            <SummaryCard
              title='Report Status'
              value={loading ? 'Loading…' : report ? 'Ready' : 'Idle'}
              accent='bg-teal-500'
            >
              <FaBolt className='text-white' size={20} />
            </SummaryCard>
          </div>
        </div>

        {/* top metric tiles */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
          <SummaryCard
            title='Total Balls Faced'
            value={report?.summary.balls ?? '—'}
            subtitle='All Matches'
            accent='bg-indigo-500'
          >
            <FaChartLine className='text-white' size={20} />
          </SummaryCard>
          <SummaryCard
            title='Total Runs Scored'
            value={report?.summary.runs ?? '—'}
            subtitle='All Matches'
            accent='bg-emerald-500'
          >
            <FaBolt className='text-white' size={20} />
          </SummaryCard>
          <SummaryCard
            title='Overall Strike Rate'
            value={report?.summary.sr ? report.summary.sr.toFixed(1) : '—'}
            subtitle='Runs per 100 balls'
            accent='bg-amber-500'
          >
            <FaTachometerAlt className='text-white' size={20} />
          </SummaryCard>
          <SummaryCard
            title='Total Dismissals'
            value={
              Object.values(report?.summary.dismissal_counts || {}).reduce(
                (a: any, b: any) => a + b,
                0
              ) || '—'
            }
            subtitle='All Matches'
            accent='bg-rose-500'
          >
            <FaSkull className='text-white' size={20} />
          </SummaryCard>
        </div>

        {/* charts */}
        <section className='bg-black/20 backdrop-blur-sm p-6 rounded-xl border border-indigo-500/30 shadow-lg min-h-[300px] flex items-center justify-center'>
          {!selectedPlayer ? (
            <div className='text-center text-slate-300'>
              <p className='text-lg font-medium'>
                Please select a player to view their detailed report.
              </p>
              <p>Insights and charts will appear here.</p>
            </div>
          ) : loading ? (
            <div className='flex flex-col items-center gap-4 text-slate-200'>
              <Spinner />
              <p className='text-lg font-medium'>Fetching player data...</p>
            </div>
          ) : report ? (
            <PlayerCharts report={report} />
          ) : (
            <div className='text-center text-slate-300'>
              <p className='text-lg font-medium'>
                No report data available for {selectedPlayer}.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
