// RelatedArticles.jsx
import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

function RelatedArticles({ list = [] }) {
    if (!list.length) return null;

    return (
        <div className="rounded-[1.5rem] border border-[var(--st-line)] bg-[var(--st-card)] p-6">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--st-line)] pb-3">
                <h3 className="st-kicker text-[var(--st-terra)]">Sur le même sujet</h3>
                <span className="st-num text-[var(--st-muted)]">
                    {String(list.length).padStart(2, '0')}
                </span>
            </div>

            <ul className="divide-y divide-[var(--st-line)]">
                {list.map((item, i) => (
                    <li key={item.id}>
                        <Link
                            to={`/news/${item.id}`}
                            className="group flex items-start gap-3 py-4"
                        >
                            <span className="st-num mt-1 shrink-0 text-[var(--st-muted)]">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <span className="min-w-0">
                                <span className="st-kicker block text-[var(--st-terra)]">
                                    {item.category}
                                </span>
                                <span className="mt-1.5 block text-[13px] font-semibold leading-snug text-[var(--st-ink)]">
                                    {item.title}
                                </span>
                                <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                                    {item.date} · {item.readTime}
                                </span>
                            </span>
                            <HiOutlineArrowRight
                                size={14}
                                aria-hidden="true"
                                className="st-arrow mt-1 shrink-0 text-[var(--st-forest)] dark:text-[var(--st-sun)]"
                            />
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default RelatedArticles;
