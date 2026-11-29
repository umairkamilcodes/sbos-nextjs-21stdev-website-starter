/**
 * Effective ownership: what a buyer has, given what they bought and each
 * product's `includes` (content/products frontmatter). Transitive: if A
 * includes B and B includes C, owning A means owning C. Pure, so both server
 * code and client components can use it.
 */
export type IncludesMap = Record<string, string[] | undefined>;

export function effectiveOwned(bought: Iterable<string>, includes: IncludesMap): Set<string> {
  const owned = new Set<string>();
  const stack = [...bought];
  while (stack.length) {
    const id = stack.pop()!;
    if (!id || owned.has(id)) continue;
    owned.add(id);
    for (const inc of includes[id] ?? []) stack.push(inc);
  }
  return owned;
}
