import{n as im}from"./chunk-Rao15I_v.js";import{n as j,t as L$1}from"./chunk-BWSpLIur.js";import{r as h$1,t as _$1}from"./chunk-ClflXmld.js";import{t as c$1}from"./chunk-DjEJU0kE.js";import"./chunk-DTZ9i6Vn.js";import"./chunk-CFo_ZR7g.js";import"./chunk-Qetc0F35.js";import{Ai as en,Cs as lS,Pa as Nv,Ra as Ov,Ui as $s,Us as sM,Wo as bd,Zo as dS,ga as JS,ha as JN,ho as WS,ms as ib,rs as fv,tc as wN,to as Sv,ys as k$}from"./main-SGWUJFZ6.js";var p=class o{constructor(){this.nodes=[{label:`Label root node`,isExpanded:!0,children:[{label:`Item`},{label:`Item`},{label:`Item`},{label:`Item`},{label:`Label parent node`,isExpanded:!0,children:[{label:`Item`},{label:`Item`},{label:`Item`},{label:`Item`},{label:`Label child 1`,isExpanded:!0,children:[{label:`Item`},{label:`Item`},{label:`Item`},{label:`Item`},{label:`Label child 2`,isExpanded:!0,children:[{label:`Item`},{label:`Item`},{label:`Item`},{label:`Item`},{label:`Label child 3`,isExpanded:!0,children:[{label:`Item`},{label:`Item`},{label:`Item`},{label:`Item`}]}]}]}]}]}]}static{this.ɵfac=function(n){return new(n||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tree-deprecated-basic`]],decls:1,vars:1,consts:[[`auTree`,``,3,`auNodes`]],template:function(n,l){n&1&&Nv(0,`au-component`,0),n&2&&Sv(`auNodes`,l.nodes)},dependencies:[im],encapsulation:2})}};function _(o,i){o&1&&Nv(0,`df-demo-tree-deprecated-basic`)}function L(o,i){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let n=WS(),l=JS(1);Sv(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function B(o,i){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let n=WS(),l=JS(1);Sv(`title`,n.title())(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var c=class o{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`basic-tree.ts`,code:`import { Component } from '@angular/core';
import { TreeComponent, type TreeItem } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'df-demo-tree-deprecated-basic',
  template: \` <au-component auTree [auNodes]="nodes" /> \`,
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
`}];this.mainImport={name:`DfdTreeDeprecatedBasic`,path:`basic-tree`,tag:`df-demo-tree-deprecated-basic`};this.componentName=`Tree`}static{this.ɵfac=function(n){return new(n||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tree-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(n,l){n&1&&(fv(0,_,1,0,`ng-template`,null,0,JN),lS(2,L,2,4,`df-portal-common-demo-compact`,1)(3,B,2,5,`df-portal-common-demo`,2)),n&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[p,j,L$1,en],encapsulation:2})}};var h=class o{static{this.ɵfac=function(n){return new(n||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`md-route-components-tree-deprecated-examples`]],decls:55,vars:0,template:function(n,l){n&1&&(Nv(0,`df-demo-tree-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Use tree to represent a\xA0hierarchical list.`),bd(),wN(8,`
`),$s(9,`li`),wN(10,`Basic tree\xA0displays a hierarchical list that has no other interaction than expand/collapse.`),bd(),wN(11,`
`),$s(12,`li`),wN(13,`A\xA0node\xA0can be expanded or collapsed: if it does not have a child, use an item.`),bd(),wN(14,`
`),$s(15,`li`),wN(16,`A node should be given a meaningful label.`),bd(),wN(17,`
`),$s(18,`li`),wN(19,`Apply\xA0persistence\xA0when possible (so that the tree remains in the same state next time users see it).`),bd(),wN(20,`
`),$s(21,`li`),wN(22,`If needed, add\xA0visual cues, such as\xA0icons only on the left to differentiate the main parent nodes.`),bd(),wN(23,`
`),$s(24,`li`),wN(25,`Sort/display elements in a\xA0logical order\xA0(for example: numerical or alphabetical).`),bd(),wN(26,`
`),$s(27,`li`),wN(28,`As tree is an expandable component it may cause content shifts. To avoid it, put the tree into a container with a fixed height or in a place without a follow-up content (e.g., on the right as a navigation).`),bd(),wN(29,`
`),bd(),wN(30,`
`),bd(),wN(31,`
`),$s(32,`df-md-donts`)(33,`ul`),wN(34,`
`),$s(35,`li`),wN(36,`If your data has a single hierarchical categorization, use a tree. But if you need to display\xA0multiple views or sorting, consider using lists or table.`),bd(),wN(37,`
`),$s(38,`li`),wN(39,`If your data is\xA0not hierarchical\xA0use other components, such as lists that you can arrange in columns. You could also use\xA0tabset\xA0or\xA0dropdown\xA0for top-level container.`),bd(),wN(40,`
`),$s(41,`li`),wN(42,`Don't make nodes\xA0collapsible\xA0if there is no need for them: use an item instead.`),bd(),wN(43,`
`),$s(44,`li`),wN(45,`Avoid to use too long label.`),bd(),wN(46,`
`),$s(47,`li`),wN(48,`Do not add\xA0connecting lines, as they overload design with unnecessary details. Indentation already shows hierarchy and relationship between nodes.`),bd(),wN(49,`
`),$s(50,`li`),wN(51,`Avoid to have\xA0no more than 5 levels\xA0(including root node).`),bd(),wN(52,`
`),bd(),wN(53,`
`),bd(),wN(54,`
`),bd())},dependencies:[c,c$1,_$1,h$1],encapsulation:2})}};export{h as default};