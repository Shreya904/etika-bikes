/** Import missing public fields only; never replace editor content, arrays or pricing. */
export function missingTourContent(
  existing: Record<string, unknown>,
  source: Record<string, unknown>,
): Record<string, unknown> {
  const patch: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(source)) {
    const current = existing[key];
    if (current == null) {
      patch[key] = structuredClone(value);
    } else if (
      typeof current === "object" && !Array.isArray(current) &&
      value != null && typeof value === "object" && !Array.isArray(value)
    ) {
      const nested = missingTourContent(current as Record<string, unknown>, value as Record<string, unknown>);
      if (Object.keys(nested).length > 0) patch[key] = { ...current, ...nested };
    }
  }
  return patch;
}