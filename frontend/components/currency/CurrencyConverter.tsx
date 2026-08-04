'use client';

import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';

import { currencyService } from '@/services';
import type { ConversionResult, Currency } from '@/types';
import { formatCurrencyLabel, getErrorMessage } from '@/utils';

type CurrencyConverterProps = {
  onConverted: (result: ConversionResult) => void;
};

export function CurrencyConverter({ onConverted }: CurrencyConverterProps) {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [amount, setAmount] = useState('1');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [rateDate, setRateDate] = useState('');
  const [isLoadingCurrencies, setIsLoadingCurrencies] = useState(true);
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const maxDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

  useEffect(() => {
    let isMounted = true;

    async function loadCurrencies() {
      setIsLoadingCurrencies(true);
      setError(null);

      try {
        const data = await currencyService.getCurrencies();

        if (!isMounted) {
          return;
        }

        setCurrencies(data);

        if (data.length > 0) {
          const codes = new Set(data.map((currency) => currency.code));
          setFromCurrency((current) => (codes.has(current) ? current : data[0]!.code));
          setToCurrency((current) => {
            if (codes.has(current)) {
              return current;
            }

            const fallback = data.find((currency) => currency.code !== data[0]!.code);
            return fallback?.code ?? data[0]!.code;
          });
        }
      } catch (loadError) {
        if (isMounted) {
          setError(getErrorMessage(loadError, 'Unable to load currencies.'));
        }
      } finally {
        if (isMounted) {
          setIsLoadingCurrencies(false);
        }
      }
    }

    void loadCurrencies();

    return () => {
      isMounted = false;
    };
  }, []);

  function validateForm(): boolean {
    const parsedAmount = Number(amount);

    if (!amount.trim() || Number.isNaN(parsedAmount)) {
      setValidationError('Enter a valid amount.');
      return false;
    }

    if (parsedAmount <= 0) {
      setValidationError('Amount must be greater than zero.');
      return false;
    }

    if (!fromCurrency || !toCurrency) {
      setValidationError('Select both currencies.');
      return false;
    }

    if (rateDate && rateDate > maxDate) {
      setValidationError('Historical date cannot be in the future.');
      return false;
    }

    setValidationError(null);
    return true;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsConverting(true);
    setError(null);

    try {
      const conversion = await currencyService.convert({
        amount: Number(amount),
        baseCurrency: fromCurrency,
        targetCurrency: toCurrency,
        date: rateDate || undefined,
      });

      onConverted(conversion);
    } catch (convertError) {
      setError(getErrorMessage(convertError, 'Conversion failed. Please try again.'));
    } finally {
      setIsConverting(false);
    }
  }

  const isBusy = isLoadingCurrencies || isConverting;

  return (
    <section className="card border-0 shadow-sm mb-4">
      <div className="card-body p-4">
        <h1 className="h3 mb-1">Currency Converter</h1>
        <p className="app-muted mb-4">
          Convert currencies using the latest rate, or pick a date for a historical rate.
        </p>

        <form className="converter-form" onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <label htmlFor="amount" className="form-label">
                Amount
              </label>
              <input
                id="amount"
                type="number"
                className="form-control"
                min="0"
                step="any"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                disabled={isBusy}
                required
              />
            </div>

            <div className="col-12 col-md-6">
              <label htmlFor="rateDate" className="form-label">
                Historical date <span className="app-muted">(optional)</span>
              </label>
              <input
                id="rateDate"
                type="date"
                className="form-control"
                max={maxDate}
                value={rateDate}
                onChange={(event) => setRateDate(event.target.value)}
                disabled={isBusy}
              />
            </div>

            <div className="col-12 col-md-6">
              <label htmlFor="fromCurrency" className="form-label">
                From
              </label>
              <select
                id="fromCurrency"
                className="form-select"
                value={fromCurrency}
                onChange={(event) => setFromCurrency(event.target.value)}
                disabled={isBusy || currencies.length === 0}
                required
              >
                {currencies.map((currency) => (
                  <option key={currency.code} value={currency.code}>
                    {formatCurrencyLabel(currency.code, currency.name)}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12 col-md-6">
              <label htmlFor="toCurrency" className="form-label">
                To
              </label>
              <select
                id="toCurrency"
                className="form-select"
                value={toCurrency}
                onChange={(event) => setToCurrency(event.target.value)}
                disabled={isBusy || currencies.length === 0}
                required
              >
                {currencies.map((currency) => (
                  <option key={currency.code} value={currency.code}>
                    {formatCurrencyLabel(currency.code, currency.name)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {validationError ? (
            <div className="alert alert-warning mt-3 mb-0" role="alert">
              {validationError}
            </div>
          ) : null}

          {error ? (
            <div className="alert alert-danger mt-3 mb-0" role="alert">
              {error}
            </div>
          ) : null}

          <div className="d-grid d-sm-flex mt-4">
            <button
              type="submit"
              className="btn btn-primary px-4 convert-btn"
              disabled={isBusy}
            >
              {isConverting ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  />
                  Converting...
                </>
              ) : (
                'Convert'
              )}
            </button>
          </div>
        </form>

        {isLoadingCurrencies ? (
          <div className="d-flex align-items-center gap-2 mt-4 app-muted">
            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
            Loading currencies...
          </div>
        ) : null}
      </div>
    </section>
  );
}
