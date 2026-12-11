import { Component, Service } from '@angular/core';
import { NgbTimeStruct, NgbTimeAdapter, NgbTimepicker } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { FormsModule } from '@angular/forms';

/**
 * Example of a String Time adapter
 */
@Service({ autoProvided: false })
class NgbTimeStringAdapter extends NgbTimeAdapter<string> {
  fromModel(value: string): NgbTimeStruct | null {
    if (!value) {
      return null;
    }
    const split = value.split(':');
    return {
      hour: parseInt(split[0], 10),
      minute: parseInt(split[1], 10),
      second: parseInt(split[2], 10)
    };
  }

  toModel(time: NgbTimeStruct): string | null {
    if (!time) {
      return null;
    }
    return `${this.pad(time.hour)}:${this.pad(time.minute)}:${this.pad(time.second)}`;
  }

  private pad(i: number): string {
    return i < 10 ? `0${i}` : `${i}`;
  }
}

@Component({
  selector: 'e2e-timepicker-adapter',
  template: `
    <p>
      This timepicker uses a custom Time adapter that lets you use your own model implementation. In this example we are
      converting from and to an ISO string (with the format <code>HH:mm:ss</code>)
    </p>

    <ngb-timepicker [(ngModel)]="time" />
    <hr class="my-6" />
    <pre>Selected time: {{ time }}</pre>
  `,
  // NOTE: For this example we are only providing current component, but probably
  // NOTE: you will want to provide your main App Module
  providers: [{ provide: NgbTimeAdapter, useClass: NgbTimeStringAdapter }],
  imports: [NgbTimepicker, FormsModule]
})
export class LegacyTimepickerAdapter {
  time = '13:30:00';
}
