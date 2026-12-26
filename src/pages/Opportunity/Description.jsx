import SectionNumero from './Section.jsx';

function Description({ text, numero = '01' }) {
 return (
 <SectionNumero numero={numero} id="description" titre="Description de l’opportunité">
 <p className="mt-5 max-w-2xl text-[15px] leading-[1.75] text-[var(--st-muted)] sm:text-base">
 {text}
 </p>
 </SectionNumero>
 );
}

export default Description;
