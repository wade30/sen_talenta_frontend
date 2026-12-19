import { HiOutlineDocumentDownload } from 'react-icons/hi';

import SectionNumero from './Section.jsx';

function Documents({ docs = [], numero = '04' }) {
 return (
 <SectionNumero numero={numero} id="documents" titre="Documents à consulter">
 <ul className="mt-6 border-t border-[var(--st-line)]">
 {docs.map((doc) => (
 <li key={doc.name}>
 <a
 href={doc.url}
 className="group flex items-center justify-between gap-4 border-b border-[var(--st-line)] py-4"
 >
 <span className="flex min-w-0 items-center gap-3">
 <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[var(--st-line)] text-[var(--st-terra)]">
 <HiOutlineDocumentDownload size={16} aria-hidden="true" />
 </span>
 <span className="truncate text-[14px] font-semibold text-[var(--st-ink)] st-underline">
 {doc.name}
 </span>
 </span>
 <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
 {doc.size}
 </span>
 </a>
 </li>
 ))}
 </ul>
 </SectionNumero>
 );
}

export default Documents;
