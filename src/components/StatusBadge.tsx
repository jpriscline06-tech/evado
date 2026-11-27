import { AlertTriangle, CheckCircle2, Plane } from 'lucide-react';
import type { ShipmentStatus } from '../data/evadoData';

interface StatusBadgeProps {
  status: ShipmentStatus;
  compact?: boolean;
}

export function StatusBadge({ status, compact = false }: StatusBadgeProps) {
  if (status === 'delivered') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] text-[#047857] font-semibold whitespace-nowrap shrink-0 ${
          compact ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs'
        }`}
      >
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Livré</span>
      </span>
    );
  }

  if (status === 'customs_action') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full bg-[#E30613]/10 text-[#E30613] font-semibold whitespace-nowrap shrink-0 ${
          compact ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs'
        }`}
      >
        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Action Douane</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-[#136385]/10 text-[#136385] font-semibold whitespace-nowrap shrink-0 ${
        compact ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs'
      }`}
    >
      <Plane className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>En Transit</span>
    </span>
  );
}
