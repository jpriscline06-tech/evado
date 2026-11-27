import { useState, type FormEvent } from 'react';
import { AlertTriangle, Check, Printer, X } from 'lucide-react';
import type { Shipment } from '../data/evadoData';
import { StatusBadge } from './StatusBadge';

interface TrackingResultPanelProps {
  shipment: Shipment;
  notice?: string | null;
  onClose: () => void;
  onResolveCustoms: (waybill: string, bescRef: string) => void;
}

export function TrackingResultPanel({
  shipment,
  notice,
  onClose,
  onResolveCustoms,
}: TrackingResultPanelProps) {
  const [bescInput, setBescInput] = useState('BESC-BJ-2026-4410');
  const [printMessage, setPrintMessage] = useState<string | null>(null);

  const handleResolve = (e: FormEvent) => {
    e.preventDefault();
    if (!bescInput.trim()) return;
    onResolveCustoms(shipment.waybill, bescInput.trim().toUpperCase());
  };

  return (
    <div className="mt-6 pt-6 border-t border-[#E2E8F0] space-y-6">
      {notice && (
        <div
          role="status"
          className="rounded-xl bg-[#0B0F19] text-white px-4 py-3 text-xs font-medium flex items-center justify-between gap-4"
        >
          <span>{notice}</span>
        </div>
      )}

      {/* Top Waybill Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="waybill-code text-base sm:text-lg text-[#0B0F19]">
              {shipment.waybill}
            </span>
            <StatusBadge status={shipment.status} />
          </div>
          <p className="text-xs sm:text-sm text-[#495f83] mt-1">
            {shipment.division} · {shipment.originCity} ({shipment.originCode}) →{' '}
            {shipment.destinationCity} ({shipment.destinationCode}) ·{' '}
            <span className="tabular-nums font-semibold text-[#171b26]">
              {shipment.weightKg.toFixed(1)} kg
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPrintMessage(`Bordereau ${shipment.waybill} prêt pour impression.`);
              setTimeout(() => setPrintMessage(null), 3000);
            }}
            className="h-9 px-3.5 rounded-lg border border-[#CBD5E1] bg-white hover:bg-[#F1F5F9] text-xs font-semibold text-[#171b26] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Bordereau</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le détail du suivi"
            className="h-9 w-9 rounded-lg border border-[#E2E8F0] hover:bg-[#F1F5F9] flex items-center justify-center text-[#495f83] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {printMessage && (
        <p className="text-xs font-semibold text-[#047857] bg-[#ECFDF5] px-3 py-2 rounded-lg">
          {printMessage}
        </p>
      )}

      {/* Customs Hold Alert */}
      {shipment.status === 'customs_action' && (
        <div className="rounded-xl bg-[#E30613]/5 border border-[#E30613]/25 p-4 space-y-3">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-[#E30613] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-sora text-xs font-bold text-[#E30613]">
                Validation Douanière Requise
              </p>
              <p className="text-xs text-[#171b26] mt-0.5">{shipment.customsNote}</p>
            </div>
          </div>

          <form onSubmit={handleResolve} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              required
              value={bescInput}
              onChange={(e) => setBescInput(e.target.value)}
              className="flex-1 h-10 px-3 rounded-lg border border-[#CBD5E1] bg-white text-xs font-semibold uppercase tracking-wider"
            />
            <button
              type="submit"
              className="h-10 px-4 rounded-lg bg-[#f0a500] hover:bg-[#ffba44] text-[#0B0F19] text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              Valider &amp; Débloquer
            </button>
          </form>
        </div>
      )}

      {/* 8px Node Step-Progress Timeline + Manifest */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <h3 className="font-sora text-xs font-bold uppercase tracking-wider text-[#495f83] mb-4">
            Jalons d&apos;acheminement
          </h3>
          <ol className="space-y-0">
            {shipment.checkpoints.map((cp, index) => {
              const isLast = index === shipment.checkpoints.length - 1;
              const nodeClass = cp.isException
                ? 'bg-[#E30613] ring-4 ring-[#E30613]/15'
                : cp.completed
                ? 'bg-[#f0a500]'
                : 'bg-[#E2E8F0]';
              const lineClass =
                cp.completed && !cp.isException ? 'bg-[#f0a500]' : 'bg-[#E2E8F0]';

              return (
                <li key={cp.id} className="relative flex gap-3.5 pb-5 last:pb-0">
                  <div className="flex flex-col items-center pt-1.5">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${nodeClass}`} aria-hidden="true" />
                    {!isLast && (
                      <span className={`w-[2px] flex-1 mt-1.5 ${lineClass}`} aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-xs font-bold inline-flex items-center gap-1.5 ${
                          cp.isException
                            ? 'text-[#E30613]'
                            : cp.completed
                            ? 'text-[#0B0F19]'
                            : 'text-[#64748B]'
                        }`}
                      >
                        {cp.label}
                        {cp.completed && !cp.isException && (
                          <Check className="w-3 h-3 text-[#805600]" aria-hidden="true" />
                        )}
                      </span>
                      <span className="text-[11px] font-medium text-[#64748B] tabular-nums">
                        {cp.timestamp}
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-[#176587] mt-0.5">
                      {cp.location}
                    </p>
                    <p className="text-xs text-[#495f83] mt-0.5">{cp.detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="lg:col-span-5 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-sora text-xs font-bold uppercase tracking-wider text-[#495f83]">
              Détails &amp; Contenu
            </h3>
            <span className="text-xs font-semibold text-[#0B0F19] tabular-nums">
              {shipment.carrierRef}
            </span>
          </div>
          <div className="text-xs text-[#495f83] space-y-1 pb-2 border-b border-[#E2E8F0]">
            <p>
              Expéditeur : <strong className="text-[#0B0F19]">{shipment.shipperName}</strong>
            </p>
            <p>
              Destinataire : <strong className="text-[#0B0F19]">{shipment.consigneeName}</strong>
            </p>
            <p className="tabular-nums">
              Statut ETA : <strong className="text-[#805600]">{shipment.eta}</strong>
            </p>
          </div>
          <ul className="space-y-2 text-xs">
            {shipment.manifest.map((row) => (
              <li key={row.sku} className="flex items-start justify-between gap-2">
                <span className="text-[#171b26] font-medium">{row.description}</span>
                <span className="tabular-nums font-semibold text-[#495f83] shrink-0">
                  {row.weightKg.toFixed(1)} kg
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
