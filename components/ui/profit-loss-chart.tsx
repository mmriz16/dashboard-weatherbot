const PRICE_LABELS = [
  "$1.00",
  "$0.80",
  "$0.60",
  "$0.40",
  "$0.20",
  "$0.00",
] as const;
const TIME_LABELS = [
  "02:00",
  "04:00",
  "06:00",
  "08:00",
  "10:00",
  "12:00",
  "14:00",
  "16:00",
  "18:00",
  "20:00",
  "22:00",
  "00:00",
] as const;

const MAX_BAR_VALUE = 10;
const MAX_BAR_HEIGHT_PX = 160;

const BAR_SERIES = [
  { gain: 1.5, loss: 0.5 },
  { gain: 4.5, loss: 1.5 },
  { gain: 3.0, loss: 1.0 },
  { gain: 6.5, loss: 2.0 },
  { gain: 4.0, loss: 1.5 },
  { gain: 2.5, loss: 1.0 },
  { gain: 8.0, loss: 0.5 },
  { gain: 3.5, loss: 2.5 },
  { gain: 5.5, loss: 1.0 },
  { gain: 2.0, loss: 2.0 },
  { gain: 5.0, loss: 1.5 },
  { gain: 7.5, loss: 2.5 },
] as const;

export default function ProfitLossChart() {
  const getBarHeight = (value: number) =>
    `${(value / MAX_BAR_VALUE) * MAX_BAR_HEIGHT_PX}px`;

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col p-4">
      <div className="flex min-h-0 flex-1 items-end gap-5 overflow-hidden">
        <div className="flex h-full shrink-0 flex-col items-end justify-between gap-2.5 font-mono text-base uppercase text-[#D0F3D0]">
          {PRICE_LABELS.map((label) => (
            <p key={label}>{label}</p>
          ))}
          <p className="opacity-0">0</p>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          <div className="flex min-h-0 flex-1 items-end gap-2.5">
            {TIME_LABELS.map((time, index) => (
              <div
                key={time}
                className="flex min-w-0 flex-1 flex-col items-center justify-end text-xs"
              >
                <div
                  className="w-full max-w-[60px] border-2 border-[#64EF64] bg-[rgb(100_239_100_/_0.2)]"
                  style={{ height: getBarHeight(BAR_SERIES[index].gain) }}
                />
                <div
                  className="w-full max-w-[60px] border-x-2 border-b-2 border-[#C41B1B] bg-[rgb(196_27_27_/_0.2)]"
                  style={{ height: getBarHeight(BAR_SERIES[index].loss) }}
                />
              </div>
            ))}
          </div>

          <div className="flex w-full items-center gap-2.5 font-mono text-base uppercase text-[#D0F3D0]">
            {TIME_LABELS.map((time) => (
              <p key={time} className="min-w-0 flex-1 text-center">
                {time}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
