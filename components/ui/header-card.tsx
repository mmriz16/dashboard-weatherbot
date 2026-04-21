export default function HeaderCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`bg-transparent w-full ${className || ""}`}>
      <div className="flex flex-row items-center gap-2.5 p-4 w-full">
        <div className="w-1.5 h-1.5 bg-[#D0F3D0] rounded-full" />
        <p className="text-base uppercase font-mono text-[#D0F3D0]">
          {children}
        </p>
      </div>
    </div>
  );
}
