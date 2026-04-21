"use client";

import Card from "@/components/ui/card";
import HeaderCard from "@/components/ui/header-card";
import KellyEV from "@/components/ui/kelly-ev";
import OpenPosition from "@/components/ui/open-position";
import ProfitLossChart from "@/components/ui/profit-loss-chart";
import TradeHistory from "@/components/ui/trade-history";

export default function Overview() {
  return (
    <div className="flex flex-col gap-2.5 flex-1 min-h-0">
      <div className="flex flex-row w-full border border-white/10 z-10 relative">
        <Card
          className="border-r border-white/10"
          title="Balance · Rp 3.753.492,28"
          value="$218.99"
          description="+115.5% from last month"
          valueColor="text-white"
          descriptionColor="text-[#64EF64]"
        />
        <Card
          className="border-r border-white/10"
          title="open / total trades"
          value="04/40"
          description="active / tracked trades"
          valueColor="text-white"
        />
        <Card
          className="border-r border-white/10"
          title="Unrealized P&L"
          value="$-3.48"
          description="11 Trade open"
          valueColor="text-[#C41B1B]"
        />
        <Card
          className="border-r border-white/10"
          title="win rate"
          value="20%"
          description="100 win / 20 Loss / 10 Trail"
          valueColor="text-[#C41B1B]"
        />
        <Card
          title="deployed"
          value="$50.50"
          description="peak : $218.99"
          valueColor="text-white/90"
        />
      </div>
      <div className="flex flex-row gap-2.5 flex-1 min-h-0">
        <div className="flex flex-col w-full min-h-0 border border-white/10">
          <HeaderCard className="border-b border-white/10">
            trade history
          </HeaderCard>
          <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide">
            <TradeHistory
              time="10:00"
              title="Is the stock price of Tesla expected to drop below $600 by July 30?"
              city="New York"
              date="2026-04-22"
              stopLoss="stop loss"
              price="$2.23"
            />
          </div>
        </div>
        <div className="flex flex-col w-full border border-white/10">
          <HeaderCard className="border-b border-white/10">
            open positions
          </HeaderCard>
          <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide">
            <OpenPosition
              title="Will the highest temperature in Shanghai be 28°C On July 23?"
              price="-$0.14"
              city="shanghai"
              date="apr 22, 2026"
              kelly="25.0%"
              ev="+1.70"
              bid="$2.00"
            />
          </div>
        </div>
        <div className="flex flex-col w-full border border-white/10">
          <HeaderCard className="border-b border-white/10">
            Kelly + EV Log
          </HeaderCard>
          <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide">
            <KellyEV
              time="13.00"
              city="shanghai"
              date="apr 22, 2026"
              entry_price="2.00"
              now_price="2.10"
              ev="+1.70"
              kelly="25.0%"
              size="$2.00"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col border border-white/10 flex-1 min-h-0">
        <HeaderCard className="border-b border-white/10">
          profit / loss
        </HeaderCard>
        <div className="flex flex-row flex-1 min-h-0">
          <div className="flex flex-col border-r border-white/10 w-[30%]">
            <Card
              className="border-b border-white/10 flex-1"
              title="rp 121.639.785,41"
              value="$7,096.83"
              description="past 24 hours"
              valueColor="text-[#64EF64]"
            />
            <Card
              className="flex-1"
              title="Rp 3.753.492,28"
              value="$218.99"
              description="past 24 hours"
              valueColor="text-[#C41B1B]"
            />
          </div>
          <ProfitLossChart />
        </div>
      </div>
    </div>
  );
}
