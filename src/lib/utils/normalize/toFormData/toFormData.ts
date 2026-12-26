export default function toFormData(values: Record<string, any>): FormData {
  const formData = new FormData();

  for (const [key, value] of Object.entries(values)) {
    if (value instanceof File) {
      formData.set(key, value);
    } else if (value != null) {
      formData.set(key, typeof value === 'string' ? value : JSON.stringify(value));
    }
  }

  return formData;
}
