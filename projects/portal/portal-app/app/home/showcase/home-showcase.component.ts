import { Component, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { DfBadge } from '@design-factory/angular/badge';
import { DfButton } from '@design-factory/angular/button';
import { DfCard, DfCardBody, DfCardHeader } from '@design-factory/angular/card';
import { DfIcon } from '@design-factory/angular/icon';
import { DfRating } from '@design-factory/angular/rating';
import { DfTag, type DfTagType } from '@design-factory/angular/tag';
import { DfToast } from '@design-factory/angular/toast';
import { DfToggle } from '@design-factory/angular/toggle';

interface ShowcaseLabel {
  kind: 'badge' | 'tag';
  type: DfTagType;
  label: string;
  icon?: string;
  // Distance between two labels of this type: label width and the 12px gap
  pitch: number;
}

// One label type per row, in the order of the design
const LABELS: ShowcaseLabel[] = [
  { kind: 'badge', type: 'neutral', label: 'BUG', icon: 'fa-bug', pitch: 82.890625 },
  { kind: 'badge', type: 'danger', label: 'DANGER', icon: 'fa-circle-xmark', pitch: 110.53125 },
  { kind: 'tag', type: 'warning', label: 'Hotel', icon: 'fa-hotel', pitch: 107.125 },
  { kind: 'tag', type: 'info', label: 'Airport', icon: 'fa-tower-control', pitch: 116.125 },
  { kind: 'badge', type: 'info', label: 'AMADEUS', pitch: 103.71875 },
  { kind: 'badge', type: 'success', label: 'SUCCESS', icon: 'fa-check', pitch: 116.984375 },
  { kind: 'badge', type: 'tip', label: 'TIP', icon: 'fa-lightbulb-on', pitch: 81.359375 },
  { kind: 'tag', type: 'neutral', label: 'Tooling', pitch: 100.828125 }
];

@Component({
  selector: 'df-demo-home-showcase',
  templateUrl: './home-showcase.component.html',
  styleUrl: './home-showcase.component.scss',
  imports: [
    NgOptimizedImage,
    DfBadge,
    DfButton,
    DfCard,
    DfCardBody,
    DfCardHeader,
    DfIcon,
    DfRating,
    DfTag,
    DfToast,
    DfToggle
  ],
  host: { class: 'd-block' }
})
export class HomeShowcaseComponent {
  // The rotated rows only cross the strip area on a short stretch. Only the labels that show at the 1440px page
  // limit are rendered, plus one on each side: [labels skipped before the visible ones, labels rendered] per row.
  // Narrower pages show a centered part of the same area, so they need no more labels.
  private readonly labelSpans = [
    [0, 0],
    [3, 4],
    [2, 6],
    [2, 7],
    [2, 9],
    [2, 10],
    [3, 14],
    [4, 12],
    [7, 12],
    [7, 8],
    [8, 7],
    [9, 5],
    [11, 4],
    [11, 3]
  ];
  readonly labelRows = this.labelSpans.map(([skip, count], i) => {
    const label = LABELS[i % LABELS.length];
    return { ...label, offset: skip * label.pitch, items: Array.from({ length: count }, (_, j) => j) };
  });

  readonly specimenRows = ['Bb Cc Ee Ff Gg Hh Ii Jj', 'Kk Ll Mm Nn Oo Pp Qq Rr', 'Ss Tt Uu Vv Ww Xx Yy Zz'].map((row) =>
    row.split(' ')
  );

  readonly swatches = [
    { name: 'Primary', state: 'Default', token: 'primary-main-default', area: 'primary-default' },
    { name: 'Primary', state: 'Pressed', token: 'primary-main-pressed', area: 'primary-pressed' },
    { name: 'Primary', state: 'Hovered', token: 'primary-main-hovered', area: 'primary-hovered' },
    { name: 'Tip', state: 'Default', token: 'tip-main-default', area: 'tip-default' },
    { name: 'Tip', state: 'Hovered', token: 'tip-main-hovered', area: 'tip-hovered' },
    { name: 'Warning', state: 'Default', token: 'warning-main-default', area: 'warning-default' },
    { name: 'Warning', state: 'Hovered', token: 'warning-main-hovered', area: 'warning-hovered' },
    { name: 'Danger', state: 'Default', token: 'danger-main-default', area: 'danger-default' },
    { name: 'Danger', state: 'Hovered', token: 'danger-main-hovered', area: 'danger-hovered' },
    { name: 'Success', state: 'Default', token: 'success-main-default', area: 'success-default' },
    { name: 'Success', state: 'Hovered', token: 'success-main-hovered', area: 'success-hovered' }
  ];

  readonly toggleChecked = signal(true);
  readonly rating = signal<number | null>(4);
}
