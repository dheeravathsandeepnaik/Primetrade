import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import api from '../lib/api';
import { useNavigate } from 'react-router-dom';
import { Plus, Calendar } from 'lucide-react';

// Extracted Components
import Stats from '../components/dashboard/Stats';
import AddTaskForm from '../components/dashboard/AddTaskForm';
import TaskItem from '../components/dashboard/TaskItem';

export default function Dashboard() {
    const { user, loading } = useAuth();
    const navigate = useNavigate();
    const [tasks, setTasks] = useState([]);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskDesc, setNewTaskDesc] = useState('');
    const [isEditing, setIsEditing] = useState(null);
    const [editTitle, setEditTitle] = useState('');
    const [editDesc, setEditDesc] = useState('');
    const [isAddingTask, setIsAddingTask] = useState(false);

    useEffect(() => {
        if (!loading && !user) {
            navigate('/login');
        }
    }, [user, loading, navigate]);

    const fetchTasks = async () => {
        try {
            const res = await api.get('/tasks');
            setTasks(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (user) {
            fetchTasks();
        }
    }, [user]);

    const handleAddTask = async (e) => {
        e.preventDefault();
        try {
            await api.post('/tasks', { title: newTaskTitle, description: newTaskDesc });
            setNewTaskTitle('');
            setNewTaskDesc('');
            setIsAddingTask(false);
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteTask = async (id) => {
        try {
            await api.delete(`/tasks/${id}`);
            setTasks(tasks.filter(t => t._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    const startEdit = (task) => {
        setIsEditing(task._id);
        setEditTitle(task.title);
        setEditDesc(task.description);
    };

    const handleUpdateTask = async (id) => {
        try {
            await api.put(`/tasks/${id}`, { title: editTitle, description: editDesc });
            setIsEditing(null);
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    }

    const toggleComplete = async (task) => {
        try {
            await api.put(`/tasks/${task._id}`, { completed: !task.completed });
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    }

    if (loading || !user) {
        return (
            <div className="flex flex-col justify-center items-center h-[calc(100vh-64px)] space-y-4">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-gray-500 font-medium">Loading your dashboard...</p>
            </div>
        );
    }

    const completedTasks = tasks.filter(t => t.completed).length;
    const pendingTasks = tasks.length - completedTasks;

    return (
        <div className="min-h-[calc(100vh-64px)] bg-[#FAFAFB]">
            <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">

                <Stats
                    total={tasks.length}
                    pending={pendingTasks}
                    completed={completedTasks}
                />

                {/* Add Task Trigger */}
                {!isAddingTask && (
                    <button
                        onClick={() => setIsAddingTask(true)}
                        className="w-full py-4 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 font-medium hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-all flex items-center justify-center gap-2 group"
                    >
                        <Plus size={20} className="group-hover:rotate-90 transition-transform" />
                        Create a new task
                    </button>
                )}

                {/* Add Task Form */}
                {isAddingTask && (
                    <AddTaskForm
                        onSubmit={handleAddTask}
                        onCancel={() => setIsAddingTask(false)}
                        newTaskTitle={newTaskTitle}
                        setNewTaskTitle={setNewTaskTitle}
                        newTaskDesc={newTaskDesc}
                        setNewTaskDesc={setNewTaskDesc}
                    />
                )}

                {/* Task List */}
                <div className="grid gap-3">
                    {tasks.map((task) => (
                        <TaskItem
                            key={task._id}
                            task={task}
                            isEditing={isEditing === task._id}
                            startEdit={startEdit}
                            cancelEdit={() => setIsEditing(null)}
                            handleUpdate={handleUpdateTask}
                            handleDelete={handleDeleteTask}
                            toggleComplete={toggleComplete}
                            editTitle={editTitle}
                            setEditTitle={setEditTitle}
                            editDesc={editDesc}
                            setEditDesc={setEditDesc}
                        />
                    ))}

                    {tasks.length === 0 && !isAddingTask && (
                        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Calendar size={32} className="text-gray-300" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">Stay focused and organized</h3>
                            <p className="text-gray-500 max-w-xs mx-auto mb-8">Your task list is empty. Start by adding your first task above.</p>
                            <Button variant="premium" onClick={() => setIsAddingTask(true)}>
                                <Plus className="mr-2" size={18} /> Add First Task
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
