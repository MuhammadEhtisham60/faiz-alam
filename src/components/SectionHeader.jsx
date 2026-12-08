export default function SectionHeader({
  eyebrow,
  title,
  description,
  theme = 'dark',
  align = 'left',
}) {
  const isLight = theme === 'light';
  const alignClasses =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div data-reveal="up" className={`flex flex-col max-w-3xl ${alignClasses}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-3 mb-4">
          <span
            className={`h-[1px] w-8 ${isLight ? 'bg-[#5e503f]' : 'bg-[#c6ac8f]'}`}
            aria-hidden="true"
          />
          <span
            className={`text-xs uppercase tracking-[0.24em] ${
              isLight ? 'text-[#5e503f]' : 'text-[#c6ac8f]'
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={`font-serif text-[28px] sm:text-4xl lg:text-[44px] leading-[1.16] sm:leading-[1.14] font-medium ${
          isLight ? 'text-[#22333b]' : 'text-[#eae0d5]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 sm:mt-5 text-sm sm:text-base leading-relaxed ${
            isLight ? 'text-[#22333b]/80' : 'text-[#eae0d5]/72'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
