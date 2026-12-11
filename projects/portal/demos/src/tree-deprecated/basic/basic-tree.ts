import { Component } from '@angular/core';
import { TreeComponent, type TreeItem } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'df-demo-tree-deprecated-basic',
  template: ` <au-component auTree [auNodes]="nodes" /> `,
  imports: [TreeComponent]
})
export class DfdTreeDeprecatedBasic {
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
