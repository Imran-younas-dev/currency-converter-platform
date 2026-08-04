'use client';

import { startTransition, useEffect, useState } from 'react';

import type { ConversionHistoryItem, ConversionResult } from '@/types';
import {
  createHistoryItem,
  loadConversionHistory,
  prependHistoryItem,
  saveConversionHistory,
} from '@/utils';

export function useConversionHistory() {
  const [history, setHistory] = useState<ConversionHistoryItem[]>([]);

  useEffect(() => {
    startTransition(() => {
      setHistory(loadConversionHistory());
    });
  }, []);

  function addConversion(result: ConversionResult) {
    setHistory((current) => {
      const next = prependHistoryItem(current, createHistoryItem(result));
      saveConversionHistory(next);
      return next;
    });
  }

  function clearHistory() {
    setHistory([]);
    saveConversionHistory([]);
  }

  return {
    history,
    addConversion,
    clearHistory,
  };
}
