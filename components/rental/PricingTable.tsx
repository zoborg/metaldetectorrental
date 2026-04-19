import Card from "@/components/ui/Card";

type PricingRow = {
  duration: string;
  price: number;
  note?: string;
};

type PricingTableProps = {
  pricing: PricingRow[];
  deposit: number;
};

export default function PricingTable({ pricing, deposit }: PricingTableProps) {
  return (
    <Card className="overflow-hidden p-0">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-sand-200 bg-sand-50">
            <th className="px-6 py-3 text-sm font-semibold text-earth-700">
              Duration
            </th>
            <th className="px-6 py-3 text-sm font-semibold text-earth-700">
              Price
            </th>
          </tr>
        </thead>
        <tbody>
          {pricing.map((row, i) => (
            <tr
              key={row.duration}
              className={i < pricing.length - 1 ? "border-b border-sand-100" : ""}
            >
              <td className="px-6 py-4 text-earth-900">{row.duration}</td>
              <td className="px-6 py-4 font-semibold text-earth-900">
                {row.note ? (
                  <span>{row.note}</span>
                ) : (
                  <span>${row.price}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="space-y-3 border-t border-sand-200 bg-sand-50 px-6 py-4 text-sm text-earth-700">
        <p>
          <strong>Deposit:</strong> ${deposit} — collected at pickup, refunded
          when you return it in good nick.
        </p>
        <p>
          <strong>Licence:</strong> No licence needed. We&apos;ll show you how
          to use it before you leave.
        </p>
        <p className="text-earth-700/70">
          We know you&apos;re driving hours to the goldfields — your pickup and
          drop-off days don&apos;t count as full days.
        </p>
      </div>
    </Card>
  );
}
