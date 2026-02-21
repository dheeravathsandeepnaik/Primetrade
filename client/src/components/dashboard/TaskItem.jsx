import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { CheckCircle, Edit2, Trash2 } from 'lucide-react';

export default function TaskItem({
    task,
    isEditing,
    startEdit,
    cancelEdit,
    handleUpdate,
    handleDelete,
    toggleComplete,
    editTitle,
    setEditTitle,
    editDesc,
    setEditDesc
}) {
    return (
        <Card
            className={`group transition-all hover:shadow-md transition-all ${task.completed ? 'opacity-70 bg-gray-50/50 border-transparent shadow-none' : 'border-gray-100'}`}
        >
            <CardContent className="p-4 sm:p-5 flex items-center gap-4">
                <div className="flex-shrink-0">
                    <button
                        onClick={() => toggleComplete(task)}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${task.completed
                            ? 'bg-green-500 border-green-500 text-white shadow-lg shadow-green-200'
                            : 'border-gray-200 hover:border-blue-400'
                            }`}
                    >
                        {task.completed && <CheckCircle size={14} strokeWidth={3} />}
                    </button>
                </div>

                {isEditing ? (
                    <div className="flex flex-col sm:flex-row gap-3 flex-1">
                        <Input
                            autoFocus
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            className="h-10 text-sm"
                        />
                        <Input
                            value={editDesc}
                            onChange={(e) => setEditDesc(e.target.value)}
                            className="h-10 text-sm"
                        />
                        <div className="flex gap-2">
                            <Button onClick={() => handleUpdate(task._id)} size="sm">Save</Button>
                            <Button variant="ghost" onClick={cancelEdit} size="sm">Cancel</Button>
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-0.5">
                            <h3 className={`font-bold transition-all truncate ${task.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>{task.title}</h3>
                            {task.completed && (
                                <span className="px-2 py-0.5 rounded-full bg-green-50 text-green-600 text-[10px] font-bold uppercase tracking-wider">Completed</span>
                            )}
                        </div>
                        <p className={`text-sm tracking-tight truncate ${task.completed ? 'text-gray-400' : 'text-gray-500'}`}>{task.description || "No description provided."}</p>
                    </div>
                )}

                {!isEditing && (
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => startEdit(task)}
                            className="h-8 w-8 text-gray-400 hover:text-blue-600 hover:bg-blue-50"
                        >
                            <Edit2 size={14} />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(task._id)}
                            className="h-8 w-8 text-gray-400 hover:text-red-500 hover:bg-red-50"
                        >
                            <Trash2 size={14} />
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
