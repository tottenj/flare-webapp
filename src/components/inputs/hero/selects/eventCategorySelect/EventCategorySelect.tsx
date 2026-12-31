import { EventCategory } from '#prisma/generated/enums';
import HeroSelect, { type HeroSelectProps } from '@/components/inputs/hero/select/HeroSelect';
import formatEventCategory from '@/features/events/utils/formatEventCategory';

const options = Object.values(EventCategory).map((category) => ({
  value: category,
  label: formatEventCategory(category),
}));

type EventCategorySelectProps = Omit<
  HeroSelectProps<EventCategory>,
  'label' | 'placeholder' | 'options'
>;

export default function EventCategorySelect(props: EventCategorySelectProps) {
  return (
    <HeroSelect {...props} label="Category" placeholder="Select a category" options={options} />
  );
}
