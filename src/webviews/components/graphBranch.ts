/** A directed `from -> to` edge. */
export interface BranchEdge {
	from: string;
	to: string;
}

/**
 * The roots plus everything reachable from them by following edges forward
 * (transitive targets) or backward (transitive sources). Siblings reached
 * only through a shared neighbour stay out.
 */
export function getBranch(
	roots: string[],
	edges: BranchEdge[],
): Set<string> | undefined {
	if (!roots.length) {
		return undefined;
	}
	const branch = new Set(roots);
	for (const [near, far] of [
		["from", "to"],
		["to", "from"],
	] as const) {
		const seen = new Set(roots);
		const queue = [...roots];
		while (queue.length > 0) {
			const current = queue.pop();
			for (const edge of edges) {
				const next = edge[near] === current ? edge[far] : undefined;
				if (next && !seen.has(next)) {
					seen.add(next);
					branch.add(next);
					queue.push(next);
				}
			}
		}
	}
	return branch;
}
