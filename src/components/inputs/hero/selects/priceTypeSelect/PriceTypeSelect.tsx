import HeroSelect, { type HeroSelectProps } from '@/components/inputs/hero/select/HeroSelect';
import { PRICE_TYPE_OPTIONS, type PriceTypeValue } from '@/lib/types/PriceType';

type PriceTypeSelectProps = Omit<
  HeroSelectProps<PriceTypeValue>,
  'label' | 'placeholder' | 'options'
>;

export default function PriceTypeSelect(props: PriceTypeSelectProps) {
  return (
    <HeroSelect
      {...props}
      label="Price type"
      placeholder="Select a price type"
      options={PRICE_TYPE_OPTIONS}
    />
  );
}
