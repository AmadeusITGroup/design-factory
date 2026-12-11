/**
 * Folds inherited and host-directive members onto the user-facing component/directive
 * entries produced by the parser, then removes @internal classes.
 *
 * The parser emits every decorated class carrying non-serialized helper metadata
 * (`internal`, `extends`, `hostDirectives`). This pass reads that metadata to:
 *  - merge members inherited through the `extends` chain (e.g. an abstract base);
 *  - merge the allow-listed inputs/outputs of each `hostDirectives` reference;
 *  - drop entries marked `@internal` from the final map.
 *
 * The helper metadata is stripped before returning so the emitted JSON is unchanged.
 */

import { byName } from './api-doc-types';
import type { ApiEntry, HostDirectiveMemberRef, Member } from './api-doc-types';

const HELPER_KEYS = ['internal', 'extends', 'hostDirectives'] as const;
const MEMBER_HELPER_KEYS = ['hasBooleanTransform'] as const;
const DIRECTIVE_TYPES = ['Directive', 'Component'];

interface MemberBuckets {
  inputs: Member[];
  outputs: Member[];
  models: Member[];
  methods: Member[];
  properties: Member[];
}

/** Append members whose names are not already present (own members win). */
function mergeUnique(target: Member[], extra: Member[]): void {
  const seen = new Set(target.map((m) => m.name));
  for (const member of extra) {
    if (!seen.has(member.name)) {
      target.push(member);
      seen.add(member.name);
    }
  }
}

/** Names of the `extends` chain of an entry, nearest base first. */
function extendsChain(entry: ApiEntry, byClassName: Map<string, ApiEntry>): ApiEntry[] {
  const chain: ApiEntry[] = [];
  const seen = new Set<string>([entry.className]);
  let current = entry.extends && byClassName.get(entry.extends);
  while (current && !seen.has(current.className)) {
    chain.push(current);
    seen.add(current.className);
    current = current.extends ? byClassName.get(current.extends) : undefined;
  }
  return chain;
}

/** Resolve the complete public member surface of a directive, including host directives. */
function effectiveMembers(
  entry: ApiEntry,
  byClassName: Map<string, ApiEntry>,
  resolving = new Set<string>()
): MemberBuckets {
  if (resolving.has(entry.className)) {
    return {
      inputs: [...(entry.inputs ?? [])],
      outputs: [...(entry.outputs ?? [])],
      models: [...(entry.models ?? [])],
      methods: [...(entry.methods ?? [])],
      properties: [...(entry.properties ?? [])]
    };
  }

  const nextResolving = new Set(resolving).add(entry.className);
  const members: MemberBuckets = {
    inputs: [...(entry.inputs ?? [])],
    outputs: [...(entry.outputs ?? [])],
    models: [...(entry.models ?? [])],
    methods: [...(entry.methods ?? [])],
    properties: [...(entry.properties ?? [])]
  };

  for (const base of extendsChain(entry, byClassName)) {
    mergeUnique(members.inputs, base.inputs ?? []);
    mergeUnique(members.outputs, base.outputs ?? []);
    mergeUnique(members.models, base.models ?? []);
    mergeUnique(members.methods, base.methods ?? []);
    mergeUnique(members.properties, base.properties ?? []);
  }

  for (const ref of entry.hostDirectives ?? []) {
    const target = byClassName.get(ref.name);
    if (!target) {
      continue;
    }
    const targetMembers = effectiveMembers(target, byClassName, nextResolving);
    mergeUnique(members.inputs, pickAliased(targetMembers.inputs, ref.inputs));
    mergeUnique(members.outputs, pickAliased(targetMembers.outputs, ref.outputs));
    mergeUnique(members.models, pickAliased(targetMembers.models, [...ref.inputs, ...ref.outputs]));
  }

  return members;
}

/** Fold inherited (`extends`) and host-directive members onto a single directive entry. */
function foldEntry(entry: ApiEntry, byClassName: Map<string, ApiEntry>): void {
  const { inputs, outputs, models, methods, properties } = effectiveMembers(entry, byClassName);

  // Inputs/outputs/models/properties are sorted by name (as the parser does); methods
  // keep own-then-inherited insertion order (the parser never sorts methods).
  entry.inputs = inputs.sort(byName);
  entry.outputs = outputs.sort(byName);
  entry.models = models.sort(byName);
  entry.properties = properties.sort(byName);
  entry.methods = methods;

  // Attribute directives with a single booleanAttribute-transformed input are
  // commonly toggled by presence (`<a dfDisabledLink>`). Hiding `false` avoids
  // implying consumers need to pass an explicit value to enable behavior.
  if (entry.type === 'Directive' && entry.inputs.length === 1) {
    const onlyInput = entry.inputs[0];
    if (onlyInput.hasBooleanTransform && onlyInput.defaultValue === 'false') {
      onlyInput.defaultValue = undefined;
    }
  }
}

/** Pick allow-listed members and rewrite names when a hostDirectives alias is provided. */
function pickAliased(members: Member[] = [], allowed: HostDirectiveMemberRef[]): Member[] {
  const bySource = new Map(allowed.map((memberRef) => [memberRef.source, memberRef]));
  return members.flatMap((member) => {
    const ref = bySource.get(member.name);
    if (!ref) {
      return [];
    }
    return [{ ...member, name: ref.alias ?? member.name }];
  });
}

/** Strip the non-serialized helper metadata from an entry. */
function stripHelpers(entry: ApiEntry): void {
  for (const key of HELPER_KEYS) {
    delete entry[key];
  }

  for (const input of entry.inputs ?? []) {
    for (const key of MEMBER_HELPER_KEYS) {
      delete input[key];
    }
  }
}

/**
 * Fold inherited/host-directive members and drop the internal source classes.
 * Mutates and returns the same map the parser produced.
 */
export function foldInheritedMembers(docs: Record<string, ApiEntry>): Record<string, ApiEntry> {
  const entries = Object.values(docs);
  const byClassName = new Map(entries.map((entry) => [entry.className, entry]));

  for (const entry of entries) {
    if (DIRECTIVE_TYPES.includes(entry.type)) {
      foldEntry(entry, byClassName);
    }
  }

  const result: Record<string, ApiEntry> = {};
  for (const entry of entries) {
    const suppressed = entry.internal;
    stripHelpers(entry);
    if (!suppressed) {
      result[entry.className] = entry;
    }
  }
  return result;
}
