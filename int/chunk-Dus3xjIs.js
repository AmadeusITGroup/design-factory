import{n as j,t as L$1}from"./chunk-BWSpLIur.js";import{r as h,t as _}from"./chunk-ClflXmld.js";import{t as c}from"./chunk-DjEJU0kE.js";import"./chunk-DTZ9i6Vn.js";import"./chunk-CFo_ZR7g.js";import{E as xs,T as ws,c as Ns,f as Ss,i as Ds,o as Ls,t as As,u as Ps,w as sr}from"./chunk-Qetc0F35.js";import{A as M,Ai as en$1,Bi as $$,Bt as sr$1,Co as Ya,Cs as lS,Da as Md,Dt as et,Eo as Yn,Et as er,Fo as Zv,Fs as p_,Go as cE,Ha as Pv,Io as _N,It as nr,Ji as BN,Jo as dD,Ki as AT,La as Od,Lo as _d,N as g,Na as Np,Ns as pN,Nt as ln$2,Oa as Mv,Os as nE,Pa as Nv,Pi as ln$1,Qi as EE,Ra as Ov,Si as qe,Ta as Lo,To as Yf,Ui as $s,Us as sM,Wa as Qa,Wi as AD,Wo as bd,Xa as S,Ya as Rv,Yo as dM,Zi as ED,Zo as dS,_a as Jf,aa as Gf,ba as KS,bs as ko,ca as Ht$1,dc as zN,ds as h_,ec as wE,eo as Sp,ga as JS,gs as it,gt as Jn,ha as JN,ho as WS,hs as ie,ic as xd,io as TS,is as gS,j as S$1,k as F,ka as NC,kt as fn,ls as hS,ms as ib,na as Fe,ns as fS,pi as Lt$1,po as Vr,qo as ce,ra as Fi,ro as TE,rs as fv,ss as gt,tc as wN,to as Sv,ua as I,vn as p,wa as LN,wi as x,wo as Ye,wt as b,x as W,xo as YN,ys as k$,za as P$}from"./main-SGWUJFZ6.js";var Re=(()=>{class n{constructor(){this.highlightClass=`ngb-highlight`,this.accentSensitive=!0}ngOnChanges(e){!this.accentSensitive&&!String.prototype.normalize&&(console.warn("The `accentSensitive` input in `ngb-highlight` cannot be set to `false` in a browser that does not implement the `String.normalize` function. You will have to include a polyfill in your application to use this feature in the current browser."),this.accentSensitive=!0);let t=ws(this.result),p=Array.isArray(this.term)?this.term:[this.term],d=_=>this.accentSensitive?_:As(_),m=p.map(_=>Ss(d(ws(_)))).filter(_=>_),g=this.accentSensitive?t:As(t),T=m.length?g.split(new RegExp(`(${m.join(`|`)})`,`gmi`)):[t];if(this.accentSensitive)this.parts=T;else{let _=0;this.parts=T.map(O=>t.substring(_,_+=O.length))}}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=(function(){function e(d,m){if(d&1&&(_d(0,`span`),wN(1),Md()),d&2){let g=WS().$implicit,T=WS();pN(T.highlightClass),ib(),EE(g)}}function t(d,m){if(d&1&&(xd(0),wN(1),Rv()),d&2){let g=WS().$implicit;ib(),EE(g)}}function p(d,m){if(d&1&&lS(0,e,2,3,`span`,0)(1,t,2,1,`ng-container`),d&2){let g=m.$index;dS(g%2!==0?0:1)}}return sM({type:n,selectors:[[`ngb-highlight`]],inputs:{highlightClass:`highlightClass`,result:`result`,term:`term`,accentSensitive:`accentSensitive`},features:[AT],decls:2,vars:0,consts:[[3,`class`]],template:function(m,g){m&1&&hS(0,p,2,1,null,null,fS),m&2&&gS(g.parts)},styles:[`.ngb-highlight{font-weight:700}
`],encapsulation:2})})()}}return n})();var fe=(()=>{class n{constructor(){this.editable=!0,this.focusFirst=!0,this.selectOnExact=!1,this.showHint=!1,this.placement=[`bottom-start`,`bottom-end`,`top-start`,`top-end`],this.popperOptions=e=>e}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵprov=ko({token:n,factory:n.ɵfac})}}return n})();var Et=(()=>{class n{constructor(){this.activeIdx=0,this.focusFirst=!0,this.formatter=ws,this.selectEvent=new gt,this.activeChangeEvent=new gt}hasActive(){return this.activeIdx>-1&&this.activeIdx<this.results.length}getActive(){return this.results[this.activeIdx]}markActive(e){this.activeIdx=e,this._activeChanged()}next(){this.activeIdx===this.results.length-1?this.activeIdx=this.focusFirst?(this.activeIdx+1)%this.results.length:-1:this.activeIdx++,this._activeChanged()}prev(){this.activeIdx<0?this.activeIdx=this.results.length-1:this.activeIdx===0?this.activeIdx=this.focusFirst?this.results.length-1:-1:this.activeIdx--,this._activeChanged()}resetActive(){this.activeIdx=this.focusFirst?0:-1,this._activeChanged()}select(e){this.selectEvent.emit(e)}ngOnInit(){this.resetActive()}_activeChanged(){this.activeChangeEvent.emit(this.activeIdx>=0?this.id+`-`+this.activeIdx:void 0)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=(function(){let e=(m,g,T)=>({result:m,term:g,formatter:T});function t(m,g){if(m&1&&Nv(0,`ngb-highlight`,2),m&2){let T=g.result,_=g.term,O=g.formatter;Sv(`result`,O(T))(`term`,_)}}function p(m,g){}function d(m,g){if(m&1){let T=TS();$s(0,`button`,3),Zv(`mouseenter`,function(){let O=Sp(T).$index,ae=WS();return Np(ae.markActive(O))})(`click`,function(){let O=Sp(T).$implicit,ae=WS();return Np(ae.select(O))}),fv(1,p,0,0,`ng-template`,4),bd()}if(m&2){let T=g.$implicit,_=g.$index,O=WS(),ae=JS(1);cE(`active`,_===O.activeIdx),Sv(`id`,O.id+`-`+_),ib(),Sv(`ngTemplateOutlet`,O.resultTemplate||ae)(`ngTemplateOutletContext`,BN(5,e,T,O.term,O.formatter))}}return sM({type:n,selectors:[[`ngb-typeahead-window`]],hostAttrs:[`role`,`listbox`],hostVars:3,hostBindings:function(g,T){g&1&&Zv(`mousedown`,function(O){return O.preventDefault()}),g&2&&(Pv(`id`,T.id),pN(`dropdown-menu show`+(T.popupClass?` `+T.popupClass:``)))},inputs:{id:`id`,focusFirst:`focusFirst`,results:`results`,term:`term`,formatter:`formatter`,resultTemplate:`resultTemplate`,popupClass:`popupClass`},outputs:{selectEvent:`select`,activeChangeEvent:`activeChange`},exportAs:[`ngbTypeaheadWindow`],decls:4,vars:0,consts:[[`rt`,``],[`type`,`button`,`role`,`option`,1,`dropdown-item`,3,`id`,`active`],[3,`result`,`term`],[`type`,`button`,`role`,`option`,1,`dropdown-item`,3,`mouseenter`,`click`,`id`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(g,T){g&1&&(fv(0,t,1,2,`ng-template`,null,0,JN),hS(2,d,2,9,`button`,1,fS)),g&2&&(ib(2),gS(T.results))},dependencies:[Re,en$1],encapsulation:2,changeDetection:1})})()}}return n})();var Ft=0;var L=(()=>{class n{constructor(){this._nativeElement=I(Lo).nativeElement,this._config=I(fe),this._live=I(Ns),this._document=I(Ht$1),this._ngZone=I(Fe),this._changeDetector=I($$),this._injector=I(ie),this._popupService=new sr(Et),this._positioning=xs(),this._subscription=null,this._closed$=new ce,this._inputValueBackup=null,this._inputValueForSelectOnExact=null,this._valueChanges$=Ya(this._nativeElement,`input`).pipe(Ye(e=>e.target.value)),this._resubscribeTypeahead$=new Vr(null),this._windowRef=null,this.autocomplete=`off`,this.container=this._config.container,this.editable=this._config.editable,this.focusFirst=this._config.focusFirst,this.selectOnExact=this._config.selectOnExact,this.showHint=this._config.showHint,this.placement=this._config.placement,this.popperOptions=this._config.popperOptions,this.selectItem=new gt,this.activeDescendant=null,this.popupId=`ngb-typeahead-${Ft++}`,this._onTouched=()=>{},this._onChange=e=>{}}ngOnInit(){this._subscribeToUserInput()}ngOnChanges({ngbTypeahead:e}){e&&!e.firstChange&&(this._unsubscribeFromUserInput(),this._subscribeToUserInput())}ngOnDestroy(){this._closePopup(),this._unsubscribeFromUserInput()}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}writeValue(e){this._writeInputValue(this._formatItemForInput(e)),this.showHint&&(this._inputValueBackup=e)}setDisabledState(e){this._nativeElement.disabled=e}dismissPopup(){this.isPopupOpen()&&(this._resubscribeTypeahead$.next(null),this._closePopup(),this.showHint&&this._inputValueBackup!==null&&this._writeInputValue(this._inputValueBackup),this._changeDetector.markForCheck())}isPopupOpen(){return this._windowRef!=null}handleBlur(){this._resubscribeTypeahead$.next(null),this._onTouched()}handleKeyDown(e){if(this.isPopupOpen())switch(e.key){case`ArrowDown`:e.preventDefault(),this._windowRef.instance.next(),this._showHint();break;case`ArrowUp`:e.preventDefault(),this._windowRef.instance.prev(),this._showHint();break;case`Enter`:case`Tab`:{let t=this._windowRef.instance.getActive();Ps(t)&&(e.preventDefault(),e.stopPropagation(),this._selectResult(t)),this._closePopup();break}}}_openPopup(){if(!this.isPopupOpen()){this._inputValueBackup=this._nativeElement.value;let{windowRef:e}=this._popupService.open();this._windowRef=e,this._windowRef.setInput(`id`,this.popupId),this._windowRef.setInput(`popupClass`,this.popupClass),this._windowRef.instance.selectEvent.subscribe(t=>this._selectResultClosePopup(t)),this._windowRef.instance.activeChangeEvent.subscribe(t=>this.activeDescendant=t),this.container===`body`&&(this._windowRef.location.nativeElement.style.zIndex=`1055`,this._document.body.appendChild(this._windowRef.location.nativeElement)),this._changeDetector.markForCheck(),this._ngZone.runOutsideAngular(()=>{this._windowRef&&(this._positioning.createPopper({hostElement:this._nativeElement,targetElement:this._windowRef.location.nativeElement,placement:this.placement,updatePopperOptions:t=>this.popperOptions(Ls([0,2])(t))}),this._afterRenderRef=NC({mixedReadWrite:()=>{this._positioning.update()}},{injector:this._injector}))}),Ds(this._ngZone,this._document,`outside`,()=>this.dismissPopup(),this._closed$,[this._nativeElement,this._windowRef.location.nativeElement])}}_closePopup(){this._popupService.close().subscribe(()=>{this._positioning.destroy(),this._afterRenderRef?.destroy(),this._closed$.next(),this._windowRef=null,this.activeDescendant=null})}_selectResult(e){let t=!1;this.selectItem.emit({item:e,preventDefault:()=>{t=!0}}),this._resubscribeTypeahead$.next(null),t||(this.writeValue(e),this._onChange(e))}_selectResultClosePopup(e){this._selectResult(e),this._closePopup()}_showHint(){if(this.showHint&&this._windowRef?.instance.hasActive()&&this._inputValueBackup!=null){let e=this._inputValueBackup.toLowerCase(),t=this._formatItemForInput(this._windowRef.instance.getActive());e===t.substring(0,this._inputValueBackup.length).toLowerCase()?(this._writeInputValue(this._inputValueBackup+t.substring(this._inputValueBackup.length)),this._nativeElement.setSelectionRange.apply(this._nativeElement,[this._inputValueBackup.length,t.length])):this._writeInputValue(t)}}_formatItemForInput(e){return e!=null&&this.inputFormatter?this.inputFormatter(e):ws(e)}_writeInputValue(e){this._nativeElement.value=ws(e)}_subscribeToUserInput(){let e=this._valueChanges$.pipe(AD(t=>{this._inputValueBackup=this.showHint?t:null,this._inputValueForSelectOnExact=this.selectOnExact?t:null,this._onChange(this.editable?t:null)}),this.ngbTypeahead?this.ngbTypeahead:()=>Qa([]));this._subscription=this._resubscribeTypeahead$.pipe(Jf(()=>e)).subscribe(t=>{!t||t.length===0?this._closePopup():this.selectOnExact&&t.length===1&&this._formatItemForInput(t[0])===this._inputValueForSelectOnExact?(this._selectResult(t[0]),this._closePopup()):(this._openPopup(),this._windowRef.setInput(`focusFirst`,this.focusFirst),this._windowRef.setInput(`results`,t),this._windowRef.setInput(`term`,this._nativeElement.value),this.resultFormatter&&this._windowRef.setInput(`formatter`,this.resultFormatter),this.resultTemplate&&this._windowRef.setInput(`resultTemplate`,this.resultTemplate),this._windowRef.instance.resetActive(),this._windowRef.changeDetectorRef.detectChanges(),this._showHint());let p=t?t.length:0;this._live.say(p===0?`No results available`:`${p} result${p===1?``:`s`} available`)})}_unsubscribeFromUserInput(){this._subscription&&this._subscription.unsubscribe(),this._subscription=null}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵdir=dM({type:n,selectors:[[`input`,`ngbTypeahead`,``]],hostAttrs:[`autocapitalize`,`off`,`autocorrect`,`off`,`role`,`combobox`],hostVars:7,hostBindings:function(t,p){t&1&&Zv(`blur`,function(){return p.handleBlur()})(`keydown`,function(m){return p.handleKeyDown(m)}),t&2&&(Pv(`autocomplete`,p.autocomplete),Mv(`aria-autocomplete`,p.showHint?`both`:`list`)(`aria-activedescendant`,p.activeDescendant)(`aria-controls`,p.isPopupOpen()?p.popupId:null)(`aria-expanded`,p.isPopupOpen()),cE(`open`,p.isPopupOpen()))},inputs:{autocomplete:`autocomplete`,container:`container`,editable:`editable`,focusFirst:`focusFirst`,inputFormatter:`inputFormatter`,ngbTypeahead:`ngbTypeahead`,resultFormatter:`resultFormatter`,resultTemplate:`resultTemplate`,selectOnExact:`selectOnExact`,showHint:`showHint`,placement:`placement`,popperOptions:`popperOptions`,popupClass:`popupClass`},outputs:{selectItem:`selectItem`},exportAs:[`ngbTypeahead`],features:[LN([{provide:b,useExisting:Fi(()=>n),multi:!0}]),AT]})}}return n})();var Lt=[`ATL - Atlanta GA, US`,`PEK - Beijing, CN`,`LHR - London, GB`,`ORD - Chicago IL, US`,`HND - Tokyo, JP`,`LAX - Los Angeles CA, US`,`CDG - Paris, FR`,`DFW - Dallas/fort Worth TX, US`,`FRA - Frankfurt, DE`,`HKG - Hong Kong, HK`,`DEN - Denver CO, US`,`DXB - Dubai, AE`,`CGK - Jakarta, ID`,`AMS - Amsterdam, NL`,`MAD - Madrid, ES`,`BKK - Bangkok, TH`,`JFK - New York NY, US`,`SIN - Singapore, SG`,`CAN - Guangzhou, CN`,`LAS - Las Vegas NV, US`,`PVG - Shanghai, CN`,`SFO - San Francisco CA, US`,`PHX - Phoenix AZ, US`,`IAH - Houston TX, US`,`CLT - Charlotte NC, US`,`MIA - Miami FL, US`,`MUC - Munich, DE`,`KUL - Kuala Lumpur, MY`,`FCO - Rome, IT`,`IST - Istanbul, TR`,`SYD - Sydney, AU`,`MCO - Orlando FL, US`,`ICN - Incheon, KR`,`DEL - New Delhi, IN`,`BCN - Barcelona, ES`,`LGW - London, GB`,`EWR - Newark NJ, US`,`YYZ - Toronto ON, CA`,`SHA - Shanghai, CN`,`MSP - Minneapolis MN, US`,`SEA - Seattle WA, US`,`DTW - Detroit MI, US`,`PHL - Philadelphia PA, US`,`BOM - Mumbai, IN`,`GRU - São Paulo, BR`,`MNL - Manila, PH`,`CTU - Chengdu, CN`,`BOS - Boston MA, US`,`SZX - Shenzhen, CN`,`MEL - Melbourne, AU`,`NRT - Tokyo, JP`,`ORY - Paris, FR`,`MEX - Mexico City, MX`,`DME - Moscow, RU`,`AYT - Antalya, TR`,`TPE - Taipei, TW`,`ZRH - Zurich, CH`,`LGA - New York NY, US`,`FLL - Fort Lauderdale FL, US`,`IAD - Washington, DC, US`,`PMI - Palma De Mallorca, ES`,`CPH - Copenhagen, DK`,`SVO - Moscow, RU`,`BWI - Baltimore MD, US`,`KMG - Kunming, CN`,`VIE - Vienna, AT`,`OSL - Oslo, NO`,`JED - Jeddah, SA`,`BNE - Brisbane, AU`,`SLC - Salt Lake City UT, US`,`DUS - Düsseldorf, DE`,`BOG - Bogota, CO`,`MXP - Milan, IT`,`JNB - Johannesburg, ZA`,`ARN - Stockholm, SE`,`MAN - Manchester, GB`,`MDW - Chicago IL, US`,`DCA - Washington DC, US`,`BRU - Brussels, BE`,`DUB - Dublin, IE`,`GMP - Seoul, KR`,`DOH - Doha, QA`,`STN - London, GB`,`HGH - Hangzhou, CN`,`CJU - Jeju, KR`,`YVR - Vancouver BC, CA`,`TXL - Berlin, DE`,`SAN - San Diego CA, US`,`TPA - Tampa FL, US`,`CGH - São Paulo, BR`,`BSB - Brasilia, BR`,`CTS - Sapporo, JP`,`XMN - Xiamen, CN`,`RUH - Riyadh, SA`,`FUK - Fukuoka, JP`,`GIG -  Rio De Janeiro, BR`,`HEL - Helsinki, FI`,`LIS - Lisbon, PT`,`ATH - Athens, GR`,`AKL - Auckland, NZ`];var he=class n{constructor(){this.model=it(``);this.search=r=>r.pipe(ED(200),Yf(),Ye(e=>e.length<2?[]:Lt.filter(t=>t.toLowerCase().includes(e.toLowerCase())).slice(0,10)))}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-typeahead-deprecated-basic`]],decls:19,vars:4,consts:[[`typeaheadBasic`,``],[1,`mb-3`,3,`for`],[`dfInput`,``,`type`,`text`,`id`,`typeahead-basic`,3,`ngModelChange`,`ngModel`,`ngbTypeahead`],[1,`my-6`]],template:function(e,t){if(e&1){let p=TS();wN(0,`An autocomplete example that gets values from a static `),$s(1,`code`),wN(2,`string[]`),bd(),$s(3,`ul`)(4,`li`)(5,`code`),wN(6,`debounceTime`),bd(),wN(7,` operator`),bd(),$s(8,`li`),wN(9,`kicks in only if 2+ characters typed`),bd(),$s(10,`li`),wN(11,`limits to 10 results`),bd()(),$s(12,`df-label`,1),wN(13,`Search for an airport ('Atlanta' for example):`),bd(),$s(14,`input`,2,0),p_(),wE(`ngModelChange`,function(m){return Sp(p),_N(t.model,m)||(t.model=m),Np(m)}),bd(),Nv(16,`df-separator`,3),$s(17,`pre`),wN(18),bd()}if(e&2){let p=JS(15);ib(12),Sv(`for`,p),ib(2),TE(`ngModel`,t.model),Sv(`ngbTypeahead`,t.search),h_(),ib(4),Od(`Model: `,t.model())}},dependencies:[L,sr$1,et,Jn,fn,p,M,W],styles:[`.df-input[_ngcontent-%COMP%]{width:300px}`]})}};function Ot(n,r){n&1&&Nv(0,`df-demo-typeahead-deprecated-basic`)}function Pt(n,r){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function Ut(n,r){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var ge=class n{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`typeahead-basic.html`,code:`An autocomplete example that gets values from a static <code>string[]</code>
<ul>
  <li><code>debounceTime</code> operator</li>
  <li>kicks in only if 2+ characters typed</li>
  <li>limits to 10 results</li>
</ul>

<df-label class="mb-3" [for]="typeaheadBasic">Search for an airport ('Atlanta' for example):</df-label>
<input #typeaheadBasic dfInput type="text" [(ngModel)]="model" [ngbTypeahead]="search" id="typeahead-basic" />
<df-separator class="my-6" />
<pre>Model: {{ model() }}</pre>
`},{name:`typeahead-basic.ts`,code:`import { Component, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { NgbTypeahead } from '@ng-bootstrap/ng-bootstrap/typeahead';
import { FormsModule } from '@angular/forms';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

const AIRPORTS = [
  'ATL - Atlanta GA, US',
  'PEK - Beijing, CN',
  'LHR - London, GB',
  'ORD - Chicago IL, US',
  'HND - Tokyo, JP',
  'LAX - Los Angeles CA, US',
  'CDG - Paris, FR',
  'DFW - Dallas/fort Worth TX, US',
  'FRA - Frankfurt, DE',
  'HKG - Hong Kong, HK',
  'DEN - Denver CO, US',
  'DXB - Dubai, AE',
  'CGK - Jakarta, ID',
  'AMS - Amsterdam, NL',
  'MAD - Madrid, ES',
  'BKK - Bangkok, TH',
  'JFK - New York NY, US',
  'SIN - Singapore, SG',
  'CAN - Guangzhou, CN',
  'LAS - Las Vegas NV, US',
  'PVG - Shanghai, CN',
  'SFO - San Francisco CA, US',
  'PHX - Phoenix AZ, US',
  'IAH - Houston TX, US',
  'CLT - Charlotte NC, US',
  'MIA - Miami FL, US',
  'MUC - Munich, DE',
  'KUL - Kuala Lumpur, MY',
  'FCO - Rome, IT',
  'IST - Istanbul, TR',
  'SYD - Sydney, AU',
  'MCO - Orlando FL, US',
  'ICN - Incheon, KR',
  'DEL - New Delhi, IN',
  'BCN - Barcelona, ES',
  'LGW - London, GB',
  'EWR - Newark NJ, US',
  'YYZ - Toronto ON, CA',
  'SHA - Shanghai, CN',
  'MSP - Minneapolis MN, US',
  'SEA - Seattle WA, US',
  'DTW - Detroit MI, US',
  'PHL - Philadelphia PA, US',
  'BOM - Mumbai, IN',
  'GRU - S\xE3o Paulo, BR',
  'MNL - Manila, PH',
  'CTU - Chengdu, CN',
  'BOS - Boston MA, US',
  'SZX - Shenzhen, CN',
  'MEL - Melbourne, AU',
  'NRT - Tokyo, JP',
  'ORY - Paris, FR',
  'MEX - Mexico City, MX',
  'DME - Moscow, RU',
  'AYT - Antalya, TR',
  'TPE - Taipei, TW',
  'ZRH - Zurich, CH',
  'LGA - New York NY, US',
  'FLL - Fort Lauderdale FL, US',
  'IAD - Washington, DC, US',
  'PMI - Palma De Mallorca, ES',
  'CPH - Copenhagen, DK',
  'SVO - Moscow, RU',
  'BWI - Baltimore MD, US',
  'KMG - Kunming, CN',
  'VIE - Vienna, AT',
  'OSL - Oslo, NO',
  'JED - Jeddah, SA',
  'BNE - Brisbane, AU',
  'SLC - Salt Lake City UT, US',
  'DUS - D\xFCsseldorf, DE',
  'BOG - Bogota, CO',
  'MXP - Milan, IT',
  'JNB - Johannesburg, ZA',
  'ARN - Stockholm, SE',
  'MAN - Manchester, GB',
  'MDW - Chicago IL, US',
  'DCA - Washington DC, US',
  'BRU - Brussels, BE',
  'DUB - Dublin, IE',
  'GMP - Seoul, KR',
  'DOH - Doha, QA',
  'STN - London, GB',
  'HGH - Hangzhou, CN',
  'CJU - Jeju, KR',
  'YVR - Vancouver BC, CA',
  'TXL - Berlin, DE',
  'SAN - San Diego CA, US',
  'TPA - Tampa FL, US',
  'CGH - S\xE3o Paulo, BR',
  'BSB - Brasilia, BR',
  'CTS - Sapporo, JP',
  'XMN - Xiamen, CN',
  'RUH - Riyadh, SA',
  'FUK - Fukuoka, JP',
  'GIG -  Rio De Janeiro, BR',
  'HEL - Helsinki, FI',
  'LIS - Lisbon, PT',
  'ATH - Athens, GR',
  'AKL - Auckland, NZ'
];
@Component({
  selector: 'df-demo-typeahead-deprecated-basic',
  templateUrl: './typeahead-basic.html',
  styles: [
    \`
      .df-input {
        width: 300px;
      }
    \`
  ],
  imports: [NgbTypeahead, FormsModule, DfSeparator, DfLabel, DfInput]
})
export class DfdTypeaheadDeprecatedBasic {
  readonly model = signal('');

  readonly search = (text$: Observable<string>) =>
    text$.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map((term) =>
        term.length < 2 ? [] : AIRPORTS.filter((v) => v.toLowerCase().includes(term.toLowerCase())).slice(0, 10)
      )
    );
}
`}];this.mainImport={name:`DfdTypeaheadDeprecatedBasic`,path:`typeahead-basic`,tag:`df-demo-typeahead-deprecated-basic`};this.componentName=`Typeahead`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-typeahead-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,Ot,1,0,`ng-template`,null,0,JN),lS(2,Pt,2,4,`df-portal-common-demo-compact`,1)(3,Ut,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[he,j,L$1,en$1],encapsulation:2})}};var xt=[`Alabama`,`Alaska`,`American Samoa`,`Arizona`,`Arkansas`,`California`,`Colorado`,`Connecticut`,`Delaware`,`District Of Columbia`,`Federated States Of Micronesia`,`Florida`,`Georgia`,`Guam`,`Hawaii`,`Idaho`,`Illinois`,`Indiana`,`Iowa`,`Kansas`,`Kentucky`,`Louisiana`,`Maine`,`Marshall Islands`,`Maryland`,`Massachusetts`,`Michigan`,`Minnesota`,`Mississippi`,`Missouri`,`Montana`,`Nebraska`,`Nevada`,`New Hampshire`,`New Jersey`,`New Mexico`,`New York`,`North Carolina`,`North Dakota`,`Northern Mariana Islands`,`Ohio`,`Oklahoma`,`Oregon`,`Palau`,`Pennsylvania`,`Puerto Rico`,`Rhode Island`,`South Carolina`,`South Dakota`,`Tennessee`,`Texas`,`Utah`,`Vermont`,`Virgin Islands`,`Virginia`,`Washington`,`West Virginia`,`Wisconsin`,`Wyoming`];var ye=class n{constructor(){this.model=it(``);this.instance=P$.required(L);this.focus$=new ce;this.click$=new ce;this.search=r=>{let e=r.pipe(ED(200),Yf()),t=this.click$.pipe(Yn(()=>!this.instance().isPopupOpen())),p=this.focus$;return dD(e,p,t).pipe(Ye(d=>(d===``?xt:xt.filter(m=>m.toLowerCase().includes(d.toLowerCase()))).slice(0,10)))}}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-typeahead-deprecated-focus`]],viewQuery:function(e,t){e&1&&nE(t.instance,L,5),e&2&&KS()},decls:15,vars:4,consts:[[`typeaheadFocus`,``],[1,`mb-3`,3,`for`],[`dfInput`,``,`autocomplete`,`off`,3,`ngModelChange`,`focus`,`click`,`ngModel`,`ngbTypeahead`],[1,`my-6`]],template:function(e,t){if(e&1){let p=TS();wN(0,`It is possible to get the focus events with the current input value to emit results on focus with a great flexibility.
In this simple example, a search is done no matter the content of the input: `),$s(1,`ul`)(2,`li`),wN(3,`on empty input all options will be taken`),bd(),$s(4,`li`),wN(5,`otherwise options will be filtered against the search term`),bd(),$s(6,`li`),wN(7,`it will limit the display to 10 results in all cases`),bd()(),$s(8,`df-label`,1),wN(9,`Search for a state:`),bd(),$s(10,`input`,2,0),p_(),wE(`ngModelChange`,function(m){return Sp(p),_N(t.model,m)||(t.model=m),Np(m)}),Zv(`focus`,function(m){return t.focus$.next(m.target.value)})(`click`,function(m){return t.click$.next(m.target.value)}),bd(),Nv(12,`df-separator`,3),$s(13,`pre`),wN(14),bd()}if(e&2){let p=JS(11);ib(8),Sv(`for`,p),ib(2),TE(`ngModel`,t.model),Sv(`ngbTypeahead`,t.search),h_(),ib(4),Od(`Model: `,t.model())}},dependencies:[L,sr$1,et,Jn,fn,p,W,M],styles:[`.df-input[_ngcontent-%COMP%]{width:300px}`]})}};function Rt(n,r){n&1&&Nv(0,`df-demo-typeahead-deprecated-focus`)}function kt(n,r){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function Bt(n,r){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var Ce=class n{constructor(){this.title=k$(`Suggestions on focus`);this.layout=k$(`default`);this.files=[{name:`typeahead-focus.html`,code:`It is possible to get the focus events with the current input value to emit results on focus with a great flexibility.
In this simple example, a search is done no matter the content of the input:

<ul>
  <li>on empty input all options will be taken</li>
  <li>otherwise options will be filtered against the search term</li>
  <li>it will limit the display to 10 results in all cases</li>
</ul>

<df-label class="mb-3" [for]="typeaheadFocus">Search for a state:</df-label>
<input
  #typeaheadFocus
  dfInput
  [(ngModel)]="model"
  [ngbTypeahead]="search"
  (focus)="focus$.next($any($event.target).value)"
  (click)="click$.next($any($event.target).value)"
  autocomplete="off"
/>
<df-separator class="my-6" />
<pre>Model: {{ model() }}</pre>
`},{name:`typeahead-focus.ts`,code:`import { Component, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbTypeahead } from '@ng-bootstrap/ng-bootstrap/typeahead';
import { Observable, Subject, merge } from 'rxjs';
import { debounceTime, distinctUntilChanged, filter, map } from 'rxjs/operators';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfInput } from '@design-factory/angular/input';
import { DfLabel } from '@design-factory/angular/form-field';

const STATES = [
  'Alabama',
  'Alaska',
  'American Samoa',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'District Of Columbia',
  'Federated States Of Micronesia',
  'Florida',
  'Georgia',
  'Guam',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Marshall Islands',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Northern Mariana Islands',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Palau',
  'Pennsylvania',
  'Puerto Rico',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virgin Islands',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming'
];

@Component({
  selector: 'df-demo-typeahead-deprecated-focus',
  templateUrl: './typeahead-focus.html',
  styles: [
    \`
      .df-input {
        width: 300px;
      }
    \`
  ],
  imports: [NgbTypeahead, FormsModule, DfSeparator, DfInput, DfLabel]
})
export class DfdTypeaheadDeprecatedFocus {
  readonly model = signal('');

  readonly instance = viewChild.required(NgbTypeahead);
  readonly focus$ = new Subject<string>();
  readonly click$ = new Subject<string>();

  readonly search = (text$: Observable<string>) => {
    const debouncedText$ = text$.pipe(debounceTime(200), distinctUntilChanged());
    const clicksWithClosedPopup$ = this.click$.pipe(filter(() => !this.instance().isPopupOpen()));
    const inputFocus$ = this.focus$;

    return merge(debouncedText$, inputFocus$, clicksWithClosedPopup$).pipe(
      map((term) =>
        (term === '' ? STATES : STATES.filter((v) => v.toLowerCase().includes(term.toLowerCase()))).slice(0, 10)
      )
    );
  };
}
`}];this.mainImport={name:`DfdTypeaheadDeprecatedFocus`,path:`typeahead-focus`,tag:`df-demo-typeahead-deprecated-focus`};this.componentName=`Typeahead`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-typeahead-deprecated-focus-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,Rt,1,0,`ng-template`,null,0,JN),lS(2,kt,2,4,`df-portal-common-demo-compact`,1)(3,Bt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[ye,j,L$1,en$1],encapsulation:2})}};function Ht(n,r){n&1&&($s(0,`df-hint`,2)(1,`span`,4),wN(2,`Loading...`),bd()())}function Wt(n,r){n&1&&($s(0,`df-error`),wN(1,`Sorry, suggestions could not be loaded.`),bd())}var Vt=`https://en.wikipedia.org/w/api.php`;var Gt=new x({fromObject:{action:`opensearch`,format:`json`,origin:`*`}});var ke=class n{constructor(){this.http=I(qe)}search(r){return r===``?Qa([]):this.http.get(Vt,{params:Gt.set(`search`,r)}).pipe(Ye(e=>e[1]))}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵprov=ko({token:n,factory:n.ɵfac})}};var be=class n{constructor(){this.model=it(``);this.searching=it(!1);this.searchFailed=it(!1);this.hideSearchingWhenUnsubscribed=new S(()=>()=>this.searching.set(!1));this.service=I(ke);this.search=r=>{let e=r.pipe(ED(300),Yf(),AD(()=>this.searching.set(!0)),Jf(t=>this.service.search(t).pipe(AD(()=>this.searchFailed.set(!1)),Gf(()=>(this.searchFailed.set(!0),Qa([]))))),AD(()=>this.searching.set(!1)));return dD(e,this.hideSearchingWhenUnsubscribed)}}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-typeahead-deprecated-http`]],decls:35,vars:8,consts:[[`orientation`,`horizontal`],[`dfInput`,``,`placeholder`,`Wikipedia search`,3,`ngModelChange`,`ngModel`,`ngbTypeahead`],[1,`spinner-border`,`spinner-border-sm`,`text-primary`],[1,`my-6`],[1,`visually-hidden`]],template:function(e,t){e&1&&(wN(0,`An autocomplete example that gets values from the `),$s(1,`code`),wN(2,`WikipediaService`),bd(),$s(3,`ul`)(4,`li`),wN(5,`remote data retrieval`),bd(),$s(6,`li`)(7,`code`),wN(8,`debounceTime`),bd(),wN(9,` operator`),bd(),$s(10,`li`)(11,`code`),wN(12,`do`),bd(),wN(13,` operator`),bd(),$s(14,`li`)(15,`code`),wN(16,`distinctUntilChanged`),bd(),wN(17,` operator`),bd(),$s(18,`li`)(19,`code`),wN(20,`switchMap`),bd(),wN(21,` operator`),bd(),$s(22,`li`)(23,`code`),wN(24,`catch`),bd(),wN(25,` operator to display an error message in case of connectivity issue`),bd()(),$s(26,`df-form-field`,0)(27,`df-label`),wN(28,`Search for a Wikipedia page:`),bd(),$s(29,`input`,1),p_(),wE(`ngModelChange`,function(d){return _N(t.model,d)||(t.model=d),d}),bd(),lS(30,Ht,3,0,`df-hint`,2),lS(31,Wt,2,0,`df-error`),bd(),Nv(32,`df-separator`,3),$s(33,`pre`),wN(34),bd()),e&2&&(ib(29),cE(`is-invalid`,t.searchFailed()),TE(`ngModel`,t.model),Sv(`ngbTypeahead`,t.search),Mv(`aria-describedby`,t.searching()?`status-loading`:null),h_(),ib(),dS(t.searching()?30:-1),ib(),dS(t.searchFailed()?31:-1),ib(3),Od(`Model: `,t.model()))},dependencies:[L,sr$1,et,Jn,fn,p,g,M,W,S$1,F],styles:[`.df-input[_ngcontent-%COMP%]{width:300px}`]})}};function Kt(n,r){n&1&&Nv(0,`df-demo-typeahead-deprecated-http`)}function jt(n,r){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function Jt(n,r){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var De=class n{constructor(){this.title=k$(`Wikipedia suggestions`);this.layout=k$(`default`);this.files=[{name:`typeahead-http.html`,code:`An autocomplete example that gets values from the <code>WikipediaService</code>
<ul>
  <li>remote data retrieval</li>
  <li><code>debounceTime</code> operator</li>
  <li><code>do</code> operator</li>
  <li><code>distinctUntilChanged</code> operator</li>
  <li><code>switchMap</code> operator</li>
  <li><code>catch</code> operator to display an error message in case of connectivity issue</li>
</ul>

<df-form-field orientation="horizontal">
  <df-label>Search for a Wikipedia page:</df-label>
  <input
    dfInput
    [class.is-invalid]="searchFailed()"
    [(ngModel)]="model"
    [ngbTypeahead]="search"
    placeholder="Wikipedia search"
    [attr.aria-describedby]="searching() ? 'status-loading' : null"
  />
  @if (searching()) {
    <df-hint class="spinner-border spinner-border-sm text-primary">
      <span class="visually-hidden">Loading...</span>
    </df-hint>
  }
  @if (searchFailed()) {
    <df-error>Sorry, suggestions could not be loaded.</df-error>
  }
</df-form-field>

<df-separator class="my-6" />
<pre>Model: {{ model() }}</pre>
`},{name:`typeahead-http.ts`,code:`import { Component, inject, Service, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, merge } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, map, tap, switchMap } from 'rxjs/operators';
import { FormsModule } from '@angular/forms';
import { NgbTypeahead } from '@ng-bootstrap/ng-bootstrap/typeahead';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfFormField, DfLabel, DfHint, DfError } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

const WIKI_URL = 'https://en.wikipedia.org/w/api.php';
const PARAMS = new HttpParams({
  fromObject: {
    action: 'opensearch',
    format: 'json',
    origin: '*'
  }
});

@Service()
export class WikipediaService {
  private readonly http = inject(HttpClient);

  search(term: string) {
    if (term === '') {
      return of([]);
    }

    return this.http.get(WIKI_URL, { params: PARAMS.set('search', term) }).pipe(map((response: any) => response[1]));
  }
}

@Component({
  selector: 'df-demo-typeahead-deprecated-http',
  templateUrl: './typeahead-http.html',
  styles: [
    \`
      .df-input {
        width: 300px;
      }
    \`
  ],
  imports: [NgbTypeahead, FormsModule, DfSeparator, DfFormField, DfLabel, DfInput, DfHint, DfError]
})
export class DfdTypeaheadDeprecatedHttp {
  readonly model = signal('');
  readonly searching = signal(false);
  readonly searchFailed = signal(false);
  readonly hideSearchingWhenUnsubscribed = new Observable(() => () => this.searching.set(false));

  private readonly service = inject(WikipediaService);

  readonly search = (text$: Observable<string>) => {
    const p = text$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      tap(() => this.searching.set(true)),
      switchMap((term) =>
        this.service.search(term).pipe(
          tap(() => this.searchFailed.set(false)),
          catchError(() => {
            this.searchFailed.set(true);
            return of([]);
          })
        )
      ),
      tap(() => this.searching.set(false))
    );
    return merge(p, this.hideSearchingWhenUnsubscribed);
  };
}
`}];this.mainImport={name:`DfdTypeaheadDeprecatedHttp`,path:`typeahead-http`,tag:`df-demo-typeahead-deprecated-http`};this.componentName=`Typeahead`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-typeahead-deprecated-http-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,Kt,1,0,`ng-template`,null,0,JN),lS(2,jt,2,4,`df-portal-common-demo-compact`,1)(3,Jt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[be,j,L$1,en$1],encapsulation:2})}};var zt=[`Alabama`,`Alaska`,`American Samoa`,`Arizona`,`Arkansas`,`California`,`Colorado`,`Connecticut`,`Delaware`,`District Of Columbia`,`Federated States Of Micronesia`,`Florida`,`Georgia`,`Guam`,`Hawaii`,`Idaho`,`Illinois`,`Indiana`,`Iowa`,`Kansas`,`Kentucky`,`Louisiana`,`Maine`,`Marshall Islands`,`Maryland`,`Massachusetts`,`Michigan`,`Minnesota`,`Mississippi`,`Missouri`,`Montana`,`Nebraska`,`Nevada`,`New Hampshire`,`New Jersey`,`New Mexico`,`New York`,`North Carolina`,`North Dakota`,`Northern Mariana Islands`,`Ohio`,`Oklahoma`,`Oregon`,`Palau`,`Pennsylvania`,`Puerto Rico`,`Rhode Island`,`South Carolina`,`South Dakota`,`Tennessee`,`Texas`,`Utah`,`Vermont`,`Virgin Islands`,`Virginia`,`Washington`,`West Virginia`,`Wisconsin`,`Wyoming`];var Te=class n{constructor(){this.model=it(``);this.formatter=r=>r.toUpperCase();this.search=r=>r.pipe(ED(200),Yf(),Ye(e=>e===``?[]:zt.filter(t=>t.toLowerCase().includes(e.toLowerCase())).slice(0,10)))}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-typeahead-deprecated-format`]],decls:9,vars:5,consts:[[`typeaheadFormat`,``],[1,`mb-3`,3,`for`],[`dfInput`,``,`autocomplete`,`off`,3,`ngModelChange`,`ngModel`,`ngbTypeahead`,`resultFormatter`],[1,`my-6`]],template:function(e,t){if(e&1){let p=TS();$s(0,`p`),wN(1,`An autocomplete example that uses a formatter function for string results`),bd(),$s(2,`df-label`,1),wN(3,`Search for a state:`),bd(),$s(4,`input`,2,0),p_(),wE(`ngModelChange`,function(m){return Sp(p),_N(t.model,m)||(t.model=m),Np(m)}),bd(),Nv(6,`df-separator`,3),$s(7,`pre`),wN(8),bd()}if(e&2){let p=JS(5);ib(2),Sv(`for`,p),ib(2),TE(`ngModel`,t.model),Sv(`ngbTypeahead`,t.search)(`resultFormatter`,t.formatter),h_(),ib(4),Od(`Model: `,t.model())}},dependencies:[L,sr$1,et,Jn,fn,p,W,M],styles:[`.df-input[_ngcontent-%COMP%]{width:300px}`]})}};function $t(n,r){n&1&&Nv(0,`df-demo-typeahead-deprecated-format`)}function Yt(n,r){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function Xt(n,r){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var Se=class n{constructor(){this.title=k$(`Formatted suggestions`);this.layout=k$(`default`);this.files=[{name:`typeahead-format.html`,code:`<p>An autocomplete example that uses a formatter function for string results</p>

<df-label class="mb-3" [for]="typeaheadFormat">Search for a state:</df-label>
<input
  #typeaheadFormat
  dfInput
  [(ngModel)]="model"
  [ngbTypeahead]="search"
  [resultFormatter]="formatter"
  autocomplete="off"
/>
<df-separator class="my-6" />
<pre>Model: {{ model() }}</pre>
`},{name:`typeahead-format.ts`,code:`import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbTypeahead } from '@ng-bootstrap/ng-bootstrap/typeahead';
import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfInput } from '@design-factory/angular/input';
import { DfLabel } from '@design-factory/angular/form-field';

const STATES = [
  'Alabama',
  'Alaska',
  'American Samoa',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'District Of Columbia',
  'Federated States Of Micronesia',
  'Florida',
  'Georgia',
  'Guam',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Marshall Islands',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Northern Mariana Islands',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Palau',
  'Pennsylvania',
  'Puerto Rico',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virgin Islands',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming'
];

@Component({
  selector: 'df-demo-typeahead-deprecated-format',
  templateUrl: './typeahead-format.html',
  styles: [
    \`
      .df-input {
        width: 300px;
      }
    \`
  ],
  imports: [NgbTypeahead, FormsModule, DfSeparator, DfInput, DfLabel]
})
export class DfdTypeaheadDeprecatedFormat {
  readonly model = signal('');

  readonly formatter = (result: string) => result.toUpperCase();

  readonly search = (text$: Observable<string>) =>
    text$.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map((term) =>
        term === '' ? [] : STATES.filter((v) => v.toLowerCase().includes(term.toLowerCase())).slice(0, 10)
      )
    );
}
`}];this.mainImport={name:`DfdTypeaheadDeprecatedFormat`,path:`typeahead-format`,tag:`df-demo-typeahead-deprecated-format`};this.componentName=`Typeahead`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-typeahead-deprecated-format-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,$t,1,0,`ng-template`,null,0,JN),lS(2,Yt,2,4,`df-portal-common-demo-compact`,1)(3,Xt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[Te,j,L$1,en$1],encapsulation:2})}};var At=[{isCity:!0,airportName:`Paris, France - All Airports`,cityName:`Paris`,iataCode:`PAR`,country:`France`},{isCity:!1,airportName:`Beauvais Tille`,cityName:`Paris`,iataCode:`BVA`,country:`France`},{isCity:!1,airportName:`Chalons Vatry`,cityName:`Paris`,iataCode:`XCR`,country:`France`},{isCity:!1,airportName:`Charles De Gaulle`,cityName:`Paris`,iataCode:`CDG`,country:`France`},{isCity:!1,airportName:`Le Bourget`,cityName:`Paris`,iataCode:`LBG`,country:`France`},{isCity:!1,airportName:`Orly`,cityName:`Paris`,iataCode:`ORY`,country:`France`}];function Zt(n,r){if(n&1&&(Nv(0,`span`,4)(1,`ngb-highlight`,5),$s(2,`span`),wN(3,`, `),bd(),Nv(4,`ngb-highlight`,5),$s(5,`span`),wN(6,` - All Airports`),bd()),n&2){let e=WS(),t=e.result,p=e.term;ib(),Sv(`result`,t.cityName)(`term`,p),ib(3),Sv(`result`,t.country)(`term`,p)}}function Qt(n,r){if(n&1&&(Nv(0,`span`,6)(1,`ngb-highlight`,5),$s(2,`span`),wN(3,`, `),bd(),Nv(4,`ngb-highlight`,5),$s(5,`span`),wN(6,` - `),bd(),Nv(7,`ngb-highlight`,5)),n&2){let e=WS(),t=e.result,p=e.term;ib(),Sv(`result`,t.cityName)(`term`,p),ib(3),Sv(`result`,t.country)(`term`,p),ib(3),Sv(`result`,t.airportName)(`term`,p)}}function qt(n,r){if(n&1&&lS(0,Zt,7,4)(1,Qt,8,6),n&2){let e=r.result;dS(e.isCity?0:1)}}var Ne=class n{constructor(){this.model=it(void 0);this.search=r=>r.pipe(ED(200),Ye(e=>e===``?[]:At.filter(t=>this.isMatchingSearch(t,e)).slice(0,10)));this.isMatchingSearch=(r,e)=>{let t=e.toLowerCase();return(r.airportName?.toLowerCase().includes(t)??!1)||r.cityName.toLowerCase().includes(t)||r.iataCode.toLowerCase().includes(t)};this.formatter=r=>r.airportName?r.airportName:r.cityName}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-typeahead-deprecated-template`]],decls:11,vars:7,consts:[[`rt`,``],[`for`,`typeahead-template`,1,`mb-3`],[`id`,`typeahead-template`,`dfInput`,``,3,`ngModelChange`,`ngModel`,`ngbTypeahead`,`resultTemplate`,`inputFormatter`],[1,`my-6`],[1,`fa-plane`,`ms-1`,`me-3`],[3,`result`,`term`],[1,`fa-solid`,`fa-level-up`,`mx-3`,`d-inline-block`,`df-transform-r-90`]],template:function(e,t){if(e&1){let p=TS();$s(0,`p`),wN(1,` An autocomplete example that uses custom template for results display and uses objects as a model. In this example, the data model used is an array of JSON objects which can represent a city or an airport. We display the suggestions differently for one or the other.
`),bd(),fv(2,qt,2,1,`ng-template`,null,0,JN),$s(4,`df-label`,1),wN(5,`Search for airports in Paris ('par' for example):`),bd(),$s(6,`input`,2),p_(),wE(`ngModelChange`,function(m){return Sp(p),_N(t.model,m)||(t.model=m),Np(m)}),bd(),Nv(7,`df-separator`,3),$s(8,`pre`),wN(9),zN(10,`json`),bd()}if(e&2){let p=JS(3);ib(6),TE(`ngModel`,t.model),Sv(`ngbTypeahead`,t.search)(`resultTemplate`,p)(`inputFormatter`,t.formatter),h_(),ib(3),Od(`Model: `,YN(10,5,t.model()))}},dependencies:[L,Re,sr$1,et,Jn,fn,p,W,M,ln$1],styles:[`.df-input[_ngcontent-%COMP%]{width:300px}`]})}};function en(n,r){n&1&&Nv(0,`df-demo-typeahead-deprecated-template`)}function tn(n,r){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function nn(n,r){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var Me=class n{constructor(){this.title=k$(`Custom style`);this.layout=k$(`default`);this.files=[{name:`typeahead-template-data.ts`,code:`export interface AirportData {
  isCity: boolean;
  airportName?: string;
  cityName: string;
  iataCode: string;
  country: string;
}

export const AIRPORT_DATA: AirportData[] = [
  {
    isCity: true,
    airportName: 'Paris, France - All Airports',
    cityName: 'Paris',
    iataCode: 'PAR',
    country: 'France'
  },
  { isCity: false, airportName: 'Beauvais Tille', cityName: 'Paris', iataCode: 'BVA', country: 'France' },
  { isCity: false, airportName: 'Chalons Vatry', cityName: 'Paris', iataCode: 'XCR', country: 'France' },
  { isCity: false, airportName: 'Charles De Gaulle', cityName: 'Paris', iataCode: 'CDG', country: 'France' },
  { isCity: false, airportName: 'Le Bourget', cityName: 'Paris', iataCode: 'LBG', country: 'France' },
  { isCity: false, airportName: 'Orly', cityName: 'Paris', iataCode: 'ORY', country: 'France' }
];
`},{name:`typeahead-template.html`,code:`<p>
  An autocomplete example that uses custom template for results display and uses objects as a model. In this example,
  the data model used is an array of JSON objects which can represent a city or an airport. We display the suggestions
  differently for one or the other.
</p>

<ng-template #rt let-r="result" let-t="term">
  @if (r.isCity) {
    <span class="fa-plane ms-1 me-3"></span>
    <ngb-highlight [result]="r.cityName" [term]="t" />
    <span>, </span>
    <ngb-highlight [result]="r.country" [term]="t" />
    <span> - All Airports</span>
  } @else {
    <span class="fa-solid fa-level-up mx-3 d-inline-block df-transform-r-90"></span>
    <ngb-highlight [result]="r.cityName" [term]="t" />
    <span>, </span>
    <ngb-highlight [result]="r.country" [term]="t" />
    <span> - </span>
    <ngb-highlight [result]="r.airportName" [term]="t" />
  }
</ng-template>

<df-label class="mb-3" for="typeahead-template">Search for airports in Paris ('par' for example):</df-label>
<input
  id="typeahead-template"
  dfInput
  [(ngModel)]="model"
  [ngbTypeahead]="search"
  [resultTemplate]="rt"
  [inputFormatter]="formatter"
/>
<df-separator class="my-6" />
<pre>Model: {{ model() | json }}</pre>
`},{name:`typeahead-template.ts`,code:`import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbHighlight, NgbTypeahead } from '@ng-bootstrap/ng-bootstrap/typeahead';
import { Observable } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { AIRPORT_DATA, AirportData } from './typeahead-template-data';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfInput } from '@design-factory/angular/input';
import { DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-typeahead-deprecated-template',
  templateUrl: './typeahead-template.html',
  styles: [
    \`
      .df-input {
        width: 300px;
      }
    \`
  ],
  imports: [NgbTypeahead, NgbHighlight, FormsModule, JsonPipe, DfSeparator, DfInput, DfLabel]
})
export class DfdTypeaheadDeprecatedTemplate {
  readonly model = signal<AirportData | undefined>(undefined);

  readonly search = (text$: Observable<string>) =>
    text$.pipe(
      debounceTime(200),
      map((term) =>
        term === '' ? [] : AIRPORT_DATA.filter((airport) => this.isMatchingSearch(airport, term)).slice(0, 10)
      )
    );

  readonly isMatchingSearch = (airport: AirportData, term: string): boolean => {
    const lowerCaseTerm = term.toLowerCase();

    return (
      (airport.airportName?.toLowerCase().includes(lowerCaseTerm) ?? false) ||
      airport.cityName.toLowerCase().includes(lowerCaseTerm) ||
      airport.iataCode.toLowerCase().includes(lowerCaseTerm)
    );
  };

  readonly formatter = (x: AirportData) => (x.airportName ? x.airportName : x.cityName);
}
`}];this.mainImport={name:`DfdTypeaheadDeprecatedTemplate`,path:`typeahead-template`,tag:`df-demo-typeahead-deprecated-template`};this.componentName=`Typeahead`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-typeahead-deprecated-template-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,en,1,0,`ng-template`,null,0,JN),lS(2,tn,2,4,`df-portal-common-demo-compact`,1)(3,nn,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[Ne,j,L$1,en$1],encapsulation:2})}};var an=[`Alabama`,`Alaska`,`American Samoa`,`Arizona`,`Arkansas`,`California`,`Colorado`,`Connecticut`,`Delaware`,`District Of Columbia`,`Federated States Of Micronesia`,`Florida`,`Georgia`,`Guam`,`Hawaii`,`Idaho`,`Illinois`,`Indiana`,`Iowa`,`Kansas`,`Kentucky`,`Louisiana`,`Maine`,`Marshall Islands`,`Maryland`,`Massachusetts`,`Michigan`,`Minnesota`,`Mississippi`,`Missouri`,`Montana`,`Nebraska`,`Nevada`,`New Hampshire`,`New Jersey`,`New Mexico`,`New York`,`North Carolina`,`North Dakota`,`Northern Mariana Islands`,`Ohio`,`Oklahoma`,`Oregon`,`Palau`,`Pennsylvania`,`Puerto Rico`,`Rhode Island`,`South Carolina`,`South Dakota`,`Tennessee`,`Texas`,`Utah`,`Vermont`,`Virgin Islands`,`Virginia`,`Washington`,`West Virginia`,`Wisconsin`,`Wyoming`];var _e=class n{constructor(){this.model=it(``);this.search=r=>r.pipe(ED(200),Yf(),Ye(e=>e.length<2?[]:an.filter(t=>t.toLowerCase().startsWith(e.toLocaleLowerCase())).splice(0,10)));let r=I(fe);r.showHint=!0}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-typeahead-deprecated-config`]],features:[LN([fe])],decls:6,vars:3,consts:[[`typeaheadInput`,``],[1,`mb-3`,3,`for`],[`dfInput`,``,`autocomplete`,`off`,3,`ngModelChange`,`ngModel`,`ngbTypeahead`]],template:function(e,t){if(e&1){let p=TS();$s(0,`p`),wN(1,`This autocomplete shows a hint when the input matches because the default values have been customized.`),bd(),$s(2,`df-label`,1),wN(3,`Search for a state:`),bd(),$s(4,`input`,2,0),p_(),wE(`ngModelChange`,function(m){return Sp(p),_N(t.model,m)||(t.model=m),Np(m)}),bd()}if(e&2){let p=JS(5);ib(2),Sv(`for`,p),ib(2),TE(`ngModel`,t.model),Sv(`ngbTypeahead`,t.search),h_()}},dependencies:[L,sr$1,et,Jn,fn,W,M],styles:[`.df-input[_ngcontent-%COMP%]{width:300px}`]})}};function on(n,r){n&1&&Nv(0,`df-demo-typeahead-deprecated-config`)}function rn(n,r){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function sn(n,r){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var we=class n{constructor(){this.title=k$(`Global configuration`);this.layout=k$(`default`);this.files=[{name:`typeahead-config.html`,code:`<p>This autocomplete shows a hint when the input matches because the default values have been customized.</p>

<df-label class="mb-3" [for]="typeaheadInput">Search for a state:</df-label>
<input dfInput #typeaheadInput [(ngModel)]="model" [ngbTypeahead]="search" autocomplete="off" />
`},{name:`typeahead-config.ts`,code:`import { Component, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { NgbTypeahead, NgbTypeaheadConfig } from '@ng-bootstrap/ng-bootstrap/typeahead';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { FormsModule } from '@angular/forms';
import { DfInput } from '@design-factory/angular/input';
import { DfLabel } from '@design-factory/angular/form-field';

const STATES = [
  'Alabama',
  'Alaska',
  'American Samoa',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'District Of Columbia',
  'Federated States Of Micronesia',
  'Florida',
  'Georgia',
  'Guam',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Marshall Islands',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Northern Mariana Islands',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Palau',
  'Pennsylvania',
  'Puerto Rico',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virgin Islands',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming'
];

@Component({
  selector: 'df-demo-typeahead-deprecated-config',
  templateUrl: './typeahead-config.html',
  styles: [
    \`
      .df-input {
        width: 300px;
      }
    \`
  ],
  providers: [NgbTypeaheadConfig],
  imports: [NgbTypeahead, FormsModule, DfInput, DfLabel]
})
export class DfdTypeaheadDeprecatedConfig {
  readonly model = signal('');

  constructor() {
    // customize default values of typeaheads used by this component tree
    const config = inject(NgbTypeaheadConfig);
    config.showHint = true;
  }

  readonly search = (text$: Observable<string>) =>
    text$.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map((term) =>
        term.length < 2 ? [] : STATES.filter((v) => v.toLowerCase().startsWith(term.toLocaleLowerCase())).splice(0, 10)
      )
    );
}
`}];this.mainImport={name:`DfdTypeaheadDeprecatedConfig`,path:`typeahead-config`,tag:`df-demo-typeahead-deprecated-config`};this.componentName=`Typeahead`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-typeahead-deprecated-config-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,on,1,0,`ng-template`,null,0,JN),lS(2,rn,2,4,`df-portal-common-demo-compact`,1)(3,sn,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[_e,j,L$1,en$1],encapsulation:2})}};var ln=[`ATL - Atlanta GA, US`,`PEK - Beijing, CN`,`LHR - London, GB`,`ORD - Chicago IL, US`,`HND - Tokyo, JP`,`LAX - Los Angeles CA, US`,`CDG - Paris, FR`,`DFW - Dallas/fort Worth TX, US`,`FRA - Frankfurt, DE`,`HKG - Hong Kong, HK`,`DEN - Denver CO, US`,`DXB - Dubai, AE`,`CGK - Jakarta, ID`,`AMS - Amsterdam, NL`,`MAD - Madrid, ES`,`BKK - Bangkok, TH`,`JFK - New York NY, US`,`SIN - Singapore, SG`,`CAN - Guangzhou, CN`,`LAS - Las Vegas NV, US`,`PVG - Shanghai, CN`,`SFO - San Francisco CA, US`,`PHX - Phoenix AZ, US`,`IAH - Houston TX, US`,`CLT - Charlotte NC, US`,`MIA - Miami FL, US`,`MUC - Munich, DE`,`KUL - Kuala Lumpur, MY`,`FCO - Rome, IT`,`IST - Istanbul, TR`,`SYD - Sydney, AU`,`MCO - Orlando FL, US`,`ICN - Incheon, KR`,`DEL - New Delhi, IN`,`BCN - Barcelona, ES`,`LGW - London, GB`,`EWR - Newark NJ, US`,`YYZ - Toronto ON, CA`,`SHA - Shanghai, CN`,`MSP - Minneapolis MN, US`,`SEA - Seattle WA, US`,`DTW - Detroit MI, US`,`PHL - Philadelphia PA, US`,`BOM - Mumbai, IN`,`GRU - São Paulo, BR`,`MNL - Manila, PH`,`CTU - Chengdu, CN`,`BOS - Boston MA, US`,`SZX - Shenzhen, CN`,`MEL - Melbourne, AU`,`NRT - Tokyo, JP`,`ORY - Paris, FR`,`MEX - Mexico City, MX`,`DME - Moscow, RU`,`AYT - Antalya, TR`,`TPE - Taipei, TW`,`ZRH - Zurich, CH`,`LGA - New York NY, US`,`FLL - Fort Lauderdale FL, US`,`IAD - Washington, DC, US`,`PMI - Palma De Mallorca, ES`,`CPH - Copenhagen, DK`,`SVO - Moscow, RU`,`BWI - Baltimore MD, US`,`KMG - Kunming, CN`,`VIE - Vienna, AT`,`OSL - Oslo, NO`,`JED - Jeddah, SA`,`BNE - Brisbane, AU`,`SLC - Salt Lake City UT, US`,`DUS - Düsseldorf, DE`,`BOG - Bogota, CO`,`MXP - Milan, IT`,`JNB - Johannesburg, ZA`,`ARN - Stockholm, SE`,`MAN - Manchester, GB`,`MDW - Chicago IL, US`,`DCA - Washington DC, US`,`BRU - Brussels, BE`,`DUB - Dublin, IE`,`GMP - Seoul, KR`,`DOH - Doha, QA`,`STN - London, GB`,`HGH - Hangzhou, CN`,`CJU - Jeju, KR`,`YVR - Vancouver BC, CA`,`TXL - Berlin, DE`,`SAN - San Diego CA, US`,`TPA - Tampa FL, US`,`CGH - São Paulo, BR`,`BSB - Brasilia, BR`,`CTS - Sapporo, JP`,`XMN - Xiamen, CN`,`RUH - Riyadh, SA`,`FUK - Fukuoka, JP`,`GIG -  Rio De Janeiro, BR`,`HEL - Helsinki, FI`,`LIS - Lisbon, PT`,`ATH - Athens, GR`,`AKL - Auckland, NZ`];var Ie=class n{constructor(){this.model=it(``);this.modellarge=it(``);this.modelsmall=it(``);this.search=r=>r.pipe(ED(200),Yf(),Ye(e=>e.length<2?[]:ln.filter(t=>t.toLowerCase().includes(e.toLowerCase())).slice(0,10)))}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-typeahead-deprecated-sizes`]],decls:13,vars:6,consts:[[1,`d-flex`,`flex-column`,`gap-5`],[`size`,`sm`],[`dfInput`,``,`name`,`typeahead-small`,3,`ngModelChange`,`ngModel`,`ngbTypeahead`],[`dfInput`,``,`name`,`typeahead-normal`,3,`ngModelChange`,`ngModel`,`ngbTypeahead`],[`size`,`lg`],[`dfInput`,``,`name`,`typeahead-large`,3,`ngModelChange`,`ngModel`,`ngbTypeahead`]],template:function(e,t){e&1&&($s(0,`form`,0)(1,`df-form-field`,1)(2,`df-label`),wN(3,`Small: Search for an airport ('Atlanta' for example):`),bd(),$s(4,`input`,2),p_(),wE(`ngModelChange`,function(d){return _N(t.modelsmall,d)||(t.modelsmall=d),d}),bd()(),$s(5,`df-form-field`)(6,`df-label`),wN(7,`Normal: Search for an airport ('Atlanta' for example):`),bd(),$s(8,`input`,3),p_(),wE(`ngModelChange`,function(d){return _N(t.model,d)||(t.model=d),d}),bd()(),$s(9,`df-form-field`,4)(10,`df-label`),wN(11,`Large: Search for an airport ('Atlanta' for example):`),bd(),$s(12,`input`,5),p_(),wE(`ngModelChange`,function(d){return _N(t.modellarge,d)||(t.modellarge=d),d}),bd()()()),e&2&&(ib(4),TE(`ngModel`,t.modelsmall),Sv(`ngbTypeahead`,t.search),h_(),ib(4),TE(`ngModel`,t.model),Sv(`ngbTypeahead`,t.search),h_(),ib(4),TE(`ngModel`,t.modellarge),Sv(`ngbTypeahead`,t.search),h_())},dependencies:[L,sr$1,nr,et,Jn,er,fn,ln$2,g,M,W],styles:[`.df-input[_ngcontent-%COMP%]{width:300px}`]})}};function pn(n,r){n&1&&Nv(0,`df-demo-typeahead-deprecated-sizes`)}function mn(n,r){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function dn(n,r){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var ve=class n{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`typeahead-sizes.html`,code:`<form class="d-flex flex-column gap-5">
  <df-form-field size="sm">
    <df-label>Small: Search for an airport ('Atlanta' for example):</df-label>
    <input dfInput name="typeahead-small" [(ngModel)]="modelsmall" [ngbTypeahead]="search" />
  </df-form-field>
  <df-form-field>
    <df-label>Normal: Search for an airport ('Atlanta' for example):</df-label>
    <input dfInput name="typeahead-normal" [(ngModel)]="model" [ngbTypeahead]="search" />
  </df-form-field>
  <df-form-field size="lg">
    <df-label>Large: Search for an airport ('Atlanta' for example):</df-label>
    <input dfInput name="typeahead-large" [(ngModel)]="modellarge" [ngbTypeahead]="search" />
  </df-form-field>
</form>
`},{name:`typeahead-sizes.ts`,code:`import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbTypeahead } from '@ng-bootstrap/ng-bootstrap/typeahead';
import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

const AIRPORTS = [
  'ATL - Atlanta GA, US',
  'PEK - Beijing, CN',
  'LHR - London, GB',
  'ORD - Chicago IL, US',
  'HND - Tokyo, JP',
  'LAX - Los Angeles CA, US',
  'CDG - Paris, FR',
  'DFW - Dallas/fort Worth TX, US',
  'FRA - Frankfurt, DE',
  'HKG - Hong Kong, HK',
  'DEN - Denver CO, US',
  'DXB - Dubai, AE',
  'CGK - Jakarta, ID',
  'AMS - Amsterdam, NL',
  'MAD - Madrid, ES',
  'BKK - Bangkok, TH',
  'JFK - New York NY, US',
  'SIN - Singapore, SG',
  'CAN - Guangzhou, CN',
  'LAS - Las Vegas NV, US',
  'PVG - Shanghai, CN',
  'SFO - San Francisco CA, US',
  'PHX - Phoenix AZ, US',
  'IAH - Houston TX, US',
  'CLT - Charlotte NC, US',
  'MIA - Miami FL, US',
  'MUC - Munich, DE',
  'KUL - Kuala Lumpur, MY',
  'FCO - Rome, IT',
  'IST - Istanbul, TR',
  'SYD - Sydney, AU',
  'MCO - Orlando FL, US',
  'ICN - Incheon, KR',
  'DEL - New Delhi, IN',
  'BCN - Barcelona, ES',
  'LGW - London, GB',
  'EWR - Newark NJ, US',
  'YYZ - Toronto ON, CA',
  'SHA - Shanghai, CN',
  'MSP - Minneapolis MN, US',
  'SEA - Seattle WA, US',
  'DTW - Detroit MI, US',
  'PHL - Philadelphia PA, US',
  'BOM - Mumbai, IN',
  'GRU - S\xE3o Paulo, BR',
  'MNL - Manila, PH',
  'CTU - Chengdu, CN',
  'BOS - Boston MA, US',
  'SZX - Shenzhen, CN',
  'MEL - Melbourne, AU',
  'NRT - Tokyo, JP',
  'ORY - Paris, FR',
  'MEX - Mexico City, MX',
  'DME - Moscow, RU',
  'AYT - Antalya, TR',
  'TPE - Taipei, TW',
  'ZRH - Zurich, CH',
  'LGA - New York NY, US',
  'FLL - Fort Lauderdale FL, US',
  'IAD - Washington, DC, US',
  'PMI - Palma De Mallorca, ES',
  'CPH - Copenhagen, DK',
  'SVO - Moscow, RU',
  'BWI - Baltimore MD, US',
  'KMG - Kunming, CN',
  'VIE - Vienna, AT',
  'OSL - Oslo, NO',
  'JED - Jeddah, SA',
  'BNE - Brisbane, AU',
  'SLC - Salt Lake City UT, US',
  'DUS - D\xFCsseldorf, DE',
  'BOG - Bogota, CO',
  'MXP - Milan, IT',
  'JNB - Johannesburg, ZA',
  'ARN - Stockholm, SE',
  'MAN - Manchester, GB',
  'MDW - Chicago IL, US',
  'DCA - Washington DC, US',
  'BRU - Brussels, BE',
  'DUB - Dublin, IE',
  'GMP - Seoul, KR',
  'DOH - Doha, QA',
  'STN - London, GB',
  'HGH - Hangzhou, CN',
  'CJU - Jeju, KR',
  'YVR - Vancouver BC, CA',
  'TXL - Berlin, DE',
  'SAN - San Diego CA, US',
  'TPA - Tampa FL, US',
  'CGH - S\xE3o Paulo, BR',
  'BSB - Brasilia, BR',
  'CTS - Sapporo, JP',
  'XMN - Xiamen, CN',
  'RUH - Riyadh, SA',
  'FUK - Fukuoka, JP',
  'GIG -  Rio De Janeiro, BR',
  'HEL - Helsinki, FI',
  'LIS - Lisbon, PT',
  'ATH - Athens, GR',
  'AKL - Auckland, NZ'
];
@Component({
  selector: 'df-demo-typeahead-deprecated-sizes',
  templateUrl: './typeahead-sizes.html',
  styles: [
    \`
      .df-input {
        width: 300px;
      }
    \`
  ],
  imports: [NgbTypeahead, FormsModule, DfFormField, DfLabel, DfInput]
})
export class DfdTypeaheadDeprecatedSizes {
  readonly model = signal('');
  readonly modellarge = signal('');
  readonly modelsmall = signal('');

  readonly search = (text$: Observable<string>) => {
    return text$.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map((term) =>
        term.length < 2 ? [] : AIRPORTS.filter((v) => v.toLowerCase().includes(term.toLowerCase())).slice(0, 10)
      )
    );
  };
}
`}];this.mainImport={name:`DfdTypeaheadDeprecatedSizes`,path:`typeahead-sizes`,tag:`df-demo-typeahead-deprecated-sizes`};this.componentName=`Typeahead`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-typeahead-deprecated-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,pn,1,0,`ng-template`,null,0,JN),lS(2,mn,2,4,`df-portal-common-demo-compact`,1)(3,dn,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[Ie,j,L$1,en$1],encapsulation:2})}};var Be=class n{static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`md-route-components-typeahead-deprecated-examples`]],decls:68,vars:0,consts:[[`routerLink`,`/components/tag`]],template:function(e,t){e&1&&(Nv(0,`df-demo-typeahead-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Show the user that `),$s(8,`strong`),wN(9,`content is loading`),bd(),wN(10,` in the list if necessary.`),bd(),wN(11,`
`),$s(12,`li`),wN(13,`Show in the autocomplete list the `),$s(14,`strong`),wN(15,`history of a user typing`),bd(),wN(16,` for an input field (option not yet available).`),bd(),wN(17,`
`),$s(18,`li`),wN(19,`For `),$s(20,`strong`),wN(21,`more than 15 items`),bd(),wN(22,` in the list, use the autocomplete feature.`),bd(),wN(23,`
`),$s(24,`li`),wN(25,`Use available `),$s(26,`strong`),wN(27,`autocomplete patterns`),bd(),wN(28,` when needed (for example: Google Maps API).`),bd(),wN(29,`
`),$s(30,`li`),wN(31,`Sort the list in a `),$s(32,`strong`),wN(33,`logical order`),bd(),wN(34,` (for example: the most selected option at the top).`),bd(),wN(35,`
`),$s(36,`li`)(37,`strong`),wN(38,`Label the text box`),bd(),wN(39,` to match the user’s expectations of what field will be searched against.`),bd(),wN(40,`
`),$s(41,`li`),wN(42,`For `),$s(43,`strong`),wN(44,`autocomplete with badges only`),bd(),wN(45,`, use only `),$s(46,`a`,0),wN(47,`Tag`),bd(),wN(48,`.`),bd(),wN(49,`
`),bd(),wN(50,`
`),bd(),wN(51,`
`),$s(52,`df-md-donts`)(53,`ul`),wN(54,`
`),$s(55,`li`)(56,`strong`),wN(57,`Don't use an autocomplete field`),bd(),wN(58,` without making sure the content will be available to populate the list.`),bd(),wN(59,`
`),bd(),wN(60,`
`),bd(),wN(61,`
`),bd(),Nv(62,`df-demo-typeahead-deprecated-focus-wrapped`)(63,`df-demo-typeahead-deprecated-http-wrapped`)(64,`df-demo-typeahead-deprecated-format-wrapped`)(65,`df-demo-typeahead-deprecated-template-wrapped`)(66,`df-demo-typeahead-deprecated-config-wrapped`)(67,`df-demo-typeahead-deprecated-sizes-wrapped`))},dependencies:[ge,c,_,Lt$1,h,Ce,De,Se,Me,we,ve],encapsulation:2})}};export{Be as default};