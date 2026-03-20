'use client';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  centered?: boolean;
}

const SectionHeader = ({ eyebrow, title, titleAccent, subtitle, centered = true }: SectionHeaderProps) => {
  return (
    <div className={`${centered ? 'text-center' : ''} mb-16 lg:mb-20 max-w-3xl ${centered ? 'mx-auto' : ''} animate-fade-in-up`}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="heading-display mb-6">
        {title}{' '}
        {titleAccent && <span className="text-gradient">{titleAccent}</span>}
      </h2>
      {subtitle && (
        <p className="text-lg text-blue-200/70 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
