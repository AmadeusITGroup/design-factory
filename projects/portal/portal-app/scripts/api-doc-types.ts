/**
 * The contract between the parser (`api-doc.ts`) and the folding pass
 * (`fold-members.ts`): the shape of the API entries the parser produces and the
 * folding pass rewrites. Owned by the seam so neither side re-declares it.
 */

/** A documentation `@example`: raw code plus its language (for syntax highlighting). */
export interface Example {
  language: string;
  code: string;
}

/**
 * A documented member (input/output/property/method). Folding only depends on
 * `name`; the remaining fields are what the parser emits and consumers read.
 */
export interface Member {
  name: string;
  type?: string;
  description?: string;
  defaultValue?: string;
  // Helper metadata used by fold-members; stripped before final docs output.
  hasBooleanTransform?: boolean;
  required?: boolean;
  args?: Member[];
  returnType?: string;
  deprecated?: unknown;
  since?: unknown;
  examples?: Example[];
}

/** Compare members by name, for the by-name sort the parser and fold pass share. */
export function byName(a: Member, b: Member): number {
  return a.name.localeCompare(b.name);
}

/** A single hostDirectives allow-list entry, optionally exposing a public alias. */
export interface HostDirectiveMemberRef {
  source: string;
  alias?: string;
}

/** A `hostDirectives` reference with the allow-listed input/output members. */
export interface HostDirectiveRef {
  name: string;
  inputs: HostDirectiveMemberRef[];
  outputs: HostDirectiveMemberRef[];
}

/** One parsed directive/component/service/interface/class entry. */
export interface ApiEntry {
  fileName: string;
  className: string;
  type: string;
  description?: string;
  selector?: string;
  exportAs?: string;
  typeParameter?: string;
  deprecated?: unknown;
  since?: unknown;
  inputs?: Member[];
  outputs?: Member[];
  models?: Member[];
  methods?: Member[];
  properties?: Member[];
  // Helper metadata that drives the folding pass; stripped before returning:
  internal?: boolean;
  extends?: string;
  hostDirectives?: HostDirectiveRef[];
}
