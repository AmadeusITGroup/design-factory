import{t as i}from"./chunk-lFp2AcgG.js";import{n as j,t as L}from"./chunk-Cm9LYJln.js";import{r as h,t as _}from"./chunk-C8CDb_4z.js";import{t as c}from"./chunk-DDZz5_Wx.js";import"./chunk-bKv5zsFQ.js";import"./chunk-nbDyqapC.js";import{$a as Sv,$s as wN,$t as h$1,B as Wt,Ca as Lo,Ea as Mv,Es as nE,Fa as Od,Gs as tE,Ho as bd,Hs as sp,Ia as Ov,Io as _o,K as rr,Ki as BN,La as P$,Li as rn,Ls as q$,Ma as Nv,Ms as pS,N as g,No as Zv,Ns as p_,Oi as en,Qa as Sp,Sa as LN,Uo as cE,Us as ss,Vi as $s,Vs as sM,Wo as cM,Xi as EE,Xn as I$1,Yo as dS,Zn as M$1,_s as k$,ca as I,co as V$,do as Vr,fc as r,fo as WN,fs as ib,j as M$2,ja as Np,js as pN,lc as zN,lo as VN,ls as h_,ma as JS,ms as it$1,no as TS,ns as gS,pa as JN,pc as s,po as WS,qo as dM,ss as hS,st as mt$1,ti as U,ts as fv,va as KS,vn as p,vs as ko,ws as mM,x as U$1,xs as lS,yo as YN,zi as $N,zs as ql}from"./main-WZZTA22C.js";import"./chunk-jfgWq12I.js";var v=class n{constructor(){this.setFocus=!1;this._stepperState$=new Vr({steps:[],active:0,isLinear:!1,isInline:!1,isVertical:!1});this._state={steps:[],active:0,isLinear:!1,isInline:!1,isVertical:!1};this._completedLabel=`Completed`;this._warningLabel=`Warning`;this._stepperAriaLabel=`Stepper`}get state(){return this._state}get completedLabel(){return this._completedLabel}set completedLabel(t){this._completedLabel=t}get warningLabel(){return this._warningLabel}set warningLabel(t){this._warningLabel=t}get stepperAriaLabel(){return this._stepperAriaLabel}set stepperAriaLabel(t){this._stepperAriaLabel=t}get stepperState$(){return this._stepperState$.asObservable()}initStepperState(t){this._state=this.normalizeState(t),this.dispatchStepperState()}normalizeState(t){let e=[];for(let i=0;i<t.steps.length;i++)t.steps[i].warning?e.push(s(r({},t.steps[i]),{type:`warning`})):t.steps[i].completed?e.push(s(r({},t.steps[i]),{type:`completed`})):i===t.active||t.steps[i].visited?e.push(s(r({},t.steps[i]),{type:`visited`,visited:!0})):e.push(s(r({},t.steps[i]),{type:`future`,visited:!1}));return s(r({},t),{steps:e})}getStepNumberLabel(t){return`${t+1}`}resetFocus(){this.setFocus=!1}setLinear(t){this._state.isLinear=t,this.dispatchStepperState()}setInline(t){this._state.isInline=t,this.dispatchStepperState()}setVertical(t){this._state.isVertical=t,this.dispatchStepperState()}selectStep(t){t<0||t>=this._state.steps.length||(this._state.active=t,this.updateStepperState())}selectWithFocus(t){t<0||t>=this._state.steps.length||(this.setFocus=!0,this.selectStep(t))}completeStep(t){t<0||t>=this._state.steps.length||(this._state.steps[t].completed=!0,this._state.steps[t].warning=!1,this.updateStepperState())}completeStepAndGoNext(t){this.completeStep(t),this.selectStep(t+1)}makeWarning(t,e){t<0||t>=this._state.steps.length||(this._state.steps[t].warning=!0,this._state.steps[t].completed=!1,this._state.steps[t].warningLabel=e||(this._state.steps[t].warningLabel?this._state.steps[t].warningLabel:this._state.steps[t].label),this.updateStepperState())}removeWarning(t){t<0||t>=this._state.steps.length||(this._state.steps[t].warning=!1,this.updateStepperState())}dispatchStepperState(){this._stepperState$.next(this._state)}updateStepperState(){this._state=this.normalizeState(this._state),this.dispatchStepperState()}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵprov=ko({token:n,factory:n.ɵfac,autoProvided:!1})}};var He=`df-stepper-step`;var Y=class n{constructor(){this.unlistener=[];this.renderer2=I(ql);this.element=I(Lo)}ngOnInit(){this.unlistener.push(this.renderer2.listen(this.element.nativeElement,`focus`,()=>{this.handleFocusTabIndex()})),this.unlistener.push(this.renderer2.listen(this.element.nativeElement,`blur`,t=>{this.handleBlurTabIndex(t)}))}handleFocusTabIndex(){this.element.nativeElement.tabIndex=0}handleBlurTabIndex(t){t.relatedTarget&&`classList`in t.relatedTarget&&t.relatedTarget.classList.contains(He)&&(this.element.nativeElement.tabIndex=-1)}ngOnDestroy(){this.unlistener.forEach(t=>t())}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵdir=dM({type:n,selectors:[[``,`dfStepperStep`,``]],exportAs:[`dfStepperStep`]})}};var B=class n{constructor(){this.stepperService=I(v);this.element=I(Lo);this.rtlDirectionService=I(i)}ngOnInit(){this.direction=this.rtlDirectionService.getPageDirection(this.element)}handleEnterDown(){this.handleSelect()}handleSpaceDown(){this.handleSelect()}handleGoPrevious(){this.direction===`ltr`?this.arrowLeftInnerHandler():this.arrowRightInnerHandler()}handleGoNext(){this.direction===`ltr`?this.arrowRightInnerHandler():this.arrowLeftInnerHandler()}handleKeyDownRight(t){this.stepperService.state.isVertical||(this.stepperService.resetFocus(),this.handleGoNext(),t.preventDefault())}handleKeyDownLeft(t){this.stepperService.state.isVertical||(this.stepperService.resetFocus(),this.handleGoPrevious(),t.preventDefault())}handleKeyDownDown(t){this.stepperService.state.isVertical&&(this.stepperService.resetFocus(),this.handleGoNext(),t.preventDefault())}handleKeyDownUp(t){this.stepperService.state.isVertical&&(this.stepperService.resetFocus(),this.handleGoPrevious(),t.preventDefault())}getSteps(){return this.element.nativeElement.querySelectorAll(`:scope .${He}`)}handleSelect(){let t=this.getSteps(),e=Array.prototype.indexOf.call(t,document.activeElement);e!==-1&&t[e].click()}arrowRightInnerHandler(){let t=this.getSteps(),e=Array.prototype.indexOf.call(t,document.activeElement);e!==-1&&(e===t.length-1?t[0].focus():t[e+1].focus())}arrowLeftInnerHandler(){let t=this.getSteps(),e=Array.prototype.indexOf.call(t,document.activeElement);e!==-1&&(e===0?t[t.length-1].focus():t[e-1].focus())}ngAfterViewChecked(){this.stepperService.setFocus&&(this.getSteps()[this.stepperService.state.active].focus(),this.stepperService.resetFocus())}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵdir=dM({type:n,selectors:[[``,`dfStepperLogic`,``]],hostBindings:function(e,i){e&1&&Zv(`keydown.enter`,function(){return i.handleEnterDown()})(`keydown.space`,function(){return i.handleSpaceDown()})(`keydown.arrowRight`,function(m){return i.handleKeyDownRight(m)})(`keydown.arrowLeft`,function(m){return i.handleKeyDownLeft(m)})(`keydown.arrowDown`,function(m){return i.handleKeyDownDown(m)})(`keydown.arrowUp`,function(m){return i.handleKeyDownUp(m)})},exportAs:[`dfStepperLogic`]})}};var Ke=(n,t,e,i,p,m)=>({active:n,"flex-column":t,"df-stepper-step-warning":e,"df-stepper-step-completed":i,"df-stepper-step-visited":p,"df-stepper-step-future":m});var Qe=(n,t,e,i,p,m,T,Ue,We,Ge,qe)=>({"df-stepper-step-circle":!0,"df-stepper-icon":n,"fa-check":t,"df-stepper-outline-number-future":e,"df-stepper-outline-number-visited":i,"df-stepper-outline-number":p,"fw-medium":m,"df-stepper-outline-icon":T,"fa-exclamation-triangle":Ue,"d-flex":We,"justify-content-center":Ge,"align-items-center":qe});var Ye=n=>({$implicit:n});var Je=(n,t,e)=>({state:n,index:t,service:e});var Xe=(n,t)=>t.id;function Ze(n,t){n&1&&($s(0,`div`,6),Nv(1,`div`,7),bd())}function et(n,t){if(n&1&&($s(0,`div`,3)(1,`div`,4),Nv(2,`div`,5),bd(),lS(3,Ze,2,0,`div`,6),bd()),n&2){let e=t.$implicit;ib(3),dS(e?-1:3)}}function tt(n,t){if(n&1&&($s(0,`span`,9),wN(1),bd()),n&2){let e=WS().$index,i=WS(2);ib(),EE(i.stepperService.getStepNumberLabel(e))}}function nt(n,t){if(n&1&&($s(0,`span`,11),wN(1),bd()),n&2){let e=WS(3);ib(),EE(e.stepperService.warningLabel)}}function it(n,t){if(n&1&&($s(0,`span`,16),wN(1),bd()),n&2){let e=WS().$implicit,i=WS();cE(`ms-4`,i.isInline||i.isVertical),ib(),EE(e.optionalLabel)}}function rt(n,t){if(n&1&&($s(0,`span`,11),wN(1),bd()),n&2){let e=WS(3);ib(),EE(e.stepperService.completedLabel)}}function at(n,t){if(n&1&&Ov(0,14),n&2){let e=WS(2);WS();let i=JS(1);Sv(`ngTemplateOutlet`,i)(`ngTemplateOutletContext`,VN(2,Ye,e.isInline))}}function ot(n,t){}function pt(n,t){if(n&1&&fv(0,ot,0,0,`ng-template`,14),n&2){let e=WS(2).$index,i=WS(),p=WS();Sv(`ngTemplateOutlet`,p.mapStepToContent.get(e)||null)(`ngTemplateOutletContext`,BN(2,Je,i,e,p.stepperService))}}function st(n,t){if(n&1&&($s(0,`div`,17),lS(1,pt,1,6,null,14),bd()),n&2){let e=WS(),i=e.$implicit,p=e.$index,m=WS(),T=WS();cE(`d-none`,m.steps.length-1===p),Sv(`id`,i.ariaControl),ib(),dS(T.mapStepToContent.has(p)&&m.active===p?1:-1)}}function lt(n,t){if(n&1){let e=TS();$s(0,`button`,8,1),Zv(`click`,function(){let p=Sp(e).$index,m=WS(2);return Np(m.stepperService.selectWithFocus(p))}),$s(2,`div`),lS(3,tt,2,1,`span`,9),bd(),$s(4,`div`,10),lS(5,nt,2,1,`span`,11),$s(6,`span`,12),wN(7),bd(),lS(8,it,2,3,`span`,13),lS(9,rt,2,1,`span`,11),bd()(),lS(10,at,1,4,`ng-container`,14),lS(11,st,2,4,`div`,15)}if(n&2){let e=t.$implicit,i=t.$index,p=WS(),m=WS();pN($N(29,Ke,i===p.active,!p.isInline&&!p.isVertical,e.type===`warning`,e.type===`completed`,e.type===`visited`,e.type===`future`)),Sv(`disabled`,p.isLinear&&e.type===`future`),Mv(`tabIndex`,i===p.active?0:-1)(`aria-selected`,i===p.active?`true`:`false`)(`aria-posinset`,i+1)(`aria-setsize`,p.steps.length)(`aria-controls`,e.ariaControl),ib(2),pN(WN(36,Qe,[e.type===`completed`,e.type===`completed`,e.type===`future`,e.type===`visited`,e.type===`future`||e.type===`visited`,e.type===`visited`,e.type===`warning`,e.type===`warning`,e.type!==`warning`&&e.type!==`completed`,e.type!==`warning`&&e.type!==`completed`,e.type!==`warning`&&e.type!==`completed`])),ib(),dS(e.type!==`warning`&&e.type!==`completed`?3:-1),ib(),cE(`mt-1`,!p.isInline)(`d-none`,!p.isVertical)(`d-sm-flex`,!p.isVertical)(`d-flex`,p.isVertical),ib(),dS(e.type===`warning`?5:-1),ib(),pN(m.stepperLabelClasses),cE(`ms-4`,p.isInline||p.isVertical),ib(),EE(e.label),ib(),dS(e.optionalLabel?8:-1),ib(),dS(e.completed?9:-1),ib(),dS(!p.isVertical&&i<p.steps.length-1?10:-1),ib(),dS(p.isVertical&&i<p.steps.length?11:-1)}}function ct(n,t){n&1&&hS(0,lt,12,48,null,null,Xe),n&2&&gS(t.steps)}function mt(n,t){if(n&1&&($s(0,`div`,18)(1,`span`,12),wN(2),bd()()),n&2){let e=t,i=WS();cE(`d-block`,!e.isVertical)(`d-sm-none`,!e.isVertical)(`d-none`,e.isVertical),ib(),pN(i.stepperLabelClasses),ib(),EE(e.steps[e.active].label)}}var M=class n{constructor(){this.templateRef=I(_o);this.dfStepperStepContent=k$(-1,{transform:t=>q$(t,-1)})}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵdir=dM({type:n,selectors:[[`ng-template`,`dfStepperStepContent`,``]],inputs:{dfStepperStepContent:[1,`dfStepperStepContent`]}})}};var E=class n{constructor(){this.stepperService=I(v);this.mapStepToContent=/* @__PURE__ */ new Map;this.tplStepsContent=V$(M);this.state=it$1(void 0);this.stepperLabelClasses=`d-block fw-medium text-truncate`;this.stepperService.stepperState$.pipe(U()).subscribe(t=>{this.state.set(t)})}ngAfterContentInit(){this.tplStepsContent().forEach(t=>{t.dfStepperStepContent()!==-1&&this.mapStepToContent.set(t.dfStepperStepContent(),t.templateRef)})}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[``,`dfStepper`,``]],contentQueries:function(e,i,p){e&1&&tE(p,i.tplStepsContent,M,4),e&2&&KS()},hostAttrs:[`role`,`tablist`,1,`df-stepper`,`mb-2`,`d-flex`],hostVars:6,hostBindings:function(e,i){e&2&&(Mv(`aria-label`,i.stepperService.stepperAriaLabel)(`aria-orientation`,i.state()?.isVertical?`vertical`:null),cE(`align-items-start`,i.state()?.isVertical)(`flex-column`,i.state()?.isVertical))},features:[mM([B])],decls:5,vars:4,consts:[[`myStepperLine`,``],[`stepbasic`,``],[1,`text-primary`,`mb-2`,3,`d-block`,`d-sm-none`,`d-none`],[1,`df-stepper-line-wrapper`,`d-flex`,`flex-column`,`flex-grow-1`],[1,`df-stepper-line`,`d-flex`,`flex-grow-1`,`align-items-center`],[1,`df-stepper-horizontal-line`,`flex-grow-1`,`border-top`,`mt-1`],[1,`df-stepper-line`,`d-none`,`d-sm-flex`,`flex-grow-1`],[1,`flex-grow-1`],[`dfStepperStep`,``,`role`,`tab`,1,`btn`,`df-stepper-step`,`d-flex`,`align-items-center`,`h-auto`,3,`click`,`disabled`],[`aria-hidden`,`true`],[1,`flex-column`],[1,`visually-hidden`],[1,`df-stepper-label`],[1,`df-stepper-optional-label`,`text-body`,`fw-normal`,`text-start`,`fs-xs`,3,`ms-4`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`role`,`tabpanel`,1,`df-vertical-stepper-panel`,`df-vertical-stepper-line`,`my-5`,`ps-5`,`position-relative`,3,`d-none`,`id`],[1,`df-stepper-optional-label`,`text-body`,`fw-normal`,`text-start`,`fs-xs`],[`role`,`tabpanel`,1,`df-vertical-stepper-panel`,`df-vertical-stepper-line`,`my-5`,`ps-5`,`position-relative`,3,`id`],[1,`text-primary`,`mb-2`]],template:function(e,i){if(e&1&&(fv(0,et,4,1,`ng-template`,null,0,JN),lS(2,ct,2,0),lS(3,mt,3,9,`div`,2),zN(4,`async`)),e&2){let p,m;ib(2),dS((p=i.state())?2:-1,p),ib(),dS((m=YN(4,2,i.stepperService.stepperState$))?3:-1,m)}},dependencies:[Y,en,rn],encapsulation:2})}};(class n{static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵmod=cM({type:n})}static{this.ɵinj=sp({})}});var dt=(n,t)=>t.id;function ft(n,t){if(n&1&&($s(0,`div`,23),wN(1),bd()),n&2){let e=t.$implicit,i=t.$index,p=WS();cE(`d-none`,p.currentStepperState.active!==i),Sv(`id`,e.ariaControl),ib(),Od(` This is step `,i+1,` `)}}function ut(n,t){if(n&1){let e=TS();$s(0,`button`,24),Zv(`click`,function(){Sp(e);let p=WS();return Np(p.completeStep())}),wN(1,`Validate step`),bd()}}function St(n,t){if(n&1){let e=TS();$s(0,`button`,25),Zv(`click`,function(){Sp(e);let p=WS();return Np(p.goPrevious())}),wN(1,` Previous step `),bd()}if(n&2){let e=WS();Sv(`disabled`,e.isFirstStep())}}function yt(n,t){if(n&1){let e=TS();$s(0,`button`,26),Zv(`click`,function(){Sp(e);let p=WS();return Np(p.goNext())}),wN(1,`Next step`),bd()}if(n&2){let e=WS();Sv(`disabled`,e.isLastStep())}}function vt(n,t){if(n&1){let e=TS();$s(0,`button`,27),Zv(`click`,function(){Sp(e);let p=WS();return Np(p.completeStepAndGoNext())}),wN(1,`Next step`),bd()}if(n&2){let e=WS();Sv(`disabled`,e.isLastStep())}}function ht(n,t){if(n&1&&($s(0,`div`,13)(1,`input`,28),p_(),bd(),$s(2,`label`,29),wN(3,`Make the step 2 warning`),bd()()),n&2){let e=WS();ib(),Sv(`formField`,e.form.warningstep),h_()}}var oe=class n{constructor(){this.steps=[{warning:!1,completed:!0,label:`First step`,ariaControl:`stepbasic1`,id:`step-1`},{warning:!1,completed:!1,label:`Second step`,ariaControl:`stepbasic2`,warningLabel:`Warning`,optionalLabel:`Optional`,id:`step-2`},{warning:!1,completed:!1,label:`Third step`,ariaControl:`stepbasic3`,id:`step-3`}];this.stateStepper={active:1,steps:this.steps,isLinear:!1,isInline:!1,isVertical:!1};this.currentStepperState={active:0,steps:[],isLinear:!1,isInline:!0,isVertical:!0};this.stepperService=I(v);this.model=it$1({linear:!1,inline:!1,warningstep:!1,numberofsteps:`3`});this.form=mt$1(this.model,t=>{Wt(t.numberofsteps)});this.stepperService.stepperState$.pipe(U()).subscribe(e=>{this.currentStepperState=e,this.form.numberofsteps().value.set(e.steps.length.toString())}),ss(()=>{this.stepperService.setLinear(this.form.linear().value())}),ss(()=>{this.stepperService.setInline(this.form.inline().value())}),ss(()=>{this.form.warningstep().value()?this.stepperService.makeWarning(1):this.stepperService.removeWarning(1)});let t=h$1(`sm`);ss(()=>{this.stepperService.setVertical(!t())})}ngOnInit(){this.stepperService.initStepperState(this.stateStepper)}addStep(){let t=this.currentStepperState.steps.length+1,e={warning:!1,completed:!1,label:`New step ${t}`,ariaControl:`stepbasic${t}`,type:`future`,id:`step-${t}`};this.currentStepperState.steps.push(e),this.stepperService.initStepperState(this.currentStepperState)}removeLastStep(){this.currentStepperState.steps.pop(),this.currentStepperState.active>this.currentStepperState.steps.length-1&&(this.currentStepperState.active=this.currentStepperState.steps.length-1),this.stepperService.initStepperState(this.currentStepperState)}completeStep(){this.stepperService.completeStep(this.currentStepperState.active)}completeStepAndGoNext(){this.completeStep(),this.goNext()}goNext(){this.stepperService.selectStep(this.currentStepperState.active+1)}goPrevious(){this.stepperService.selectStep(this.currentStepperState.active-1)}isLastStep(){return this.currentStepperState.active===this.currentStepperState.steps.length-1}isFirstStep(){return this.currentStepperState.active===0}isCurrentCompleted(){return this.currentStepperState.steps[this.currentStepperState.active].completed}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-stepper-deprecated-basic`]],features:[LN([v])],decls:34,vars:11,consts:[[`stepInput`,``],[`dfStepper`,``],[1,`mt-2`,`mb-2`],[`role`,`tabpanel`,3,`d-none`,`id`],[1,`mb-2`,`d-flex`,`flex-column`,`flex-sm-row`,`justify-content-start`,`gap-5`],[`dfButton`,``,`appearance`,`outline`,1,`me-auto`],[`dfButton`,``,`appearance`,`outline`,1,`m-sm-auto`,`me-auto`,3,`disabled`],[`dfButton`,``,1,`ms-sm-auto`,`me-sm-0`,`me-auto`,3,`disabled`],[`dfButton`,``,1,`me-auto`,3,`disabled`],[1,`mt-6`,`mb-5`],[`novalidate`,``,1,`form-sm`],[1,`d-flex`,`flex-wrap`,`gap-7`],[1,`text-uppercase`,`text-muted`,`fs-6`],[1,`form-check`],[`type`,`checkbox`,`id`,`defaultControlCheck0`,1,`form-check-input`,3,`formField`],[`for`,`defaultControlCheck0`,1,`form-check-label`],[1,`d-flex`,`align-items-center`,`mt-3`],[1,`text-nowrap`,3,`for`],[`dfIconButton`,``,`appearance`,`outline`,`size`,`sm`,`aria-label`,`Remove step`,1,`mb-2`,`mb-md-0`,`me-2`,`ms-2`,`flex-shrink-0`,`fal`,`fa-minus`,3,`click`,`disabled`],[`dfInput`,``,`id`,`readOnlyNumberOfsteps`,`type`,`text`,`size`,`1`,`dfSize`,`sm`,1,`w-auto`,`text-center`,`px-2`,3,`formField`],[`dfIconButton`,``,`appearance`,`outline`,`size`,`sm`,`aria-label`,`Connect to bluethooth`,1,`mb-2`,`mb-md-0`,`me-2`,`ms-2`,`flex-shrink-0`,`fal`,`fa-plus`,3,`click`,`disabled`],[`type`,`checkbox`,`id`,`defaultControlCheck3`,1,`form-check-input`,3,`formField`],[`for`,`defaultControlCheck3`,1,`form-check-label`],[`role`,`tabpanel`,3,`id`],[`dfButton`,``,`appearance`,`outline`,1,`me-auto`,3,`click`],[`dfButton`,``,`appearance`,`outline`,1,`m-sm-auto`,`me-auto`,3,`click`,`disabled`],[`dfButton`,``,1,`ms-sm-auto`,`me-sm-0`,`me-auto`,3,`click`,`disabled`],[`dfButton`,``,1,`me-auto`,3,`click`,`disabled`],[`type`,`checkbox`,`id`,`defaultControlCheck1`,1,`form-check-input`,3,`formField`],[`for`,`defaultControlCheck1`,1,`form-check-label`]],template:function(e,i){if(e&1&&(Nv(0,`div`,1),$s(1,`div`,2),hS(2,ft,2,4,`div`,3,dt),bd(),$s(4,`div`,4),lS(5,ut,2,0,`button`,5),lS(6,St,2,1,`button`,6),lS(7,yt,2,1,`button`,7),lS(8,vt,2,1,`button`,8),bd(),Nv(9,`df-separator`,9),$s(10,`form`,10)(11,`div`,11)(12,`div`)(13,`h3`,12),wN(14,`Options`),bd(),$s(15,`div`,13)(16,`input`,14),p_(),bd(),$s(17,`label`,15),wN(18,`Make the stepper Linear`),bd()(),lS(19,ht,4,1,`div`,13),$s(20,`div`,16)(21,`df-label`,17),wN(22,`Number of steps`),bd(),$s(23,`button`,18),Zv(`click`,function(){return i.removeLastStep()}),bd(),$s(24,`input`,19,0),p_(),bd(),$s(26,`button`,20),Zv(`click`,function(){return i.addStep()}),bd()()(),$s(27,`div`)(28,`h3`,12),wN(29,`Layout`),bd(),$s(30,`div`,13)(31,`input`,21),p_(),bd(),$s(32,`label`,22),wN(33,`Inline`),bd()()()()()),e&2){let p=JS(25);ib(2),gS(i.currentStepperState.steps),ib(3),dS(!i.currentStepperState.isLinear&&!i.isCurrentCompleted()?5:-1),ib(),dS(i.currentStepperState.isLinear?-1:6),ib(),dS(i.currentStepperState.isLinear?-1:7),ib(),dS(i.currentStepperState.isLinear?8:-1),ib(8),Sv(`formField`,i.form.linear),h_(),ib(3),dS(i.currentStepperState.isLinear?-1:19),ib(2),Sv(`for`,p),ib(2),Sv(`disabled`,i.currentStepperState.steps.length<=3),ib(),Sv(`formField`,i.form.numberofsteps),h_(),ib(2),Sv(`disabled`,i.currentStepperState.steps.length>=9),ib(5),Sv(`formField`,i.form.inline),h_()}},dependencies:[E,M$1,I$1,rr,p,U$1,M$2],encapsulation:2})}};function gt(n,t){n&1&&Nv(0,`df-demo-stepper-deprecated-basic`)}function bt(n,t){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Dt(n,t){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var pe=class n{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`stepper-basic.html`,code:`<div dfStepper></div>

<div class="mt-2 mb-2">
  @for (step of currentStepperState.steps; track step.id; let ii = $index) {
    <div role="tabpanel" [class.d-none]="currentStepperState.active !== ii" [id]="step.ariaControl">
      This is step {{ ii + 1 }}
    </div>
  }
</div>

<div class="mb-2 d-flex flex-column flex-sm-row justify-content-start gap-5">
  @if (!currentStepperState.isLinear && !isCurrentCompleted()) {
    <button dfButton appearance="outline" class="me-auto" (click)="completeStep()">Validate step</button>
  }
  @if (!currentStepperState.isLinear) {
    <button dfButton appearance="outline" class="m-sm-auto me-auto" (click)="goPrevious()" [disabled]="isFirstStep()">
      Previous step
    </button>
  }
  @if (!currentStepperState.isLinear) {
    <button dfButton class="ms-sm-auto me-sm-0 me-auto" (click)="goNext()" [disabled]="isLastStep()">Next step</button>
  }
  @if (currentStepperState.isLinear) {
    <button dfButton class="me-auto" (click)="completeStepAndGoNext()" [disabled]="isLastStep()">Next step</button>
  }
</div>

<df-separator class="mt-6 mb-5" />
<form novalidate class="form-sm">
  <div class="d-flex flex-wrap gap-7">
    <div>
      <h3 class="text-uppercase text-muted fs-6">Options</h3>
      <div class="form-check">
        <input class="form-check-input" type="checkbox" id="defaultControlCheck0" [formField]="form.linear" />
        <label class="form-check-label" for="defaultControlCheck0">Make the stepper Linear</label>
      </div>
      @if (!currentStepperState.isLinear) {
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="defaultControlCheck1" [formField]="form.warningstep" />
          <label class="form-check-label" for="defaultControlCheck1">Make the step 2 warning</label>
        </div>
      }
      <div class="d-flex align-items-center mt-3">
        <df-label [for]="stepInput" class="text-nowrap">Number of steps</df-label>
        <button
          dfIconButton
          appearance="outline"
          size="sm"
          class="mb-2 mb-md-0 me-2 ms-2 flex-shrink-0 fal fa-minus"
          aria-label="Remove step"
          [disabled]="currentStepperState.steps.length <= 3"
          (click)="removeLastStep()"
        ></button>
        <input
          dfInput
          #stepInput
          class="w-auto text-center px-2"
          id="readOnlyNumberOfsteps"
          type="text"
          [formField]="form.numberofsteps"
          size="1"
          dfSize="sm"
        />
        <button
          dfIconButton
          appearance="outline"
          size="sm"
          class="mb-2 mb-md-0 me-2 ms-2 flex-shrink-0 fal fa-plus"
          aria-label="Connect to bluethooth"
          (click)="addStep()"
          [disabled]="currentStepperState.steps.length >= 9"
        ></button>
      </div>
    </div>
    <div>
      <h3 class="text-uppercase text-muted fs-6">Layout</h3>
      <div class="form-check">
        <input class="form-check-input" type="checkbox" id="defaultControlCheck3" [formField]="form.inline" />
        <label class="form-check-label" for="defaultControlCheck3">Inline</label>
      </div>
    </div>
  </div>
</form>
`},{name:`stepper-basic.ts`,code:`import { Component, effect, inject, OnInit, signal } from '@angular/core';
import type {
  DfStepperNormalizedState,
  DfStepperNormalizedStep,
  DfStepperState,
  DfStepperStep
} from '@design-factory/design-factory/stepper';
import { DfStepperComponent, DfStepperService } from '@design-factory/design-factory/stepper';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import { form, FormField, readonly } from '@angular/forms/signals';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-stepper-deprecated-basic',
  templateUrl: './stepper-basic.html',
  providers: [DfStepperService],
  imports: [DfStepperComponent, DfButton, DfIconButton, FormField, DfSeparator, DfInput, DfLabel]
})
export class DfdStepperDeprecatedBasic implements OnInit {
  // This should be store in a service that is providing the state itself with the API
  // active step is the current one
  // completed is for the success look (when not active)
  // isLinear and isInline are 2 options for the look
  // ariaControl must be unique and correspond to id of the content to display for each steps
  steps: DfStepperStep[] = [
    { warning: false, completed: true, label: 'First step', ariaControl: 'stepbasic1', id: 'step-1' },
    {
      warning: false,
      completed: false,
      label: 'Second step',
      ariaControl: 'stepbasic2',
      warningLabel: 'Warning',
      optionalLabel: 'Optional',
      id: 'step-2'
    },
    { warning: false, completed: false, label: 'Third step', ariaControl: 'stepbasic3', id: 'step-3' }
  ];
  stateStepper: DfStepperState = { active: 1, steps: this.steps, isLinear: false, isInline: false, isVertical: false };
  currentStepperState: DfStepperNormalizedState = {
    active: 0,
    steps: [],
    isLinear: false,
    isInline: true,
    isVertical: true
  };
  stepperService = inject(DfStepperService);

  private readonly model = signal({
    linear: false,
    inline: false,
    warningstep: false,
    numberofsteps: '3'
  });
  readonly form = form(this.model, (schemaPath) => {
    readonly(schemaPath.numberofsteps);
  });

  constructor() {
    this.stepperService.stepperState$.pipe(takeUntilDestroyed()).subscribe((state: DfStepperNormalizedState) => {
      this.currentStepperState = state;
      this.form.numberofsteps().value.set(state.steps.length.toString());
    });
    effect(() => {
      this.stepperService.setLinear(this.form.linear().value());
    });
    effect(() => {
      this.stepperService.setInline(this.form.inline().value());
    });
    effect(() => {
      const warningstep = this.form.warningstep().value();
      if (warningstep) {
        this.stepperService.makeWarning(1);
      } else {
        this.stepperService.removeWarning(1);
      }
    });

    const isSm = trackWindow('sm');
    effect(() => {
      this.stepperService.setVertical(!isSm());
    });
  }

  ngOnInit() {
    this.stepperService.initStepperState(this.stateStepper);
  }

  // Move this to the service ?
  // provide tests...
  addStep() {
    const number = this.currentStepperState.steps.length + 1;
    const newStep: DfStepperNormalizedStep = {
      warning: false,
      completed: false,
      label: \`New step \${number}\`,
      ariaControl: \`stepbasic\${number}\`,
      type: 'future',
      id: \`step-\${number}\`
    };
    this.currentStepperState.steps.push(newStep);
    this.stepperService.initStepperState(this.currentStepperState);
  }

  removeLastStep() {
    this.currentStepperState.steps.pop();
    if (this.currentStepperState.active > this.currentStepperState.steps.length - 1) {
      this.currentStepperState.active = this.currentStepperState.steps.length - 1;
    }
    this.stepperService.initStepperState(this.currentStepperState);
  }

  completeStep() {
    this.stepperService.completeStep(this.currentStepperState.active);
  }

  completeStepAndGoNext() {
    this.completeStep();
    this.goNext();
  }

  goNext() {
    this.stepperService.selectStep(this.currentStepperState.active + 1);
  }

  goPrevious() {
    this.stepperService.selectStep(this.currentStepperState.active - 1);
  }

  isLastStep() {
    return this.currentStepperState.active === this.currentStepperState.steps.length - 1;
  }

  isFirstStep() {
    return this.currentStepperState.active === 0;
  }

  isCurrentCompleted() {
    return this.currentStepperState.steps[this.currentStepperState.active].completed;
  }
}
`}];this.mainImport={name:`DfdStepperDeprecatedBasic`,path:`stepper-basic`,tag:`df-demo-stepper-deprecated-basic`};this.componentName=`Stepper`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-stepper-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,gt,1,0,`ng-template`,null,0,JN),lS(2,bt,2,4,`df-portal-common-demo-compact`,1)(3,Dt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[oe,j,L,en],encapsulation:2})}};function _t(n,t){if(n&1){let e=TS();wN(0,` Your pre-authorized payment is ready. `),$s(1,`div`,5)(2,`button`,6),Zv(`click`,function(){let p=Sp(e),m=p.index,T=p.service;return Np(T.completeStepAndGoNext(m))}),wN(3,`Next step`),bd()()}}function xt(n,t){if(n&1){let e=TS();$s(0,`button`,16),Zv(`click`,function(){Sp(e);let p=WS(),m=p.index,T=p.service;return Np(T.selectStep(m-1))}),wN(1,` Previous step `),bd()}}function Ct(n,t){if(n&1){let e=TS();$s(0,`form`,7)(1,`df-form-field`,8)(2,`df-label`),wN(3,`Payment Amount (USD)`),bd(),Nv(4,`input`,9),bd(),$s(5,`div`,8)(6,`df-label`,10),wN(7,`Last name`),bd(),$s(8,`select`,11)(9,`option`,12),wN(10,`Debit Card`),bd(),$s(11,`option`,13),wN(12,`Credit Card`),bd()()()(),$s(13,`div`,5),lS(14,xt,2,0,`button`,14),$s(15,`button`,15),Zv(`click`,function(){let p=Sp(e),m=p.index,T=p.service;return Np(T.completeStepAndGoNext(m))}),wN(16,`Next step`),bd()()}if(n&2){let e=t.state;ib(14),dS(e.isLinear?-1:14)}}function wt(n,t){n&1&&($s(0,`span`),wN(1,`Make it non linear`),bd())}function kt(n,t){n&1&&($s(0,`span`),wN(1,`Make it linear`),bd())}var It={active:1,steps:[{warning:!1,completed:!0,label:`Pre-authorize payment`,ariaControl:`stepvertical1`,id:`step-1`},{warning:!1,completed:!1,label:`Check-in`,ariaControl:`stepvertical2`,id:`step-2`},{warning:!1,completed:!1,label:`Done`,ariaControl:`stepvertical3`,id:`step-3`}],isLinear:!1,isInline:!0,isVertical:!0};var se=class n{constructor(){this.currentStepperState=it$1({active:0,steps:[],isLinear:!1,isInline:!0,isVertical:!0});this.stepperService=I(v);this.stepperDirective=P$.required(B);this.stepperService.stepperState$.pipe(U()).subscribe(t=>{this.currentStepperState.set(t)})}ngOnInit(){this.stepperService.initStepperState(It)}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-stepper-deprecated-vertical`]],viewQuery:function(e,i){e&1&&nE(i.stepperDirective,B,5),e&2&&KS()},features:[LN([v])],decls:9,vars:2,consts:[[`dfStepper`,``],[`dfStepperStepContent`,`0`],[`dfStepperStepContent`,`1`],[1,`mt-3`],[`dfButton`,``,`appearance`,`outline`,3,`click`],[1,`d-flex`,`justify-content-end`],[`dfButton`,``,3,`click`],[`novalidate`,``,`autocomplete`,`off`],[1,`mb-5`],[`dfInput`,``,`value`,`965.00`],[`for`,`stepper-payment-method`,1,`mb-3`],[`id`,`stepper-payment-method`,1,`form-control`,`form-select`,`mb-2`],[`selected`,``,`value`,`1`],[`value`,`2`],[`dfButton`,``,`appearance`,`outline`,1,`ms-auto`],[`dfButton`,``,1,`ms-5`,3,`click`],[`dfButton`,``,`appearance`,`outline`,1,`ms-auto`,3,`click`]],template:function(e,i){e&1&&($s(0,`h3`),wN(1,`Check in`),bd(),$s(2,`div`,0),fv(3,_t,4,0,`ng-template`,1)(4,Ct,17,1,`ng-template`,2),bd(),$s(5,`div`,3)(6,`button`,4),Zv(`click`,function(){return i.stepperService.setLinear(!i.currentStepperState().isLinear)}),lS(7,wt,2,0,`span`),lS(8,kt,2,0,`span`),bd()()),e&2&&(ib(7),dS(i.currentStepperState().isLinear?7:-1),ib(),dS(i.currentStepperState().isLinear?-1:8))},dependencies:[E,M,M$1,g,M$2,U$1],encapsulation:2})}};function Tt(n,t){n&1&&Nv(0,`df-demo-stepper-deprecated-vertical`)}function Lt(n,t){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Et(n,t){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var le=class n{constructor(){this.title=k$(`Vertical`);this.layout=k$(`default`);this.files=[{name:`stepper-vertical.html`,code:`<h3>Check in</h3>

<div dfStepper>
  <ng-template dfStepperStepContent="0" let-index="index" let-service="service">
    Your pre-authorized payment is ready.
    <div class="d-flex justify-content-end">
      <button dfButton (click)="service.completeStepAndGoNext(index)">Next step</button>
    </div>
  </ng-template>
  <ng-template dfStepperStepContent="1" let-state="state" let-index="index" let-service="service">
    <form novalidate autocomplete="off">
      <df-form-field class="mb-5">
        <df-label>Payment Amount (USD)</df-label>
        <input dfInput value="965.00" />
      </df-form-field>
      <div class="mb-5">
        <df-label for="stepper-payment-method" class="mb-3">Last name</df-label>
        <select id="stepper-payment-method" class="form-control form-select mb-2">
          <option selected value="1">Debit Card</option>
          <option value="2">Credit Card</option>
        </select>
      </div>
    </form>
    <div class="d-flex justify-content-end">
      @if (!state.isLinear) {
        <button dfButton appearance="outline" class="ms-auto" (click)="service.selectStep(index - 1)">
          Previous step
        </button>
      }
      <button dfButton class="ms-5" (click)="service.completeStepAndGoNext(index)">Next step</button>
    </div>
  </ng-template>
</div>

<div class="mt-3">
  <button dfButton appearance="outline" (click)="stepperService.setLinear(!currentStepperState().isLinear)">
    @if (currentStepperState().isLinear) {
      <span>Make it non linear</span>
    }
    @if (!currentStepperState().isLinear) {
      <span>Make it linear</span>
    }
  </button>
</div>
`},{name:`stepper-vertical.ts`,code:`import { Component, inject, OnInit, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { DfStepperNormalizedState, DfStepperState } from '@design-factory/design-factory/stepper';
import {
  DfStepperComponent,
  DfStepperDirective,
  DfStepperService,
  DfStepperStepContentDirective
} from '@design-factory/design-factory/stepper';
import { DfButton } from '@design-factory/angular/button';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

const INITIAL_STEPPER_STATE: DfStepperState = {
  active: 1,
  steps: [
    { warning: false, completed: true, label: 'Pre-authorize payment', ariaControl: 'stepvertical1', id: 'step-1' },
    { warning: false, completed: false, label: 'Check-in', ariaControl: 'stepvertical2', id: 'step-2' },
    { warning: false, completed: false, label: 'Done', ariaControl: 'stepvertical3', id: 'step-3' }
  ],
  isLinear: false,
  isInline: true,
  isVertical: true
};

@Component({
  selector: 'df-demo-stepper-deprecated-vertical',
  templateUrl: './stepper-vertical.html',
  providers: [DfStepperService],
  imports: [DfStepperComponent, DfStepperStepContentDirective, DfButton, DfFormField, DfLabel, DfInput]
})
export class DfdStepperDeprecatedVertical implements OnInit {
  // This should be store in a service that is providing the state itself with the API
  // active step is the current one
  // completed is for the success look (when not active)
  // isLinear and isInline are 2 options for the look
  // ariaControl must be unique and correspond to id of the content to display for each steps
  readonly currentStepperState = signal<DfStepperNormalizedState>({
    active: 0,
    steps: [],
    isLinear: false,
    isInline: true,
    isVertical: true
  });
  readonly stepperService = inject(DfStepperService);
  readonly stepperDirective = viewChild.required(DfStepperDirective);

  constructor() {
    this.stepperService.stepperState$.pipe(takeUntilDestroyed()).subscribe((state: DfStepperNormalizedState) => {
      this.currentStepperState.set(state);
    });
  }

  ngOnInit() {
    this.stepperService.initStepperState(INITIAL_STEPPER_STATE);
  }
}
`}];this.mainImport={name:`DfdStepperDeprecatedVertical`,path:`stepper-vertical`,tag:`df-demo-stepper-deprecated-vertical`};this.componentName=`Stepper`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-stepper-deprecated-vertical-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Tt,1,0,`ng-template`,null,0,JN),lS(2,Lt,2,4,`df-portal-common-demo-compact`,1)(3,Et,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[se,j,L,en],encapsulation:2})}};function Nt(n,t){if(n&1&&($s(0,`div`,12),wN(1),bd()),n&2){let e=t.$implicit,i=t.$index,p=WS();cE(`d-none`,p.currentStepperState().active!==i),Sv(`id`,e.ariaControl),ib(),Od(` This is step `,i+1,` `)}}var Ft={active:1,steps:[{warning:!1,completed:!0,label:`Pre-authorize payment`,ariaControl:`stepsizing1`,id:`step-1`},{warning:!1,completed:!1,label:`Check-in`,ariaControl:`stepsizing2`,id:`step-2`},{warning:!1,completed:!1,label:`Done`,ariaControl:`stepsizing3`,id:`step-3`}],isLinear:!1,isInline:!1,isVertical:!1};var ce=class n{constructor(){this.currentStepperState=it$1({active:0,steps:[],isLinear:!1,isInline:!0,isVertical:!0});this.inline=it$1(!1);this.inlineForm=mt$1(this.inline);this.stepperService=I(v);this.stepperService.stepperState$.pipe(U()).subscribe(e=>{this.currentStepperState.set(e)}),ss(()=>{this.stepperService.setInline(this.inlineForm().value())});let t=h$1(`sm`);ss(()=>{this.stepperService.setVertical(!t())})}ngOnInit(){this.stepperService.initStepperState(Ft)}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-stepper-deprecated-sizing`]],features:[LN([v])],decls:21,vars:1,consts:[[`dfStepper`,``,1,`df-stepper-sm`,`mb-5`],[`dfStepper`,``,1,`mb-5`],[`dfStepper`,``,1,`df-stepper-lg`,`mb-5`],[1,`mt-2`,`mb-2`],[`role`,`tabpanel`,3,`d-none`,`id`],[1,`my-6`],[`novalidate`,``],[1,`col-4`],[1,`text-uppercase`,`text-muted`,`fs-6`],[1,`form-check`],[`type`,`checkbox`,`id`,`sizeControlCheck0`,1,`form-check-input`,3,`formField`],[`for`,`sizeControlCheck0`,1,`form-check-label`],[`role`,`tabpanel`,3,`id`]],template:function(e,i){e&1&&($s(0,`h3`),wN(1,`Small`),bd(),Nv(2,`div`,0),$s(3,`h3`),wN(4,`Normal`),bd(),Nv(5,`div`,1),$s(6,`h3`),wN(7,`Large`),bd(),Nv(8,`div`,2),$s(9,`div`,3),hS(10,Nt,2,4,`div`,4,pS),bd(),Nv(12,`df-separator`,5),$s(13,`form`,6)(14,`div`,7)(15,`h3`,8),wN(16,`Layout`),bd(),$s(17,`div`,9)(18,`input`,10),p_(),bd(),$s(19,`label`,11),wN(20,`Inline`),bd()()()()),e&2&&(ib(10),gS(i.currentStepperState().steps),ib(8),Sv(`formField`,i.inlineForm),h_())},dependencies:[E,rr,p],encapsulation:2})}};function zt(n,t){n&1&&Nv(0,`df-demo-stepper-deprecated-sizing`)}function Vt(n,t){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Bt(n,t){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var me=class n{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`stepper-sizing.html`,code:`<h3>Small</h3>
<div dfStepper class="df-stepper-sm mb-5"></div>

<h3>Normal</h3>
<div dfStepper class="mb-5"></div>

<h3>Large</h3>
<div dfStepper class="df-stepper-lg mb-5"></div>

<div class="mt-2 mb-2">
  @for (step of currentStepperState().steps; track step; let ii = $index) {
    <div role="tabpanel" [class.d-none]="currentStepperState().active !== ii" [id]="step.ariaControl">
      This is step {{ ii + 1 }}
    </div>
  }
</div>
<df-separator class="my-6" />
<form novalidate>
  <div class="col-4">
    <h3 class="text-uppercase text-muted fs-6">Layout</h3>
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="sizeControlCheck0" [formField]="inlineForm" />
      <label class="form-check-label" for="sizeControlCheck0">Inline</label>
    </div>
  </div>
</form>
`},{name:`stepper-sizing.ts`,code:`import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { DfStepperNormalizedState, DfStepperState } from '@design-factory/design-factory/stepper';
import { DfStepperComponent, DfStepperService } from '@design-factory/design-factory/stepper';
import { form, FormField } from '@angular/forms/signals';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DfSeparator } from '@design-factory/angular/separator';

const INITIAL_STEPPER_STATE: DfStepperState = {
  active: 1,
  steps: [
    { warning: false, completed: true, label: 'Pre-authorize payment', ariaControl: 'stepsizing1', id: 'step-1' },
    { warning: false, completed: false, label: 'Check-in', ariaControl: 'stepsizing2', id: 'step-2' },
    { warning: false, completed: false, label: 'Done', ariaControl: 'stepsizing3', id: 'step-3' }
  ],
  isLinear: false,
  isInline: false,
  isVertical: false
};

@Component({
  selector: 'df-demo-stepper-deprecated-sizing',
  templateUrl: './stepper-sizing.html',
  providers: [DfStepperService],
  imports: [DfStepperComponent, FormField, DfSeparator]
})
export class DfdStepperDeprecatedSizes implements OnInit {
  // This should be store in a service that is providing the state itself with the API
  // active step is the current one
  // completed is for the success look (when not active)
  // isLinear and isInline are 2 options for the look
  // ariaControl must be unique and correspond to id of the content to display for each steps
  readonly currentStepperState = signal<DfStepperNormalizedState>({
    active: 0,
    steps: [],
    isLinear: false,
    isInline: true,
    isVertical: true
  });
  readonly inline = signal(false);
  readonly inlineForm = form(this.inline);

  private readonly stepperService = inject(DfStepperService);

  constructor() {
    this.stepperService.stepperState$.pipe(takeUntilDestroyed()).subscribe((state: DfStepperNormalizedState) => {
      this.currentStepperState.set(state);
    });
    effect(() => {
      this.stepperService.setInline(this.inlineForm().value());
    });
    const isSm = trackWindow('sm');
    effect(() => {
      this.stepperService.setVertical(!isSm());
    });
  }

  ngOnInit() {
    this.stepperService.initStepperState(INITIAL_STEPPER_STATE);
  }
}
`}];this.mainImport={name:`DfdStepperDeprecatedSizes`,path:`stepper-sizing`,tag:`df-demo-stepper-deprecated-sizing`};this.componentName=`Stepper`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-stepper-deprecated-sizing-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,zt,1,0,`ng-template`,null,0,JN),lS(2,Vt,2,4,`df-portal-common-demo-compact`,1)(3,Bt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[ce,j,L,en],encapsulation:2})}};var Se=class n{static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`md-route-components-stepper-deprecated-examples`]],decls:93,vars:0,template:function(e,i){e&1&&(Nv(0,`df-demo-stepper-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Linear steppers require users to `),$s(8,`strong`),wN(9,`complete one step`),bd(),wN(10,`, in order to move on to the next`),bd(),wN(11,`
`),$s(12,`li`),wN(13,`Stepper has to be displayed `),$s(14,`strong`),wN(15,`at the top of the screen`),bd(),wN(16,`, in order to let the user understand its purpose`),bd(),wN(17,`
`),$s(18,`li`)(19,`strong`),wN(20,`Optional steps`),bd(),wN(21,` should be marked as optional`),bd(),wN(22,`
`),$s(23,`li`)(24,`strong`),wN(25,`All previous steps`),bd(),wN(26,` can be accessed by clicking on them when possible`),bd(),wN(27,`
`),$s(28,`li`),wN(29,`A selected step is signified by a `),$s(30,`strong`),wN(31,`plain dot`),bd(),wN(32,`. A non-selected step is signified by an `),$s(33,`strong`),wN(34,`outlined dot`),bd()(),wN(35,`
`),$s(36,`li`)(37,`strong`),wN(38,`Long name steps`),bd(),wN(39,` are cropped with an ellipsis "..." (name can go until the beginning of next step name). The maximum length is `),$s(40,`strong`),wN(41,`30 characters`),bd()(),wN(42,`
`),bd(),wN(43,`
`),bd(),wN(44,`
`),$s(45,`df-md-donts`)(46,`ul`),wN(47,`
`),$s(48,`li`),wN(49,`Don't display `),$s(50,`strong`),wN(51,`more than one stepper`),bd(),wN(52,` per page`),bd(),wN(53,`
`),$s(54,`li`),wN(55,`Don't embed steppers within steppers`),bd(),wN(56,`
`),$s(57,`li`),wN(58,`Avoid using `),$s(59,`strong`),wN(60,`long step names`),bd()(),wN(61,`
`),$s(62,`li`),wN(63,`Avoid using horizontal stepper in mobile if you have more than 2 steps. Use vertical stepper instead`),bd(),wN(64,`
`),$s(65,`li`),wN(66,`In case of more than 6 steps, it is recommended to choose non-inline layout to avoid overlay of label according to the screen resolution`),bd(),wN(67,`
`),bd(),wN(68,`
`),bd(),wN(69,`
`),bd(),Nv(70,`df-demo-stepper-deprecated-vertical-wrapped`),$s(71,`df-md-col-2`),wN(72,`
`),$s(73,`df-md-dos`)(74,`ul`),wN(75,`
`),$s(76,`li`),wN(77,`Use vertical stepper for `),$s(78,`strong`),wN(79,`narrow`),bd(),wN(80,` screen size (Mobile)`),bd(),wN(81,`
`),bd(),wN(82,`
`),bd(),wN(83,`
`),$s(84,`df-md-donts`)(85,`ul`),wN(86,`
`),$s(87,`li`),wN(88,`Use vertical stepper in a not mobile size`),bd(),wN(89,`
`),bd(),wN(90,`
`),bd(),wN(91,`
`),bd(),Nv(92,`df-demo-stepper-deprecated-sizing-wrapped`))},dependencies:[pe,c,_,h,le,me],encapsulation:2})}};export{Se as default};