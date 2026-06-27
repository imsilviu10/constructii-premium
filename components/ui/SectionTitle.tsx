type SectionTitleProps = {
    title: string;
    subtitle?: string;
  };
  
  export default function SectionTitle({
    title,
    subtitle,
  }: SectionTitleProps) {
    return (
      <div className="text-center max-w-3xl mx-auto">
  
        <h2 className="text-5xl md:text-6xl font-bold text-gray-900">
          {title}
        </h2>
  
        {subtitle && (
          <p className="mt-6 text-xl text-gray-600 leading-8">
            {subtitle}
          </p>
        )}
  
      </div>
    );
  }