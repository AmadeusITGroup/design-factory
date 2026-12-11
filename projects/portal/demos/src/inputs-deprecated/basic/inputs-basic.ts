import { Component, signal } from '@angular/core';
import { HttpEventType, HttpRequest, HttpResponse } from '@angular/common/http';
import { of, concat, Observable } from 'rxjs';
import { DfProgressbarComponent } from '@design-factory/design-factory/progressbar';

class DummyHttp {
  request(_req: HttpRequest<any>) {
    const values = [1, 3, 4, 7, 11, 18, 29, 37, 53, 66, 81, 100, 101];
    const observable = new Observable((subscriber) => {
      values.forEach((value) =>
        setTimeout(() => {
          if (value > 100) {
            subscriber.complete();
          } else {
            subscriber.next({
              type: HttpEventType.UploadProgress,
              loaded: value,
              total: 100
            });
          }
        }, value * 10)
      );
    });
    return concat(observable, of(new HttpResponse()));
  }
}

@Component({
  selector: 'df-demo-inputs-deprecated-basic',
  templateUrl: './inputs-basic.html',
  imports: [DfProgressbarComponent]
})
export class NgbdInputsBasic {
  readonly percentDone = signal(0);
  readonly http = new DummyHttp();

  readonly fileText = signal('No file selected');

  onFileChange(event: Event) {
    const target = event.target as HTMLInputElement;
    const file = target?.files?.[0];
    if (!file) {
      return;
    }
    this.percentDone.set(0);

    const req = new HttpRequest('POST', '/components/input-deprecated/examples', file, {
      reportProgress: true
    });

    this.http.request(req).subscribe((e) => {
      const { type, loaded, total } = e as any;
      // Via this API, you get access to the raw event stream.
      // Look for upload progress events.
      if (type === HttpEventType.UploadProgress) {
        // This is an upload progress event. Compute and show the % done:
        this.percentDone.set(Math.round((100 * loaded) / total));
      } else if (e instanceof HttpResponse) {
        this.percentDone.set(100);
        this.fileText.set(`${file.name} is completely uploaded!`);
      }
    });
  }
}
