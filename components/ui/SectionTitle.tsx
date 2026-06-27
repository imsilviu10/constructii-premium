type SectionTitleProps = {
    children: React.ReactNode;
  };
  
  export default function SectionTitle({ children }: SectionTitleProps) {
    return (
      <h2 className="text-5xl font-bold text-center mb-16">
        {children}
      </h2>
    );
  }