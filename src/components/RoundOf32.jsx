export default function RoundOf32({ matches }) {
  const leftColumn = matches.slice(0, 8);
  const rightColumn = matches.slice(8, 16);

  const MatchCard = ({ match }) => (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-3 hover:shadow-lg transition-shadow">
      <div className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold mb-1.5">Match {match.id}</div>
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          {match.homeTeam.flag && (
            <img src={`https://flagcdn.com/h20/${match.homeTeam.flag}.png`} alt="" className="w-4 h-auto shrink-0 rounded-sm" onError={(e) => { e.target.style.display = 'none' }} />
          )}
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
          <span className="text-xs font-medium text-gray-800 dark:text-gray-200">{match.homeTeam.name}</span>
        </div>
        <div className="text-center text-[10px] text-gray-400 dark:text-gray-500 font-bold">VS</div>
        <div className="flex items-center gap-2">
          {match.awayTeam.flag && (
            <img src={`https://flagcdn.com/h20/${match.awayTeam.flag}.png`} alt="" className="w-4 h-auto shrink-0 rounded-sm" onError={(e) => { e.target.style.display = 'none' }} />
          )}
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
          <span className="text-xs font-medium text-gray-800 dark:text-gray-200">{match.awayTeam.name}</span>
        </div>
      </div>
      <div className="text-[10px] text-gray-400 dark:text-gray-500 mt-1.5 pt-1.5 border-t border-gray-100 dark:border-gray-700">
        {match.label}
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="space-y-2">
        {leftColumn.map((m) => (
          <MatchCard key={m.id} match={m} />
        ))}
      </div>
      <div className="space-y-2">
        {rightColumn.map((m) => (
          <MatchCard key={m.id} match={m} />
        ))}
      </div>
    </div>
  );
}
