import Money from '@/lib/domain/money/Money';
import { MoneyError } from '@/lib/errors/moneyError/MoneyError';
import { logger } from '@/lib/logger';
import { PRICE_TYPE_LABEL, PriceTypeValue } from '@/lib/types/PriceType';

interface PriceFields {
  priceType: PriceTypeValue;
  minPrice?: number | null;
  maxPrice?: number | null;
  currency: string;
}

// Fixed so the server and browser produce the same text.
const LOCALE = 'en-CA';

export default function formatEventPrice(priceFields: PriceFields): string {
  const { priceType, minPrice, maxPrice, currency } = priceFields;

  try {
    switch (priceType) {
      case 'FREE':
        return PRICE_TYPE_LABEL['FREE'];

      case 'PWYC':
        return PRICE_TYPE_LABEL['PWYC'];

      case 'FIXED':
        if (minPrice == null) return 'Price TBD';
        return Money.fromCents(minPrice).format(LOCALE, currency);

      case 'RANGE':
        if (minPrice == null || maxPrice == null) return 'Price TBD';
        const min = Money.fromCents(minPrice);
        const max = Money.fromCents(maxPrice);
        return `${min.format(LOCALE, currency)} - ${max.format(LOCALE, currency)}`;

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
