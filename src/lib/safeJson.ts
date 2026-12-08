/**
 * Safely parse a Fetch Response body as JSON without throwing on empty or non-JSON responses.
 */
export async function safeReadJson<T = Record<string, unknown>>(
  res: Response
): Promise<T | null> {
  try {
    const text = await res.text()
    if (!text || !text.trim()) return null
    return JSON.parse(text) as T
  } catch {
    return null
  }
}
