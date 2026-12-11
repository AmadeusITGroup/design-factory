import { Component } from '@angular/core';

@Component({
  selector: 'e2e-speechbubble-actions',
  host: { class: 'm-6', style: 'display: flow-root' },
  template: `
    <table class="table">
      <thead>
        <tr>
          <th scope="col">Size</th>
          <th scope="col">Interlocutor</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th>Default</th>
          <td>
            <div class="df-speech df-speech-interlocutor">
              <ul>
                <li>Lorem ispum dolor si amet, consecte.</li>
                <li>
                  <p class="mb-3">Lorem ispum dolor si amet, consecte.</p>
                  <div class="d-flex flex-column px-5 pb-3 gap-2">
                    <button type="button" class="btn btn-outline-primary df-btn-tertiary">Default button</button>
                    <button type="button" class="btn btn-outline-primary df-btn-tertiary">Default button</button>
                  </div>
                </li>
              </ul>
            </div>
          </td>
        </tr>
        <tr class="df-font-sm">
          <th>Small</th>
          <td>
            <div class="df-speech df-speech-interlocutor">
              <ul>
                <li>Lorem ispum dolor si amet, consecte.</li>
                <li>
                  <p class="mb-3">Lorem ispum dolor si amet, consecte.</p>
                  <div class="d-flex flex-column px-4 pb-2 gap-2">
                    <button type="button" class="btn btn-outline-primary df-btn-tertiary btn-sm">Small button</button>
                    <button type="button" class="btn btn-outline-primary df-btn-tertiary btn-sm">Small button</button>
                  </div>
                </li>
              </ul>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  `
})
export class LegacySpeechbubbleActions {}
