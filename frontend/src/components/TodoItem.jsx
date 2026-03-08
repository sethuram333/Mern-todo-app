import React, { useState } from 'react';
import { Trash2, Edit2, Check, X } from 'lucide-react';

function TodoItem({ todo, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleToggle = () => {
    onUpdate(todo._id, { completed: !todo.completed });
  };

  const handleSaveEdit = () => {
    if (editText.trim() && editText !== todo.text) {
      onUpdate(todo._id, { text: editText.trim() });
    } else {
      setEditText(todo.text); // reset
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSaveEdit();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <div className={`group flex items-center justify-between p-4 rounded-xl border transition-all duration-200 ${todo.completed ? 'bg-slate-800/50 border-slate-700/50' : 'bg-slate-800 border-slate-600 hover:border-slate-500'}`}>
      <div className="flex items-center space-x-4 flex-1">
        <button 
          onClick={handleToggle}
          className={`w-6 h-6 rounded-md border flex items-center justify-center transition-colors ${todo.completed ? 'bg-blue-500 border-blue-500' : 'border-slate-400 hover:border-blue-400'}`}
        >
          {todo.completed && <Check className="w-4 h-4 text-white" />}
        </button>
        
        {isEditing ? (
          <div className="flex-1 flex items-center space-x-2">
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              className="flex-1 bg-slate-900 border border-slate-600 rounded px-2 py-1 text-slate-100 focus:outline-none focus:border-blue-500"
            />
            <button onClick={handleSaveEdit} className="text-green-400 hover:text-green-300 p-1">
              <Check className="w-4 h-4" />
            </button>
            <button onClick={() => { setIsEditing(false); setEditText(todo.text); }} className="text-red-400 hover:text-red-300 p-1">
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <span className={`text-lg flex-1 transition-all ${todo.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
            {todo.text}
          </span>
        )}
      </div>

      {!isEditing && (
        <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => setIsEditing(true)}
            className="p-2 text-slate-400 hover:text-blue-400 transition-colors rounded-lg hover:bg-slate-700"
            aria-label="Edit"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button 
            onClick={() => onDelete(todo._id)}
            className="p-2 text-slate-400 hover:text-red-400 transition-colors rounded-lg hover:bg-slate-700"
            aria-label="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default TodoItem;
