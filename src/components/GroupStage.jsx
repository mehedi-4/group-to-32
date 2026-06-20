import GroupCard from './GroupCard';

export default function GroupStage({ groups, onReorder, onRename }) {
  return (
    <div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-1.5">
        {groups.map((g) => (
          <GroupCard
            key={g.group}
            group={g.group}
            teams={g.teams}
            onReorder={onReorder}
            onRename={onRename}
          />
        ))}
      </div>
    </div>
  );
}
