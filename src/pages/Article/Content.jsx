// Content.jsx

export function Content({ htmlContent }) {
    return (
        <article className="border-t border-[var(--st-line)] pt-8">
            <div
                className="st-prose max-w-none"
                dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
        </article>
    );
}

export default Content;
