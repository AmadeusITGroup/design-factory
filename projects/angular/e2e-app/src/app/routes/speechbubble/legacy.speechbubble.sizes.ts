import { Component } from '@angular/core';

@Component({
  selector: 'e2e-speechbubble-size',
  host: { class: 'm-6', style: 'display: flow-root' },
  template: `
    <table class="table">
      <thead>
        <tr>
          <th scope="col">Size</th>
          <th scope="col">Interlocutor</th>
          <th scope="col">User</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th>Default</th>
          <td>
            <div class="df-speech df-speech-interlocutor">
              <ul>
                <li>Lorem ispum dolor si amet, consecte.</li>
                <li>Lorem ispum dolor si amet, consecte.</li>
              </ul>
            </div>
          </td>
          <td>
            <div class="df-speech df-speech-user float-end">
              <ul>
                <li>Lorem ispum dolor si amet, consecte.</li>
                <li>Lorem ispum dolor si amet, consecte.</li>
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
                <li>Lorem ispum dolor si amet, consecte.</li>
              </ul>
            </div>
          </td>
          <td>
            <div class="df-speech df-speech-user float-end">
              <ul>
                <li>Lorem ispum dolor si amet, consecte.</li>
                <li>Lorem ispum dolor si amet, consecte.</li>
              </ul>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  `
})
export class LegacySpeechbubbleSizes {}
