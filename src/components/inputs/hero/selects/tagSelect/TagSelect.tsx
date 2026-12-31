'use client';

import { useAsyncList } from '@react-stately/data';
import HeroMultiComboBox, {
  type HeroMultiComboBoxProps,
} from '@/components/inputs/hero/multiComboBox/HeroMultiComboBox';
import searchTags from '@/lib/serverActions/searchTags/searchTags';
import { normalizeTag } from '@/lib/utils/normalize/normalizeTag/normalizeTag';

type TagSelectProps = Omit<
  HeroMultiComboBoxProps,
  | 'label'
  | 'options'
  | 'inputValue'
  | 'onInputChange'
  | 'normalizeValue'
  | 'placeholder'
  | 'emptyMessage'
> & { label?: string };

const TYPING_PAUSE_MS = 200;

/** Suggests tags already used on events. Set allowsCustomValue to let people add new ones too. */
export default function TagSelect({ label = 'Tags', ...props }: TagSelectProps) {
  const { values, maxValues, allowsCustomValue } = props;
  const isFull = maxValues !== undefined && values.length >= maxValues;

  const list = useAsyncList<string>({
    getKey: (tag) => tag,
    async load({ filterText, signal }) {
      if (filterText) await new Promise((resolve) => setTimeout(resolve, TYPING_PAUSE_MS));
      // More was typed during the pause, which starts its own search.
      if (signal.aborted) return { items: [] };
      return { items: await searchTags(filterText ?? '') };
    },
  });

  const getEmptyMessage = () => {
    if (list.isLoading) return 'Searching...';
    return allowsCustomValue ? 'Type to add a tag' : 'No tags found';
  };

  return (
    <HeroMultiComboBox
      {...props}
      label={label}
      options={list.items}
      inputValue={list.filterText}
      onInputChange={list.setFilterText}
      normalizeValue={normalizeTag}
      placeholder={isFull ? `${values.length} of ${maxValues} tags added` : 'Search tags'}
      emptyMessage={getEmptyMessage()}
    />
  );
}
