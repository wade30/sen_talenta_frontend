import Accordion from '../FAQ/Accordion.jsx';

export default function FAQ({ items = [] }) {
    const questions = items.map(({ q, a }) => ({ id: q, question: q, answer: a }));

    return (
        <section aria-labelledby="contact-faq">
            <h2 id="contact-faq" className="talenta-contact-heading mb-5">Questions fréquentes</h2>
            <Accordion items={questions} />
        </section>
    );
}
