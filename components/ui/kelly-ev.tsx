export default function KellyEV({
  time,
  city,
  date,
  entry_price,
  now_price,
  ev,
  kelly,
  size,
}: {
  time: string;
  city: string;
  date: string;
  entry_price: string;
  now_price: string;
  ev: string;
  kelly: string;
  size: string;
}) {
  return (
    <div className="flex flex-col p-4 gap-0.5 border-b border-white/10">
      <div className="flex flex-row font-mono text-white/50 uppercase text-xs gap-2.5">
        <p>{time}</p>
        <p>·</p>
        <p>{city}</p>
        <p>·</p>
        <p>{date}</p>
      </div>
      <div className="flex flex-row font-mono text-white uppercase text-sm gap-2.5">
        <h1>Entry : {entry_price}</h1>
        <h1>·</h1>
        <h1>Now : {now_price}</h1>
      </div>
      <div className="flex flex-row font-mono text-white/50 text-xs uppercase gap-2.5">
        <p>
          ev : <span className="text-[#64EF64]">{ev}</span> per{" "}
          <span className="text-[#64EF64]">$1</span>
        </p>
        <p>·</p>
        <p>
          kelly : <span className="text-[#FFCC00]">{kelly}</span>
        </p>
        <p>·</p>
        <p className="text-[#64ef64]">size : {size}</p>
      </div>
    </div>
  );
}
