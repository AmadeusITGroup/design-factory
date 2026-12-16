# A2UI Tabs (1.0) gap

Type: `tabs`
A2UI Api name: `Tabs` (TabsApi.name)
Status: resolved (override)

## Resolution

The A2UI Tabs renderer now delegates to the real Design Factory tabset
(`<df-tabset>` / `<df-tab>` with `dfTabLabel` / `dfTabContent`) from
`@design-factory/angular/tabset`, available in `projects/angular/components/tabset`.
This supersedes the earlier legacy `NgbNav` bridge: the DF tabset provides the
tablist markup, the ARIA `tab`/`tabpanel` contract, selection and panel transitions.

## Upstream schema (verified)

Props:

- `tabs`: array of `{ title: string|dynamic, child: componentId }`, min 1 item
- `@accessibility`, `weight` from CommonProps

Each A2UI tab maps to one `<df-tab>`; the title drives the `dfTabLabel` template and the
child is rendered in the `dfTabContent` template via `a2ui-v09-component-host`.
