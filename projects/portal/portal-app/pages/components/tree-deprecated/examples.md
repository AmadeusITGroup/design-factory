<df-demo-tree-deprecated-basic-wrapped></df-demo-tree-deprecated-basic-wrapped>

<df-md-col-2>
<df-md-dos>

- Use tree to represent a hierarchical list.
- Basic tree displays a hierarchical list that has no other interaction than expand/collapse.
- A node can be expanded or collapsed: if it does not have a child, use an item.
- A node should be given a meaningful label.
- Apply persistence when possible (so that the tree remains in the same state next time users see it).
- If needed, add visual cues, such as icons only on the left to differentiate the main parent nodes.
- Sort/display elements in a logical order (for example: numerical or alphabetical).
- As tree is an expandable component it may cause content shifts. To avoid it, put the tree into a container with a fixed height or in a place without a follow-up content (e.g., on the right as a navigation).

</df-md-dos>
<df-md-donts>

- If your data has a single hierarchical categorization, use a tree. But if you need to display multiple views or sorting, consider using lists or table.
- If your data is not hierarchical use other components, such as lists that you can arrange in columns. You could also use tabset or dropdown for top-level container.
- Don't make nodes collapsible if there is no need for them: use an item instead.
- Avoid to use too long label.
- Do not add connecting lines, as they overload design with unnecessary details. Indentation already shows hierarchy and relationship between nodes.
- Avoid to have no more than 5 levels (including root node).

</df-md-donts>
</df-md-col-2>
