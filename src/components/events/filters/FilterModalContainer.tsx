'use client';

import { useState } from 'react';
import FilterModalPresentational from '@/components/events/filters/FilterModalPresentational';
import useQueryFilters from '@/lib/hooks/useQueryFilters';
import { EventCategory } from '#prisma/generated/enums';
import { LocationInput } from '@/lib/schemas/LocationInputSchema';
import { UserEventUrlFilter } from '@/lib/schemas/event/userEventUrlFilterSchema';
import { EventFilterDataDto } from '@/lib/types/dto/event/EventFilterDataDto';

export default function FilterModalContainer({ location }: EventFilterDataDto) {
  const { filters, setFilters, clearFilters } = useQueryFilters<UserEventUrlFilter>();

  const category = filters.category;
  const placeId = filters.placeId;
  const distance = filters.distance;

  const selectedCategory = Object.values(EventCategory).includes(category as EventCategory)
    ? (category as EventCategory)
    : undefined;

  const serverSelectedLocation = location && placeId === location.placeId ? location : undefined;
  // Holds a newly picked location until the URL and server data catch up.
  const [selectedLocation, setSelectedLocation] = useState<LocationInput | undefined>(
    serverSelectedLocation
  );
  const [synced, setSynced] = useState({ placeId, serverSelectedLocation });

  // Set during render, not in an effect, so an outdated location never shows.
  if (placeId !== synced.placeId || serverSelectedLocation !== synced.serverSelectedLocation) {
    setSynced({ placeId, serverSelectedLocation });
    if (!placeId) {
      setSelectedLocation(undefined);
    } else if (serverSelectedLocation) {
      setSelectedLocation(serverSelectedLocation);
    }
  }

  const parsedDistance = distance != null ? Number(distance) : undefined;
  const selectedDistance =
    parsedDistance != null && Number.isFinite(parsedDistance) ? parsedDistance : undefined;

  return (
    <FilterModalPresentational
      category={selectedCategory}
      location={selectedLocation}
      distance={selectedDistance}
      onCategoryChange={(nextCategory) =>
        setFilters({
          category: nextCategory,
        })
      }
      onLocationChange={(nextLocation) => {
        setSelectedLocation(nextLocation ?? undefined);
        setFilters({
          placeId: nextLocation?.placeId ?? null,
        });
      }}
      onDistanceChange={(nextDistance) =>
        setFilters({
          distance: nextDistance == null ? null : String(nextDistance),
        })
      }
      onClear={clearFilters}
    />
  );
}
