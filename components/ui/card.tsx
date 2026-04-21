export default function Card({
  title,
  value,
  description,
  titleSize = "text-base",
  titleColor = "text-white/50",
  valueSize = "text-[36px]",
  valueColor = "text-[#64EF64]",
  descriptionSize = "text-base",
  descriptionColor = "text-white/50",
  className,
}: {
  title: string;
  value: string;
  description: string;
  titleSize?: string;
  titleColor?: string;
  valueSize?: string;
  valueColor?: string;
  descriptionSize?: string;
  descriptionColor?: string;
  className?: string;
}) {
  return (
    <div className={`bg-transparent w-full flex flex-col ${className || ""}`}>
      <div className="flex flex-col justify-center p-4 w-full flex-1">
        <p className={`uppercase font-mono ${titleSize} ${titleColor}`}>
          {title}
        </p>
        <h1
          className={`font-bold uppercase font-sans ${valueSize} ${valueColor}`}
        >
          {value}
        </h1>
        <p
          className={`uppercase font-mono ${descriptionSize} ${descriptionColor}`}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
