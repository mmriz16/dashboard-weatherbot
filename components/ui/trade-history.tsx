export default function TradeHistory({
  time,
  title,
  city,
  date,
  stopLoss,
  price,
}: {
  time: string;
  title: string;
  city: string;
  date: string;
  stopLoss: string;
  price: string;
}) {
  return (
    <div className="flex flex-row items-center gap-5 p-4 border-b border-white/10">
      <p className="font-mono text-xs text-white/50">{time}</p>
      <div className="flex flex-col gap-0.5">
        <h1 className="font-mono uppercase text-sm overflow-hidden text-ellipsis line-clamp-1">
          {title}
        </h1>
        <p className="font-mono uppercase text-white/50 text-xs">
          {city} · {date} · {stopLoss}
        </p>
      </div>
      <p className="font-mono uppercase text-[#64EF64] text-xs">{price}</p>
    </div>
  );
}
