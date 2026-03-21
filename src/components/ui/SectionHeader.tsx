interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

const SectionHeader = ({ eyebrow, title, titleAccent, subtitle, centered = true, light = false }: SectionHeaderProps) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center max-w-3xl mx-auto' : ''}`}>
      {eyebrow && (
        <span className={`eyebrow mb-3 inline-block ${light ? 'text-blue-300' : ''}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`heading-display mb-4 ${light ? 'text-white' : 'text-gray-900'}`}>
        {title}{' '}
        {titleAccent && (
          <span className={light ? 'text-blue-400' : 'text-[#042aff]'}>{titleAccent}</span>
        )}
      </h2>
      {subtitle && (
        <p className={`text-lg leading-relaxed ${light ? 'text-gray-300' : 'text-gray-500'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
