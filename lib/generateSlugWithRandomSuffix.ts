export function generateSlugWithRandomSuffix(name: string, randomLength: number = 6): string {
  // Convert name to lowercase and replace spaces/special chars with hyphens
  const baseSlug = name
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");

  // Generate a random string of specified length
  const randomString = Math.random()
    .toString(36)
    .substring(2, 2 + randomLength);

  // Combine the base slug with the random string
  return `${baseSlug}-${randomString}`;
}
