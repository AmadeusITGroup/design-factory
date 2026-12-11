import{t as i}from"./chunk-D1FeWmuK.js";import{n as j,t as L}from"./chunk-CgQpYPvy.js";import{r as h,t as _}from"./chunk-D2KhwLYk.js";import{t as c}from"./chunk-CBBob1H3.js";import"./chunk-B_nwdTiF.js";import"./chunk-B1717pHL.js";import{$a as Sv,$s as wN,At as hn,Ca as Lo,Ci as Ji$1,Co as Yf,Ct as ar,Dt as et$1,Ea as Mv,Et as er,Fa as Od,Ft as nn,Go as ce,Hi as AD,Ho as bd,Hs as sp,Ia as Ov,It as nr,Ki as BN,Lt as on,Ma as Nv,Ms as pS,Mt as k,No as Zv,Ns as p_,Oi as en,Oo as ZS,Pa as OD,Pi as pn,Po as _N,Pt as mn,Qa as Sp,Qs as wE,Ri as $$,Ro as aE,Rt as or,Sa as LN,Ti as Xt,Ua as Qo,Uo as cE,Vi as $s,Vs as sM,Wi as AT,Wo as cM,Xo as eE,Xs as vm,Yi as ED,Yo as dS,Ys as uv,_s as k$,_t as Mn,as as gt$1,ba as Kw,bo as YS,bt as Vn,ca as I,cs as hT,di as Lt$1,ea as Fe$1,fs as ib,go as Xv,gt as Jn,ja as Np,js as pN,lo as VN,ls as h_,ma as JS,mt as Ce,no as TS,ns as gS,pa as JN,po as WS,qo as dM,ss as hS,ta as Fi$1,to as TE,ts as fv,wi as Qt,wo as Yn,wt as b,xs as lS,xt as X$1,zs as ql}from"./main-ICBTC4J6.js";import"./chunk-BD6xlsd3.js";var re=class{constructor(){this.floor=0;this.step=1;this.pushRange=!1;this.bindIndexForStepsArray=!1;this.draggableRange=!1;this.draggableRangeOnly=!1;this.showSelectionBar=!1;this.showSelectionBarEnd=!1;this.showOuterSelectionBars=!1;this.hidePointerLabels=!1;this.hideLimitLabels=!1;this.autoHideLimitLabels=!0;this.readOnly=!1;this.disabled=!1;this.showTicks=!1;this.showTicksValues=!1;this.vertical=!1;this.keyboardSupport=!0;this.scale=1;this.rotate=0;this.enforceStep=!0;this.enforceRange=!0;this.enforceStepsArray=!0;this.noSwitching=!1;this.onlyBindHandles=!1;this.rightToLeft=!1;this.reversedControls=!1;this.boundPointerLabels=!0;this.logScale=!1;this.precisionLimit=12;this.ariaLabel=`ngx-slider`;this.ariaLabelHigh=`ngx-slider-max`;this.animate=!0;this.animateOnMove=!1}};var Se=class{};var s=class{static isNullOrUndefined(e){return e==null}static areArraysEqual(e,i){if(e.length!==i.length)return!1;for(let t=0;t<e.length;++t)if(e[t]!==i[t])return!1;return!0}static linearValueToPosition(e,i,t){let n=t-i;return(e-i)/n}static logValueToPosition(e,i,t){e=Math.log(e),i=Math.log(i),t=Math.log(t);let n=t-i;return(e-i)/n}static linearPositionToValue(e,i,t){return e*(t-i)+i}static logPositionToValue(e,i,t){i=Math.log(i),t=Math.log(t);let n=e*(t-i)+i;return Math.exp(n)}static findStepIndex(e,i){let t=i.map(a=>Math.abs(e-a.value)),n=0;for(let a=0;a<i.length;a++)t[a]!==t[n]&&t[a]<t[n]&&(n=a);return n}};var X=class{static isTouchEvent(e){return window.TouchEvent!==void 0?e instanceof TouchEvent:e.touches!==void 0}static isResizeObserverAvailable(){return typeof window>`u`?!1:window.ResizeObserver!==void 0}};var E=class{static roundToPrecisionLimit(e,i){return+e.toPrecision(i)}static isModuloWithinPrecisionLimit(e,i,t){let n=Math.pow(10,-t);return Math.abs(e%i)<=n||Math.abs(Math.abs(e%i)-i)<=n}static clampToRange(e,i,t){return Math.min(Math.max(e,i),t)}};var ye=class{};var Ve=typeof window<`u`?window:{screen:{},navigator:{}};var Pi=!1;var ki={get passive(){return Pi=!0}};var _i=()=>{};Ve.addEventListener&&Ve.addEventListener(`p`,_i,ki);Ve.removeEventListener&&Ve.removeEventListener(`p`,_i,!1);var ei=Pi;var fe=class{constructor(e){this.renderer=e}attachPassiveEventListener(e,i,t,n){if(ei!==!0)return this.attachEventListener(e,i,t,n);let a=new ye;a.eventName=i,a.events=new ce;let p=h=>{a.events?.next(h)};return e.addEventListener(i,p,{passive:!0,capture:!1}),a.teardownCallback=()=>{e.removeEventListener(i,p,{passive:!0,capture:!1})},a.eventsSubscription=a.events.pipe(s.isNullOrUndefined(n)?AD(()=>{}):OD(n,void 0,{leading:!0,trailing:!0})).subscribe(h=>{t(h)}),a}detachEventListener(e){s.isNullOrUndefined(e.eventsSubscription)||e.eventsSubscription?.unsubscribe(),s.isNullOrUndefined(e.events)||e.events?.complete(),s.isNullOrUndefined(e.teardownCallback)||e.teardownCallback?.()}attachEventListener(e,i,t,n){let a=new ye;a.eventName=i,a.events=new ce;let p=h=>{a.events?.next(h)};return a.teardownCallback=this.renderer.listen(e,i,p),a.eventsSubscription=a.events.pipe(s.isNullOrUndefined(n)?AD(()=>{}):OD(n,void 0,{leading:!0,trailing:!0})).subscribe(h=>{t(h)}),a}};var G=class o{constructor(e,i,t){this.elemRef=e;this.renderer=i;this.changeDetectionRef=t;this._position=0;this._dimension=0;this._alwaysHide=!1;this._vertical=!1;this._scale=1;this._rotate=0;this.opacity=1;this.visibility=`visible`;this.left=``;this.bottom=``;this.height=``;this.width=``;this.transform=``;this.eventListeners=[];this.platformId=I(hT);this.eventListenerHelper=new fe(this.renderer)}get position(){return this._position}get dimension(){return this._dimension}get alwaysHide(){return this._alwaysHide}get vertical(){return this._vertical}get scale(){return this._scale}get rotate(){return this._rotate}setAlwaysHide(e){this._alwaysHide=e,e?this.visibility=`hidden`:this.visibility=`visible`}hide(){this.opacity=0}show(){this.alwaysHide||(this.opacity=1)}isVisible(){return this.alwaysHide?!1:this.opacity!==0}setVertical(e){this._vertical=e,this._vertical?(this.left=``,this.width=``):(this.bottom=``,this.height=``)}setScale(e){this._scale=e}setRotate(e){this._rotate=e,this.transform=`rotate(`+e+`deg)`}getRotate(){return this._rotate}setPosition(e){this._position!==e&&!this.isRefDestroyed()&&this.changeDetectionRef.markForCheck(),this._position=e,this._vertical?this.bottom=Math.round(e)+`px`:this.left=Math.round(e)+`px`}calculateDimension(){let e=this.getBoundingClientRect();this.vertical?this._dimension=(e.bottom-e.top)*this.scale:this._dimension=(e.right-e.left)*this.scale}setDimension(e){this._dimension!==e&&!this.isRefDestroyed()&&this.changeDetectionRef.markForCheck(),this._dimension=e,this._vertical?this.height=Math.round(e)+`px`:this.width=Math.round(e)+`px`}getBoundingClientRect(){return Ji$1(this.platformId)?{bottom:50,top:0,left:0,right:50}:this.elemRef.nativeElement.getBoundingClientRect()}on(e,i,t){let n=this.eventListenerHelper.attachEventListener(this.elemRef.nativeElement,e,i,t);this.eventListeners.push(n)}onPassive(e,i,t){let n=this.eventListenerHelper.attachPassiveEventListener(this.elemRef.nativeElement,e,i,t);this.eventListeners.push(n)}off(e){let i,t;s.isNullOrUndefined(e)?(i=[],t=this.eventListeners):(i=this.eventListeners.filter(n=>n.eventName!==e),t=this.eventListeners.filter(n=>n.eventName===e));for(let n of t)this.eventListenerHelper.detachEventListener(n);this.eventListeners=i}isRefDestroyed(){return s.isNullOrUndefined(this.changeDetectionRef)||this.changeDetectionRef.destroyed}static{this.ɵfac=function(i){return new(i||o)(Qo(Lo),Qo(ql),Qo($$))}}static{this.ɵdir=dM({type:o,selectors:[[``,`ngxSliderElement`,``]],hostVars:14,hostBindings:function(i,t){i&2&&aE(`opacity`,t.opacity)(`visibility`,t.visibility)(`left`,t.left)(`bottom`,t.bottom)(`height`,t.height)(`width`,t.width)(`transform`,t.transform)}})}};var ve=class o extends G{constructor(i,t,n){super(i,t,n);this.active=!1;this.role=``;this.tabindex=``;this.ariaOrientation=``;this.ariaLabel=``;this.ariaLabelledBy=``;this.ariaValueNow=``;this.ariaValueText=``;this.ariaValueMin=``;this.ariaValueMax=``}focus(){this.elemRef.nativeElement.focus()}static{this.ɵfac=function(t){return new(t||o)(Qo(Lo),Qo(ql),Qo($$))}}static{this.ɵdir=dM({type:o,selectors:[[``,`ngxSliderHandle`,``]],hostVars:11,hostBindings:function(t,n){t&2&&(Mv(`role`,n.role)(`tabindex`,n.tabindex)(`aria-orientation`,n.ariaOrientation)(`aria-label`,n.ariaLabel)(`aria-labelledby`,n.ariaLabelledBy)(`aria-valuenow`,n.ariaValueNow)(`aria-valuetext`,n.ariaValueText)(`aria-valuemin`,n.ariaValueMin)(`aria-valuemax`,n.ariaValueMax),cE(`ngx-slider-active`,n.active))},features:[uv]})}};var J=class o extends G{get value(){return this._value||``}constructor(e,i,t){super(e,i,t)}setValue(e){let i=!1;!this.alwaysHide&&(s.isNullOrUndefined(this.value)||this.value.length!==e.length||this.value.length>0&&this.dimension===0)&&(i=!0),this._value=e,this.elemRef.nativeElement.innerHTML=e,i&&this.calculateDimension()}static{this.ɵfac=function(i){return new(i||o)(Qo(Lo),Qo(ql),Qo($$))}}static{this.ɵdir=dM({type:o,selectors:[[``,`ngxSliderLabel`,``]],features:[uv]})}};var Ri=(o,e,i)=>({tooltip:o,placement:e,content:i});function Bi(o,e){}function Fi(o,e){o&1&&fv(0,Bi,0,0,`ng-template`)}function Ai(o,e){if(o&1&&fv(0,Fi,1,0,null,1),o&2){let i=WS();Sv(`ngTemplateOutlet`,i.template)(`ngTemplateOutletContext`,BN(2,Ri,i.tooltip,i.placement,i.content))}}function zi(o,e){if(o&1&&($s(0,`div`,0),wN(1),bd()),o&2){let i=WS();Mv(`title`,i.tooltip)(`data-tooltip-placement`,i.placement),ib(),Od(` `,i.content,` `)}}var He=class o{static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`ngx-slider-tooltip-wrapper`]],inputs:{template:`template`,tooltip:`tooltip`,placement:`placement`,content:`content`},decls:2,vars:1,consts:[[1,`ngx-slider-inner-tooltip`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(i,t){i&1&&lS(0,Ai,1,6)(1,zi,2,3,`div`,0),i&2&&dS(t.template?0:1)},dependencies:[en],styles:[`.ngx-slider-inner-tooltip[_ngcontent-%COMP%]{height:100%}`]})}};var ji=[`tooltipTemplate`];var Gi=[`leftOuterSelectionBar`];var Wi=[`rightOuterSelectionBar`];var Qi=[`fullBar`];var qi=[`selectionBar`];var Ki=[`minHandle`];var Xi=[`maxHandle`];var Zi=[`floorLabel`];var Yi=[`ceilLabel`];var Ji=[`minHandleLabel`];var $i=[`maxHandleLabel`];var et=[`combinedLabel`];var it=[`ticksElement`];var tt=o=>({"ngx-slider-selected":o});function nt(o,e){if(o&1&&Nv(0,`ngx-slider-tooltip-wrapper`,28),o&2){let i=WS().$implicit,t=WS();Sv(`template`,t.tooltipTemplate)(`tooltip`,i.valueTooltip)(`placement`,i.valueTooltipPlacement)(`content`,i.value)}}function ot(o,e){if(o&1&&Nv(0,`span`,29),o&2){let i=WS().$implicit;Sv(`innerHTML`,i.legend,vm)}}function lt(o,e){if(o&1&&($s(0,`span`,26),Nv(1,`ngx-slider-tooltip-wrapper`,27),lS(2,nt,1,4,`ngx-slider-tooltip-wrapper`,28),lS(3,ot,1,1,`span`,29),bd()),o&2){let i=e.$implicit,t=WS();Sv(`ngClass`,VN(7,tt,i.selected))(`ngStyle`,i.style),ib(),Sv(`template`,t.tooltipTemplate)(`tooltip`,i.tooltip)(`placement`,i.tooltipPlacement),ib(),dS(i.value!==null?2:-1),ib(),dS(i.legend!==null?3:-1)}}var ii=class{constructor(){this.selected=!1;this.style={}}};var Ne=class{constructor(){this.active=!1;this.value=0;this.difference=0;this.position=0;this.lowLimit=0;this.highLimit=0}};var be=class{static compare(e,i){return s.isNullOrUndefined(e)&&s.isNullOrUndefined(i)||s.isNullOrUndefined(e)!==s.isNullOrUndefined(i)?!1:e.value===i.value&&e.highValue===i.highValue}};var Pe=class extends be{static compare(e,i){return s.isNullOrUndefined(e)&&s.isNullOrUndefined(i)||s.isNullOrUndefined(e)!==s.isNullOrUndefined(i)?!1:e.value===i.value&&e.highValue===i.highValue&&e.forceChange===i.forceChange}};var rt={provide:b,useExisting:Fi$1(()=>T),multi:!0};var T=class o{constructor(e,i,t,n){this.renderer=e;this.elementRef=i;this.changeDetectionRef=t;this.zone=n;this.class=`ngx-slider`;this.valueChange=new gt$1;this.highValueChange=new gt$1;this.options=new re;this.userChangeStart=new gt$1;this.userChange=new gt$1;this.userChangeEnd=new gt$1;this.initHasRun=!1;this.inputModelChangeSubject=new ce;this.outputModelChangeSubject=new ce;this.viewOptions=new re;this.handleHalfDimension=0;this.maxHandlePosition=0;this.firstKeyDown=!1;this.dragging=new Ne;this.sliderElementVerticalClass=!1;this.sliderElementAnimateClass=!1;this.sliderElementWithLegendClass=!1;this.sliderElementAriaLabel=`ngx-slider`;this.barStyle={};this.minPointerStyle={};this.maxPointerStyle={};this.fullBarTransparentClass=!1;this.selectionBarDraggableClass=!1;this.ticksUnderValuesClass=!1;this.intermediateTicks=!1;this.ticks=[];this.moving=!1;this.eventListenerHelper=new fe(this.renderer)}set manualRefresh(e){this.unsubscribeManualRefresh(),this.manualRefreshSubscription=e.subscribe(()=>{setTimeout(()=>this.calculateViewDimensionsAndDetectChanges())})}set triggerFocus(e){this.unsubscribeTriggerFocus(),this.triggerFocusSubscription=e.subscribe(i=>{this.focusPointer(i)})}get range(){return!s.isNullOrUndefined(this.value)&&!s.isNullOrUndefined(this.highValue)}get showTicks(){return this.viewOptions.showTicks||!1}ngOnInit(){this.viewOptions=new re,Object.assign(this.viewOptions,this.options),this.updateDisabledState(),this.updateVerticalState(),this.updateAriaLabel()}ngAfterViewInit(){this.applyOptions(),this.subscribeInputModelChangeSubject(),this.subscribeOutputModelChangeSubject(),this.renormaliseModelValues(),this.viewLowValue=this.modelValueToViewValue(this.value),this.range?this.viewHighValue=this.modelValueToViewValue(this.highValue):this.viewHighValue=void 0,this.updateVerticalState(),this.manageElementsStyle(),this.updateDisabledState(),this.calculateViewDimensions(),this.addAccessibility(),this.updateCeilLabel(),this.updateFloorLabel(),this.initHandles(),this.manageEventsBindings(),this.updateAriaLabel(),this.subscribeResizeObserver(),this.initHasRun=!0,this.isRefDestroyed()||this.changeDetectionRef.detectChanges()}ngOnChanges(e){let i=e.options;!s.isNullOrUndefined(i)&&JSON.stringify(i.previousValue)!==JSON.stringify(i.currentValue)&&this.onChangeOptions(),(!s.isNullOrUndefined(e.value)||!s.isNullOrUndefined(e.highValue))&&this.inputModelChangeSubject.next({value:this.value,highValue:this.highValue,forceChange:!1,internalChange:!1})}ngOnDestroy(){this.unbindEvents(),this.unsubscribeResizeObserver(),this.unsubscribeInputModelChangeSubject(),this.unsubscribeOutputModelChangeSubject(),this.unsubscribeManualRefresh(),this.unsubscribeTriggerFocus()}writeValue(e){e instanceof Array?(this.value=e[0],this.highValue=e[1]):this.value=e,this.inputModelChangeSubject.next({value:this.value,highValue:this.highValue,forceChange:!1,internalChange:!1})}registerOnChange(e){this.onChangeCallback=e}registerOnTouched(e){this.onTouchedCallback=e}setDisabledState(e){this.viewOptions.disabled=e,this.updateDisabledState()}setAriaLabel(e){this.viewOptions.ariaLabel=e,this.updateAriaLabel()}onResize(){this.calculateViewDimensionsAndDetectChanges()}subscribeInputModelChangeSubject(){this.inputModelChangeSubscription=this.inputModelChangeSubject.pipe(Yf(Pe.compare),Yn(e=>!e.forceChange&&!e.internalChange)).subscribe(e=>this.applyInputModelChange(e))}subscribeOutputModelChangeSubject(){this.outputModelChangeSubscription=this.outputModelChangeSubject.pipe(Yf(Pe.compare)).subscribe(e=>this.publishOutputModelChange(e))}subscribeResizeObserver(){X.isResizeObserverAvailable()&&(this.resizeObserver=new ResizeObserver(()=>this.calculateViewDimensionsAndDetectChanges()),this.resizeObserver.observe(this.elementRef.nativeElement))}unsubscribeResizeObserver(){X.isResizeObserverAvailable()&&this.resizeObserver!==null&&(this.resizeObserver?.disconnect(),this.resizeObserver=void 0)}unsubscribeOnMove(){s.isNullOrUndefined(this.onMoveEventListener)||(this.eventListenerHelper?.detachEventListener(this.onMoveEventListener),this.onMoveEventListener=void 0)}unsubscribeOnEnd(){s.isNullOrUndefined(this.onEndEventListener)||(this.eventListenerHelper?.detachEventListener(this.onEndEventListener),this.onEndEventListener=void 0)}unsubscribeInputModelChangeSubject(){s.isNullOrUndefined(this.inputModelChangeSubscription)||(this.inputModelChangeSubscription?.unsubscribe(),this.inputModelChangeSubscription=void 0)}unsubscribeOutputModelChangeSubject(){s.isNullOrUndefined(this.outputModelChangeSubscription)||(this.outputModelChangeSubscription?.unsubscribe(),this.outputModelChangeSubscription=void 0)}unsubscribeManualRefresh(){s.isNullOrUndefined(this.manualRefreshSubscription)||(this.manualRefreshSubscription.unsubscribe(),this.manualRefreshSubscription=void 0)}unsubscribeTriggerFocus(){s.isNullOrUndefined(this.triggerFocusSubscription)||(this.triggerFocusSubscription.unsubscribe(),this.triggerFocusSubscription=null)}getPointerElement(e){if(e===0)return this.minHandleElement;if(e===1)return this.maxHandleElement}getCurrentTrackingValue(){if(this.currentTrackingPointer===0)return this.viewLowValue;if(this.currentTrackingPointer===1)return this.viewHighValue}modelValueToViewValue(e){return s.isNullOrUndefined(e)?NaN:!s.isNullOrUndefined(this.viewOptions.stepsArray)&&!this.viewOptions.bindIndexForStepsArray?s.findStepIndex(+e,this.viewOptions.stepsArray):+e}viewValueToModelValue(e){return!s.isNullOrUndefined(this.viewOptions.stepsArray)&&!this.viewOptions.bindIndexForStepsArray?this.getStepValue(e):e}getStepValue(e){let i=this.viewOptions.stepsArray[e];return s.isNullOrUndefined(i)?NaN:i.value}applyViewChange(){this.value=this.viewValueToModelValue(this.viewLowValue),this.range&&(this.highValue=this.viewValueToModelValue(this.viewHighValue)),this.outputModelChangeSubject.next({value:this.value,highValue:this.highValue,userEventInitiated:!0,forceChange:!1}),this.inputModelChangeSubject.next({value:this.value,highValue:this.highValue,forceChange:!1,internalChange:!0})}applyInputModelChange(e){let i=this.normaliseModelValues(e),t=!be.compare(e,i);t&&(this.value=i.value,this.highValue=i.highValue),this.viewLowValue=this.modelValueToViewValue(i.value),this.range?this.viewHighValue=this.modelValueToViewValue(i.highValue):this.viewHighValue=void 0,this.updateLowHandle(this.valueToPosition(this.viewLowValue)),this.range&&this.updateHighHandle(this.valueToPosition(this.viewHighValue)),this.updateSelectionBar(),this.updateTicksScale(),this.updateAriaAttributes(),this.range&&this.updateCombinedLabel(),this.outputModelChangeSubject.next({value:i.value,highValue:i.highValue,forceChange:t,userEventInitiated:!1})}publishOutputModelChange(e){let i=()=>{this.valueChange.emit(e.value),this.range&&this.highValueChange.emit(e.highValue),s.isNullOrUndefined(this.onChangeCallback)||(this.range?this.onChangeCallback([e.value,e.highValue]):this.onChangeCallback(e.value)),s.isNullOrUndefined(this.onTouchedCallback)||(this.range?this.onTouchedCallback([e.value,e.highValue]):this.onTouchedCallback(e.value))};e.userEventInitiated?(i(),this.userChange.emit(this.getChangeContext())):setTimeout(()=>{i()})}normaliseModelValues(e){let i=new be;if(i.value=e.value,i.highValue=e.highValue,!s.isNullOrUndefined(this.viewOptions.stepsArray)){if(this.viewOptions.enforceStepsArray){let t=s.findStepIndex(i.value,this.viewOptions.stepsArray);if(i.value=this.viewOptions.stepsArray[t].value,this.range){let n=s.findStepIndex(i.highValue,this.viewOptions.stepsArray);i.highValue=this.viewOptions.stepsArray[n].value}}return i}if(this.viewOptions.enforceStep&&(i.value=this.roundStep(i.value),this.range&&(i.highValue=this.roundStep(i.highValue))),this.viewOptions.enforceRange&&(i.value=E.clampToRange(i.value,this.viewOptions.floor,this.viewOptions.ceil),this.range&&(i.highValue=E.clampToRange(i.highValue,this.viewOptions.floor,this.viewOptions.ceil)),this.range&&e.value>e.highValue))if(this.viewOptions.noSwitching)i.value=i.highValue;else{let t=e.value;i.value=e.highValue,i.highValue=t}return i}renormaliseModelValues(){let e={value:this.value,highValue:this.highValue},i=this.normaliseModelValues(e);be.compare(i,e)||(this.value=i.value,this.highValue=i.highValue,this.outputModelChangeSubject.next({value:this.value,highValue:this.highValue,forceChange:!0,userEventInitiated:!1}))}onChangeOptions(){if(!this.initHasRun)return;let e=this.getOptionsInfluencingEventBindings(this.viewOptions);this.applyOptions();let i=this.getOptionsInfluencingEventBindings(this.viewOptions),t=!s.areArraysEqual(e,i);this.renormaliseModelValues(),this.viewLowValue=this.modelValueToViewValue(this.value),this.range?this.viewHighValue=this.modelValueToViewValue(this.highValue):this.viewHighValue=void 0,this.resetSlider(t)}applyOptions(){if(this.viewOptions=new re,Object.assign(this.viewOptions,this.options),this.viewOptions.draggableRange=this.range&&this.viewOptions.draggableRange,this.viewOptions.draggableRangeOnly=this.range&&this.viewOptions.draggableRangeOnly,this.viewOptions.draggableRangeOnly&&(this.viewOptions.draggableRange=!0),this.viewOptions.showTicks=this.viewOptions.showTicks||this.viewOptions.showTicksValues||!s.isNullOrUndefined(this.viewOptions.ticksArray),this.viewOptions.showTicks&&(!s.isNullOrUndefined(this.viewOptions.tickStep)||!s.isNullOrUndefined(this.viewOptions.ticksArray))&&(this.intermediateTicks=!0),this.viewOptions.showSelectionBar=this.viewOptions.showSelectionBar||this.viewOptions.showSelectionBarEnd||!s.isNullOrUndefined(this.viewOptions.showSelectionBarFromValue),s.isNullOrUndefined(this.viewOptions.stepsArray)?this.applyFloorCeilOptions():this.applyStepsArrayOptions(),s.isNullOrUndefined(this.viewOptions.combineLabels)&&(this.viewOptions.combineLabels=(e,i)=>e+` - `+i),this.viewOptions.logScale&&this.viewOptions.floor===0)throw Error(`Can't use floor=0 with logarithmic scale`)}applyStepsArrayOptions(){this.viewOptions.floor=0,this.viewOptions.ceil=this.viewOptions.stepsArray.length-1,this.viewOptions.step=1,s.isNullOrUndefined(this.viewOptions.translate)&&(this.viewOptions.translate=e=>this.viewOptions.bindIndexForStepsArray?String(this.getStepValue(e)):String(e))}applyFloorCeilOptions(){if(s.isNullOrUndefined(this.viewOptions.step)?this.viewOptions.step=1:(this.viewOptions.step=+this.viewOptions.step,this.viewOptions.step<=0&&(this.viewOptions.step=1)),s.isNullOrUndefined(this.viewOptions.ceil)||s.isNullOrUndefined(this.viewOptions.floor))throw Error(`floor and ceil options must be supplied`);this.viewOptions.ceil=+this.viewOptions.ceil,this.viewOptions.floor=+this.viewOptions.floor,s.isNullOrUndefined(this.viewOptions.translate)&&(this.viewOptions.translate=e=>String(e))}resetSlider(e=!0){this.manageElementsStyle(),this.addAccessibility(),this.updateCeilLabel(),this.updateFloorLabel(),e&&(this.unbindEvents(),this.manageEventsBindings()),this.updateDisabledState(),this.updateAriaLabel(),this.calculateViewDimensions(),this.refocusPointerIfNeeded()}focusPointer(e){e!==0&&e!==1&&(e=0),e===0?this.minHandleElement?.focus():this.range&&e===1&&this.maxHandleElement?.focus()}refocusPointerIfNeeded(){s.isNullOrUndefined(this.currentFocusPointer)||(this.onPointerFocus(this.currentFocusPointer),this.getPointerElement(this.currentFocusPointer)?.focus())}manageElementsStyle(){this.updateScale(),this.floorLabelElement?.setAlwaysHide(this.viewOptions.showTicksValues||this.viewOptions.hideLimitLabels),this.ceilLabelElement?.setAlwaysHide(this.viewOptions.showTicksValues||this.viewOptions.hideLimitLabels);let e=this.viewOptions.showTicksValues&&!this.intermediateTicks;this.minHandleLabelElement?.setAlwaysHide(e||this.viewOptions.hidePointerLabels),this.maxHandleLabelElement?.setAlwaysHide(e||!this.range||this.viewOptions.hidePointerLabels),this.combinedLabelElement?.setAlwaysHide(e||!this.range||this.viewOptions.hidePointerLabels),this.selectionBarElement?.setAlwaysHide(!this.range&&!this.viewOptions.showSelectionBar),this.leftOuterSelectionBarElement?.setAlwaysHide(!this.range||!this.viewOptions.showOuterSelectionBars),this.rightOuterSelectionBarElement?.setAlwaysHide(!this.range||!this.viewOptions.showOuterSelectionBars),this.fullBarTransparentClass=this.range&&this.viewOptions.showOuterSelectionBars,this.selectionBarDraggableClass=this.viewOptions.draggableRange&&!this.viewOptions.onlyBindHandles,this.ticksUnderValuesClass=this.intermediateTicks&&this.options.showTicksValues,this.sliderElementVerticalClass!==this.viewOptions.vertical&&(this.updateVerticalState(),setTimeout(()=>{this.resetSlider()})),this.sliderElementAnimateClass!==this.viewOptions.animate&&setTimeout(()=>{this.sliderElementAnimateClass=this.viewOptions.animate}),this.updateRotate()}manageEventsBindings(){this.viewOptions.disabled||this.viewOptions.readOnly?this.unbindEvents():this.bindEvents()}updateDisabledState(){this.sliderElementDisabledAttr=this.viewOptions.disabled?`disabled`:void 0}updateAriaLabel(){this.sliderElementAriaLabel=this.viewOptions.ariaLabel||`nxg-slider`}updateVerticalState(){this.sliderElementVerticalClass=this.viewOptions.vertical;for(let e of this.getAllSliderElements())s.isNullOrUndefined(e)||e.setVertical(this.viewOptions.vertical)}updateScale(){for(let e of this.getAllSliderElements())e.setScale(this.viewOptions.scale)}updateRotate(){for(let e of this.getAllSliderElements())e.setRotate(this.viewOptions.rotate)}getAllSliderElements(){return[this.leftOuterSelectionBarElement,this.rightOuterSelectionBarElement,this.fullBarElement,this.selectionBarElement,this.minHandleElement,this.maxHandleElement,this.floorLabelElement,this.ceilLabelElement,this.minHandleLabelElement,this.maxHandleLabelElement,this.combinedLabelElement,this.ticksElement]}initHandles(){this.updateLowHandle(this.valueToPosition(this.viewLowValue)),this.range&&this.updateHighHandle(this.valueToPosition(this.viewHighValue)),this.updateSelectionBar(),this.range&&this.updateCombinedLabel(),this.updateTicksScale()}addAccessibility(){this.updateAriaAttributes(),this.minHandleElement.role=`slider`,this.viewOptions.keyboardSupport&&!(this.viewOptions.readOnly||this.viewOptions.disabled)?this.minHandleElement.tabindex=`0`:this.minHandleElement.tabindex=``,this.minHandleElement.ariaOrientation=this.viewOptions.vertical||this.viewOptions.rotate!==0?`vertical`:`horizontal`,s.isNullOrUndefined(this.viewOptions.ariaLabel)?s.isNullOrUndefined(this.viewOptions.ariaLabelledBy)||(this.minHandleElement.ariaLabelledBy=this.viewOptions.ariaLabelledBy):this.minHandleElement.ariaLabel=this.viewOptions.ariaLabel,this.range&&(this.maxHandleElement.role=`slider`,this.viewOptions.keyboardSupport&&!(this.viewOptions.readOnly||this.viewOptions.disabled)?this.maxHandleElement.tabindex=`0`:this.maxHandleElement.tabindex=``,this.maxHandleElement.ariaOrientation=this.viewOptions.vertical||this.viewOptions.rotate!==0?`vertical`:`horizontal`,s.isNullOrUndefined(this.viewOptions.ariaLabelHigh)?s.isNullOrUndefined(this.viewOptions.ariaLabelledByHigh)||(this.maxHandleElement.ariaLabelledBy=this.viewOptions.ariaLabelledByHigh):this.maxHandleElement.ariaLabel=this.viewOptions.ariaLabelHigh)}updateAriaAttributes(){this.minHandleElement.ariaValueNow=(+this.value).toString(),this.minHandleElement.ariaValueText=this.viewOptions.translate(+this.value,0),this.minHandleElement.ariaValueMin=this.viewOptions.floor.toString(),this.minHandleElement.ariaValueMax=this.viewOptions.ceil.toString(),this.range&&(this.maxHandleElement.ariaValueNow=(+this.highValue).toString(),this.maxHandleElement.ariaValueText=this.viewOptions.translate(+this.highValue,1),this.maxHandleElement.ariaValueMin=this.viewOptions.floor.toString(),this.maxHandleElement.ariaValueMax=this.viewOptions.ceil.toString())}calculateViewDimensions(){s.isNullOrUndefined(this.viewOptions.handleDimension)?this.minHandleElement.calculateDimension():this.minHandleElement.setDimension(this.viewOptions.handleDimension);let e=this.minHandleElement.dimension;this.handleHalfDimension=e/2,s.isNullOrUndefined(this.viewOptions.barDimension)?this.fullBarElement.calculateDimension():this.fullBarElement.setDimension(this.viewOptions.barDimension),this.maxHandlePosition=this.fullBarElement.dimension-e,this.initHasRun&&(this.updateFloorLabel(),this.updateCeilLabel(),this.initHandles())}calculateViewDimensionsAndDetectChanges(){this.calculateViewDimensions(),this.isRefDestroyed()||this.changeDetectionRef.detectChanges()}isRefDestroyed(){return this.changeDetectionRef.destroyed}updateTicksScale(){if(!this.viewOptions.showTicks){setTimeout(()=>{this.sliderElementWithLegendClass=!1});return}let e=s.isNullOrUndefined(this.viewOptions.ticksArray)?this.getTicksArray():this.viewOptions.ticksArray,i=this.viewOptions.vertical?`translateY`:`translateX`;this.viewOptions.rightToLeft&&e.reverse();let t=s.isNullOrUndefined(this.viewOptions.tickValueStep)?s.isNullOrUndefined(this.viewOptions.tickStep)?this.viewOptions.step:this.viewOptions.tickStep:this.viewOptions.tickValueStep,n=!1,a=e.map(p=>{let h=this.valueToPosition(p);this.viewOptions.vertical&&(h=this.maxHandlePosition-h);let L=i+`(`+Math.round(h)+`px)`,f=new ii;f.selected=this.isTickSelected(p),f.style={"-webkit-transform":L,"-moz-transform":L,"-o-transform":L,"-ms-transform":L,transform:L},f.selected&&!s.isNullOrUndefined(this.viewOptions.getSelectionBarColor)&&(f.style[`background-color`]=this.getSelectionBarColor()),!f.selected&&!s.isNullOrUndefined(this.viewOptions.getTickColor)&&(f.style[`background-color`]=this.getTickColor(p)),s.isNullOrUndefined(this.viewOptions.ticksTooltip)||(f.tooltip=this.viewOptions.ticksTooltip(p),f.tooltipPlacement=this.viewOptions.vertical?`right`:`top`),this.viewOptions.showTicksValues&&!s.isNullOrUndefined(t)&&E.isModuloWithinPrecisionLimit(p,t,this.viewOptions.precisionLimit)&&(f.value=this.getDisplayValue(p,4),s.isNullOrUndefined(this.viewOptions.ticksValuesTooltip)||(f.valueTooltip=this.viewOptions.ticksValuesTooltip(p),f.valueTooltipPlacement=this.viewOptions.vertical?`right`:`top`));let R;if(s.isNullOrUndefined(this.viewOptions.stepsArray))s.isNullOrUndefined(this.viewOptions.getLegend)||(R=this.viewOptions.getLegend(p));else{let K=this.viewOptions.stepsArray[p];s.isNullOrUndefined(this.viewOptions.getStepLegend)?s.isNullOrUndefined(K)||(R=K.legend):R=this.viewOptions.getStepLegend(K)}return s.isNullOrUndefined(R)||(f.legend=R,n=!0),f});if(setTimeout(()=>{this.sliderElementWithLegendClass=n}),!s.isNullOrUndefined(this.ticks)&&this.ticks.length===a.length)for(let p=0;p<a.length;++p)Object.assign(this.ticks[p],a[p]);else this.ticks=a;this.isRefDestroyed()||this.changeDetectionRef.detectChanges()}getTicksArray(){let e=s.isNullOrUndefined(this.viewOptions.tickStep)?this.viewOptions.step:this.viewOptions.tickStep,i=[],t=1+Math.floor(E.roundToPrecisionLimit(Math.abs(this.viewOptions.ceil-this.viewOptions.floor)/e,this.viewOptions.precisionLimit));for(let n=0;n<t;++n)i.push(E.roundToPrecisionLimit(this.viewOptions.floor+e*n,this.viewOptions.precisionLimit));return i}isTickSelected(e){if(!this.range)if(s.isNullOrUndefined(this.viewOptions.showSelectionBarFromValue)){if(this.viewOptions.showSelectionBarEnd){if(e>=this.viewLowValue)return!0}else if(this.viewOptions.showSelectionBar&&e<=this.viewLowValue)return!0}else{let i=this.viewOptions.showSelectionBarFromValue;if(this.viewLowValue>i&&e>=i&&e<=this.viewLowValue)return!0;if(this.viewLowValue<i&&e<=i&&e>=this.viewLowValue)return!0}return!!(this.range&&e>=this.viewLowValue&&e<=this.viewHighValue)}updateFloorLabel(){if(!this.floorLabelElement.alwaysHide){this.floorLabelElement.setValue(this.getDisplayValue(this.viewOptions.floor,2)),this.floorLabelElement.calculateDimension();let e=this.viewOptions.rightToLeft?this.fullBarElement.dimension-this.floorLabelElement.dimension:0;this.floorLabelElement.setPosition(e)}}updateCeilLabel(){if(!this.ceilLabelElement.alwaysHide){this.ceilLabelElement.setValue(this.getDisplayValue(this.viewOptions.ceil,3)),this.ceilLabelElement.calculateDimension();let e=this.viewOptions.rightToLeft?0:this.fullBarElement.dimension-this.ceilLabelElement.dimension;this.ceilLabelElement.setPosition(e)}}updateHandles(e,i){e===0?this.updateLowHandle(i):e===1&&this.updateHighHandle(i),this.updateSelectionBar(),this.updateTicksScale(),this.range&&this.updateCombinedLabel()}getHandleLabelPos(e,i){let t=e===0?this.minHandleLabelElement.dimension:this.maxHandleLabelElement.dimension,n=i-t/2+this.handleHalfDimension,a=this.fullBarElement.dimension-t;return this.viewOptions.boundPointerLabels?this.viewOptions.rightToLeft&&e===0||!this.viewOptions.rightToLeft&&e===1?Math.min(n,a):Math.min(Math.max(n,0),a):n}updateLowHandle(e){this.minHandleElement.setPosition(e),this.minHandleLabelElement.setValue(this.getDisplayValue(this.viewLowValue,0)),this.minHandleLabelElement.setPosition(this.getHandleLabelPos(0,e)),s.isNullOrUndefined(this.viewOptions.getPointerColor)||(this.minPointerStyle={backgroundColor:this.getPointerColor(0)}),this.viewOptions.autoHideLimitLabels&&this.updateFloorAndCeilLabelsVisibility()}updateHighHandle(e){this.maxHandleElement.setPosition(e),this.maxHandleLabelElement.setValue(this.getDisplayValue(this.viewHighValue,1)),this.maxHandleLabelElement.setPosition(this.getHandleLabelPos(1,e)),s.isNullOrUndefined(this.viewOptions.getPointerColor)||(this.maxPointerStyle={backgroundColor:this.getPointerColor(1)}),this.viewOptions.autoHideLimitLabels&&this.updateFloorAndCeilLabelsVisibility()}updateFloorAndCeilLabelsVisibility(){if(this.viewOptions.hidePointerLabels)return;let e,i,t=this.isLabelBelowFloorLabel(this.minHandleLabelElement),n=this.isLabelAboveCeilLabel(this.minHandleLabelElement),a=this.isLabelAboveCeilLabel(this.maxHandleLabelElement),p=this.isLabelBelowFloorLabel(this.combinedLabelElement),h=this.isLabelAboveCeilLabel(this.combinedLabelElement);if(t?(e=!0,this.floorLabelElement.hide()):(e=!1,this.floorLabelElement.show()),n?(i=!0,this.ceilLabelElement.hide()):(i=!1,this.ceilLabelElement.show()),this.range){let L=this.combinedLabelElement.isVisible()?h:a,f=this.combinedLabelElement.isVisible()?p:t;L?this.ceilLabelElement.hide():i||this.ceilLabelElement.show(),f?this.floorLabelElement.hide():e||this.floorLabelElement.show()}}isLabelBelowFloorLabel(e){let i=e.position,t=e.dimension,n=this.floorLabelElement.position,a=this.floorLabelElement.dimension;return this.viewOptions.rightToLeft?i+t>=n-2:i<=n+a+2}isLabelAboveCeilLabel(e){let i=e.position,t=e.dimension,n=this.ceilLabelElement.position,a=this.ceilLabelElement.dimension;return this.viewOptions.rightToLeft?i<=n+a+2:i+t>=n-2}updateSelectionBar(){let e,i,t=this.viewOptions.rightToLeft?!this.viewOptions.showSelectionBarEnd:this.viewOptions.showSelectionBarEnd,n=this.viewOptions.rightToLeft?this.maxHandleElement.position+this.handleHalfDimension:this.minHandleElement.position+this.handleHalfDimension;if(this.range)i=Math.abs(this.maxHandleElement.position-this.minHandleElement.position),e=n;else if(s.isNullOrUndefined(this.viewOptions.showSelectionBarFromValue))t?(i=Math.ceil(Math.abs(this.maxHandlePosition-this.minHandleElement.position)+this.handleHalfDimension),e=Math.floor(this.minHandleElement.position+this.handleHalfDimension)):(i=this.minHandleElement.position+this.handleHalfDimension,e=0);else{let a=this.viewOptions.showSelectionBarFromValue,p=this.valueToPosition(a);(this.viewOptions.rightToLeft?this.viewLowValue<=a:this.viewLowValue>a)?(i=this.minHandleElement.position-p,e=p+this.handleHalfDimension):(i=p-this.minHandleElement.position,e=this.minHandleElement.position+this.handleHalfDimension)}if(this.selectionBarElement.setDimension(i),this.selectionBarElement.setPosition(e),this.range&&this.viewOptions.showOuterSelectionBars&&(this.viewOptions.rightToLeft?(this.rightOuterSelectionBarElement.setDimension(e),this.rightOuterSelectionBarElement.setPosition(0),this.fullBarElement.calculateDimension(),this.leftOuterSelectionBarElement.setDimension(this.fullBarElement.dimension-(e+i)),this.leftOuterSelectionBarElement.setPosition(e+i)):(this.leftOuterSelectionBarElement.setDimension(e),this.leftOuterSelectionBarElement.setPosition(0),this.fullBarElement.calculateDimension(),this.rightOuterSelectionBarElement.setDimension(this.fullBarElement.dimension-(e+i)),this.rightOuterSelectionBarElement.setPosition(e+i))),s.isNullOrUndefined(this.viewOptions.getSelectionBarColor)){if(!s.isNullOrUndefined(this.viewOptions.selectionBarGradient)){let a=s.isNullOrUndefined(this.viewOptions.showSelectionBarFromValue)?0:this.valueToPosition(this.viewOptions.showSelectionBarFromValue),p=a-e>0&&!t||a-e<=0&&t,h=this.viewOptions.vertical?p?`bottom`:`top`:p?`left`:`right`;this.barStyle={backgroundImage:`linear-gradient(to `+h+`, `+this.viewOptions.selectionBarGradient.from+` 0%,`+this.viewOptions.selectionBarGradient.to+` 100%)`},this.viewOptions.vertical?(this.barStyle.backgroundPosition=`center `+(a+i+e+(p?-this.handleHalfDimension:0))+`px`,this.barStyle.backgroundSize=`100% `+(this.fullBarElement.dimension-this.handleHalfDimension)+`px`):(this.barStyle.backgroundPosition=a-e+(p?this.handleHalfDimension:0)+`px center`,this.barStyle.backgroundSize=this.fullBarElement.dimension-this.handleHalfDimension+`px 100%`)}}else{let a=this.getSelectionBarColor();this.barStyle={backgroundColor:a}}}getSelectionBarColor(){return this.range?this.viewOptions.getSelectionBarColor(this.value,this.highValue):this.viewOptions.getSelectionBarColor(this.value)}getPointerColor(e){return e===1?this.viewOptions.getPointerColor(this.highValue,e):this.viewOptions.getPointerColor(this.value,e)}getTickColor(e){return this.viewOptions.getTickColor(e)}updateCombinedLabel(){let e;if(this.viewOptions.rightToLeft?e=this.minHandleLabelElement.position-this.minHandleLabelElement.dimension-10<=this.maxHandleLabelElement.position:e=this.minHandleLabelElement.position+this.minHandleLabelElement.dimension+10>=this.maxHandleLabelElement.position,e){let i=this.getDisplayValue(this.viewLowValue,0),t=this.getDisplayValue(this.viewHighValue,1),n=this.viewOptions.rightToLeft?this.viewOptions.combineLabels(t,i):this.viewOptions.combineLabels(i,t);this.combinedLabelElement.setValue(n);let a=this.viewOptions.boundPointerLabels?Math.min(Math.max(this.selectionBarElement.position+this.selectionBarElement.dimension/2-this.combinedLabelElement.dimension/2,0),this.fullBarElement.dimension-this.combinedLabelElement.dimension):this.selectionBarElement.position+this.selectionBarElement.dimension/2-this.combinedLabelElement.dimension/2;this.combinedLabelElement.setPosition(a),this.minHandleLabelElement.hide(),this.maxHandleLabelElement.hide(),this.combinedLabelElement.show()}else this.updateHighHandle(this.valueToPosition(this.viewHighValue)),this.updateLowHandle(this.valueToPosition(this.viewLowValue)),this.maxHandleLabelElement.show(),this.minHandleLabelElement.show(),this.combinedLabelElement.hide();this.viewOptions.autoHideLimitLabels&&this.updateFloorAndCeilLabelsVisibility()}getDisplayValue(e,i){return!s.isNullOrUndefined(this.viewOptions.stepsArray)&&!this.viewOptions.bindIndexForStepsArray&&(e=this.getStepValue(e)),this.viewOptions.translate(e,i)}roundStep(e,i){let t=s.isNullOrUndefined(i)?this.viewOptions.step:i,n=E.roundToPrecisionLimit((e-this.viewOptions.floor)/t,this.viewOptions.precisionLimit);return n=Math.round(n)*t,E.roundToPrecisionLimit(this.viewOptions.floor+n,this.viewOptions.precisionLimit)}valueToPosition(e){let i=s.linearValueToPosition;s.isNullOrUndefined(this.viewOptions.customValueToPosition)?this.viewOptions.logScale&&(i=s.logValueToPosition):i=this.viewOptions.customValueToPosition,e=E.clampToRange(e,this.viewOptions.floor,this.viewOptions.ceil);let t=i(e,this.viewOptions.floor,this.viewOptions.ceil);return s.isNullOrUndefined(t)&&(t=0),this.viewOptions.rightToLeft&&(t=1-t),t*this.maxHandlePosition}positionToValue(e){let i=e/this.maxHandlePosition;this.viewOptions.rightToLeft&&(i=1-i);let t=s.linearPositionToValue;s.isNullOrUndefined(this.viewOptions.customPositionToValue)?this.viewOptions.logScale&&(t=s.logPositionToValue):t=this.viewOptions.customPositionToValue;let n=t(i,this.viewOptions.floor,this.viewOptions.ceil);return s.isNullOrUndefined(n)?0:n}getEventXY(e,i){if(e instanceof MouseEvent)return this.viewOptions.vertical||this.viewOptions.rotate!==0?e.clientY:e.clientX;let t=0,n=e.touches;if(!s.isNullOrUndefined(i)){for(let a=0;a<n.length;a++)if(n[a].identifier===i){t=a;break}}return this.viewOptions.vertical||this.viewOptions.rotate!==0?n[t].clientY:n[t].clientX}getEventPosition(e,i){let t=this.elementRef.nativeElement.getBoundingClientRect(),n=this.viewOptions.vertical||this.viewOptions.rotate!==0?t.bottom:t.left,a;return this.viewOptions.vertical||this.viewOptions.rotate!==0?a=-this.getEventXY(e,i)+n:a=this.getEventXY(e,i)-n,a*this.viewOptions.scale-this.handleHalfDimension}getNearestHandle(e){if(!this.range)return 0;let i=this.getEventPosition(e),t=Math.abs(i-this.minHandleElement.position),n=Math.abs(i-this.maxHandleElement.position);return t<n?0:t>n?1:this.viewOptions.rightToLeft?i>this.minHandleElement.position?0:1:i<this.minHandleElement.position?0:1}bindEvents(){let e=this.viewOptions.draggableRange;this.viewOptions.onlyBindHandles||this.selectionBarElement.on(`mousedown`,i=>this.onBarStart(e,i,!0,!0,void 0,!0)),this.viewOptions.draggableRangeOnly?(this.minHandleElement.on(`mousedown`,i=>this.onBarStart(e,i,!0,!0,0)),this.maxHandleElement.on(`mousedown`,i=>this.onBarStart(e,i,!0,!0,1))):(this.minHandleElement.on(`mousedown`,i=>this.onStart(i,!0,!0,0)),this.range&&this.maxHandleElement.on(`mousedown`,i=>this.onStart(i,!0,!0,1)),this.viewOptions.onlyBindHandles||(this.fullBarElement.on(`mousedown`,i=>this.onStart(i,!0,!0,void 0,!0)),this.ticksElement.on(`mousedown`,i=>this.onStart(i,!0,!0,void 0,!0,!0)))),this.viewOptions.onlyBindHandles||this.selectionBarElement.onPassive(`touchstart`,i=>this.onBarStart(e,i,!0,!0,void 0,!0)),this.viewOptions.draggableRangeOnly?(this.minHandleElement.onPassive(`touchstart`,i=>this.onBarStart(e,i,!0,!0,0)),this.maxHandleElement.onPassive(`touchstart`,i=>this.onBarStart(e,i,!0,!0,1))):(this.minHandleElement.onPassive(`touchstart`,i=>this.onStart(i,!0,!0,0)),this.range&&this.maxHandleElement.onPassive(`touchstart`,i=>this.onStart(i,!0,!0,1)),this.viewOptions.onlyBindHandles||(this.fullBarElement.onPassive(`touchstart`,i=>this.onStart(i,!0,!0,void 0,!0)),this.ticksElement.onPassive(`touchstart`,i=>this.onStart(i,!1,!1,void 0,!0,!0)))),this.viewOptions.keyboardSupport&&(this.minHandleElement.on(`focus`,()=>this.onPointerFocus(0)),this.range&&this.maxHandleElement.on(`focus`,()=>this.onPointerFocus(1)))}getOptionsInfluencingEventBindings(e){return[e.disabled,e.readOnly,e.draggableRange,e.draggableRangeOnly,e.onlyBindHandles,e.keyboardSupport]}unbindEvents(){this.unsubscribeOnMove(),this.unsubscribeOnEnd();for(let e of this.getAllSliderElements())s.isNullOrUndefined(e)||e.off()}onBarStart(e,i,t,n,a,p,h){e?this.onDragStart(i,t,n,a):this.onStart(i,t,n,a,p,h)}onStart(e,i,t,n,a,p){e.stopPropagation(),!X.isTouchEvent(e)&&!ei&&e.preventDefault(),this.moving=!1,this.calculateViewDimensions(),s.isNullOrUndefined(n)&&(n=this.getNearestHandle(e)),this.currentTrackingPointer=n;let h=this.getPointerElement(n);if(h.active=!0,this.viewOptions.keyboardSupport&&h.focus(),i){this.unsubscribeOnMove();let L=f=>this.dragging.active?this.onDragMove(f):this.onMove(f);X.isTouchEvent(e)?this.onMoveEventListener=this.eventListenerHelper.attachPassiveEventListener(document,`touchmove`,L):this.onMoveEventListener=this.eventListenerHelper.attachEventListener(document,`mousemove`,L)}if(t){this.unsubscribeOnEnd();let L=f=>this.onEnd(f);X.isTouchEvent(e)?this.onEndEventListener=this.eventListenerHelper.attachPassiveEventListener(document,`touchend`,L):this.onEndEventListener=this.eventListenerHelper.attachEventListener(document,`mouseup`,L)}this.userChangeStart.emit(this.getChangeContext()),X.isTouchEvent(e)&&!s.isNullOrUndefined(e.changedTouches)&&s.isNullOrUndefined(this.touchId)&&(this.touchId=e.changedTouches[0].identifier),a&&this.onMove(e,!0),p&&this.onEnd(e)}onMove(e,i){let t;if(X.isTouchEvent(e)){let L=e.changedTouches;for(let f=0;f<L.length;f++)if(L[f].identifier===this.touchId){t=L[f];break}if(s.isNullOrUndefined(t))return}this.viewOptions.animate&&!this.viewOptions.animateOnMove&&this.moving&&(this.sliderElementAnimateClass=!1),this.moving=!0;let n=s.isNullOrUndefined(t)?this.getEventPosition(e):this.getEventPosition(e,t.identifier),a,p=this.viewOptions.rightToLeft?this.viewOptions.floor:this.viewOptions.ceil,h=this.viewOptions.rightToLeft?this.viewOptions.ceil:this.viewOptions.floor;n<=0?a=h:n>=this.maxHandlePosition?a=p:(a=this.positionToValue(n),i&&!s.isNullOrUndefined(this.viewOptions.tickStep)?a=this.roundStep(a,this.viewOptions.tickStep):a=this.roundStep(a)),this.positionTrackingHandle(a)}onEnd(e){X.isTouchEvent(e)&&e.changedTouches[0].identifier!==this.touchId||(this.moving=!1,this.viewOptions.animate&&(this.sliderElementAnimateClass=!0),this.touchId=void 0,this.viewOptions.keyboardSupport||(this.minHandleElement.active=!1,this.maxHandleElement.active=!1,this.currentTrackingPointer=void 0),this.dragging.active=!1,this.unsubscribeOnMove(),this.unsubscribeOnEnd(),this.userChangeEnd.emit(this.getChangeContext()))}onPointerFocus(e){let i=this.getPointerElement(e);i.on(`blur`,()=>this.onPointerBlur(i)),i.on(`keydown`,t=>this.onKeyboardEvent(t)),i.on(`keyup`,()=>this.onKeyUp()),i.active=!0,this.currentTrackingPointer=e,this.currentFocusPointer=e,this.firstKeyDown=!0}onKeyUp(){this.firstKeyDown=!0,this.userChangeEnd.emit(this.getChangeContext())}onPointerBlur(e){e.off(`blur`),e.off(`keydown`),e.off(`keyup`),e.active=!1,s.isNullOrUndefined(this.touchId)&&(this.currentTrackingPointer=void 0,this.currentFocusPointer=void 0)}getKeyActions(e){let i=this.viewOptions.ceil-this.viewOptions.floor,t=e+this.viewOptions.step,n=e-this.viewOptions.step,a=e+i/10,p=e-i/10;this.viewOptions.reversedControls&&(t=e-this.viewOptions.step,n=e+this.viewOptions.step,a=e-i/10,p=e+i/10);let h={UP:t,DOWN:n,LEFT:n,RIGHT:t,PAGEUP:a,PAGEDOWN:p,HOME:this.viewOptions.reversedControls?this.viewOptions.ceil:this.viewOptions.floor,END:this.viewOptions.reversedControls?this.viewOptions.floor:this.viewOptions.ceil};return this.viewOptions.rightToLeft&&(h.LEFT=t,h.RIGHT=n,(this.viewOptions.vertical||this.viewOptions.rotate!==0)&&(h.UP=n,h.DOWN=t)),h}onKeyboardEvent(e){let i=this.getCurrentTrackingValue(),t=s.isNullOrUndefined(e.keyCode)?e.which:e.keyCode,h=this.getKeyActions(i)[{38:`UP`,40:`DOWN`,37:`LEFT`,39:`RIGHT`,33:`PAGEUP`,34:`PAGEDOWN`,36:`HOME`,35:`END`}[t]];if(s.isNullOrUndefined(h)||s.isNullOrUndefined(this.currentTrackingPointer))return;e.preventDefault(),this.firstKeyDown&&(this.firstKeyDown=!1,this.userChangeStart.emit(this.getChangeContext()));let L=E.clampToRange(h,this.viewOptions.floor,this.viewOptions.ceil),f=this.roundStep(L);if(!this.viewOptions.draggableRangeOnly)this.positionTrackingHandle(f);else{let R=this.viewHighValue-this.viewLowValue,K,te;this.currentTrackingPointer===0?(K=f,te=f+R,te>this.viewOptions.ceil&&(te=this.viewOptions.ceil,K=te-R)):this.currentTrackingPointer===1&&(te=f,K=f-R,K<this.viewOptions.floor&&(K=this.viewOptions.floor,te=K+R)),this.positionTrackingBar(K,te)}}onDragStart(e,i,t,n){let a=this.getEventPosition(e);this.dragging=new Ne,this.dragging.active=!0,this.dragging.value=this.positionToValue(a),this.dragging.difference=this.viewHighValue-this.viewLowValue,this.dragging.lowLimit=this.viewOptions.rightToLeft?this.minHandleElement.position-a:a-this.minHandleElement.position,this.dragging.highLimit=this.viewOptions.rightToLeft?a-this.maxHandleElement.position:this.maxHandleElement.position-a,this.onStart(e,i,t,n)}getMinValue(e,i,t){let n=this.viewOptions.rightToLeft,a;return i?t?a=n?this.viewOptions.floor:this.viewOptions.ceil-this.dragging.difference:a=n?this.viewOptions.ceil-this.dragging.difference:this.viewOptions.floor:a=n?this.positionToValue(e+this.dragging.lowLimit):this.positionToValue(e-this.dragging.lowLimit),this.roundStep(a)}getMaxValue(e,i,t){let n=this.viewOptions.rightToLeft,a;return i?t?a=n?this.viewOptions.floor+this.dragging.difference:this.viewOptions.ceil:a=n?this.viewOptions.ceil:this.viewOptions.floor+this.dragging.difference:n?a=this.positionToValue(e+this.dragging.lowLimit)+this.dragging.difference:a=this.positionToValue(e-this.dragging.lowLimit)+this.dragging.difference,this.roundStep(a)}onDragMove(e){let i=this.getEventPosition(e);this.viewOptions.animate&&!this.viewOptions.animateOnMove&&this.moving&&(this.sliderElementAnimateClass=!1),this.moving=!0;let t,n,a,p;this.viewOptions.rightToLeft?(t=this.dragging.lowLimit,n=this.dragging.highLimit,a=this.maxHandleElement,p=this.minHandleElement):(t=this.dragging.highLimit,n=this.dragging.lowLimit,a=this.minHandleElement,p=this.maxHandleElement);let h=i<=n,L=i>=this.maxHandlePosition-t,f,R;if(h){if(a.position===0)return;f=this.getMinValue(i,!0,!1),R=this.getMaxValue(i,!0,!1)}else if(L){if(p.position===this.maxHandlePosition)return;R=this.getMaxValue(i,!0,!0),f=this.getMinValue(i,!0,!0)}else f=this.getMinValue(i,!1,!1),R=this.getMaxValue(i,!1,!1);this.positionTrackingBar(f,R)}positionTrackingBar(e,i){!s.isNullOrUndefined(this.viewOptions.minLimit)&&e<this.viewOptions.minLimit&&(e=this.viewOptions.minLimit,i=E.roundToPrecisionLimit(e+this.dragging.difference,this.viewOptions.precisionLimit)),!s.isNullOrUndefined(this.viewOptions.maxLimit)&&i>this.viewOptions.maxLimit&&(i=this.viewOptions.maxLimit,e=E.roundToPrecisionLimit(i-this.dragging.difference,this.viewOptions.precisionLimit)),this.viewLowValue=e,this.viewHighValue=i,this.applyViewChange(),this.updateHandles(0,this.valueToPosition(e)),this.updateHandles(1,this.valueToPosition(i))}positionTrackingHandle(e){e=this.applyMinMaxLimit(e),this.range&&(this.viewOptions.pushRange?e=this.applyPushRange(e):(this.viewOptions.noSwitching&&(this.currentTrackingPointer===0&&e>this.viewHighValue?e=this.applyMinMaxRange(this.viewHighValue):this.currentTrackingPointer===1&&e<this.viewLowValue&&(e=this.applyMinMaxRange(this.viewLowValue))),e=this.applyMinMaxRange(e),this.currentTrackingPointer===0&&e>this.viewHighValue?(this.viewLowValue=this.viewHighValue,this.applyViewChange(),this.updateHandles(0,this.maxHandleElement.position),this.updateAriaAttributes(),this.currentTrackingPointer=1,this.minHandleElement.active=!1,this.maxHandleElement.active=!0,this.viewOptions.keyboardSupport&&this.maxHandleElement.focus()):this.currentTrackingPointer===1&&e<this.viewLowValue&&(this.viewHighValue=this.viewLowValue,this.applyViewChange(),this.updateHandles(1,this.minHandleElement.position),this.updateAriaAttributes(),this.currentTrackingPointer=0,this.maxHandleElement.active=!1,this.minHandleElement.active=!0,this.viewOptions.keyboardSupport&&this.minHandleElement.focus()))),this.getCurrentTrackingValue()!==e&&(this.currentTrackingPointer===0?(this.viewLowValue=e,this.applyViewChange()):this.currentTrackingPointer===1&&(this.viewHighValue=e,this.applyViewChange()),this.updateHandles(this.currentTrackingPointer,this.valueToPosition(e)),this.updateAriaAttributes())}applyMinMaxLimit(e){return!s.isNullOrUndefined(this.viewOptions.minLimit)&&e<this.viewOptions.minLimit?this.viewOptions.minLimit:!s.isNullOrUndefined(this.viewOptions.maxLimit)&&e>this.viewOptions.maxLimit?this.viewOptions.maxLimit:e}applyMinMaxRange(e){let i=this.currentTrackingPointer===0?this.viewHighValue:this.viewLowValue,t=Math.abs(e-i);if(!s.isNullOrUndefined(this.viewOptions.minRange)&&t<this.viewOptions.minRange){if(this.currentTrackingPointer===0)return E.roundToPrecisionLimit(this.viewHighValue-this.viewOptions.minRange,this.viewOptions.precisionLimit);if(this.currentTrackingPointer===1)return E.roundToPrecisionLimit(this.viewLowValue+this.viewOptions.minRange,this.viewOptions.precisionLimit)}if(!s.isNullOrUndefined(this.viewOptions.maxRange)&&t>this.viewOptions.maxRange){if(this.currentTrackingPointer===0)return E.roundToPrecisionLimit(this.viewHighValue-this.viewOptions.maxRange,this.viewOptions.precisionLimit);if(this.currentTrackingPointer===1)return E.roundToPrecisionLimit(this.viewLowValue+this.viewOptions.maxRange,this.viewOptions.precisionLimit)}return e}applyPushRange(e){let i=this.currentTrackingPointer===0?this.viewHighValue-e:e-this.viewLowValue,t=s.isNullOrUndefined(this.viewOptions.minRange)?this.viewOptions.step:this.viewOptions.minRange,n=this.viewOptions.maxRange;return i<t?(this.currentTrackingPointer===0?(this.viewHighValue=E.roundToPrecisionLimit(Math.min(e+t,this.viewOptions.ceil),this.viewOptions.precisionLimit),e=E.roundToPrecisionLimit(this.viewHighValue-t,this.viewOptions.precisionLimit),this.applyViewChange(),this.updateHandles(1,this.valueToPosition(this.viewHighValue))):this.currentTrackingPointer===1&&(this.viewLowValue=E.roundToPrecisionLimit(Math.max(e-t,this.viewOptions.floor),this.viewOptions.precisionLimit),e=E.roundToPrecisionLimit(this.viewLowValue+t,this.viewOptions.precisionLimit),this.applyViewChange(),this.updateHandles(0,this.valueToPosition(this.viewLowValue))),this.updateAriaAttributes()):!s.isNullOrUndefined(n)&&i>n&&(this.currentTrackingPointer===0?(this.viewHighValue=E.roundToPrecisionLimit(e+n,this.viewOptions.precisionLimit),this.applyViewChange(),this.updateHandles(1,this.valueToPosition(this.viewHighValue))):this.currentTrackingPointer===1&&(this.viewLowValue=E.roundToPrecisionLimit(e-n,this.viewOptions.precisionLimit),this.applyViewChange(),this.updateHandles(0,this.valueToPosition(this.viewLowValue))),this.updateAriaAttributes()),e}getChangeContext(){let e=new Se;return e.pointerType=this.currentTrackingPointer,e.value=+this.value,this.range&&(e.highValue=+this.highValue),e}static{this.ɵfac=function(i){return new(i||o)(Qo(ql),Qo(Lo),Qo($$),Qo(Fe$1))}}static{this.ɵcmp=sM({type:o,selectors:[[`ngx-slider`]],contentQueries:function(i,t,n){if(i&1&&Xv(n,ji,5),i&2){let a;YS(a=ZS())&&(t.tooltipTemplate=a.first)}},viewQuery:function(i,t){if(i&1&&eE(Gi,5,G)(Wi,5,G)(Qi,5,G)(qi,5,G)(Ki,5,ve)(Xi,5,ve)(Zi,5,J)(Yi,5,J)(Ji,5,J)($i,5,J)(et,5,J)(it,5,G),i&2){let n;YS(n=ZS())&&(t.leftOuterSelectionBarElement=n.first),YS(n=ZS())&&(t.rightOuterSelectionBarElement=n.first),YS(n=ZS())&&(t.fullBarElement=n.first),YS(n=ZS())&&(t.selectionBarElement=n.first),YS(n=ZS())&&(t.minHandleElement=n.first),YS(n=ZS())&&(t.maxHandleElement=n.first),YS(n=ZS())&&(t.floorLabelElement=n.first),YS(n=ZS())&&(t.ceilLabelElement=n.first),YS(n=ZS())&&(t.minHandleLabelElement=n.first),YS(n=ZS())&&(t.maxHandleLabelElement=n.first),YS(n=ZS())&&(t.combinedLabelElement=n.first),YS(n=ZS())&&(t.ticksElement=n.first)}},hostVars:10,hostBindings:function(i,t){i&1&&Zv(`resize`,function(){return t.onResize()},Kw),i&2&&(Mv(`disabled`,t.sliderElementDisabledAttr)(`aria-label`,t.sliderElementAriaLabel),pN(t.class),cE(`vertical`,t.sliderElementVerticalClass)(`animate`,t.sliderElementAnimateClass)(`with-legend`,t.sliderElementWithLegendClass))},inputs:{value:`value`,highValue:`highValue`,options:`options`,manualRefresh:`manualRefresh`,triggerFocus:`triggerFocus`},outputs:{valueChange:`valueChange`,highValueChange:`highValueChange`,userChangeStart:`userChangeStart`,userChange:`userChange`,userChangeEnd:`userChangeEnd`},features:[LN([rt]),AT],decls:30,vars:12,consts:[[`leftOuterSelectionBar`,``],[`rightOuterSelectionBar`,``],[`fullBar`,``],[`selectionBar`,``],[`minHandle`,``],[`maxHandle`,``],[`floorLabel`,``],[`ceilLabel`,``],[`minHandleLabel`,``],[`maxHandleLabel`,``],[`combinedLabel`,``],[`ticksElement`,``],[`ngxSliderElement`,``,1,`ngx-slider-span`,`ngx-slider-bar-wrapper`,`ngx-slider-left-out-selection`],[1,`ngx-slider-span`,`ngx-slider-bar`],[`ngxSliderElement`,``,1,`ngx-slider-span`,`ngx-slider-bar-wrapper`,`ngx-slider-right-out-selection`],[`ngxSliderElement`,``,1,`ngx-slider-span`,`ngx-slider-bar-wrapper`,`ngx-slider-full-bar`],[`ngxSliderElement`,``,1,`ngx-slider-span`,`ngx-slider-bar-wrapper`,`ngx-slider-selection-bar`],[1,`ngx-slider-span`,`ngx-slider-bar`,`ngx-slider-selection`,3,`ngStyle`],[`ngxSliderHandle`,``,1,`ngx-slider-span`,`ngx-slider-pointer`,`ngx-slider-pointer-min`,3,`ngStyle`],[`ngxSliderHandle`,``,1,`ngx-slider-span`,`ngx-slider-pointer`,`ngx-slider-pointer-max`,3,`ngStyle`],[`ngxSliderLabel`,``,1,`ngx-slider-span`,`ngx-slider-bubble`,`ngx-slider-limit`,`ngx-slider-floor`],[`ngxSliderLabel`,``,1,`ngx-slider-span`,`ngx-slider-bubble`,`ngx-slider-limit`,`ngx-slider-ceil`],[`ngxSliderLabel`,``,1,`ngx-slider-span`,`ngx-slider-bubble`,`ngx-slider-model-value`],[`ngxSliderLabel`,``,1,`ngx-slider-span`,`ngx-slider-bubble`,`ngx-slider-model-high`],[`ngxSliderLabel`,``,1,`ngx-slider-span`,`ngx-slider-bubble`,`ngx-slider-combined`],[`ngxSliderElement`,``,1,`ngx-slider-ticks`,3,`hidden`],[1,`ngx-slider-tick`,3,`ngClass`,`ngStyle`],[3,`template`,`tooltip`,`placement`],[1,`ngx-slider-span`,`ngx-slider-tick-value`,3,`template`,`tooltip`,`placement`,`content`],[1,`ngx-slider-span`,`ngx-slider-tick-legend`,3,`innerHTML`]],template:function(i,t){i&1&&($s(0,`span`,12,0),Nv(2,`span`,13),bd(),$s(3,`span`,14,1),Nv(5,`span`,13),bd(),$s(6,`span`,15,2),Nv(8,`span`,13),bd(),$s(9,`span`,16,3),Nv(11,`span`,17),bd(),Nv(12,`span`,18,4)(14,`span`,19,5)(16,`span`,20,6)(18,`span`,21,7)(20,`span`,22,8)(22,`span`,23,9)(24,`span`,24,10),$s(26,`span`,25,11),hS(28,lt,4,9,`span`,26,pS),bd()),i&2&&(ib(6),cE(`ngx-slider-transparent`,t.fullBarTransparentClass),ib(3),cE(`ngx-slider-draggable`,t.selectionBarDraggableClass),ib(2),Sv(`ngStyle`,t.barStyle),ib(),Sv(`ngStyle`,t.minPointerStyle),ib(2),aE(`display`,t.range?`inherit`:`none`),Sv(`ngStyle`,t.maxPointerStyle),ib(12),cE(`ngx-slider-ticks-values-under`,t.ticksUnderValuesClass),Sv(`hidden`,!t.showTicks),ib(2),gS(t.ticks))},dependencies:[pn,Xt,Qt,He,J,ve,G],encapsulation:2,changeDetection:1})}};var H=class o{static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵmod=cM({type:o})}static{this.ɵinj=sp({imports:[T]})}};var N=class o{constructor(){this.dfSliderDirection=k$.required();this.elementRef=I(Lo);this.rtlDirectionService=I(i,{optional:!0})}ngOnInit(){this.rtlDirectionService&&this.rtlDirectionService.getPageDirection(this.elementRef)===`rtl`&&(this.dfSliderDirection().options.rightToLeft=!0)}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵdir=dM({type:o,selectors:[[``,`dfSliderDirection`,``]],inputs:{dfSliderDirection:[1,`dfSliderDirection`]}})}};var _e=class o{constructor(){this.sliderControl=new X$1(50);this.options={floor:0,ceil:100,showSelectionBar:!0,ariaLabelledBy:`simpleSliderId`,ariaLabel:void 0,animate:!1}}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-old-slider-simple`]],decls:4,vars:3,consts:[[`s`,``],[`id`,`simpleSliderId`],[3,`formControl`,`options`,`dfSliderDirection`]],template:function(i,t){if(i&1&&($s(0,`span`,1),wN(1,`Label`),bd(),$s(2,`ngx-slider`,2,0),p_(),bd()),i&2){let n=JS(3);ib(2),Sv(`formControl`,t.sliderControl)(`options`,t.options)(`dfSliderDirection`,n),h_()}},dependencies:[H,N,T,ar,Jn,Vn],encapsulation:2})}};function at(o,e){o&1&&Nv(0,`df-demo-old-slider-simple`)}function st(o,e){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let i=WS(),t=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function dt(o,e){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let i=WS(),t=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var ke=class o{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`slider-simple.html`,code:`<span id="simpleSliderId">Label</span>
<ngx-slider [formControl]="sliderControl" #s [options]="options" [dfSliderDirection]="s" />
`},{name:`slider-simple.ts`,code:`import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DfSliderModule, Options } from '@design-factory/design-factory/slider';

@Component({
  selector: 'df-demo-old-slider-simple',
  templateUrl: './slider-simple.html',
  imports: [DfSliderModule, ReactiveFormsModule]
})
export class NgbdSliderSimple {
  sliderControl = new FormControl(50);
  options: Options = {
    floor: 0,
    ceil: 100,
    showSelectionBar: true,
    ariaLabelledBy: 'simpleSliderId',
    ariaLabel: undefined, // needs to be set to \`undefined\` for arialLabeledBy to work
    animate: false
  };
}
`}];this.mainImport={name:`NgbdSliderSimple`,path:`slider-simple`,tag:`df-demo-old-slider-simple`};this.componentName=`Deprecated Slider`}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-old-slider-simple-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,t){i&1&&(fv(0,at,1,0,`ng-template`,null,0,JN),lS(2,st,2,4,`df-portal-common-demo-compact`,1)(3,dt,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[_e,j,L,en],encapsulation:2})}};var Re=class o{constructor(){this.sliderForm=new k({sliderControl:new X$1([20,80])});this.options={floor:0,ceil:100,ariaLabel:`Label minimum value`,ariaLabelHigh:`Label maximum value`,animate:!1}}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-old-slider-double`]],decls:5,vars:3,consts:[[`s`,``],[3,`formGroup`],[`formControlName`,`sliderControl`,3,`options`,`dfSliderDirection`]],template:function(i,t){if(i&1&&($s(0,`form`,1)(1,`span`),wN(2,`Label`),bd(),$s(3,`ngx-slider`,2,0),p_(),bd()()),i&2){let n=JS(4);Sv(`formGroup`,t.sliderForm),ib(3),Sv(`options`,t.options)(`dfSliderDirection`,n),h_()}},dependencies:[H,N,T,ar,nr,Jn,er,hn,Mn],encapsulation:2})}};function mt(o,e){o&1&&Nv(0,`df-demo-old-slider-double`)}function ut(o,e){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let i=WS(),t=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function pt(o,e){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let i=WS(),t=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var Be=class o{constructor(){this.title=k$(`Range`);this.layout=k$(`default`);this.files=[{name:`slider-double.html`,code:`<form [formGroup]="sliderForm">
  <span>Label</span>
  <ngx-slider formControlName="sliderControl" #s [options]="options" [dfSliderDirection]="s" />
</form>
`},{name:`slider-double.ts`,code:`import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { DfSliderModule, Options } from '@design-factory/design-factory/slider';

@Component({
  selector: 'df-demo-old-slider-double',
  templateUrl: './slider-double.html',
  imports: [DfSliderModule, ReactiveFormsModule]
})
export class NgbdSliderDouble {
  sliderForm = new FormGroup({
    sliderControl: new FormControl([20, 80])
  });
  options: Options = {
    floor: 0,
    ceil: 100,
    ariaLabel: 'Label minimum value',
    ariaLabelHigh: 'Label maximum value',
    animate: false
  };
}
`}];this.mainImport={name:`NgbdSliderDouble`,path:`slider-double`,tag:`df-demo-old-slider-double`};this.componentName=`Deprecated Slider`}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-old-slider-double-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,t){i&1&&(fv(0,mt,1,0,`ng-template`,null,0,JN),lS(2,ut,2,4,`df-portal-common-demo-compact`,1)(3,pt,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[Re,j,L,en],encapsulation:2})}};var Fe=class o{constructor(){this.horizontalSimpleSlider={control:new X$1(50),options:{floor:0,ceil:100,showSelectionBar:!0,ariaLabelledBy:`layoutHorizontalSimpleSliderId`,ariaLabel:void 0,animate:!1}};this.horizontalRangeSlider={controlGroup:new k({control:new X$1([20,80])}),options:{floor:0,ceil:100,ariaLabel:`Label minimum value`,ariaLabelHigh:`Label maximum value`,animate:!1}};this.verticalSimpleSlider={control:new X$1(50),options:{floor:0,ceil:100,vertical:!0,showSelectionBar:!0,rightToLeft:!0,ariaLabelledBy:`layoutVerticalSimpleSliderId`,ariaLabel:void 0,animate:!1}};this.verticalRangeSlider={controlGroup:new k({control:new X$1([20,80])}),options:{floor:0,ceil:100,vertical:!0,ariaLabel:`Label minimum value`,ariaLabelHigh:`Label maximum value`,animate:!1}}}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-old-slider-layout`]],decls:29,vars:12,consts:[[`s1`,``],[`s2`,``],[`s3`,``],[`s4`,``],[`id`,`layoutHorizontalSimpleSliderId`],[3,`formControl`,`options`,`dfSliderDirection`],[3,`formGroup`],[`formControlName`,`control`,3,`options`,`dfSliderDirection`],[1,`container-fluid`],[1,`row`,`mb-1`],[1,`col-6`],[`id`,`layoutVerticalSimpleSliderId`],[1,`row`,2,`height`,`300px`],[1,`h-100`,3,`formGroup`]],template:function(i,t){if(i&1&&($s(0,`h3`),wN(1,`Horizontal`),bd(),$s(2,`span`,4),wN(3,`Label`),bd(),$s(4,`ngx-slider`,5,0),p_(),bd(),$s(6,`form`,6)(7,`span`),wN(8,`Label`),bd(),$s(9,`ngx-slider`,7,1),p_(),bd()(),$s(11,`h3`),wN(12,`Vertical`),bd(),$s(13,`div`,8)(14,`div`,9)(15,`div`,10)(16,`span`,11),wN(17,`Label`),bd()(),$s(18,`div`,10)(19,`span`),wN(20,`Label`),bd()()(),$s(21,`div`,12)(22,`div`,10)(23,`ngx-slider`,5,2),p_(),bd()(),$s(25,`div`,10)(26,`form`,13)(27,`ngx-slider`,7,3),p_(),bd()()()()()),i&2){let n=JS(5),a=JS(10),p=JS(24),h=JS(28);ib(4),Sv(`formControl`,t.horizontalSimpleSlider.control)(`options`,t.horizontalSimpleSlider.options)(`dfSliderDirection`,n),h_(),ib(2),Sv(`formGroup`,t.horizontalRangeSlider.controlGroup),ib(3),Sv(`options`,t.horizontalRangeSlider.options)(`dfSliderDirection`,a),h_(),ib(14),Sv(`formControl`,t.verticalSimpleSlider.control)(`options`,t.verticalSimpleSlider.options)(`dfSliderDirection`,p),h_(),ib(3),Sv(`formGroup`,t.verticalRangeSlider.controlGroup),ib(),Sv(`options`,t.verticalRangeSlider.options)(`dfSliderDirection`,h),h_()}},dependencies:[H,N,T,ar,nr,Jn,er,Vn,hn,Mn],encapsulation:2})}};function ct(o,e){o&1&&Nv(0,`df-demo-old-slider-layout`)}function ht(o,e){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let i=WS(),t=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function ft(o,e){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let i=WS(),t=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var Ae=class o{constructor(){this.title=k$(`Layout`);this.layout=k$(`default`);this.files=[{name:`slider-layout.html`,code:`<h3>Horizontal</h3>
<span id="layoutHorizontalSimpleSliderId">Label</span>
<ngx-slider
  [formControl]="horizontalSimpleSlider.control"
  #s1
  [options]="horizontalSimpleSlider.options"
  [dfSliderDirection]="s1"
/>
<form [formGroup]="horizontalRangeSlider.controlGroup">
  <span>Label</span>
  <ngx-slider formControlName="control" #s2 [options]="horizontalRangeSlider.options" [dfSliderDirection]="s2" />
</form>
<h3>Vertical</h3>
<div class="container-fluid">
  <div class="row mb-1">
    <div class="col-6">
      <span id="layoutVerticalSimpleSliderId">Label</span>
    </div>
    <div class="col-6">
      <span>Label</span>
    </div>
  </div>
  <div class="row" style="height: 300px">
    <div class="col-6">
      <ngx-slider
        [formControl]="verticalSimpleSlider.control"
        #s3
        [options]="verticalSimpleSlider.options"
        [dfSliderDirection]="s3"
      />
    </div>
    <div class="col-6">
      <form [formGroup]="verticalRangeSlider.controlGroup" class="h-100">
        <ngx-slider formControlName="control" #s4 [options]="verticalRangeSlider.options" [dfSliderDirection]="s4" />
      </form>
    </div>
  </div>
</div>
`},{name:`slider-layout.ts`,code:`import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DfSliderModule, Options } from '@design-factory/design-factory/slider';

interface SimpleSliderModel {
  control: FormControl;
  options: Options;
}

interface RangeSliderModel {
  controlGroup: FormGroup;
  options: Options;
}

@Component({
  selector: 'df-demo-old-slider-layout',
  templateUrl: './slider-layout.html',
  imports: [DfSliderModule, ReactiveFormsModule]
})
export class NgbdSliderLayout {
  horizontalSimpleSlider: SimpleSliderModel = {
    control: new FormControl(50),
    options: {
      floor: 0,
      ceil: 100,
      showSelectionBar: true,
      ariaLabelledBy: 'layoutHorizontalSimpleSliderId',
      ariaLabel: undefined, // needs to be set to \`undefined\` for arialLabeledBy to work
      animate: false
    }
  };

  horizontalRangeSlider: RangeSliderModel = {
    controlGroup: new FormGroup({
      control: new FormControl([20, 80])
    }),
    options: {
      floor: 0,
      ceil: 100,
      ariaLabel: 'Label minimum value',
      ariaLabelHigh: 'Label maximum value',
      animate: false
    }
  };

  verticalSimpleSlider: SimpleSliderModel = {
    control: new FormControl(50),
    options: {
      floor: 0,
      ceil: 100,
      vertical: true,
      showSelectionBar: true,
      rightToLeft: true,
      ariaLabelledBy: 'layoutVerticalSimpleSliderId',
      ariaLabel: undefined, // needs to be set to \`undefined\` for arialLabeledBy to work
      animate: false
    }
  };

  verticalRangeSlider: RangeSliderModel = {
    controlGroup: new FormGroup({
      control: new FormControl([20, 80])
    }),
    options: {
      floor: 0,
      ceil: 100,
      vertical: true,
      ariaLabel: 'Label minimum value',
      ariaLabelHigh: 'Label maximum value',
      animate: false
    }
  };
}
`}];this.mainImport={name:`NgbdSliderLayout`,path:`slider-layout`,tag:`df-demo-old-slider-layout`};this.componentName=`Deprecated Slider`}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-old-slider-layout-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,t){i&1&&(fv(0,ct,1,0,`ng-template`,null,0,JN),lS(2,ht,2,4,`df-portal-common-demo-compact`,1)(3,ft,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[Fe,j,L,en],encapsulation:2})}};function vt(o,e){o&1&&($s(0,`div`,9),wN(1,`Please enter a valid value.`),bd())}function bt(o,e){o&1&&($s(0,`div`,18),wN(1,` Please enter a valid minimum and maximum value `),bd())}function gt(o,e){o&1&&($s(0,`div`,19),wN(1,` Please enter a valid minimun value. `),bd())}function St(o,e){o&1&&($s(0,`div`,20),wN(1,` Please enter a valid maximum value. `),bd())}function yt(o,e){if(o&1&&(lS(0,gt,2,0,`div`,19),lS(1,St,2,0,`div`,20)),o&2){let i=WS();dS(i.doubleControlInputMin.valid?-1:0),ib(),dS(i.doubleControlInputMax.valid?-1:1)}}var ze=class o{constructor(){this.fb=I(or);this.doubleControlInputMin=this.fb.control(20,[Ce.min(0),this.rangeValidator(0).bind(this)]);this.doubleControlInputMax=this.fb.control(80,[Ce.max(100),this.rangeValidator(1).bind(this)]);this.simpleHorizontalInputSlider={controlSlider:this.fb.control(50),controlInput:this.fb.control(50,[Ce.min(0),Ce.max(100)]),options:{floor:0,ceil:100,showSelectionBar:!0,hidePointerLabels:!0,ariaLabelledBy:`labelHorizontalInputSimpleSlider`,ariaLabel:void 0,animate:!1}};this.doubleHorizontalInputSlider={sliderForm:this.fb.group({sliderControl:this.fb.control([20,80]),controlInputMin:this.doubleControlInputMin,controlInputMax:this.doubleControlInputMax}),options:{floor:0,ceil:100,hidePointerLabels:!0,ariaLabel:`Label minimum value`,ariaLabelHigh:`Label maximum value`,animate:!1}};this.simpleHorizontalInputSlider.controlSlider.valueChanges.pipe(ED(200)).subscribe(i=>this.simpleHorizontalInputSlider.controlInput.patchValue(i,{emitEvent:!1})),this.simpleHorizontalInputSlider.controlInput.valueChanges.pipe(ED(200)).subscribe(i=>{i!==void 0&&this.simpleHorizontalInputSlider.controlInput.valid&&this.simpleHorizontalInputSlider.controlSlider.patchValue(i,{emitEvent:!1})});let e=this.doubleHorizontalInputSlider.sliderForm.get(`sliderControl`);e.valueChanges.pipe(ED(200)).subscribe(i=>{this.doubleControlInputMin.patchValue(i[0],{emitEvent:!1}),this.doubleControlInputMax.patchValue(i[1],{emitEvent:!1})}),this.doubleControlInputMin.valueChanges.pipe(ED(200)).subscribe(i=>{i!==void 0&&this.doubleControlInputMin.valid&&e.patchValue([i,e.value[1]],{emitEvent:!1})}),this.doubleControlInputMax.valueChanges.pipe(ED(200)).subscribe(i=>{i!==void 0&&this.doubleControlInputMax.valid&&e.patchValue([e.value[0],i],{emitEvent:!1})})}rangeValidator(e){return i=>{let t;return e===1?t=this.doubleControlInputMin?i.value>=this.doubleControlInputMin.value:!1:t=this.doubleControlInputMax?i.value<=this.doubleControlInputMax.value:!1,t?null:{range:{value:i.value}}}}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-old-slider-inputs`]],decls:35,vars:18,consts:[[`s1`,``],[`s2`,``],[1,`container-fluid`,`p-0`],[`id`,`labelHorizontalInputSimpleSlider`,`for`,`inputHorizontalSimpleSlider`],[1,`row`,`form-row`,`align-items-center`],[1,`col`],[3,`formControl`,`options`,`dfSliderDirection`],[1,`col-auto`],[`type`,`number`,`min`,`0`,`max`,`100`,`id`,`inputHorizontalSimpleSlider`,`aria-errormessage`,`errorHorizontalInputSimpleSlider`,1,`form-control`,2,`width`,`80px`,3,`formControl`],[`id`,`errorHorizontalInputSimpleSlider`,`role`,`alert`,1,`invalid-feedback`],[1,`mt-3`],[3,`formGroup`],[1,`col-auto`,`d-none`,`d-md-block`],[`formControlName`,`controlInputMin`,`type`,`number`,`aria-label`,`Label minimum value`,1,`form-control`,2,`width`,`80px`],[`formControlName`,`sliderControl`,3,`options`,`dfSliderDirection`],[`formControlName`,`controlInputMax`,`type`,`number`,`aria-label`,`Label maximum value`,1,`form-control`,2,`width`,`80px`],[1,`row`,`d-md-none`,`form-row`],[1,`col-auto`,`align-self-center`],[`id`,`errorDoubleHorizontalInputSliderBoth`,`role`,`alert`,1,`invalid-feedback`],[`id`,`errorDoubleHorizontalInputSliderMin`,`role`,`alert`,1,`invalid-feedback`],[`id`,`errorDoubleHorizontalInputSliderMax`,`role`,`alert`,1,`invalid-feedback`]],template:function(i,t){if(i&1&&($s(0,`div`,2)(1,`h3`),wN(2,`Simple slider with input`),bd(),$s(3,`label`,3),wN(4,`Label`),bd(),$s(5,`div`,4)(6,`div`,5)(7,`ngx-slider`,6,0),p_(),bd()(),$s(9,`div`,7)(10,`input`,8),p_(),bd()()(),lS(11,vt,2,0,`div`,9),$s(12,`h3`,10),wN(13,`Double slider with inputs`),bd(),$s(14,`form`,11)(15,`span`),wN(16,`Label`),bd(),$s(17,`div`,4)(18,`div`,12)(19,`input`,13),p_(),bd()(),$s(20,`div`,5)(21,`ngx-slider`,14,1),p_(),bd()(),$s(23,`div`,12)(24,`input`,15),p_(),bd()()(),$s(25,`div`,16)(26,`div`,7)(27,`input`,13),p_(),bd()(),$s(28,`div`,17)(29,`span`),wN(30,` - `),bd()(),$s(31,`div`,7)(32,`input`,15),p_(),bd()()(),lS(33,bt,2,0,`div`,18)(34,yt,2,2),bd()()),i&2){let n=JS(8),a=JS(22);ib(7),Sv(`formControl`,t.simpleHorizontalInputSlider.controlSlider)(`options`,t.simpleHorizontalInputSlider.options)(`dfSliderDirection`,n),h_(),ib(3),Sv(`formControl`,t.simpleHorizontalInputSlider.controlInput),Mv(`aria-invalid`,!t.simpleHorizontalInputSlider.controlInput.valid),h_(),ib(),dS(t.simpleHorizontalInputSlider.controlInput.valid?-1:11),ib(3),Sv(`formGroup`,t.doubleHorizontalInputSlider.sliderForm),ib(5),Mv(`aria-errormessage`,!t.doubleControlInputMin.valid&&!t.doubleControlInputMax.valid?`errorDoubleHorizontalInputSliderBoth`:`errorDoubleHorizontalInputSliderMin`)(`aria-invalid`,!t.doubleControlInputMin.valid),h_(),ib(2),Sv(`options`,t.doubleHorizontalInputSlider.options)(`dfSliderDirection`,a),h_(),ib(3),Mv(`aria-errormessage`,!t.doubleControlInputMin.valid&&!t.doubleControlInputMax.valid?`errorDoubleHorizontalInputSliderBoth`:`errorDoubleHorizontalInputSliderMax`)(`aria-invalid`,!t.doubleControlInputMax.valid),h_(),ib(3),Mv(`aria-errormessage`,!t.doubleControlInputMin.valid&&!t.doubleControlInputMax.valid?`errorDoubleHorizontalInputSliderBoth`:`errorDoubleHorizontalInputSliderMin`)(`aria-invalid`,!t.doubleControlInputMin.valid),h_(),ib(5),Mv(`aria-errormessage`,!t.doubleControlInputMin.valid&&!t.doubleControlInputMax.valid?`errorDoubleHorizontalInputSliderBoth`:`errorDoubleHorizontalInputSliderMax`)(`aria-invalid`,!t.doubleControlInputMax.valid),h_(),ib(),dS(!t.doubleControlInputMin.valid&&!t.doubleControlInputMax.valid?33:34)}},dependencies:[H,N,T,ar,nr,et$1,mn,Jn,er,on,nn,Vn,hn,Mn],encapsulation:2})}};function wt(o,e){o&1&&Nv(0,`df-demo-old-slider-inputs`)}function Ct(o,e){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let i=WS(),t=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function Et(o,e){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let i=WS(),t=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var Ue=class o{constructor(){this.title=k$(`With inputs`);this.layout=k$(`default`);this.files=[{name:`slider-inputs.html`,code:`<div class="container-fluid p-0">
  <h3>Simple slider with input</h3>
  <label id="labelHorizontalInputSimpleSlider" for="inputHorizontalSimpleSlider">Label</label>
  <div class="row form-row align-items-center">
    <div class="col">
      <ngx-slider
        [formControl]="simpleHorizontalInputSlider.controlSlider"
        #s1
        [options]="simpleHorizontalInputSlider.options"
        [dfSliderDirection]="s1"
      />
    </div>
    <div class="col-auto">
      <input
        [formControl]="simpleHorizontalInputSlider.controlInput"
        type="number"
        min="0"
        max="100"
        style="width: 80px"
        class="form-control"
        id="inputHorizontalSimpleSlider"
        [attr.aria-invalid]="!simpleHorizontalInputSlider.controlInput.valid"
        aria-errormessage="errorHorizontalInputSimpleSlider"
      />
    </div>
  </div>
  @if (!simpleHorizontalInputSlider.controlInput.valid) {
    <div id="errorHorizontalInputSimpleSlider" role="alert" class="invalid-feedback">Please enter a valid value.</div>
  }
  <h3 class="mt-3">Double slider with inputs</h3>
  <form [formGroup]="doubleHorizontalInputSlider.sliderForm">
    <span>Label</span>
    <div class="row form-row align-items-center">
      <div class="col-auto d-none d-md-block">
        <input
          formControlName="controlInputMin"
          type="number"
          style="width: 80px"
          class="form-control"
          aria-label="Label minimum value"
          [attr.aria-errormessage]="
            !doubleControlInputMin.valid && !doubleControlInputMax.valid
              ? 'errorDoubleHorizontalInputSliderBoth'
              : 'errorDoubleHorizontalInputSliderMin'
          "
          [attr.aria-invalid]="!doubleControlInputMin.valid"
        />
      </div>
      <div class="col">
        <ngx-slider
          formControlName="sliderControl"
          #s2
          [options]="doubleHorizontalInputSlider.options"
          [dfSliderDirection]="s2"
        />
      </div>
      <div class="col-auto d-none d-md-block">
        <input
          formControlName="controlInputMax"
          type="number"
          style="width: 80px"
          class="form-control"
          aria-label="Label maximum value"
          [attr.aria-errormessage]="
            !doubleControlInputMin.valid && !doubleControlInputMax.valid
              ? 'errorDoubleHorizontalInputSliderBoth'
              : 'errorDoubleHorizontalInputSliderMax'
          "
          [attr.aria-invalid]="!doubleControlInputMax.valid"
        />
      </div>
    </div>
    <div class="row d-md-none form-row">
      <div class="col-auto">
        <input
          formControlName="controlInputMin"
          type="number"
          style="width: 80px"
          class="form-control"
          aria-label="Label minimum value"
          [attr.aria-errormessage]="
            !doubleControlInputMin.valid && !doubleControlInputMax.valid
              ? 'errorDoubleHorizontalInputSliderBoth'
              : 'errorDoubleHorizontalInputSliderMin'
          "
          [attr.aria-invalid]="!doubleControlInputMin.valid"
        />
      </div>
      <div class="col-auto align-self-center">
        <span> - </span>
      </div>
      <div class="col-auto">
        <input
          formControlName="controlInputMax"
          type="number"
          style="width: 80px"
          class="form-control"
          aria-label="Label maximum value"
          [attr.aria-errormessage]="
            !doubleControlInputMin.valid && !doubleControlInputMax.valid
              ? 'errorDoubleHorizontalInputSliderBoth'
              : 'errorDoubleHorizontalInputSliderMax'
          "
          [attr.aria-invalid]="!doubleControlInputMax.valid"
        />
      </div>
    </div>
    @if (!doubleControlInputMin.valid && !doubleControlInputMax.valid) {
      <div id="errorDoubleHorizontalInputSliderBoth" role="alert" class="invalid-feedback">
        Please enter a valid minimum and maximum value
      </div>
    } @else {
      @if (!doubleControlInputMin.valid) {
        <div id="errorDoubleHorizontalInputSliderMin" role="alert" class="invalid-feedback">
          Please enter a valid minimun value.
        </div>
      }
      @if (!doubleControlInputMax.valid) {
        <div id="errorDoubleHorizontalInputSliderMax" role="alert" class="invalid-feedback">
          Please enter a valid maximum value.
        </div>
      }
    }
  </form>
</div>
`},{name:`slider-inputs.ts`,code:`import { Component, inject } from '@angular/core';
import { Validators, ValidatorFn, AbstractControl, NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DfSliderModule } from '@design-factory/design-factory/slider';
import { debounceTime } from 'rxjs/operators';

enum RangeType {
  MIN,
  MAX
}

@Component({
  selector: 'df-demo-old-slider-inputs',
  templateUrl: './slider-inputs.html',
  imports: [DfSliderModule, ReactiveFormsModule]
})
export class NgbdSliderInputs {
  private readonly fb = inject(NonNullableFormBuilder);
  doubleControlInputMin = this.fb.control(20, [Validators.min(0), this.rangeValidator(RangeType.MIN).bind(this)]);
  doubleControlInputMax = this.fb.control(80, [Validators.max(100), this.rangeValidator(RangeType.MAX).bind(this)]);

  simpleHorizontalInputSlider = {
    controlSlider: this.fb.control(50),
    controlInput: this.fb.control(50, [Validators.min(0), Validators.max(100)]),
    options: {
      floor: 0,
      ceil: 100,
      showSelectionBar: true,
      hidePointerLabels: true,
      ariaLabelledBy: 'labelHorizontalInputSimpleSlider',
      ariaLabel: undefined, // needs to be set to \`undefined\` for arialLabeledBy to work
      animate: false
    }
  };

  doubleHorizontalInputSlider = {
    sliderForm: this.fb.group({
      sliderControl: this.fb.control([20, 80]),
      controlInputMin: this.doubleControlInputMin,
      controlInputMax: this.doubleControlInputMax
    }),
    options: {
      floor: 0,
      ceil: 100,
      hidePointerLabels: true,
      ariaLabel: 'Label minimum value',
      ariaLabelHigh: 'Label maximum value',
      animate: false
    }
  };

  constructor() {
    this.simpleHorizontalInputSlider.controlSlider.valueChanges
      .pipe(debounceTime(200))
      .subscribe((newValue) =>
        this.simpleHorizontalInputSlider.controlInput.patchValue(newValue, { emitEvent: false })
      );
    this.simpleHorizontalInputSlider.controlInput.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue !== undefined && this.simpleHorizontalInputSlider.controlInput.valid) {
        this.simpleHorizontalInputSlider.controlSlider.patchValue(newValue, { emitEvent: false });
      }
    });

    const sliderControl = this.doubleHorizontalInputSlider.sliderForm.get('sliderControl')!;
    sliderControl.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      this.doubleControlInputMin.patchValue(newValue[0], { emitEvent: false });
      this.doubleControlInputMax.patchValue(newValue[1], { emitEvent: false });
    });
    this.doubleControlInputMin.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue !== undefined && this.doubleControlInputMin.valid) {
        sliderControl.patchValue([newValue, sliderControl.value[1]], { emitEvent: false });
      }
    });
    this.doubleControlInputMax.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue !== undefined && this.doubleControlInputMax.valid) {
        sliderControl.patchValue([sliderControl.value[0], newValue], { emitEvent: false });
      }
    });
  }

  private rangeValidator(rangeType: RangeType): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      let test: boolean;
      if (rangeType === RangeType.MAX) {
        test = this.doubleControlInputMin ? control.value >= this.doubleControlInputMin.value : false;
      } else {
        test = this.doubleControlInputMax ? control.value <= this.doubleControlInputMax.value : false;
      }
      return test ? null : { range: { value: control.value } };
    };
  }
}
`}];this.mainImport={name:`NgbdSliderInputs`,path:`slider-inputs`,tag:`df-demo-old-slider-inputs`};this.componentName=`Deprecated Slider`}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-old-slider-inputs-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,t){i&1&&(fv(0,wt,1,0,`ng-template`,null,0,JN),lS(2,Ct,2,4,`df-portal-common-demo-compact`,1)(3,Et,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[ze,j,L,en],encapsulation:2})}};var je=class o{constructor(){this.zoomSlider={control:new X$1(50),options:{floor:0,ceil:100,showSelectionBar:!0,hideLimitLabels:!0,hidePointerLabels:!0,ariaLabelledBy:`labelInputZoomIcon`,ariaLabel:void 0,animate:!1}};this.soundSlider={control:new X$1(50),options:{floor:0,ceil:100,showSelectionBar:!0,hideLimitLabels:!0,hidePointerLabels:!0,ariaLabelledBy:`labelInputSoundIcon`,ariaLabel:void 0,animate:!1}}}change(e,i){e.setValue(e.value+i)}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-old-slider-icons`]],decls:21,vars:6,consts:[[`s1`,``],[`s2`,``],[1,`container-fluid`,`p-0`],[`id`,`labelInputZoomIcon`],[1,`row`,`form-row`,`align-items-center`],[1,`col-auto`],[`type`,`button`,`aria-label`,`Zoom down`,1,`btn`,`btn-outline-primary`,`df-btn-icononly`,`fa-light`,`fa-search-minus`,`df-btn-tertiary`,3,`click`],[1,`col`],[1,`df-slider-no-ticks`,3,`formControl`,`options`,`dfSliderDirection`],[`type`,`button`,`aria-label`,`Zoom up`,1,`btn`,`btn-outline-primary`,`df-btn-icononly`,`fa-light`,`fa-search-plus`,`df-btn-tertiary`,3,`click`],[`id`,`labelInputSoundIcon`],[`type`,`button`,`aria-label`,`Volume down`,1,`btn`,`btn-outline-primary`,`df-btn-icononly`,`fa-light`,`fa-volume-down`,`df-btn-tertiary`,3,`click`],[`type`,`button`,`aria-label`,`Volume up`,1,`btn`,`btn-outline-primary`,`df-btn-icononly`,`fa-light`,`fa-volume-up`,`df-btn-tertiary`,3,`click`]],template:function(i,t){if(i&1&&($s(0,`div`,2)(1,`span`,3),wN(2,`Label`),bd(),$s(3,`div`,4)(4,`div`,5)(5,`button`,6),Zv(`click`,function(){return t.change(t.zoomSlider.control,-5)}),bd()(),$s(6,`div`,7)(7,`ngx-slider`,8,0),p_(),bd()(),$s(9,`div`,5)(10,`button`,9),Zv(`click`,function(){return t.change(t.zoomSlider.control,5)}),bd()()(),$s(11,`span`,10),wN(12,`Label`),bd(),$s(13,`div`,4)(14,`div`,5)(15,`button`,11),Zv(`click`,function(){return t.change(t.soundSlider.control,-5)}),bd()(),$s(16,`div`,7)(17,`ngx-slider`,8,1),p_(),bd()(),$s(19,`div`,5)(20,`button`,12),Zv(`click`,function(){return t.change(t.soundSlider.control,5)}),bd()()()()),i&2){let n=JS(8),a=JS(18);ib(7),Sv(`formControl`,t.zoomSlider.control)(`options`,t.zoomSlider.options)(`dfSliderDirection`,n),h_(),ib(10),Sv(`formControl`,t.soundSlider.control)(`options`,t.soundSlider.options)(`dfSliderDirection`,a),h_()}},dependencies:[H,N,T,ar,Jn,Vn],encapsulation:2})}};function Ot(o,e){o&1&&Nv(0,`df-demo-old-slider-icons`)}function Lt(o,e){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let i=WS(),t=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function xt(o,e){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let i=WS(),t=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var Ge=class o{constructor(){this.title=k$(`With icons`);this.layout=k$(`default`);this.files=[{name:`slider-icons.html`,code:`<div class="container-fluid p-0">
  <span id="labelInputZoomIcon">Label</span>
  <div class="row form-row align-items-center">
    <div class="col-auto">
      <button
        class="btn btn-outline-primary df-btn-icononly fa-light fa-search-minus df-btn-tertiary"
        type="button"
        aria-label="Zoom down"
        (click)="change(zoomSlider.control, -5)"
      ></button>
    </div>
    <div class="col">
      <ngx-slider
        class="df-slider-no-ticks"
        #s1
        [formControl]="zoomSlider.control"
        [options]="zoomSlider.options"
        [dfSliderDirection]="s1"
      />
    </div>
    <div class="col-auto">
      <button
        class="btn btn-outline-primary df-btn-icononly fa-light fa-search-plus df-btn-tertiary"
        type="button"
        aria-label="Zoom up"
        (click)="change(zoomSlider.control, 5)"
      ></button>
    </div>
  </div>
  <span id="labelInputSoundIcon">Label</span>
  <div class="row form-row align-items-center">
    <div class="col-auto">
      <button
        class="btn btn-outline-primary df-btn-icononly fa-light fa-volume-down df-btn-tertiary"
        type="button"
        aria-label="Volume down"
        (click)="change(soundSlider.control, -5)"
      ></button>
    </div>
    <div class="col">
      <ngx-slider
        class="df-slider-no-ticks"
        #s2
        [formControl]="soundSlider.control"
        [options]="soundSlider.options"
        [dfSliderDirection]="s2"
      />
    </div>
    <div class="col-auto">
      <button
        class="btn btn-outline-primary df-btn-icononly fa-light fa-volume-up df-btn-tertiary"
        type="button"
        aria-label="Volume up"
        (click)="change(soundSlider.control, 5)"
      ></button>
    </div>
  </div>
</div>
`},{name:`slider-icons.ts`,code:`import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DfSliderModule } from '@design-factory/design-factory/slider';

@Component({
  selector: 'df-demo-old-slider-icons',
  templateUrl: './slider-icons.html',
  imports: [DfSliderModule, ReactiveFormsModule]
})
export class NgbdSliderIcons {
  zoomSlider = {
    control: new FormControl(50),
    options: {
      floor: 0,
      ceil: 100,
      showSelectionBar: true,
      hideLimitLabels: true,
      hidePointerLabels: true,
      ariaLabelledBy: 'labelInputZoomIcon',
      ariaLabel: undefined, // needs to be set to \`undefined\` for arialLabeledBy to work
      animate: false
    }
  };

  soundSlider = {
    control: new FormControl(50),
    options: {
      floor: 0,
      ceil: 100,
      showSelectionBar: true,
      hideLimitLabels: true,
      hidePointerLabels: true,
      ariaLabelledBy: 'labelInputSoundIcon',
      ariaLabel: undefined, // needs to be set to \`undefined\` for arialLabeledBy to work
      animate: false
    }
  };

  change(formControl: FormControl, value: number) {
    formControl.setValue(formControl.value + value);
  }
}
`}];this.mainImport={name:`NgbdSliderIcons`,path:`slider-icons`,tag:`df-demo-old-slider-icons`};this.componentName=`Deprecated Slider`}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-old-slider-icons-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,t){i&1&&(fv(0,Ot,1,0,`ng-template`,null,0,JN),lS(2,Lt,2,4,`df-portal-common-demo-compact`,1)(3,xt,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[je,j,L,en],encapsulation:2})}};var We=class o{constructor(){this.simpleDisabledSlider={value:50,options:{floor:0,ceil:100,disabled:!0,ariaLabelledBy:`disabledSimpleSliderId`,animate:!1}};this.doubleDisabledSlider={minValue:20,maxValue:80,options:{floor:0,ceil:100,disabled:!0,ariaLabel:`Label minimum value`,ariaLabelHigh:`Label maximum value`,animate:!1}}}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-old-slider-disabled`]],decls:8,vars:7,consts:[[`s1`,``],[`s2`,``],[`id`,`disabledSimpleSliderId`],[3,`valueChange`,`value`,`options`,`dfSliderDirection`],[3,`valueChange`,`highValueChange`,`value`,`highValue`,`options`,`dfSliderDirection`]],template:function(i,t){if(i&1){let n=TS();$s(0,`span`,2),wN(1,`Label`),bd(),$s(2,`ngx-slider`,3,0),wE(`valueChange`,function(p){return Sp(n),_N(t.simpleDisabledSlider.value,p)||(t.simpleDisabledSlider.value=p),Np(p)}),bd(),$s(4,`span`),wN(5,`Label`),bd(),$s(6,`ngx-slider`,4,1),wE(`valueChange`,function(p){return Sp(n),_N(t.doubleDisabledSlider.minValue,p)||(t.doubleDisabledSlider.minValue=p),Np(p)})(`highValueChange`,function(p){return Sp(n),_N(t.doubleDisabledSlider.maxValue,p)||(t.doubleDisabledSlider.maxValue=p),Np(p)}),bd()}if(i&2){let n=JS(3),a=JS(7);ib(2),TE(`value`,t.simpleDisabledSlider.value),Sv(`options`,t.simpleDisabledSlider.options)(`dfSliderDirection`,n),ib(4),TE(`value`,t.doubleDisabledSlider.minValue)(`highValue`,t.doubleDisabledSlider.maxValue),Sv(`options`,t.doubleDisabledSlider.options)(`dfSliderDirection`,a)}},dependencies:[H,N,T],encapsulation:2})}};function Dt(o,e){o&1&&Nv(0,`df-demo-old-slider-disabled`)}function Tt(o,e){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let i=WS(),t=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function It(o,e){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let i=WS(),t=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var Qe=class o{constructor(){this.title=k$(`Disabled`);this.layout=k$(`default`);this.files=[{name:`slider-disabled.html`,code:`<span id="disabledSimpleSliderId">Label</span>
<ngx-slider
  [(value)]="simpleDisabledSlider.value"
  #s1
  [options]="simpleDisabledSlider.options"
  [dfSliderDirection]="s1"
/>
<span>Label</span>
<ngx-slider
  [(value)]="doubleDisabledSlider.minValue"
  #s2
  [(highValue)]="doubleDisabledSlider.maxValue"
  [options]="doubleDisabledSlider.options"
  [dfSliderDirection]="s2"
/>
`},{name:`slider-disabled.ts`,code:`import { Component } from '@angular/core';
import { DfSliderModule } from '@design-factory/design-factory/slider';

@Component({
  selector: 'df-demo-old-slider-disabled',
  templateUrl: './slider-disabled.html',
  imports: [DfSliderModule]
})
export class NgbdSliderDisabled {
  simpleDisabledSlider = {
    value: 50,
    options: {
      floor: 0,
      ceil: 100,
      disabled: true,
      ariaLabelledBy: 'disabledSimpleSliderId',
      animate: false
    }
  };

  doubleDisabledSlider = {
    minValue: 20,
    maxValue: 80,
    options: {
      floor: 0,
      ceil: 100,
      disabled: true,
      ariaLabel: 'Label minimum value',
      ariaLabelHigh: 'Label maximum value',
      animate: false
    }
  };
}
`}];this.mainImport={name:`NgbdSliderDisabled`,path:`slider-disabled`,tag:`df-demo-old-slider-disabled`};this.componentName=`Deprecated Slider`}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-old-slider-disabled-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,t){i&1&&(fv(0,Dt,1,0,`ng-template`,null,0,JN),lS(2,Tt,2,4,`df-portal-common-demo-compact`,1)(3,It,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[We,j,L,en],encapsulation:2})}};function Mt(o,e){o&1&&($s(0,`div`,11),wN(1,`Please enter a valid value.`),bd())}function Vt(o,e){o&1&&($s(0,`div`,16),wN(1,`Please enter a valid value.`),bd())}function Ht(o,e){o&1&&($s(0,`div`,21),wN(1,`Please enter a valid value.`),bd())}var qe=class o{constructor(){this.largeInputSlider={controlSlider:new X$1(50),controlInput:new X$1(50,[Ce.min(0),Ce.max(100)]),options:{floor:0,ceil:100,showSelectionBar:!0,hidePointerLabels:!0,ariaLabelledBy:`labelLargeSlider`,ariaLabel:void 0,animate:!1}};this.defaultInputSlider={controlSlider:new X$1(50),controlInput:new X$1(50,[Ce.min(0),Ce.max(100)]),options:{floor:0,ceil:100,showSelectionBar:!0,hidePointerLabels:!0,ariaLabelledBy:`labelDefaultSlider`,ariaLabel:void 0,animate:!1}};this.smallInputSlider={controlSlider:new X$1(50),controlInput:new X$1(50,[Ce.min(0),Ce.max(100)]),options:{floor:0,ceil:100,showSelectionBar:!0,hidePointerLabels:!0,ariaLabelledBy:`labelSmallSlider`,ariaLabel:void 0,animate:!1}};this.largeInputSlider.controlSlider.valueChanges.pipe(ED(200)).subscribe(e=>this.largeInputSlider.controlInput.patchValue(e,{emitEvent:!1})),this.largeInputSlider.controlInput.valueChanges.pipe(ED(200)).subscribe(e=>{e&&this.largeInputSlider.controlInput.valid&&this.largeInputSlider.controlSlider.patchValue(e,{emitEvent:!1})}),this.defaultInputSlider.controlSlider.valueChanges.pipe(ED(200)).subscribe(e=>this.defaultInputSlider.controlInput.patchValue(e,{emitEvent:!1})),this.defaultInputSlider.controlInput.valueChanges.pipe(ED(200)).subscribe(e=>{e&&this.defaultInputSlider.controlInput.valid&&this.defaultInputSlider.controlSlider.patchValue(e,{emitEvent:!1})}),this.smallInputSlider.controlSlider.valueChanges.pipe(ED(200)).subscribe(e=>this.smallInputSlider.controlInput.patchValue(e,{emitEvent:!1})),this.smallInputSlider.controlInput.valueChanges.pipe(ED(200)).subscribe(e=>{e&&this.smallInputSlider.controlInput.valid&&this.smallInputSlider.controlSlider.patchValue(e,{emitEvent:!1})})}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-old-slider-sizing`]],decls:37,vars:18,consts:[[`s3`,``],[`s2`,``],[`s1`,``],[1,`container-fluid`,`p-0`],[1,`mb-5`,`form-sm`],[`id`,`labelSmallSlider`,`for`,`inputSmallSlider`,1,`form-label`],[1,`row`,`form-row`,`align-items-center`],[1,`col`],[1,`df-slider-sm`,3,`formControl`,`options`,`dfSliderDirection`],[1,`col-auto`],[`type`,`number`,`min`,`0`,`max`,`100`,`id`,`inputSmallSlider`,`aria-errormessage`,`errorSmallSlider`,1,`form-control`,2,`width`,`80px`,3,`formControl`],[`id`,`errorSmallSlider`,`role`,`alert`,1,`invalid-feedback`],[1,`mb-5`],[`id`,`labelDefaultSlider`,`for`,`inputDefaultSlider`,1,`form-label`],[3,`formControl`,`options`,`dfSliderDirection`],[`type`,`number`,`min`,`0`,`max`,`100`,`id`,`inputDefaultSlider`,`aria-errormessage`,`errorDefaultSlider`,1,`form-control`,2,`width`,`80px`,3,`formControl`],[`id`,`errorDefaultSlider`,`role`,`alert`,1,`invalid-feedback`],[1,`form-lg`],[`id`,`labelLargeSlider`,`for`,`inputLargeSlider`,1,`form-label`],[1,`df-slider-lg`,3,`formControl`,`options`,`dfSliderDirection`],[`type`,`number`,`min`,`0`,`max`,`100`,`id`,`inputLargeSlider`,`aria-errormessage`,`errorLargeSlider`,1,`form-control`,2,`width`,`80px`,3,`formControl`],[`id`,`errorLargeSlider`,`role`,`alert`,1,`invalid-feedback`]],template:function(i,t){if(i&1&&($s(0,`div`,3)(1,`h3`),wN(2,`Small`),bd(),$s(3,`div`,4)(4,`label`,5),wN(5,`Label`),bd(),$s(6,`div`,6)(7,`div`,7)(8,`ngx-slider`,8,0),p_(),bd()(),$s(10,`div`,9)(11,`input`,10),p_(),bd()()(),lS(12,Mt,2,0,`div`,11),bd(),$s(13,`h3`),wN(14,`Default`),bd(),$s(15,`div`,12)(16,`label`,13),wN(17,`Label`),bd(),$s(18,`div`,6)(19,`div`,7)(20,`ngx-slider`,14,1),p_(),bd()(),$s(22,`div`,9)(23,`input`,15),p_(),bd()()(),lS(24,Vt,2,0,`div`,16),bd(),$s(25,`h3`),wN(26,`Large`),bd(),$s(27,`div`,17)(28,`label`,18),wN(29,`Label`),bd(),$s(30,`div`,6)(31,`div`,7)(32,`ngx-slider`,19,2),p_(),bd()(),$s(34,`div`,9)(35,`input`,20),p_(),bd()()(),lS(36,Ht,2,0,`div`,21),bd()()),i&2){let n=JS(9),a=JS(21),p=JS(33);ib(8),Sv(`formControl`,t.smallInputSlider.controlSlider)(`options`,t.smallInputSlider.options)(`dfSliderDirection`,n),h_(),ib(3),Sv(`formControl`,t.smallInputSlider.controlInput),Mv(`aria-invalid`,!t.smallInputSlider.controlInput.valid),h_(),ib(),dS(t.smallInputSlider.controlInput.valid?-1:12),ib(8),Sv(`formControl`,t.defaultInputSlider.controlSlider)(`options`,t.defaultInputSlider.options)(`dfSliderDirection`,a),h_(),ib(3),Sv(`formControl`,t.defaultInputSlider.controlInput),Mv(`aria-invalid`,!t.defaultInputSlider.controlInput.valid),h_(),ib(),dS(t.defaultInputSlider.controlInput.valid?-1:24),ib(8),Sv(`formControl`,t.largeInputSlider.controlSlider)(`options`,t.largeInputSlider.options)(`dfSliderDirection`,p),h_(),ib(3),Sv(`formControl`,t.largeInputSlider.controlInput),Mv(`aria-invalid`,!t.largeInputSlider.controlInput.valid),h_(),ib(),dS(t.largeInputSlider.controlInput.valid?-1:36)}},dependencies:[H,N,T,ar,et$1,mn,Jn,on,nn,Vn],encapsulation:2})}};function Nt(o,e){o&1&&Nv(0,`df-demo-old-slider-sizing`)}function Pt(o,e){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let i=WS(),t=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function _t(o,e){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let i=WS(),t=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var Ke=class o{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`slider-sizing.html`,code:`<div class="container-fluid p-0">
  <h3>Small</h3>
  <div class="mb-5 form-sm">
    <label id="labelSmallSlider" for="inputSmallSlider" class="form-label">Label</label>
    <div class="row form-row align-items-center">
      <div class="col">
        <ngx-slider
          class="df-slider-sm"
          [formControl]="smallInputSlider.controlSlider"
          #s3
          [options]="smallInputSlider.options"
          [dfSliderDirection]="s3"
        />
      </div>
      <div class="col-auto">
        <input
          [formControl]="smallInputSlider.controlInput"
          type="number"
          min="0"
          max="100"
          style="width: 80px"
          class="form-control"
          id="inputSmallSlider"
          [attr.aria-invalid]="!smallInputSlider.controlInput.valid"
          aria-errormessage="errorSmallSlider"
        />
      </div>
    </div>
    @if (!smallInputSlider.controlInput.valid) {
      <div id="errorSmallSlider" role="alert" class="invalid-feedback">Please enter a valid value.</div>
    }
  </div>
  <h3>Default</h3>
  <div class="mb-5">
    <label id="labelDefaultSlider" for="inputDefaultSlider" class="form-label">Label</label>
    <div class="row form-row align-items-center">
      <div class="col">
        <ngx-slider
          [formControl]="defaultInputSlider.controlSlider"
          #s2
          [options]="defaultInputSlider.options"
          [dfSliderDirection]="s2"
        />
      </div>
      <div class="col-auto">
        <input
          [formControl]="defaultInputSlider.controlInput"
          type="number"
          min="0"
          max="100"
          style="width: 80px"
          class="form-control"
          id="inputDefaultSlider"
          [attr.aria-invalid]="!defaultInputSlider.controlInput.valid"
          aria-errormessage="errorDefaultSlider"
        />
      </div>
    </div>
    @if (!defaultInputSlider.controlInput.valid) {
      <div id="errorDefaultSlider" role="alert" class="invalid-feedback">Please enter a valid value.</div>
    }
  </div>
  <h3>Large</h3>
  <div class="form-lg">
    <label id="labelLargeSlider" for="inputLargeSlider" class="form-label">Label</label>
    <div class="row form-row align-items-center">
      <div class="col">
        <ngx-slider
          class="df-slider-lg"
          #s1
          [formControl]="largeInputSlider.controlSlider"
          [options]="largeInputSlider.options"
          [dfSliderDirection]="s1"
        />
      </div>
      <div class="col-auto">
        <input
          [formControl]="largeInputSlider.controlInput"
          type="number"
          min="0"
          max="100"
          style="width: 80px"
          class="form-control"
          id="inputLargeSlider"
          [attr.aria-invalid]="!largeInputSlider.controlInput.valid"
          aria-errormessage="errorLargeSlider"
        />
      </div>
    </div>
    @if (!largeInputSlider.controlInput.valid) {
      <div id="errorLargeSlider" role="alert" class="invalid-feedback">Please enter a valid value.</div>
    }
  </div>
</div>
`},{name:`slider-sizing.ts`,code:`import { Component } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { DfSliderModule } from '@design-factory/design-factory/slider';
import { debounceTime } from 'rxjs/operators';

@Component({
  selector: 'df-demo-old-slider-sizing',
  templateUrl: './slider-sizing.html',
  imports: [DfSliderModule, ReactiveFormsModule]
})
export class NgbdSliderSizes {
  largeInputSlider = {
    controlSlider: new FormControl(50),
    controlInput: new FormControl(50, [Validators.min(0), Validators.max(100)]),
    options: {
      floor: 0,
      ceil: 100,
      showSelectionBar: true,
      hidePointerLabels: true,
      ariaLabelledBy: 'labelLargeSlider',
      ariaLabel: undefined, // needs to be set to \`undefined\` for arialLabeledBy to work
      animate: false
    }
  };

  defaultInputSlider = {
    controlSlider: new FormControl(50),
    controlInput: new FormControl(50, [Validators.min(0), Validators.max(100)]),
    options: {
      floor: 0,
      ceil: 100,
      showSelectionBar: true,
      hidePointerLabels: true,
      ariaLabelledBy: 'labelDefaultSlider',
      ariaLabel: undefined, // needs to be set to \`undefined\` for arialLabeledBy to work
      animate: false
    }
  };

  smallInputSlider = {
    controlSlider: new FormControl(50),
    controlInput: new FormControl(50, [Validators.min(0), Validators.max(100)]),
    options: {
      floor: 0,
      ceil: 100,
      showSelectionBar: true,
      hidePointerLabels: true,
      ariaLabelledBy: 'labelSmallSlider',
      ariaLabel: undefined, // needs to be set to \`undefined\` for arialLabeledBy to work
      animate: false
    }
  };

  constructor() {
    this.largeInputSlider.controlSlider.valueChanges
      .pipe(debounceTime(200))
      .subscribe((newValue) => this.largeInputSlider.controlInput.patchValue(newValue, { emitEvent: false }));
    this.largeInputSlider.controlInput.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue && this.largeInputSlider.controlInput.valid) {
        this.largeInputSlider.controlSlider.patchValue(newValue, { emitEvent: false });
      }
    });
    this.defaultInputSlider.controlSlider.valueChanges
      .pipe(debounceTime(200))
      .subscribe((newValue) => this.defaultInputSlider.controlInput.patchValue(newValue, { emitEvent: false }));
    this.defaultInputSlider.controlInput.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue && this.defaultInputSlider.controlInput.valid) {
        this.defaultInputSlider.controlSlider.patchValue(newValue, { emitEvent: false });
      }
    });
    this.smallInputSlider.controlSlider.valueChanges
      .pipe(debounceTime(200))
      .subscribe((newValue) => this.smallInputSlider.controlInput.patchValue(newValue, { emitEvent: false }));
    this.smallInputSlider.controlInput.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue && this.smallInputSlider.controlInput.valid) {
        this.smallInputSlider.controlSlider.patchValue(newValue, { emitEvent: false });
      }
    });
  }
}
`}];this.mainImport={name:`NgbdSliderSizes`,path:`slider-sizing`,tag:`df-demo-old-slider-sizing`};this.componentName=`Deprecated Slider`}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-old-slider-sizing-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,t){i&1&&(fv(0,Nt,1,0,`ng-template`,null,0,JN),lS(2,Pt,2,4,`df-portal-common-demo-compact`,1)(3,_t,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[qe,j,L,en],encapsulation:2})}};var ti=class o{static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`md-route-components-slider-deprecated-examples`]],decls:114,vars:0,consts:[[`routerLink`,`/components/input`],[`routerLink`,`/components/icon`],[1,`mb-5`]],template:function(i,t){i&1&&(Nv(0,`df-demo-old-slider-simple-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Indicate with the label which `),$s(8,`strong`),wN(9,`value`),bd(),wN(10,` the slider is changing.`),bd(),wN(11,`
`),$s(12,`li`),wN(13,`Display the slider `),$s(14,`strong`),wN(15,`minimum and maximum`),bd(),wN(16,` values.`),bd(),wN(17,`
`),$s(18,`li`),wN(19,`For slider time, step must be a `),$s(20,`strong`),wN(21,`multiple of 15 minutes`),bd(),wN(22,`.`),bd(),wN(23,`
`),$s(24,`li`)(25,`strong`),wN(26,`Value and label`),bd(),wN(27,` are mandatory.`),bd(),wN(28,`
`),$s(29,`li`),wN(30,`Changes made with sliders are `),$s(31,`strong`),wN(32,`immediate`),bd(),wN(33,`, allowing the user to make slider adjustments while determining a selection.`),bd(),wN(34,`
`),$s(35,`li`),wN(36,`Use `),$s(37,`strong`)(38,`a`,0),wN(39,`inputs`),bd(),wN(40,` instead of slider on mobile`),bd(),wN(41,` to improve usability.`),bd(),wN(42,`
`),$s(43,`li`)(44,`strong`),wN(45,`Add aria-label`),bd(),wN(46,` to describe `),$s(47,`a`,1),wN(48,`icons`),bd(),wN(49,` to screen reader.`),bd(),wN(50,`
`),bd(),wN(51,`
`),bd(),wN(52,`
`),$s(53,`df-md-donts`)(54,`ul`),wN(55,`
`),$s(56,`li`),wN(57,`Avoid sliders that have `),$s(58,`strong`),wN(59,`a lot of steps`),bd(),wN(60,`.`),bd(),wN(61,`
`),bd(),wN(62,`
`),bd(),wN(63,`
`),bd(),Nv(64,`df-demo-old-slider-double-wrapped`),$s(65,`df-md-col-2`),wN(66,`
`),$s(67,`df-md-dos`)(68,`ul`),wN(69,`
`),$s(70,`li`),wN(71,`Range values are used to describe the `),$s(72,`strong`),wN(73,`range in numbers`),bd(),wN(74,`.`),bd(),wN(75,`
`),bd(),wN(76,`
`),bd(),wN(77,`
`),$s(78,`df-md-donts`)(79,`ul`),wN(80,`
`),$s(81,`li`),wN(82,`Avoid sliders for `),$s(83,`strong`),wN(84,`ranges that are too small`),bd(),wN(85,` (for example: `),$s(86,`strong`),wN(87,`1-3`),bd(),wN(88,`).`),bd(),wN(89,`
`),bd(),wN(90,`
`),bd(),wN(91,`
`),bd(),Nv(92,`df-demo-old-slider-layout-wrapped`)(93,`df-demo-old-slider-inputs-wrapped`),$s(94,`df-md-col-2`),wN(95,`
`),$s(96,`df-md-dos`)(97,`ul`),wN(98,`
`),$s(99,`li`),wN(100,`Editable numeric values allow users to set the `),$s(101,`strong`),wN(102,`exact value of a slider`),bd(),wN(103,`.`),bd(),wN(104,`
`),bd(),wN(105,`
`),bd(),wN(106,`
`),$s(107,`df-md-donts`)(108,`div`,2),wN(109,`N/A`),bd()(),wN(110,`
`),bd(),Nv(111,`df-demo-old-slider-icons-wrapped`)(112,`df-demo-old-slider-disabled-wrapped`)(113,`df-demo-old-slider-sizing-wrapped`))},dependencies:[ke,c,_,Lt$1,h,Be,Ae,Ue,Ge,Qe,Ke],encapsulation:2})}};export{ti as default};