import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

export default function AddTaskForm({
    onSubmit,
    onCancel,
    newTaskTitle,
    setNewTaskTitle,
    newTaskDesc,
    setNewTaskDesc
}) {
    return (
        <Card className="animate-in fade-in slide-in-from-top-4 border-2 border-blue-100 shadow-lg shadow-blue-500/5">
            <CardHeader className="pb-4">
                <CardTitle className="text-xl">New Task</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2 text-left">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Title</label>
                            <Input
                                placeholder="What needs to be done?"
                                value={newTaskTitle}
                                onChange={(e) => setNewTaskTitle(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2 text-left">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Description</label>
                            <Input
                                placeholder="Add details..."
                                value={newTaskDesc}
                                onChange={(e) => setNewTaskDesc(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 pt-2">
                        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
                        <Button type="submit" variant="premium">Create Task</Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
