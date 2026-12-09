// Comments.jsx
import { useState } from 'react';

function Comments({ comments = [] }) {
    const [newComment, setNewComment] = useState('');
    const [commentList, setCommentList] = useState(comments);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newComment.trim()) {
            setCommentList([
                ...commentList,
                { id: Date.now(), author: 'Vous', date: 'Aujourd\'hui', text: newComment }
            ]);
            setNewComment('');
        }
    };

    return (
        <section className="space-y-6">
            <h3 className="text-lg font-bold text-white">Commentaires ({commentList.length})</h3>

            <form onSubmit={handleSubmit} className="space-y-3">
                <textarea
                    rows={3}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Laissez votre avis ou posez une question..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs text-white placeholder-slate-500 outline-none focus:border-amber-500 transition-all resize-none"
                    required
                />
                <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-6 py-3 rounded-xl transition-all"
                >
                    Publier le commentaire
                </button>
            </form>

            <div className="space-y-3">
                {commentList.map((c) => (
                    <div key={c.id} className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl space-y-1">
                        <div className="flex justify-between items-center text-xs font-bold text-white">
                            <span>{c.author}</span>
                            <span className="text-[11px] text-slate-500">{c.date}</span>
                        </div>
                        <p className="text-xs text-slate-300 font-medium">{c.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Comments;