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
                { id: Date.now(), author: 'Vous', date: 'Aujourd\'hui', text: newComment },
            ]);
            setNewComment('');
        }
    };

    return (
        <section aria-labelledby="article-commentaires" className="space-y-6">
            <div className="flex items-center gap-3 border-t border-[var(--st-line)] pt-6">
                <h3
                    id="article-commentaires"
                    className="font-display text-[1.5rem] font-semibold tracking-[-0.025em] text-[var(--st-ink)]"
                >
                    Commentaires
                </h3>
                <span className="st-num text-[var(--st-muted)]">
                    {String(commentList.length).padStart(2, '0')}
                </span>
            </div>

            <form
                onSubmit={handleSubmit}
                className="rounded-[1.5rem] border border-[var(--st-line)] bg-[var(--st-card)] p-5 sm:p-6"
            >
                <label
                    htmlFor="article-commentaire"
                    className="st-kicker block text-[var(--st-muted)]"
                >
                    Votre avis
                </label>
                <textarea
                    id="article-commentaire"
                    rows={3}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Laissez votre avis ou posez une question…"
                    className="st-field mt-3 h-auto min-h-24 resize-none py-3 leading-relaxed"
                    required
                />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                        Modération sous 24 h
                    </p>
                    <button type="submit" className="st-btn st-btn--forest st-btn--sm">
                        Publier
                    </button>
                </div>
            </form>

            <ul className="space-y-3">
                {commentList.map((c) => (
                    <li
                        key={c.id}
                        className="flex gap-4 rounded-[1.25rem] border border-[var(--st-line)] bg-[var(--st-card)] p-5"
                    >
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--st-clay)] font-display text-[13px] font-bold text-[var(--st-terra)]">
                            {c.author.charAt(0)}
                        </span>
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                <span className="text-[13px] font-semibold text-[var(--st-ink)]">
                                    {c.author}
                                </span>
                                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                                    {c.date}
                                </span>
                            </div>
                            <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--st-muted)]">
                                {c.text}
                            </p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Comments;
