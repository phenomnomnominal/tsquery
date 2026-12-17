import type { Child } from 'esquery';
import type { Node } from 'typescript';

import { findMatches } from '../traverse';

export function child(
  node: Node,
  selector: Child,
  ancestors: Array<Node>
): boolean {
  if (ancestors.length === 0) {
    return false;
  }

  if (findMatches(node, selector.right, ancestors)) {
    return findMatches(ancestors[0], selector.left, ancestors.slice(1));
  }
  return false;
}
