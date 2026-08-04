'use client';

import type { ConversionHistoryItem } from '@/types';
import { formatAmount, formatExchangeRate } from '@/utils';

type ConversionHistoryProps = {
  items: ConversionHistoryItem[];
  onClear: () => void;
};

export function ConversionHistory({ items, onClear }: ConversionHistoryProps) {
  return (
    <section className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <h2 className="h5 mb-0">Conversion History</h2>
          {items.length > 0 ? (
            <button type="button" className="btn btn-outline-secondary btn-sm" onClick={onClear}>
              Clear history
            </button>
          ) : null}
        </div>

        {items.length === 0 ? (
          <div className="alert alert-light border mb-0" role="status">
            No conversion history yet. Your successful conversions will appear here.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table history-table align-middle mb-0">
              <colgroup>
                <col className="history-col-amount" />
                <col className="history-col-currency" />
                <col className="history-col-currency" />
                <col className="history-col-rate" />
                <col className="history-col-converted" />
                <col className="history-col-date" />
                <col className="history-col-time" />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col" className="text-end">
                    Amount
                  </th>
                  <th scope="col">From</th>
                  <th scope="col">To</th>
                  <th scope="col" className="text-end">
                    Rate
                  </th>
                  <th scope="col" className="text-end">
                    Converted
                  </th>
                  <th scope="col">Date</th>
                  <th scope="col">Time</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td className="text-end">{formatAmount(item.amount)}</td>
                    <td>{item.fromCurrency}</td>
                    <td>{item.toCurrency}</td>
                    <td className="text-end">{formatExchangeRate(item.exchangeRate)}</td>
                    <td className="text-end">{formatAmount(item.convertedAmount)}</td>
                    <td>{item.date}</td>
                    <td>{item.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
