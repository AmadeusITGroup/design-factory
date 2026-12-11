import { BindingType, TmplAstBoundAttribute, TmplAstBoundEvent, TmplAstElement, TmplAstNode } from '@angular/compiler';
import { getNodeChildCollections, getSignificantChildren } from '../../shared/control-flow';
import { escapeForDoubleQuotedAttribute } from '../../shared/legacy-value-binding';
import {
  editEndTagName,
  findTextAttribute,
  hasAttributeOrInput,
  replaceElement,
  TemplateEdit
} from '../../shared/template-edits';
import { createTemplateMigrationResult } from '../../shared/template-result';
import { editTemplateTodos, MigrationTodo } from '../../shared/todo-comments';
import {
  ComponentMigrationTemplateContext,
  ComponentMigrationTemplateResult,
  StandaloneImportRequirement
} from '../../shared/types';
import { TABSET_IMPORT_MODULE } from '../constants';
import {
  getTabItemParts,
  hasRouterLink,
  KEEP_CONTENT_TODO,
  migrateLocalTabItem,
  migrateRoutedTabItem,
  TabItemParts,
  TabsetItemContext
} from './tab-items';
import {
  addTodo,
  getBoundValueText,
  getEventHandlerText,
  getExpressionSources,
  getI18nAttributeMarkers,
  getSourceText,
  getStructuralDirectiveSource,
  parseTabsetTemplate,
  quoteSource,
  renameAttributeSource,
  RenderedAttribute,
  renderStartTag,
  TemplateElementInfo,
  usesIdentifier
} from './template-source';

interface TabsetHost {
  info: TemplateElementInfo;
  items: TemplateElementInfo[];
  outlets: TemplateElementInfo[];
}

interface HostAttributes {
  attributes: RenderedAttribute[];
  activeIdExpression: string | null;
  keepContent: boolean | null;
  hasAccessibleName: boolean;
  removedBindings: string[];
}

interface MigrationState {
  edits: TemplateEdit[];
  imports: Set<string>;
  expressionSources: string[];
  queriedReferenceNames: ReadonlySet<string>;
  usedNames: Set<string>;
  template: string;
}

const LEGACY_HOST_CLASSES = new Set(['nav', 'nav-tabs', 'nav-justified', 'nav-fill', 'nav-sm', 'secondary']);
const IGNORED_HOST_ATTRIBUTES = new Set(['ngbNav', 'role', 'keyboard', 'roles', 'orientation']);
const UNSUPPORTED_VARIANT_CLASS = /^(?:nav-pills|navbar-nav|nav-stacked|flex(?:-\w+)?-column)$/;
const SPACING_CLASS = /^[mp][tbsexy]?-(?:(?:sm|md|lg|xl|xxl)-)?(?:n?\d|auto)$/;
const REMOVABLE_OUTLET_ATTRIBUTES = new Set(['ngbNavOutlet', 'paneRole', 'class']);

function isTabsetHost(element: TmplAstElement): boolean {
  return hasAttributeOrInput(element, 'ngbNav');
}

function getClassTokens(element: TmplAstElement): string[] {
  return findTextAttribute(element, 'class')?.value.split(/\s+/).filter(Boolean) ?? [];
}

function getNextSignificantSibling(info: TemplateElementInfo, skipped: Set<TmplAstNode>): TmplAstNode | undefined {
  const siblings = getSignificantChildren(info.siblings);
  return siblings.slice(siblings.indexOf(info.outerNode) + 1).find((sibling) => !skipped.has(sibling));
}

function hasSignificantChildren(element: TmplAstElement): boolean {
  return getSignificantChildren(element.children).length > 0;
}

function isScopePrefix(prefix: TmplAstNode[][], scopes: TmplAstNode[][]): boolean {
  return prefix.length <= scopes.length && prefix.every((scope, index) => scopes[index] === scope);
}

/** Resolves `[ngbNavOutlet]="nav"` to the host exporting `#nav`, preferring the closest template scope. */
function resolveOutletHost(outlet: TemplateElementInfo, hosts: TemplateElementInfo[]): TemplateElementInfo | null {
  const input = outlet.element.inputs.find((candidate) => candidate.name === 'ngbNavOutlet');
  const name = input ? getBoundValueText(input).trim() : '';
  const candidates = hosts.filter(
    (host) =>
      host.element.references.some((reference) => reference.name === name) && isScopePrefix(host.scopes, outlet.scopes)
  );
  return candidates.sort((a, b) => b.scopes.length - a.scopes.length)[0] ?? null;
}

function getTabsetHosts(elements: TemplateElementInfo[]): TabsetHost[] {
  const hostInfos = elements.filter(({ element }) => isTabsetHost(element));
  const hosts = hostInfos.map((info): TabsetHost => ({ info, items: [], outlets: [] }));

  for (const info of elements) {
    if (hasAttributeOrInput(info.element, 'ngbNavItem')) {
      const hostElement = [...info.ancestors].reverse().find(isTabsetHost);
      hosts.find((host) => host.info.element === hostElement)?.items.push(info);
    }
    if (hasAttributeOrInput(info.element, 'ngbNavOutlet')) {
      const hostInfo = resolveOutletHost(info, hostInfos);
      hosts.find((host) => host.info === hostInfo)?.outlets.push(info);
    }
  }

  return hosts;
}

/** Finds host children that are neither tabs nor transparent containers of tabs. */
function getNonTabElements(nodes: TmplAstNode[]): TmplAstElement[] {
  return getSignificantChildren(nodes).flatMap((node): TmplAstElement[] => {
    if (node instanceof TmplAstElement) {
      if (hasAttributeOrInput(node, 'ngbNavItem')) {
        return [];
      }
      return isPlainContainer(node) ? getNonTabElements(node.children) : [node];
    }
    return getNodeChildCollections(node).flatMap(getNonTabElements);
  });
}

function isPlainContainer(element: TmplAstElement): boolean {
  return (
    element.name === 'ng-container' &&
    element.attributes.length === 0 &&
    element.inputs.length === 0 &&
    element.outputs.length === 0 &&
    element.references.length === 0
  );
}

function getUnsupportedVariant(host: TmplAstElement): string | null {
  const classes = [
    ...getClassTokens(host),
    ...host.inputs.filter((input) => input.type === BindingType.Class).map((input) => input.name)
  ];
  const variantClass = classes.find((className) => UNSUPPORTED_VARIANT_CLASS.test(className));
  if (variantClass) {
    return `.${variantClass}`;
  }

  const orientation = findTextAttribute(host, 'orientation')?.value;
  const boundOrientation = host.inputs.find((input) => input.name === 'orientation');
  if (
    orientation === 'vertical' ||
    (boundOrientation && getBoundValueText(boundOrientation).trim() !== "'horizontal'")
  ) {
    return 'vertical orientation';
  }
  return null;
}

function getHardStopTodo(host: TabsetHost, itemParts: Array<TabItemParts | null>): MigrationTodo | null {
  const { element } = host.info;
  const unsupportedVariant = getUnsupportedVariant(element);
  if (unsupportedVariant) {
    return {
      code: 'tabset.unsupported-variant',
      marker: 'human',
      message: `This nav uses ${unsupportedVariant}, which has no DF tabset equivalent. It was not migrated; choose a supported design with your designer.`
    };
  }

  const hasNonCanonicalItem =
    itemParts.length === 0 ||
    itemParts.some((parts) => !parts) ||
    host.items.some(({ ancestors }) =>
      ancestors.slice(ancestors.indexOf(element) + 1).some((ancestor) => ancestor.name !== 'ng-container')
    );
  if (hasNonCanonicalItem) {
    return {
      code: 'tabset.non-canonical-structure',
      message:
        'This nav was not migrated because its markup is not the canonical ngbNavItem > ngbNavLink + ngbNavContent structure. Migrate it manually to df-tabset or df-tabset-nav using the tabset migration guide.'
    };
  }

  const parts = itemParts as TabItemParts[];
  if (!isRoutedTabset(parts) && parts.some((part) => !part.content)) {
    return {
      code: 'tabset.no-content',
      marker: 'human',
      message:
        'This nav was not migrated because some of its items have no ngbNavContent: it is used as a navigation or filter bar rather than tabs. Choose a suitable DF component.'
    };
  }

  return null;
}

function isRoutedTabset(parts: TabItemParts[]): boolean {
  return parts.every((part) => hasRouterLink(part) && !part.content);
}

function getHostClassAttributes(
  attribute: { value: string; start: number },
  attributes: RenderedAttribute[],
  appearance: string[]
) {
  const tokens = attribute.value.split(/\s+/).filter(Boolean);
  const kept = tokens.filter((token) => !LEGACY_HOST_CLASSES.has(token));
  const custom = kept.filter((token) => !SPACING_CLASS.test(token));

  if (tokens.includes('nav-justified') || tokens.includes('nav-fill')) {
    attributes.push({ start: attribute.start, text: 'alignment="justified"' });
  }
  if (kept.length > 0) {
    attributes.push({ start: attribute.start, text: `class="${kept.join(' ')}"` });
  }
  if (tokens.includes('secondary')) {
    appearance.push('The legacy .secondary style is not supported anymore; this nav was migrated to regular tabs.');
  }
  if (tokens.includes('nav-fill')) {
    appearance.push('.nav-fill was mapped to alignment="justified", which gives every tab the same width.');
  }
  if (tokens.includes('nav-sm')) {
    appearance.push('.nav-sm was removed because small tabs are not supported.');
  }
  if (!tokens.includes('nav-tabs')) {
    appearance.push(
      'The legacy nav had no .nav-tabs class, so its look was customized; the new tabset always uses the DF tab style.'
    );
  }
  if (custom.length > 0) {
    appearance.push(`Custom classes (${custom.join(' ')}) were kept; verify they still apply to the new markup.`);
  }
}

function getNavChangeAttribute(output: TmplAstBoundEvent, todos: MigrationTodo[]): RenderedAttribute | null {
  const handler = getEventHandlerText(output);
  const eventUsages = handler.match(/\$event\b(?:\.\w+)?/g) ?? [];

  if (eventUsages.every((usage) => usage === '$event.nextId')) {
    addTodo(todos, {
      code: 'tabset.selection-events',
      message:
        '(navChange) was mapped to (selectedChange), which is emitted after the selection changed and cannot cancel it. Move any cancellation logic to [canSelect].'
    });
    const migratedHandler = handler.replace(/\$event\.nextId\b/g, '$event');
    return { start: output.sourceSpan.start.offset, text: `(selectedChange)="${migratedHandler}"` };
  }

  addTodo(todos, {
    code: 'tabset.selection-events',
    message: `${quoteSource(getSourceText(output))} was removed because there is no cancelable change event anymore. Implement cancellation with [canSelect] and post-selection logic with (selectedChange).`
  });
  return null;
}

function getHostAttributes(
  host: TabsetHost,
  routed: boolean,
  state: MigrationState,
  todos: MigrationTodo[],
  appearance: string[]
): HostAttributes {
  const { element } = host.info;
  const result: HostAttributes = {
    attributes: [],
    activeIdExpression: null,
    keepContent: false,
    hasAccessibleName: false,
    removedBindings: []
  };
  const twoWayStarts = new Set<number>();
  let hasClassAttribute = false;

  for (const attribute of element.attributes) {
    const start = attribute.sourceSpan.start.offset;
    const source = getSourceText(attribute);
    if (IGNORED_HOST_ATTRIBUTES.has(attribute.name)) {
      continue;
    }
    if (attribute.name === 'class') {
      hasClassAttribute = true;
      getHostClassAttributes({ value: attribute.value, start }, result.attributes, appearance);
    } else if (attribute.name === 'activeId' || attribute.name === 'destroyOnHide' || attribute.name === 'animation') {
      if (routed) {
        result.removedBindings.push(source);
      } else if (attribute.name === 'activeId') {
        result.attributes.push({ start, text: renameAttributeSource(source, 'activeId', 'selected') });
      } else if (attribute.name === 'animation') {
        result.attributes.push({ start, text: renameAttributeSource(source, 'animation', 'animated') });
      } else if (attribute.value === 'false') {
        result.keepContent = true;
        result.attributes.push({ start, text: 'keepContent' });
      }
    } else {
      result.hasAccessibleName ||= attribute.name === 'aria-label' || attribute.name === 'aria-labelledby';
      result.attributes.push({ start, text: source });
    }
  }

  if (!hasClassAttribute) {
    getHostClassAttributes({ value: '', start: 0 }, [], appearance);
  }

  for (const input of element.inputs) {
    const start = input.sourceSpan.start.offset;
    const source = getSourceText(input);
    const value = getBoundValueText(input).trim();
    if (IGNORED_HOST_ATTRIBUTES.has(input.name) && input.type !== BindingType.Class) {
      continue;
    }
    if (input.name === 'activeId') {
      result.activeIdExpression = value;
      twoWayStarts.add(start);
      if (routed) {
        result.removedBindings.push(source);
      } else {
        result.attributes.push({ start, text: renameAttributeSource(source, 'activeId', 'selected') });
      }
    } else if (input.name === 'animation') {
      if (routed) {
        result.removedBindings.push(source);
      } else {
        result.attributes.push({ start, text: renameAttributeSource(source, 'animation', 'animated') });
      }
    } else if (input.name === 'destroyOnHide') {
      if (routed) {
        result.removedBindings.push(source);
      } else if (value === 'false') {
        result.keepContent = true;
        result.attributes.push({ start, text: 'keepContent' });
      } else if (value !== 'true') {
        result.keepContent = null;
        result.attributes.push({ start, text: `[keepContent]="!(${escapeForDoubleQuotedAttribute(value)})"` });
      }
    } else if (
      input.type === BindingType.Attribute &&
      (input.name === 'aria-label' || input.name === 'aria-labelledby')
    ) {
      result.hasAccessibleName = true;
      result.attributes.push({ start, text: renameAttributeSource(source, `attr.${input.name}`, input.name) });
    } else {
      if (input.type === BindingType.Class || input.name === 'class' || input.name === 'ngClass') {
        appearance.push('Class bindings were kept; verify they still apply to the new markup.');
      }
      result.attributes.push({ start, text: source });
    }
  }

  for (const output of element.outputs) {
    const start = output.sourceSpan.start.offset;
    const source = getSourceText(output);
    if (output.name === 'activeIdChange') {
      if (twoWayStarts.has(start)) {
        continue;
      }
      if (routed) {
        result.removedBindings.push(source);
      } else {
        result.attributes.push({ start, text: renameAttributeSource(source, 'activeIdChange', 'selectedChange') });
      }
    } else if (output.name === 'navChange' || output.name === 'shown' || output.name === 'hidden') {
      if (routed) {
        result.removedBindings.push(source);
      } else if (output.name === 'navChange') {
        const attribute = getNavChangeAttribute(output, todos);
        if (attribute) {
          result.attributes.push(attribute);
        }
      } else {
        addTodo(todos, {
          code: 'tabset.selection-events',
          message: `${quoteSource(source)} was removed because there are no shown/hidden events anymore. Move this logic to (selectedChange).`
        });
      }
    } else {
      result.attributes.push({ start, text: source });
    }
  }

  result.attributes.push(...getI18nAttributeMarkers(element));

  for (const reference of element.references) {
    const start = reference.sourceSpan.start.offset;
    if (reference.value !== 'ngbNav' && reference.value !== '') {
      result.attributes.push({ start, text: getSourceText(reference) });
    } else if (usesIdentifier(state.expressionSources, reference.name)) {
      result.attributes.push({ start, text: `#${reference.name}` });
      addTodo(todos, {
        code: 'tabset.programmatic-api',
        message: `Template reference #${reference.name} now points to the new tabset. Replace select(id) calls with an update of the bound selected model and read the selection from that model.`
      });
    } else if (state.queriedReferenceNames.has(reference.name)) {
      result.attributes.push({ start, text: `#${reference.name}` });
    }
  }

  return result;
}

function getAncestorAppearance(host: TabsetHost, appearance: string[]) {
  if (host.info.ancestors.some((ancestor) => getClassTokens(ancestor).includes('secondary'))) {
    appearance.push(
      'A parent element has the legacy .secondary class, which is not supported anymore; this nav was migrated to regular tabs.'
    );
  }
}

function getUniqueName(state: MigrationState, base: string): string {
  let name = base;
  for (let index = 2; state.usedNames.has(name) || new RegExp(`\\b${name}\\b`).test(state.template); index++) {
    name = `${base}${index}`;
  }
  state.usedNames.add(name);
  return name;
}

function isRemovableOutlet(outlet: TmplAstElement): boolean {
  const classes = getClassTokens(outlet);
  return (
    outlet.attributes.every((attribute) => REMOVABLE_OUTLET_ATTRIBUTES.has(attribute.name)) &&
    outlet.inputs.every((input) => REMOVABLE_OUTLET_ATTRIBUTES.has(input.name)) &&
    outlet.outputs.length === 0 &&
    outlet.references.length === 0 &&
    classes.every((token) => token === 'tab-content' || SPACING_CLASS.test(token))
  );
}

function renderOutlet(outlet: TemplateElementInfo, name: string, appearance: string[]): string {
  const { element } = outlet;
  const structural = getStructuralDirectiveSource(outlet);
  const attributes: RenderedAttribute[] = [{ start: element.startSourceSpan.start.offset, text: `#${name}` }];

  if (structural) {
    attributes.push({ start: element.startSourceSpan.start.offset - 1, text: structural });
  }
  for (const attribute of element.attributes) {
    const start = attribute.sourceSpan.start.offset;
    if (attribute.name === 'class') {
      const kept = getClassTokens(element).filter((token) => token !== 'tab-content' && !SPACING_CLASS.test(token));
      if (kept.length > 0) {
        appearance.push(`Classes kept on the panel outlet (${kept.join(' ')}) may conflict with DF panel styles.`);
        attributes.push({ start, text: `class="${kept.join(' ')}"` });
      }
    } else if (attribute.name !== 'paneRole') {
      attributes.push({ start, text: getSourceText(attribute) });
    }
  }
  for (const binding of [...element.inputs, ...element.outputs, ...element.references]) {
    if (binding.name !== 'ngbNavOutlet' && binding.name !== 'paneRole') {
      attributes.push({ start: binding.sourceSpan.start.offset, text: getSourceText(binding) });
    }
  }

  return renderStartTag('df-tabset-outlet', attributes, true);
}

/** Removes or replaces the legacy outlets and returns the `panelOutlet` binding when panels render elsewhere. */
function migrateLocalOutlets(
  host: TabsetHost,
  state: MigrationState,
  todos: MigrationTodo[],
  appearance: string[]
): RenderedAttribute | null {
  const [outlet] = host.outlets;
  if (!outlet) {
    addTodo(todos, {
      code: 'tabset.outlet',
      message:
        'No [ngbNavOutlet] bound to this nav was found in this template. Panels now render inside df-tabset; if they must render elsewhere, bind [panelOutlet] to a df-tabset-outlet.'
    });
    return null;
  }

  const isOutletVisibleFromHost =
    outlet.outerNode === outlet.element && outlet.scopes.length === host.info.scopes.length;
  if (host.outlets.length > 1 || hasSignificantChildren(outlet.element) || !isOutletVisibleFromHost) {
    for (const legacyOutlet of host.outlets) {
      editTemplateTodos(
        legacyOutlet.element,
        [
          {
            code: 'tabset.outlet',
            message:
              'This legacy outlet was not migrated because it has content, is inside a structural directive or block, or the nav has several outlets. Panels now render inside df-tabset; use [panelOutlet] with a df-tabset-outlet that the df-tabset can reference to render them here.'
          }
        ],
        state.edits
      );
    }
    return null;
  }

  const isAdjacent = getNextSignificantSibling(host.info, new Set()) === outlet.outerNode;
  if (isAdjacent && isRemovableOutlet(outlet.element)) {
    state.edits.push(replaceElement(outlet.element, ''));
    return null;
  }

  const name = getUniqueName(state, 'tabPanels');
  state.edits.push(replaceElement(outlet.element, renderOutlet(outlet, name, appearance)));
  state.imports.add('DfTabSetOutlet');
  return { start: host.info.element.startSourceSpan.end.offset, text: `[panelOutlet]="${name}"` };
}

function isPlainRouterOutlet(node: TmplAstNode | undefined): node is TmplAstElement {
  return (
    node instanceof TmplAstElement &&
    node.name === 'router-outlet' &&
    node.attributes.length === 0 &&
    node.inputs.length === 0 &&
    node.outputs.length === 0 &&
    node.references.length === 0
  );
}

function migrateRoutedOutlets(host: TabsetHost, state: MigrationState, removedBindings: string[]): MigrationTodo {
  const removedOutlets = new Set<TmplAstNode>();
  for (const outlet of host.outlets) {
    if (hasSignificantChildren(outlet.element)) {
      editTemplateTodos(
        outlet.element,
        [
          {
            code: 'tabset.outlet',
            message:
              'This legacy outlet has content and was not migrated. Routed content renders through the router outlet.'
          }
        ],
        state.edits
      );
    } else {
      state.edits.push(replaceElement(outlet.element, ''));
      removedOutlets.add(outlet.outerNode);
    }
  }

  const messages = [
    'Routed tabs were migrated to df-tabset-nav and dfTabLink: the router now selects the tab. Verify routerLinkActiveOptions for overlapping routes and that the parent route redirects to a default tab.'
  ];
  const nextSibling = getNextSignificantSibling(host.info, removedOutlets);
  if (isPlainRouterOutlet(nextSibling)) {
    state.edits.push(replaceElement(nextSibling, ''));
    messages.push('The adjacent router-outlet was removed because df-tabset-nav renders its own.');
  } else {
    messages.push(
      'df-tabset-nav renders its own router-outlet: remove the router-outlet that displayed these routes, or keep it inside a df-tabset-nav-panel bound with [panel].'
    );
  }
  if (removedBindings.length > 0) {
    messages.push(
      `Removed legacy selection bindings: ${removedBindings.map(quoteSource).join(', ')}; move remaining logic to router events or guards.`
    );
  }

  return { code: 'tabset.routed', message: messages.join(' ') };
}

function migrateTabsetHost(host: TabsetHost, state: MigrationState) {
  const { element } = host.info;
  const itemParts = host.items.map(getTabItemParts);
  const hardStopTodo = getHardStopTodo(host, itemParts);

  if (hardStopTodo) {
    editTemplateTodos(element, [hardStopTodo], state.edits);
    return;
  }

  const parts = itemParts as TabItemParts[];
  const routed = isRoutedTabset(parts);
  const todos: MigrationTodo[] = [];
  const appearance: string[] = [];
  const hostAttributes = getHostAttributes(host, routed, state, todos, appearance);
  const itemContext: TabsetItemContext = {
    activeIdExpression: hostAttributes.activeIdExpression,
    keepContent: hostAttributes.keepContent,
    hostTodos: todos
  };

  getAncestorAppearance(host, appearance);

  if (routed) {
    todos.push(migrateRoutedOutlets(host, state, hostAttributes.removedBindings));
  } else {
    const panelOutlet = migrateLocalOutlets(host, state, todos, appearance);
    if (panelOutlet) {
      hostAttributes.attributes.push(panelOutlet);
    }
    if (hostAttributes.keepContent) {
      addTodo(todos, KEEP_CONTENT_TODO);
    }
  }

  for (const nonTabElement of getNonTabElements(element.children)) {
    editTemplateTodos(
      nonTabElement,
      [
        {
          code: 'tabset.non-tab-item',
          message:
            'This element is not a tab and is not rendered inside the new tabset anymore. Move it outside the tabset or turn it into a tab.'
        }
      ],
      state.edits
    );
  }

  for (const part of parts) {
    const result = routed ? migrateRoutedTabItem(part, itemContext) : migrateLocalTabItem(part, itemContext);
    editTemplateTodos(part.info.element, result.todos, state.edits);
    state.edits.push(...result.edits);
    if (result.usesLabelTemplate) {
      state.imports.add('DfTabLabel');
    }
  }

  if (!hostAttributes.hasAccessibleName) {
    todos.push({
      code: 'tabset.aria-label',
      message: 'Add an aria-label or aria-labelledby that names this tab list for assistive technologies.'
    });
  }
  if (appearance.length > 0) {
    todos.push({
      code: 'tabset.appearance',
      marker: 'human',
      message: `${appearance.join(' ')} Check the result with your designer.`
    });
  }

  const tagName = routed ? 'df-tabset-nav' : 'df-tabset';
  const structural = getStructuralDirectiveSource(host.info);
  if (structural) {
    hostAttributes.attributes.push({ start: element.startSourceSpan.start.offset, text: structural });
  }
  editTemplateTodos(element, sortTodos(todos), state.edits);
  state.edits.push({
    start: element.startSourceSpan.start.offset,
    end: element.startSourceSpan.end.offset,
    text: renderStartTag(tagName, hostAttributes.attributes)
  });
  editEndTagName(element, tagName, state.edits);

  for (const symbol of routed ? ['DfTabSetNav', 'DfTabLink'] : ['DfTabSet', 'DfTab', 'DfTabContent']) {
    state.imports.add(symbol);
  }
}

const TODO_ORDER = [
  'tabset.routed',
  'tabset.ids',
  'tabset.selection-events',
  'tabset.keep-content',
  'tabset.programmatic-api',
  'tabset.outlet',
  'tabset.aria-label',
  'tabset.appearance'
];

function sortTodos(todos: MigrationTodo[]): MigrationTodo[] {
  return [...todos].sort((a, b) => TODO_ORDER.indexOf(a.code) - TODO_ORDER.indexOf(b.code));
}

export function migrateTabsetTemplate(
  template: string,
  context?: ComponentMigrationTemplateContext
): ComponentMigrationTemplateResult {
  const { nodes, elements } = parseTabsetTemplate(template);
  const state: MigrationState = {
    edits: [],
    imports: new Set(),
    expressionSources: getExpressionSources(nodes, (input: TmplAstBoundAttribute) => input.name === 'ngbNavOutlet'),
    queriedReferenceNames: context?.queriedReferenceNames ?? new Set(),
    usedNames: new Set(),
    template
  };

  for (const host of getTabsetHosts(elements)) {
    migrateTabsetHost(host, state);
  }

  const standaloneImports: StandaloneImportRequirement[] = [...state.imports].map((symbolName) => ({
    moduleName: TABSET_IMPORT_MODULE,
    symbolName
  }));
  return createTemplateMigrationResult(template, state.edits, standaloneImports);
}

export function countLegacyTabsetUsages(template: string): number {
  return parseTabsetTemplate(template).elements.filter(({ element }) => isTabsetHost(element)).length;
}
