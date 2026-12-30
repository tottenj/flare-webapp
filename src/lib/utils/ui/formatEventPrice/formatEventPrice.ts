import Money from '@/lib/domain/money/Money';
import { MoneyError } from '@/lib/errors/moneyError/MoneyError';
import { logger } from '@/lib/logger';
import { PRICE_TYPE_LABEL, PriceTypeValue } from '@/lib/types/PriceType';

interface PriceFields {
  priceType: PriceTypeValue;
  minPrice?: number | null;
  maxPrice?: number | null;
  currency: string;
  /** Gives "$20 – $35", for places that show the currency code separately. */
  isCompact?: boolean;
}

// Fixed so the server and browser produce the same text.
const LOCALE = 'en-CA';

export default function formatEventPrice(priceFields: PriceFields): string {
  const { priceType, minPrice, maxPrice, currency, isCompact = false } = priceFields;
  const format = (cents: number) => {
    const money = Money.fromCents(cents);
    return isCompact ? money.formatCompact(LOCALE, currency) : money.format(LOCALE, currency);
  };

  try {
    switch (priceType) {
      case 'FREE':
        return PRICE_TYPE_LABEL['FREE'];

      case 'PWYC':
        return PRICE_TYPE_LABEL['PWYC'];

      case 'FIXED':
        if (minPrice == null) return 'Price TBD';
        return format(minPrice);

      case 'RANGE':
        if (minPrice == null || maxPrice == null) return 'Price TBD';
        return `${format(minPrice)} ${isCompact ? '–' : '-'} ${format(maxPrice)}`;

      default:
        return 'Price TBD';
    }
  } catch (error) {
    if (error instanceof MoneyError) {
      logger.warn(error.message);
      return 'Price TBD';
    } else {
      logger.warn('Unkown format event price error');
      return 'Price TBD';
    }
  }
}
