import Marquee from "@/components/Marquee";
import { tickerItems } from "@/lib/data";

export default function TickerSection() {
  return (
    <div className="bg-background py-6">
      <Marquee items={tickerItems} speed={32} />
    </div>
  );
}
