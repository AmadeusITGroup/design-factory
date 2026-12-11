import { Component } from '@angular/core';
import { TreeComponent, type TreeItem } from '@agnos-ui/angular-bootstrap';

@Component({
  template: `<au-component auTree [auNodes]="nodes" />`,
  imports: [TreeComponent]
})
export class LegacyTreeBasic {
  readonly nodes: TreeItem[] = [
    {
      label: 'Node 1',
      children: [
        { label: 'Node 1.1' },
        { label: 'Node 1.2' },
        {
          label: 'Node 1.3',
          children: [
            { label: 'Node 1.3.1' },
            { label: 'Node 1.3.2' },
            {
              label: 'Node 1.3.3'
            }
          ]
        }
      ]
    }
  ];
}
