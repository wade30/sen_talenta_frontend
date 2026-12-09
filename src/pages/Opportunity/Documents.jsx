// Documents.jsx
import { HiOutlineDocumentDownload } from 'react-icons/hi';

function Documents({ docs = [] }) {
    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-white">Documents à consulter</h2>
            <div className="space-y-2">
                {docs.map((doc, idx) => (
                    <a
                        key={idx}
                        href={doc.url}
                        className="flex items-center justify-between bg-slate-900 border border-slate-800 p-4 rounded-2xl hover:border-amber-500/50 transition-all text-xs font-bold text-slate-200"
                    >
                        <span className="flex items-center gap-2">
                            <HiOutlineDocumentDownload size={18} className="text-amber-500" /> {doc.name}
                        </span>
                        <span className="text-[11px] text-slate-500 font-mono">{doc.size}</span>
                    </a>
                ))}
            </div>
        </section>
    );
}

export default Documents;