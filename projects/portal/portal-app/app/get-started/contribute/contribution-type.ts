import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-get-started-contribution-type',
  templateUrl: './contribution-type.html',
  styles: `
    .timeline {
      position: relative;
    }
    .timeline-item {
      display: flex;
    }
    .timeline-dot {
      display: block;
      flex-shrink: 0;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid var(--df-color-input-border);
      background-color: var(--df-color-inert-neutral-main-pageBackground);
      position: relative;
      z-index: 1;
    }
    .timeline-content {
      background: var(--df-color-primary-subtle-background);
      border-radius: var(--df-borderRadius-main-large);
    }

    @media (width < 1400px) {
      .timeline::before {
        content: '';
        position: absolute;
        left: 5px;
        top: 0;
        bottom: 0;
        width: 2px;
        background: var(--df-color-input-border);
      }

      .timeline-item {
        flex-direction: row;
        align-items: center;
        margin-bottom: 1.5rem;
      }

      .timeline-content {
        flex: 1;
        margin-left: 1.5rem;
      }
    }

    @media (width >= 1400px) {
      .timeline {
        display: flex;
        flex-direction: row;
        align-items: flex-center;
      }
      .timeline::before {
        content: '';
        position: absolute;
        top: 5px;
        left: 5%;
        right: 5%;
        height: 2px;
        background: var(--df-color-input-border);
      }

      .timeline-item {
        flex: 1;
        flex-direction: column;
        align-items: center;
        padding: 0 0.5rem;
      }

      .timeline-dot {
        margin-bottom: 1rem;
      }

      .timeline-content {
        width: 100%;
      }
    }
  `
})
export class DfdGetStartedContributionType {
  steps = [
    {
      title: 'Specifications',
      description:
        'Define a high‑level proposal to align stakeholders before design and development begin. Describe the problem, the intended solution, and the rationale behind it. The format is flexible: use whatever structure best explains your thinking.'
    },
    {
      title: 'Design',
      description:
        'Design the solution in Figma following the Design Factory principles with the support of the Design Factory Core team.'
    },
    {
      title: 'Development',
      description:
        'Implement the solution following the Design Factory principles with the support of the Design Factory Core team.'
    },
    {
      title: 'Documentation',
      description:
        'Produce usage documentation that illustrates the solution with concrete use cases. The DF Core team will support to ensure consistency with DF documentation standards.'
    }
  ];
}
