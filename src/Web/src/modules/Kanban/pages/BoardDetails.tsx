import { useEffect, useState, FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, MoreHorizontal, Calendar, Loader2, Trash2, Pencil, X, Save, Clock, AlertTriangle } from 'lucide-react';
import { apiTasks } from '../../../shared/services/api';
import { IMAGES } from '../../../shared/constants/assets';
import type { Task, Board } from '../../../shared/types';

const COLUMNS = [
    { id: 'To Do', title: 'To Do' },
    { id: 'Doing', title: 'Doing' },
    { id: 'Done', title: 'Done' }
];

const URGENCY_COLORS: Record<string, string> = {
    'Low': 'bg-green-100 text-green-800 border-green-200',
    'Medium': 'bg-blue-100 text-blue-800 border-blue-200',
    'High': 'bg-orange-100 text-orange-800 border-orange-200',
    'Critical': 'bg-red-100 text-red-800 border-red-200 font-bold'
};

export function BoardDetails() {
    const { boardId } = useParams();
    const navigate = useNavigate();
    const [board, setBoard] = useState<Board | null>(null);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [targetColumn, setTargetColumn] = useState<string>('To Do');
    const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
    const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
    const [isDraggingOverCol, setIsDraggingOverCol] = useState<string | null>(null);
    const [taskForm, setTaskForm] = useState({ title: '', description: '', urgency: 'Medium', estimatedHours: 0 });

    useEffect(() => { if (boardId) loadData(); }, [boardId]);

    const loadData = async () => {
        try {
            setIsLoading(true);
            const boardRes = await apiTasks.get(`/boards/${boardId}`);
            setBoard(boardRes.data);
            const tasksRes = await apiTasks.get(`/tasks?boardId=${boardId}`);
            setTasks(tasksRes.data);
        } catch (error) { console.error(error); } finally { setIsLoading(false); }
    };

    const openCreateModal = (columnId: string) => {
        setTargetColumn(columnId); setEditingTaskId(null);
        setTaskForm({ title: '', description: '', urgency: 'Medium', estimatedHours: 0 });
        setIsModalOpen(true);
    };

    const openEditModal = (task: Task) => {
        setTargetColumn(task.status); setEditingTaskId(task.id);
        setTaskForm({ title: task.title, description: task.description || '', urgency: task.urgency || 'Medium', estimatedHours: task.estimatedHours || 0 });
        setIsModalOpen(true);
    };

    const handleSaveTask = async (e: FormEvent) => {
        e.preventDefault();
        if (!taskForm.title.trim() || !boardId) return;
        try {
            if (editingTaskId) {
                const res = await apiTasks.put(`/tasks/${editingTaskId}`, {
                    title: taskForm.title, description: taskForm.description, status: targetColumn, boardId: boardId, urgency: taskForm.urgency, estimatedHours: Number(taskForm.estimatedHours)
                });
                setTasks(prev => prev.map(t => t.id === editingTaskId ? res.data : t));
            } else {
                const res = await apiTasks.post('/tasks', {
                    title: taskForm.title, description: taskForm.description, status: targetColumn, boardId: boardId, urgency: taskForm.urgency, estimatedHours: Number(taskForm.estimatedHours)
                });
                setTasks(prev => [...prev, res.data]);
            }
            setIsModalOpen(false);
        } catch (error) { alert("Failed to save task"); }
    };

    const handleDeleteTask = async (taskId: string) => {
        if(!confirm("Delete this task?")) return;
        try {
            await apiTasks.delete(`/tasks/${taskId}`);
            setTasks(prev => prev.filter(t => t.id !== taskId));
        } catch (error) { console.error(error); }
    };

    const onDragStart = (e: React.DragEvent, taskId: string) => setDraggedTaskId(taskId);
    const onDragOver = (e: React.DragEvent, colId: string) => { e.preventDefault(); if (isDraggingOverCol !== colId) setIsDraggingOverCol(colId); };
    const onDrop = async (e: React.DragEvent, newStatus: string) => {
        e.preventDefault(); setIsDraggingOverCol(null); if (!draggedTaskId) return;
        const task = tasks.find(t => t.id === draggedTaskId);
        if (!task || task.status === newStatus) return;
        const validStatus = newStatus as Task['status'];
        setTasks(prev => prev.map(t => t.id === draggedTaskId ? { ...t, status: validStatus } : t as Task));
        try { await apiTasks.put(`/tasks/${draggedTaskId}/status`, { status: validStatus }); } catch (error) { loadData(); } finally { setDraggedTaskId(null); }
    };

    if (isLoading) return <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white"><Loader2 className="animate-spin" size={32} /></div>;

    return (
        <div 
            className="min-h-screen flex flex-col bg-cover bg-center transition-all relative overflow-hidden" 
            style={{ backgroundImage: `url('${IMAGES.APP_BG}')` }}
        >
            <header className="relative z-10 px-8 py-5 flex items-center justify-between bg-[#8ca0e0] shadow-md border-b border-white/20">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => navigate('/dashboard')} 
                        className="p-2 text-white hover:bg-white/20 rounded-full transition-colors"
                    >
                        <ArrowLeft size={24} />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-white leading-none">{board?.title}</h1>
                        <p className="text-sm text-blue-50 mt-1">Project Workflow</p>
                    </div>
                </div>
            </header>

            <main className="relative z-10 flex-1 overflow-x-auto overflow-y-hidden p-8">
                <div className="flex h-full gap-8 justify-center items-start">
                    {COLUMNS.map(col => {
                        const colTasks = tasks.filter(t => t.status === col.id);
                        const isOver = isDraggingOverCol === col.id;
                        return (
                            <div 
                                key={col.id} onDragOver={(e) => onDragOver(e, col.id)} onDrop={(e) => onDrop(e, col.id)} onDragLeave={() => setIsDraggingOverCol(null)}
                                className={`w-96 flex-shrink-0 flex flex-col h-[80vh] rounded-2xl shadow-2xl backdrop-blur-md border transition-all duration-200 
                                    ${isOver ? 'bg-[#b8c0d7] border-white ring-2 ring-white/50' : 'bg-[#c8d0e7] border-white/30'}`}
                            >
                                <div className="p-5 flex justify-between items-center border-b border-white/20">
                                    <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                                        {col.title}{' '}
                                        <span className="bg-white/50 text-slate-800 px-2.5 py-0.5 rounded-full text-xs font-bold">
                                            {colTasks.length}
                                        </span>
                                    </h3>
                                    <MoreHorizontal className="text-slate-600 cursor-pointer hover:text-slate-800" size={20} />
                                </div>
                                
                                <div className="p-4 flex-1 overflow-y-auto space-y-3 custom-scrollbar rounded-b-2xl">
                                    {colTasks.map(task => (
                                        <div 
                                            key={task.id} 
                                            draggable 
                                            onDragStart={(e) => onDragStart(e, task.id)} 
                                            onClick={() => openEditModal(task)} 
                                            className="group bg-white p-4 rounded-xl shadow-sm border border-transparent hover:shadow-lg hover:scale-[1.02] cursor-pointer transition-all relative active:cursor-grabbing"
                                        >
                                            <div className="flex justify-between items-start mb-2">
                                                <span className={`text-[10px] px-2 py-0.5 rounded border font-semibold uppercase tracking-wider ${URGENCY_COLORS[task.urgency || 'Medium']}`}>
                                                    {task.urgency || 'Medium'}
                                                </span>
                                                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                                                    <button onClick={(e) => { e.stopPropagation(); openEditModal(task); }} className="text-gray-400 hover:text-blue-500"><Pencil size={14} /></button>
                                                    <button onClick={(e) => { e.stopPropagation(); handleDeleteTask(task.id); }} className="text-gray-400 hover:text-red-500"><Trash2 size={14} /></button>
                                                </div>
                                            </div>
                                            
                                            <p className="text-gray-900 font-bold mb-2 leading-snug">{task.title}</p>
                                            {task.description && <p className="text-xs text-gray-500 line-clamp-2 mb-3">{task.description}</p>}
                                            
                                            <div className="flex items-center justify-between text-xs text-gray-400 font-medium pt-2 border-t border-gray-100 mt-2">
                                                <div className="flex items-center gap-1.5"><Clock size={14} className={task.estimatedHours && task.estimatedHours > 0 ? "text-blue-500" : ""} /><span>{task.estimatedHours ? `${task.estimatedHours}h` : '-'}</span></div>
                                                <div className="flex items-center gap-1.5"><Calendar size={14} /> <span>Jan 24</span></div>
                                            </div>
                                        </div>
                                    ))}
                                    
                                    <button onClick={() => openCreateModal(col.id)} className="w-full py-3 flex items-center justify-center gap-2 text-slate-600 hover:bg-white/40 hover:text-slate-900 hover:shadow-sm rounded-xl transition-all text-sm font-semibold border border-transparent hover:border-white/40"><Plus size={18} /> Add New Card</button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </main>

            {/* Modal for task creation and editing */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-scale-up">
                        <div className="flex justify-between items-center px-6 py-4 bg-[#8ca0e0] border-b border-blue-300/30">
                            <h3 className="font-bold text-white flex items-center gap-2 text-lg">
                                {editingTaskId ? (<><Pencil size={18} className="text-white" /> Edit Task</>) : (<><Plus size={18} className="text-white" /> New Task</>)}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="p-1 text-white hover:bg-white/20 rounded-full transition-colors"><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSaveTask} className="p-6 space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Task Title</label>
                                <input type="text" autoFocus value={taskForm.title} onChange={e => setTaskForm(prev => ({ ...prev, title: e.target.value }))} className="w-full px-4 py-2 bg-white border border-gray-400 rounded-lg focus:ring-2 focus:ring-[#8ca0e0] outline-none text-gray-900" />
                            </div>
                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1"><AlertTriangle size={14} className="text-orange-500" /> Urgency</label>
                                    <select value={taskForm.urgency} onChange={e => setTaskForm(prev => ({ ...prev, urgency: e.target.value }))} className="w-full px-4 py-2 bg-white border border-gray-400 rounded-lg focus:ring-2 focus:ring-[#8ca0e0] outline-none text-gray-900">
                                        <option value="Low">Low</option><option value="Medium">Medium</option><option value="High">High</option><option value="Critical">Critical</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1"><Clock size={14} className="text-blue-500" /> Est. Hours</label>
                                    <input type="number" min="0" value={taskForm.estimatedHours} onChange={e => setTaskForm(prev => ({ ...prev, estimatedHours: Number(e.target.value) }))} className="w-full px-4 py-2 bg-white border border-gray-400 rounded-lg focus:ring-2 focus:ring-[#8ca0e0] outline-none text-gray-900" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                                <textarea value={taskForm.description} onChange={e => setTaskForm(prev => ({ ...prev, description: e.target.value }))} className="w-full px-4 py-2 bg-white border border-gray-400 rounded-lg focus:ring-2 focus:ring-[#8ca0e0] outline-none h-32 resize-none text-gray-900" />
                            </div>
                            <div className="flex justify-end gap-3 pt-2">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors">Cancel</button>
                                <button type="submit" className="px-6 py-2 text-sm font-medium text-white bg-[#8ca0e0] hover:bg-[#7b91d4] rounded-lg shadow-md transition-all flex items-center gap-2"><Save size={16} /> Save Changes</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
