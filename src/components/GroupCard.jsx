import { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

const rankLabels = ['1st', '2nd', '3rd', '4th'];

const rankStyles = [
  'border-green-400 bg-green-50 dark:bg-green-900/30 dark:border-green-600',
  'border-blue-400 bg-blue-50 dark:bg-blue-900/30 dark:border-blue-600',
  'border-amber-400 bg-amber-50 dark:bg-amber-900/30 dark:border-amber-600',
  'border-gray-300 bg-gray-50 dark:bg-gray-800 dark:border-gray-600',
];

const rankLabelStyles = [
  'text-green-700 dark:text-green-400',
  'text-blue-700 dark:text-blue-400',
  'text-amber-700 dark:text-amber-400',
  'text-gray-500 dark:text-gray-400',
];

export default function GroupCard({ group, teams, onReorder, onRename }) {
  const [editingIndex, setEditingIndex] = useState(null);
  const [editValue, setEditValue] = useState('');

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const items = Array.from(teams);
    const [moved] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, moved);
    onReorder(group, items);
  };

  const startEdit = (index, name) => {
    setEditingIndex(index);
    setEditValue(name);
  };

  const saveEdit = (index) => {
    if (editValue.trim()) {
      onRename(group, index, editValue.trim());
    }
    setEditingIndex(null);
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-2">
      <h3 className="text-[11px] font-bold mb-1.5 text-center text-gray-800 dark:text-gray-200">Group {group}</h3>
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId={`group-${group}`}>
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps} className="space-y-1">
              {teams.map((team, index) => (
                <Draggable key={`${group}-${index}`} draggableId={`${group}-${index}`} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`flex items-center gap-1 p-1.5 rounded border-2 transition-colors ${
                        snapshot.isDragging ? 'shadow-lg opacity-90' : ''
                      } ${rankStyles[index]}`}
                    >
                      <span className={`text-[9px] font-bold w-4 shrink-0 text-center ${rankLabelStyles[index]}`}>
                        {rankLabels[index]}
                      </span>
                      <img
                        src={`https://flagcdn.com/h20/${team.flag}.png`}
                        alt=""
                        className="w-3.5 h-auto shrink-0 rounded-sm"
                        onError={(e) => { e.target.style.display = 'none' }}
                      />
                      {editingIndex === index ? (
                        <input
                          className="flex-1 px-1 py-0.5 text-[11px] border rounded bg-white dark:bg-gray-800 dark:text-gray-200 dark:border-gray-600"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onBlur={() => saveEdit(index)}
                          onKeyDown={(e) => e.key === 'Enter' && saveEdit(index)}
                          autoFocus
                        />
                      ) : (
                        <span
                          className={`flex-1 text-[11px] leading-tight cursor-pointer hover:underline truncate ${
                            rankLabelStyles[index]
                          }`}
                          onClick={() => startEdit(index, team.name)}
                        >
                          {team.name}
                        </span>
                      )}
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}
