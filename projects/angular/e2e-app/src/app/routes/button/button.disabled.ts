import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  selector: 'app-button-disabled',
  imports: [RouterLink, DfButton, DfIconButton, DfIcon],
  styleUrls: ['./button.demo.scss'],
  template: `
    <div class="demo-grid">
      <div id="shared-disabled">
        <div class="demo-row">
          <div id="before" class="demo-cell">
            <button dfButton variant="primary" appearance="outline">Before</button>
          </div>
        </div>

        <div id="text-disabled" class="demo-row">
          <div class="demo-cell">
            <button dfButton variant="primary" appearance="solid" disabled>Solid</button>
          </div>
          <div class="demo-cell">
            <button dfButton variant="primary" appearance="outline" disabled>Outline</button>
          </div>
          <div class="demo-cell">
            <button dfButton variant="primary" appearance="text" disabled>Text</button>
          </div>
        </div>

        <div id="with-icon-disabled" class="demo-row">
          <div class="demo-cell">
            <button dfButton variant="primary" appearance="solid" disabled>
              <df-icon class="icon-df-bluetooth" />
              Solid
            </button>
          </div>
          <div class="demo-cell">
            <button dfButton variant="primary" appearance="outline" disabled>
              <df-icon class="icon-df-bluetooth" />
              Outline
            </button>
          </div>
          <div class="demo-cell">
            <button dfButton variant="primary" appearance="text" disabled>
              <df-icon class="icon-df-bluetooth" />
              Text
            </button>
          </div>
        </div>

        <div id="icon-only-disabled" class="demo-row">
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Disabled"
              variant="primary"
              appearance="solid"
              disabled
              class="icon-df-bluetooth"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Disabled outline"
              variant="primary"
              appearance="outline"
              disabled
              class="icon-df-bluetooth"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Disabled link"
              variant="primary"
              appearance="text"
              disabled
              class="icon-df-bluetooth"
            ></button>
          </div>
        </div>

        <div id="transparent-disabled" class="demo-row">
          <div class="demo-cell">
            <button dfButton variant="primary" appearance="solid" transparent disabled>Solid</button>
          </div>
          <div class="demo-cell">
            <button dfButton variant="primary" appearance="outline" transparent disabled>Outline</button>
          </div>
          <div class="demo-cell">
            <button dfButton variant="primary" appearance="text" transparent disabled>Text</button>
          </div>
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Disabled transparent icon"
              variant="primary"
              appearance="outline"
              [transparent]="true"
              disabled
              class="icon-df-bluetooth"
            ></button>
          </div>
        </div>
      </div>

      <div id="links-disabled" class="demo-row">
        <div class="demo-cell">
          <a id="router-link-disabled" dfButton routerLink="/" variant="primary" appearance="solid" disabled> Solid </a>
        </div>
        <div class="demo-cell">
          <a dfButton href="#" variant="primary" appearance="outline" disabled>Outline</a>
        </div>
        <div class="demo-cell">
          <a dfButton href="#" variant="primary" appearance="text" disabled>Text</a>
        </div>
      </div>

      <div id="mirror-disabled" class="demo-row demo-grid-alt-body">
        <div class="demo-cell">
          <button dfButton variant="primary" appearance="solid" mirror disabled>Solid</button>
        </div>
        <div class="demo-cell">
          <button dfButton variant="primary" appearance="outline" mirror disabled>Outline</button>
        </div>
        <div class="demo-cell">
          <button
            dfIconButton
            aria-label="Disabled mirror icon"
            variant="primary"
            appearance="outline"
            mirror
            disabled
            class="icon-df-bluetooth"
          ></button>
        </div>
        <div class="demo-cell">
          <a dfButton href="#" variant="primary" appearance="outline" mirror disabled>Outline link</a>
        </div>
      </div>

      <div id="mirror-transparent-disabled" class="demo-row demo-grid-alt-body">
        <div class="demo-cell">
          <button dfButton variant="primary" appearance="solid" mirror transparent disabled>Solid</button>
        </div>
        <div class="demo-cell">
          <button dfButton variant="primary" appearance="outline" mirror transparent disabled>Outline</button>
        </div>
        <div class="demo-cell">
          <button dfButton variant="primary" appearance="text" mirror transparent disabled>Text</button>
        </div>
        <div class="demo-cell">
          <button
            dfIconButton
            aria-label="Disabled mirror transparent icon"
            variant="primary"
            appearance="outline"
            mirror
            [transparent]="true"
            disabled
            class="icon-df-bluetooth"
          ></button>
        </div>
      </div>

      <div class="demo-row">
        <div id="after" class="demo-cell">
          <button dfButton variant="primary" appearance="outline">After</button>
        </div>
      </div>
    </div>
  `
})
export class ButtonDisabled {}
