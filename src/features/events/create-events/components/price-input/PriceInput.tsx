import HeroNumberField, {
  type HeroNumberFieldProps,
} from '@/components/inputs/hero/numberField/HeroNumberField';
import { EVENT_CURRENCY } from '../../schemas/eventFormSchema';

type PriceInputProps = Omit<HeroNumberFieldProps, 'formatOptions' | 'minValue' | 'placeholder'>;

const PRICE_FORMAT: Intl.NumberFormatOptions = {
  style: 'currency',
  currency: EVENT_CURRENCY,
  currencyDisplay: 'narrowSymbol',
};

/** An amount in dollars, such as 12.5. */
export default function PriceInput({ label, ...props }: PriceInputProps) {
  return (
    <HeroNumberField
      {...props}
      label={`${label} (${EVENT_CURRENCY})`}
      placeholder="$0.00"
      minValue={0}
      formatOptions={PRICE_FORMAT}
    />
  );
}
