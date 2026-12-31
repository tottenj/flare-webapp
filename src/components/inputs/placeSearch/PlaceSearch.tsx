'use client';

import { useEffect, useRef, useState } from 'react';
import { useAsyncList } from '@react-stately/data';
import type { ReactNode } from 'react';
import type { LocationInput } from '@/lib/schemas/LocationInputSchema';
import HeroAutocomplete, {
  type HeroAutocompleteOption,
  type HeroAutocompleteProps,
} from '@/components/inputs/hero/autocomplete/HeroAutocomplete';

interface PlaceOption {
  label: string;
  value: string;
}

type GetPlaces = typeof import('@/lib/utils/places/getPlaces/getPlaces').default;
type GetPlaceDetails =
  typeof import('@/lib/utils/places/getPlaceDetails/getPlaceDetails').getPlaceDetails;

interface PlaceSearchProps {
  label?: string;
  description?: ReactNode;
  required?: boolean;
  isInvalid?: boolean;
  errorMessage?: string;
  z?: string;
  /** Match the fields around it: primary is white with a shadow, secondary is grey. */
  variant?: HeroAutocompleteProps['variant'];
  value?: LocationInput | null;
  onChange: (location: LocationInput) => void;
  onClear?: () => void;
}

export default function PlaceSearch({
  label,
  description,
  required = true,
  isInvalid,
  errorMessage,
  z,
  variant,
  value,
  onChange,
  onClear,
}: PlaceSearchProps) {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [getPlaces, setGetPlaces] = useState<GetPlaces | null>(null);
  const [getPlaceDetails, setGetPlaceDetails] = useState<GetPlaceDetails | null>(null);
  // The place just picked, shown until its coordinates load and it becomes the value.
  const [pendingPlace, setPendingPlace] = useState<PlaceOption | null>(null);
  const latestSelection = useRef(0);
  const selectedPlace =
    pendingPlace ?? (value ? { value: value.placeId, label: value.address } : null);

  const list = useAsyncList<PlaceOption>({
    async load({ filterText }) {
      if (!getPlaces || !filterText) return { items: [] };
      const requestId = Date.now();
      return {
        items: await getPlaces(
          filterText,
          requestId,
          requestId,
          userLocation?.lat,
          userLocation?.lng
        ),
      };
    },
  });

  // Get user location once
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.warn('Geolocation failed or denied', error);
        }
      );
    }
  }, []);

  useEffect(() => {
    const loadModules = async () => {
      if (process.env.NEXT_PUBLIC_USE_PLACES_MOCK === 'true') {
        const mock = await import('@/lib/utils/places/getPlaceDetails/mock/getPlaceDetailsMock');
        setGetPlaces(() => mock.getPlaces);
        setGetPlaceDetails(() => mock.getPlaceDetails);
      } else {
        const real = await import('@/lib/utils/places/getPlaces/getPlaces');
        const details = await import('@/lib/utils/places/getPlaceDetails/getPlaceDetails');
        setGetPlaces(() => real.default);
        setGetPlaceDetails(() => details.getPlaceDetails);
      }
    };
    loadModules();
  }, []);

  async function handleSelection(key: string | null) {
    if (!key) {
      latestSelection.current += 1;
      setPendingPlace(null);
      onClear?.();
      return;
    }

    if (key === selectedPlace?.value) return;
    if (!getPlaceDetails) return;
    const selected = list.items.find((item) => item.value === key);
    if (!selected) return;

    const selection = ++latestSelection.current;
    setPendingPlace(selected);

    const place = await getPlaceDetails(selected.value).catch(() => null);
    // Another place was picked, or the field was cleared, while this one loaded.
    if (selection !== latestSelection.current) return;

    setPendingPlace(null);
    if (!place?.place.location) {
      onClear?.();
      return;
    }

    onChange({
      placeId: place.place.id,
      // Keep the selected suggestion text in the input for a stable UX.
      address: selected.label,
      lat: place.place.location.lat(),
      lng: place.place.location.lng(),
    });
  }

  const options: HeroAutocompleteOption[] = list.items.map((item) => ({
    id: item.value,
    label: item.label,
  }));
  // The field can only show a selected place that is among its options.
  if (selectedPlace && !options.some((option) => option.id === selectedPlace.value)) {
    options.unshift({ id: selectedPlace.value, label: selectedPlace.label });
  }

  return (
    <>
      <HeroAutocomplete
        label={label}
        variant={variant}
        name="location"
        placeholder="Type to search..."
        description={description}
        isInvalid={isInvalid}
        errorMessage={errorMessage}
        searchValue={list.filterText}
        selectedKey={selectedPlace?.value ?? null}
        options={options}
        required={required}
        isLoading={list.isLoading}
        onSearchValueChange={list.setFilterText}
        onSelectionChange={(key) => void handleSelection(key)}
      />
    </>
  );
}
