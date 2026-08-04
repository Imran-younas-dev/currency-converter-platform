'use client';

import { useState } from 'react';

import { ConversionHistory } from '@/components/currency/ConversionHistory';
import { ConversionResultCard } from '@/components/currency/ConversionResultCard';
import { CurrencyConverter } from '@/components/currency/CurrencyConverter';
import { useConversionHistory } from '@/hooks';
import type { ConversionResult } from '@/types';

export function CurrencyConverterPage() {
  const { history, addConversion, clearHistory } = useConversionHistory();
  const [latestResult, setLatestResult] = useState<ConversionResult | null>(null);

  function handleConverted(result: ConversionResult) {
    setLatestResult(result);
    addConversion(result);
  }

  function handleClearHistory() {
    clearHistory();
    setLatestResult(null);
  }

  return (
    <div className="converter-page mx-auto w-100">
      <CurrencyConverter onConverted={handleConverted} />
      {latestResult ? <ConversionResultCard result={latestResult} /> : null}
      <ConversionHistory items={history} onClear={handleClearHistory} />
    </div>
  );
}
