import React, { useState } from 'react';
import { HiOutlineChatAlt, HiOutlinePaperAirplane } from 'react-icons/hi';

export default function Comments({ project }) {
    // Commentaires initiaux provenant du projet ou valeurs par défaut
    const initialComments = project?.comments || [
        {
            id: 1,
            author: "Moussa Ndoye",
            date: "Il y a 2 jours",
            content: "Projet très bien structuré. Prévoyez-vous une ouverture de boutique physique ou uniquement du e-commerce ?",
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"
        },
        {
            id: 2,
            author: "Aïssatou Sow",
            date: "Il y a 3 jours",
            content: "Bravo à toute l'équipe pour cette initiative créative ! C'est exactement ce dont l'écosystème local a besoin.",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
        }
    ];

    const [commentsList, setCommentsList] = useState(initialComments);
    const [newComment, setNewComment] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        const createdComment = {
            id: Date.now(),
            author: "Visiteur",
            date: "À l'instant",
            content: newComment,
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
        };

        setCommentsList([createdComment, ...commentsList]);
        setNewComment("");
    };

    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6 transition-colors duration-300">
            {/* En-tête de section */}
            <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 pb-3">
                <h2 className="text-slate-900 dark:text-white font-black text-sm uppercase tracking-wider flex items-center gap-2">
                    <HiOutlineChatAlt size={18} className="text-blue-600 dark:text-blue-400" />
                    <span>Espace d'Échange</span>
                </h2>
                <span className="text-[10px] font-mono font-black text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-slate-800 px-2.5 py-1 rounded-md">
                    {commentsList.length} message{commentsList.length > 1 ? 's' : ''}
                </span>
            </div>

            {/* Formulaire de publication */}
            <form onSubmit={handleSubmit} className="space-y-3">
                <div className="relative">
                    <textarea
                        rows={3}
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Posez une question ou laissez un message au porteur de projet..."
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-3.5 text-xs font-medium text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-hidden focus:border-blue-600 dark:focus:border-blue-500 transition-colors resize-none"
                    />
                </div>
                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={!newComment.trim()}
                        className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-5 py-2.5 rounded-xl text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                    >
                        <span>Publier</span>
                        <HiOutlinePaperAirplane size={14} className="rotate-90" />
                    </button>
                </div>
            </form>

            {/* Liste des commentaires */}
            <div className="space-y-4 pt-2">
                {commentsList.map((item) => (
                    <div
                        key={item.id}
                        className="p-4 rounded-2xl bg-slate-50/60 dark:bg-slate-950/50 border border-slate-200/60 dark:border-slate-800/80 space-y-2"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700">
                                    <img
                                        src={item.avatar}
                                        alt={item.author}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <h3 className="text-slate-900 dark:text-white font-extrabold text-xs uppercase tracking-wider">
                                        {item.author}
                                    </h3>
                                    <span className="text-slate-400 dark:text-slate-500 text-[10px] font-mono font-medium">
                                        {item.date}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <p className="text-slate-600 dark:text-slate-300 text-xs font-medium leading-relaxed pl-10">
                            {item.content}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}