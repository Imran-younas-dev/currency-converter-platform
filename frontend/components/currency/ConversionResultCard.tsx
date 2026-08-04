'use client';

import type { ConversionResult } from '@/types';
import { formatAmount, formatExchangeRate } from '@/utils';

type ConversionResultCardProps = {
  result: ConversionResult;
};

export function ConversionResultCard({ result }: ConversionResultCardProps) {
  return (
    <section className="card border-0 shadow-sm mb-4">
      <div className="card-body">
        <h2 className="h5 mb-3">Conversion Result</h2>

        <div className="row g-3">
          <div className="col-6 col-md-4">
            <div className="small app-muted mb-1">Amount</div>
            <div className="fw-semibold">{formatAmount(result.amount)}</div>
          </div>

          <div className="col-6 col-md-4">
            <div className="small app-muted mb-1">From</div>
            <div className="fw-semibold">{result.baseCurrency}</div>
          </div>

          <div className="col-6 col-md-4">
            <div className="small app-muted mb-1">To</div>
            <div className="fw-semibold">{result.targetCurrency}</div>
          </div>

          <div className="col-6 col-md-4">
            <div className="small app-muted mb-1">Exchange rate</div>
            <div className="fw-semibold">
              1 {result.baseCurrency} = {formatExchangeRate(result.exchangeRate)}{' '}
              {result.targetCurrency}
            </div>
          </div>

          <div className="col-6 col-md-4">
            <div className="small app-muted mb-1">Converted amount</div>
            <div className="fw-semibold">
              {formatAmount(result.convertedAmount)} {result.targetCurrency}
            </div>
          </div>

          <div className="col-6 col-md-4">
            <div className="small app-muted mb-1">Rate type</div>
            <div className="fw-semibold">
              {result.date ? `Historical (${result.date})` : 'Latest'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
