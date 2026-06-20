import { useCallback, useMemo, useEffect } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import defaultTeams from './data/defaultTeams';
import { generateRoundOf32 } from './utils/bracketGenerator';
import GroupStage from './components/GroupStage';
import ThirdPlaceRanking from './components/ThirdPlaceRanking';
import RoundOf32 from './components/RoundOf32';

const INITIAL_THIRD_RANKING = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];

export default function App() {
  const [groups, setGroups] = useLocalStorage('groupToRo32_groups', defaultTeams);
  const [thirdRanking, setThirdRanking] = useLocalStorage('groupToRo32_thirdRanking', INITIAL_THIRD_RANKING);
  const [dark, setDark] = useLocalStorage('groupToRo32_dark', false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  useEffect(() => {
    setGroups((prev) => {
      if (!prev || !prev[0] || typeof prev[0].teams[0] === 'string') {
        return defaultTeams;
      }
      return prev;
    });
  }, [setGroups]);

  const handleReorder = useCallback((group, newTeams) => {
    setGroups((prev) =>
      prev.map((g) => (g.group === group ? { ...g, teams: newTeams } : g))
    );
  }, [setGroups]);

  const handleRename = useCallback((group, index, name) => {
    setGroups((prev) =>
      prev.map((g) =>
        g.group === group
          ? { ...g, teams: g.teams.map((t, i) => (i === index ? { ...t, name } : t)) }
          : g
      )
    );
  }, [setGroups]);

  const handleThirdReorder = useCallback((newRanking) => {
    setThirdRanking(newRanking);
  }, [setThirdRanking]);

  const matches = useMemo(() => generateRoundOf32(groups, thirdRanking), [groups, thirdRanking]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">Group → Round of 32</h1>
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle dark mode"
          >
            {dark ? (
              <svg className="w-5 h-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-4 items-start">
          <section className="flex-1 w-full">
            <h2 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
              Groups
            </h2>
            <GroupStage groups={groups} onReorder={handleReorder} onRename={handleRename} />
          </section>
          <section className="w-full lg:w-72 shrink-0">
            <h2 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
              3rd Place
            </h2>
            <ThirdPlaceRanking groups={groups} thirdRanking={thirdRanking} onReorder={handleThirdReorder} />
          </section>
          <section className="w-full lg:w-[26rem] shrink-0">
            <div className="lg:sticky lg:top-20">
              <h2 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                Round of 32
              </h2>
              <RoundOf32 matches={matches} />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
