import { Component } from '@angular/core';
import { TreeComponent, type TreeItem } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'e2e-basic-tree',
  host: { class: 'd-block p-6' },
  template: ` <au-component auTree [auNodes]="nodes" /> `,
  imports: [TreeComponent]
})
export class LegacyTreeToggle {
  readonly nodes: TreeItem[] = [
    {
      label: 'Label root node',
      isExpanded: true,
      children: [
        {
          label: 'Item'
        },
        {
          label: 'Item'
        },
        {
          label: 'Item'
        },
        {
          label: 'Item'
        },
        {
          label: 'Label parent node',
          isExpanded: true,
          children: [
            {
              label: 'Item'
            },
            {
              label: 'Item'
            },
            {
              label: 'Item'
            },
            {
              label: 'Item'
            },
            {
              label: 'Label child 1',
              isExpanded: true,
              children: [
                {
                  label: 'Item'
                },
                {
                  label: 'Item'
                },
                {
                  label: 'Item'
                },
                {
                  label: 'Item'
                },
                {
                  label: 'Label child 2',
                  isExpanded: true,
                  children: [
                    {
                      label: 'Item'
                    },
                    {
                      label: 'Item'
                    },
                    {
                      label: 'Item'
                    },
                    {
                      label: 'Item'
                    },
                    {
                      label: 'Label child 3',
                      isExpanded: true,
                      children: [
                        {
                          label: 'Item'
                        },
                        {
                          label: 'Item'
                        },
                        {
                          label: 'Item'
                        },
                        {
                          label: 'Item'
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ];
}
