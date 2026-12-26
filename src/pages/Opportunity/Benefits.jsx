import SectionNumero from './Section.jsx';

function Benefits({ items = [], numero = '03' }) {
 return (
 <SectionNumero numero={numero} id="avantages" titre="Ce que vous recevez">
 <ul className="mt-6 grid gap-3 sm:grid-cols-2">
 {items.map((benefit, i) => (
 <li
 key={benefit}
 className="st-card flex flex-col gap-3 rounded-[1.25rem] border border-[var(--st-line)] p-5"
 >
 <span className="st-num text-[var(--st-terra)]">
 {String(i + 1).padStart(2, '0')}
 </span>
 <span className="text-[14px] font-medium leading-relaxed text-[var(--st-ink)]">
 {benefit}
 </span>
 </li>
 ))}
 </ul>
 </SectionNumero>
 );
}

export default Benefits;
