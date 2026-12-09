// Content.jsx

export function Content({ htmlContent }) {
    return (
        <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 text-slate-300 text-xs sm:text-sm font-medium leading-relaxed space-y-6 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:uppercase [&_h2]:text-white [&_h2]:pt-4 [&_blockquote]:border-l-2 [&_blockquote]:border-amber-500 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-amber-400 [&_blockquote]:font-bold">
            <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
        </article>
    );
}



export default Content;