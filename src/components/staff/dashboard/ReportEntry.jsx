import { formatCurrency } from '../../../lib/format/currency';
import {
  formatReportScalar,
  humaniseKey,
  isCurrencyMap,
  isMinorUnitsKey,
  isRateKey,
  isScalarValue,
  toPercent,
} from '../../../lib/staff/reportPresentation';
import { StatCard, RowsCard } from './ReportCards';

const NAME_KEYS = ['name', 'productName', 'label', 'reference', 'code', 'title', 'currency'];

const labelOf = (item, index) => {
  for (const key of NAME_KEYS) {
    const candidate = formatReportScalar(item?.[key]);
    if (candidate) return { key, value: candidate };
  }
  return { key: null, value: `Row ${index + 1}` };
};

const buildRows = (value) => {
  if (Array.isArray(value)) {
    return value.slice(0, 12).map((item, index) => {
      if (isScalarValue(item)) return [`Row ${index + 1}`, formatReportScalar(item) ?? '—'];
      const { key: nameKey, value: nameValue } = labelOf(item, index);
      const detail = Object.entries(item ?? {})
        .filter(
          ([key, entryValue]) =>
            key !== 'id' &&
            key !== nameKey &&
            isScalarValue(entryValue) &&
            formatReportScalar(entryValue) !== null,
        )
        .slice(0, 4)
        .map(([key, entryValue]) => `${humaniseKey(key)}: ${formatReportScalar(entryValue)}`)
        .join(' · ');
      return [nameValue, detail || '—'];
    });
  }
  if (value && typeof value === 'object') {
    return Object.entries(value)
      .filter(([, entryValue]) => isScalarValue(entryValue) && formatReportScalar(entryValue) !== null)
      .slice(0, 12)
      .map(([key, entryValue]) => [humaniseKey(key), formatReportScalar(entryValue)]);
  }
  return [];
};

/**
 * Renders one top-level field of the venue dashboard report. The report DTO could not be
 * re-inspected while the OpenAPI document was unreachable, so the response shape is honoured
 * rather than guessed: money maps are listed per currency and never summed, rate fields become a
 * percentage meter, and nested figures keep their own backend labels.
 */
export const ReportEntry = ({ fieldKey, value }) => {
  const label = humaniseKey(fieldKey);

  if (isCurrencyMap(value)) {
    const rows = Object.entries(value)
      .filter(([, amount]) => Number.isFinite(Number(amount)))
      .map(([currency, amount]) => [currency, formatCurrency(Number(amount), currency) ?? String(amount)]);
    if (rows.length === 0) return null;
    return (
      <RowsCard label={label} rows={rows} footer="Reported per currency — never combined into one total." />
    );
  }

  if (isScalarValue(value)) {
    const scalar = formatReportScalar(value);
    if (scalar === null) return null;
    if (isMinorUnitsKey(fieldKey) && typeof value === 'number') {
      return <StatCard label={label} value={`${scalar} minor units`} percent={null} />;
    }
    return (
      <StatCard label={label} value={scalar} percent={isRateKey(fieldKey) ? toPercent(value) : null} />
    );
  }

  const rows = buildRows(value);
  if (rows.length === 0) return null;
  return <RowsCard label={label} rows={rows} />;
};
