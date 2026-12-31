const TAGS = ['dance', 'drag', 'live dj', 'karaoke', 'trans joy', 'sober', 'outdoors'];

// Storybook uses this because the real action needs the server.
export default async function searchTags(text: string): Promise<string[]> {
  return TAGS.filter((tag) => tag.includes(text.trim().toLowerCase()));
}
