import { Component } from '@angular/core';

@Component({
  selector: 'app-flag-button',
  template: `
    <button class="btn btn-outline-primary df-btn-transparent" type="button">Transparent outline</button>
    <button class="btn df-btn-primary-mirror" type="button">Mirror solid</button>
    <button class="btn df-btn-outline-primary-mirror df-btn-tertiary df-btn-transparent">Mirror text</button>
    <button class="btn btn-danger df-btn-icononly fa-light fa-trash" aria-label="Delete"></button>
    <button class="btn df-btn-outline-primary-mirror df-btn-icononly icon-df-bluetooth" aria-label="Bluetooth"></button>
    <a class="btn btn-outline-primary" href="/">Primary outline link</a>
    <a class="btn btn-outline-primary df-btn-icononly icon-df-bluetooth" href="/icon" aria-label="Bluetooth"></a>
    <a class="df-link-icononly fa-brands fa-x-twitter df-link-sm" href="https://twitter.com/AmadeusITGroup" aria-label="X"></a>
    <a class="df-link-icononly fa-solid fa-link" href="https://example.com/default" aria-label="Default size"></a>
    <a class="df-link-icononly fa-solid fa-link df-link-lg" href="https://example.com/large" aria-label="Large size"></a>
    <a class="df-link-icononly fa-solid fa-link df-link-sm df-link-lg" href="https://example.com/conflict" aria-label="Conflicting size"></a>
  `
})
export class FlagButtonComponent {}
