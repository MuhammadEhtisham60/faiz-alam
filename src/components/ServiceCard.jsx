import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { DynamicIcon } from './IconMap';

export default function ServiceCard({
  icon,
  title,
  description,
  categorySlug,
  index,
}) {
  return (
    <article
      data-reveal-item
      className="group relative bg-[#0a0908] border border-[#c6ac8f]/20 hover:border-[#c6ac8f]/70 p-6 sm:p-8 flex flex-col justify-between transition-colors duration-500"
    >
      <div>
        <div className="flex items-center justify-between mb-7">
          <div className="w-11 h-11 border border-[#c6ac8f]/30 group-hover:border-[#c6ac8f] group-hover:bg-[#c6ac8f]/10 flex items-center justify-center text-[#c6ac8f] transition-colors duration-300">
            <DynamicIcon name={icon} className="w-5 h-5" strokeWidth={1.5} />
          </div>
          {typeof index === 'number' && (
            <span className="text-[11px] font-sans tracking-[0.22em] text-[#c6ac8f]/50">
              {String(index + 1).padStart(2, '0')}
            </span>
          )}
        </div>

        <h3 className="font-serif text-xl text-[#eae0d5] group-hover:text-[#c6ac8f] transition-colors duration-300 mb-3 leading-snug">
          {title}
        </h3>

        <p className="text-sm leading-relaxed text-[#eae0d5]/70 mb-8">
          {description}
        </p>
      </div>

      <div className="pt-5 border-t border-[#c6ac8f]/15">
        <Link
          to={`/services#${categorySlug}`}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#c6ac8f] group-hover:text-[#eae0d5] transition-colors"
        >
          <span>Learn More</span>
          <ArrowUpRight
            className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.75}
          />
        </Link>
      </div>
    </article>
  );
}
