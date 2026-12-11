export type ApiType = 'Directive' | 'Component' | 'Service' | 'Configuration' | 'Class' | 'Interface';

export interface ClassDesc {
  type: ApiType;
  typeParameter: string;
  fileName: string;
  className: string;
  description: string;
  deprecated?: VersionDesc;
  since?: VersionDesc;
  properties: PropertyDesc[];
  methods: MethodDesc[];
}

export interface DirectiveDesc extends ClassDesc {
  selector: string;
  exportAs?: string;
  inputs: PropertyDesc[];
  outputs: PropertyDesc[];
  models?: PropertyDesc[];
}

export interface PropertyDesc {
  name: string;
  type: string;
  description: string;
  deprecated?: VersionDesc;
  since?: VersionDesc;
  defaultValue?: string;
  required?: boolean;
}

export interface MethodDesc {
  name: string;
  description: string;
  deprecated?: VersionDesc;
  since?: VersionDesc;
  args: ArgumentDesc[];
  returnType: string;
  examples?: ExampleDesc[];
}

export interface ExampleDesc {
  language: string;
  code: string;
}

export interface VersionDesc {
  version: string;
  description: string;
}

export interface ArgumentDesc {
  name: string;
  type: string;
}

export function signature(method: MethodDesc): string {
  const args = method.args.map((arg) => `${arg.name}: ${arg.type}`).join(', ');
  return `${method.name}(${args})`;
}
