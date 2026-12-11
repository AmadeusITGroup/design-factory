import { Component } from '@angular/core';

@Component({
  selector: 'e2e-speechbubble-basic',
  host: { class: 'm-6', style: 'display: flow-root' },
  template: `
    <div class="df-speech df-speech-interlocutor d-inline-block">
      <ul>
        <li>Lorem ispum dolor si amet, consecte.</li>
        <li>Lorem ispum dolor si amet, consecte.</li>
      </ul>
    </div>
    <div class="df-speech df-speech-user float-end">
      <ul>
        <li>Lorem ispum dolor si amet, consecte.</li>
        <li>Lorem ispum dolor si amet, consecte.</li>
      </ul>
    </div>
  `
})
export class LegacySpeechbubbleBasic {}
