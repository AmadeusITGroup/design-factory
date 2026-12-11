import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-cookies-default-example',
  template: `
    <div>
      <p>[Product name] uses cookies to give you a better browsing experience.</p>
      <p>
        Selecting "<strong>Reject All</strong>" will activate only the essential cookies required for the website's
        operation, which cannot be turned off.
        <br />
        <br />
        By choosing "<strong>Accept all</strong>" you enable all cookies, enhancing your user experience and allowing us
        to promote our services to you. Alternatively, you can specify your cookie preferences by clicking on "<strong
          >Cookie preferences</strong
        >".
      </p>
      <p>
        Read more about the <a href="javascript:void(0);">Amadeus Privacy Policy</a> and the
        <a href="javascript:void(0);">Cookies policy</a>
      </p>
    </div>
  `
})
export default class CookiesDefaultComponent {}
