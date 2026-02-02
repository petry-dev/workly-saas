import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Plus, Layout, Loader2, Trash2, Pencil, X, Save, AlignLeft } from 'lucide-react';
import { apiTasks } from '../../../shared/services/api';
import { useAuth } from '../../../shared/contexts/AuthContext';
import { IMAGES } from '../../../shared/constants/assets';
import type { Board } from '../../../shared/types';

export function DashboardHome() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    
    const [boards, setBoards] = useState<Board[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBoard, setEditingBoard] = useState<Board | null>(null);
    const [formData, setFormData] = useState({ title: '', description: '' });

    useEffect(() => { loadBoards(); }, []);

    const loadBoards = async () => {
        try {
            const response = await apiTasks.get('/boards');
            setBoards(response.data);
        } catch (error) {
            console.error("Error", error);
        } finally {
            setIsLoading(false);
        }
    };

    const openCreateModal = () => {
        setEditingBoard(null);
        setFormData({ title: '', description: '' });
        setIsModalOpen(true);
    };

    const openEditModal = (e: React.MouseEvent, board: Board) => {
        e.stopPropagation();
        setEditingBoard(board);
        setFormData({ title: board.title, description: board.description || '' });
        setIsModalOpen(true);
    };

    const handleSaveBoard = async (e: FormEvent) => {
        e.preventDefault();
        if (!formData.title.trim()) return;

        try {
            if (editingBoard) {
                await apiTasks.put(`/boards/${editingBoard.id}`, { title: formData.title, description: formData.description });
                setBoards(prev => prev.map(b => b.id === editingBoard.id ? { ...b, title: formData.title, description: formData.description } : b));
            } else {
                const response = await apiTasks.post('/boards', { title: formData.title, description: formData.description });
                setBoards(prev => [...prev, response.data]);
            }

            setIsModalOpen(false);
        } catch (error) {
            alert('Failed to save board.');
        }
    };

    const handleDeleteBoard = async (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        if (!confirm('Are you sure you want to delete this board?')) return;

        try {
            await apiTasks.delete(`/boards/${id}`);
            setBoards(prev => prev.filter(b => b.id !== id));
        } catch (error) {
            alert('Error deleting board');
        }
    };

    return (
        <div 
            className="min-h-screen transition-colors duration-300 bg-cover bg-center bg-fixed relative"
            style={{ backgroundImage: `url('${IMAGES.APP_BG}')` }}
        >
            <div className="relative z-10">
                
                <header className="bg-[#6b62c7] shadow-lg border-b border-white/10 sticky top-0 z-20">
                    <div className="w-full px-8 py-4 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <h1 className="text-2xl font-bold tracking-tight text-white leading-none">
                                Workly
                            </h1>
                        </div>
                        
                        <div className="flex items-center gap-4">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-white">{user?.name}</p>
                                <p className="text-xs text-blue-200">{user?.tenantName}</p>
                            </div>
                            <button onClick={logout} className="p-2 text-blue-200 hover:text-white hover:bg-white/20 rounded-full transition-colors" title="Logout">
                                <LogOut size={20} />
                            </button>
                        </div>
                    </div>
                </header>

                <main className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="bg-[#8ca0e0] rounded-2xl shadow-lg p-6 mb-8 flex justify-between items-center border border-white/20">
                        <div>
                            <h2 className="text-2xl font-bold text-white">My Boards</h2>
                            <p className="text-blue-50 text-sm mt-1">Manage your projects and workflows</p>
                        </div>
                        <button 
                            onClick={openCreateModal} 
                            className="flex items-center px-4 py-2.5 text-sm font-bold text-[#5c6da3] bg-white rounded-xl hover:bg-blue-50 transition-all shadow-sm active:scale-95"
                        >
                            <Plus size={18} className="mr-2" /> New Board
                        </button>
                    </div>

                    {isLoading ? (
                        <div className="flex justify-center items-center py-20">
                            <Loader2 className="animate-spin text-blue-600" size={32} />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {boards.map(board => (
                                <div 
                                    key={board.id} 
                                    onClick={() => navigate(`/board/${board.id}`)} 
                                    className="group relative p-6 bg-[#c8d0e7] rounded-2xl shadow-xl border border-white/20 hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer h-48 flex flex-col"
                                >
                                    <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={(e) => openEditModal(e, board)} className="p-2 text-slate-600 hover:text-blue-700 hover:bg-white/50 rounded-full transition-colors">
                                            <Pencil size={16} />
                                        </button>
                                        <button onClick={(e) => handleDeleteBoard(e, board.id.toString())} className="p-2 text-slate-600 hover:text-red-700 hover:bg-white/50 rounded-full transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                    
                                    <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-blue-800 transition-colors truncate pr-16">
                                        {board.title}
                                    </h3>
                                    
                                    <p className="text-sm text-slate-700 line-clamp-3 leading-relaxed font-medium">
                                        {board.description || 'No description provided.'}
                                    </p>
                                </div>
                            ))}
                            
                            {boards.length === 0 && (
                                <div className="col-span-full py-20 text-center bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center">
                                    <Layout className="text-gray-400 mb-4" size={48} />
                                    <p className="text-gray-600 mb-4 font-medium">You don't have any boards yet.</p>
                                    <button onClick={openCreateModal} className="text-blue-600 font-bold hover:underline">
                                        Create your first board
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </main>
            </div>

            {/* Modal for board creation and editing */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-scale-up">
                        <div className="flex justify-between items-center px-6 py-4 bg-[#8ca0e0] border-b border-blue-300/30">
                            <h3 className="font-bold text-white flex items-center gap-2 text-lg">
                                {editingBoard ? (<><Pencil size={18} className="text-white" /> Edit Board</>) : (<><Plus size={18} className="text-white" /> New Board</>)}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="p-1 text-white hover:bg-white/20 rounded-full transition-colors">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleSaveBoard} className="p-6 space-y-5">
                            <div>
                                <label className="block text-sm font-bold text-gray-600 mb-1">Board Title</label>
                                <input
                                    type="text"
                                    autoFocus
                                    value={formData.title}
                                    onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                                    className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8ca0e0] focus:border-transparent outline-none text-gray-900"
                                    placeholder="e.g. Q1 Marketing Projects"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-600 mb-1 flex items-center gap-1">
                                    Description <AlignLeft size={14} className="text-gray-400"/>
                                </label>
                                <textarea
                                    value={formData.description}
                                    onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                    className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8ca0e0] focus:border-transparent outline-none h-32 resize-none text-gray-900"
                                    placeholder="Details..."
                                />
                            </div>
                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-5 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 text-sm font-bold text-white bg-[#8ca0e0] hover:bg-[#7b91d4] rounded-lg shadow-md transition-all flex items-center gap-2"
                                >
                                    <Save size={16} /> {editingBoard ? 'Save Changes' : 'Create Board'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
