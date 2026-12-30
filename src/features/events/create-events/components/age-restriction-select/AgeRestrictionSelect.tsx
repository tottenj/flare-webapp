import HeroSelect, { type HeroSelectProps } from '@/components/inputs/hero/select/HeroSelect';
import { AGE_RANGE_OPTIONS, type AgeRangeValue } from '@/lib/types/AgeRange';

type AgeRestrictionSelectProps = Omit<
  HeroSelectProps<AgeRangeValue>,
  'label' | 'placeholder' | 'options'
>;

export default function AgeRestrictionSelect(props: AgeRestrictionSelectProps) {
  return (
    <HeroSelect
      {...props}
      label="Age restriction"
      placeholder="Select an age restriction"
      options={AGE_RANGE_OPTIONS}
    />
  );
}
