import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

export default function ThirdPlaceRanking({ groups, thirdRanking, onReorder }) {
  const thirdPlaceTeams = groups.map((g) => ({
    group: g.group,
    team: g.teams[2],
  }));

  const rankedTeams = thirdRanking
    .map((groupName) => thirdPlaceTeams.find((t) => t.group === groupName))
    .filter(Boolean);

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const items = Array.from(thirdRanking);
    const [moved] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, moved);
    onReorder(items);
  };

  return (
    <div>
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="third-place">
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps} className="space-y-0.5">
              {rankedTeams.map((item, index) => {
                const advancing = index < 8;
                return (
                  <Draggable key={item.group} draggableId={`third-${item.group}`} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={`flex items-center gap-1 p-1.5 rounded border transition-colors ${
                          snapshot.isDragging ? 'shadow-lg opacity-90' : ''
                        } ${
                          advancing
                            ? 'border-green-400 bg-green-50 dark:bg-green-900/30 dark:border-green-600'
                            : 'border-red-300 bg-red-50 dark:bg-red-900/30 dark:border-red-600'
                        }`}
                      >
                        <span className={`text-[9px] font-bold w-4 shrink-0 text-center ${
                          advancing ? 'text-green-700 dark:text-green-400' : 'text-red-500 dark:text-red-400'
                        }`}>
                          {index + 1}
                        </span>
                        <img
                          src={`https://flagcdn.com/h20/${item.team.flag}.png`}
                          alt=""
                          className="w-3.5 h-auto shrink-0 rounded-sm"
                          onError={(e) => { e.target.style.display = 'none' }}
                        />
                        <span className={`flex-1 text-[11px] leading-tight truncate ${
                          advancing ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'
                        }`}>
                          {item.team.name}
                        </span>
                        <span className={`text-[9px] font-semibold px-1 py-0.5 rounded ${
                          advancing
                            ? 'bg-green-200 text-green-800 dark:bg-green-800 dark:text-green-200'
                            : 'bg-red-200 text-red-800 dark:bg-red-800 dark:text-red-200'
                        }`}>
                          {advancing ? 'IN' : 'OUT'}
                        </span>
                      </div>
                    )}
                  </Draggable>
                );
              })}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}
