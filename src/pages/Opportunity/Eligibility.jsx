import SectionNumero from './Section.jsx';

function Eligibility({ list = [], numero = '02' }) {
 return (
 <SectionNumero numero={numero} id="eligibilite" titre="Critères d’éligibilité">
 <ul className="mt-6 border-t border-[var(--st-line)]">
 {list.map((item) => (
 <li
 key={item}
 className="flex items-start gap-4 border-b border-[var(--st-line)] py-4"
 >
 <span
 aria-hidden="true"
 className="mt-2 size-1.5 shrink-0 rotate-45 bg-[var(--st-terra)]"
 />
 <span className="text-[15px] leading-relaxed text-[var(--st-muted)]">
 {item}
 </span>
 </li>
 ))}
 </ul>
 </SectionNumero>
 );
}

export default Eligibility;
