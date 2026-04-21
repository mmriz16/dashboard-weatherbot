export default function OpenPosition({
  title,
  price,
  city,
  date,
  kelly,
  ev,
  bid,
}: {
  title: string;
  price: string;
  city: string;
  date: string;
  kelly: string;
  ev: string;
  bid: string;
}) {
  return (
    <div className="flex flex-col gap-2 p-4 border-b border-white/10">
      <div className="flex flex-row items-center justify-between gap-2.5">
        <h1 className="font-mono overflow-hidden text-ellipsis line-clamp-1 uppercase text-sm">
          {title}
        </h1>
        <p className="font-mono text-xs text-[#E63333]">{price}</p>
      </div>
      <div className="h-0.5 w-full overflow-hidden bg-[rgb(100_239_100_/_0.2)]">
        <div className="h-full w-[25%] rounded-full bg-[#64EF64]" />
      </div>
      <div className="flex flex-row items-baseline justify-between gap-2.5 text-xs">
        <p className="font-mono uppercase text-white/50">{city}</p>
        <p>·</p>
        <p className="font-mono uppercase text-white/50">{date}</p>
        <p>·</p>
        <p className="font-mono uppercase text-[#FFCC00]">Kelly : {kelly}</p>
        <p>·</p>
        <p className="font-mono uppercase text-[#FFCC00]">ev : {ev}</p>
        <p>·</p>
        <p className="font-mono uppercase text-white/50">{bid} in</p>
      </div>
    </div>
  );
}
