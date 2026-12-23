import{n as j,t as L}from"./chunk-CJOUgAde.js";import{t as r}from"./chunk-LBq91PdH.js";import"./chunk-DvmKlyba.js";import"./chunk-j32K1wyn.js";import{t as I}from"./chunk-BMsjtpOs.js";import{$r as xn,A as M$2,Ai as en$1,An as I$1,Ar as dr,Br as kt$1,Ca as L$,Cs as lS,Ds as me,En as kt,F,Fo as Zv,Fr as gr,Fs as p_,Go as cE,Gr as pr,Gs as ss,Gt as M,I as He,In as ae,Io as _N,J as ze,K as rr,Ka as R$,La as Od,Lr as h,M as U,Na as Np,Nn as R,Oa as Mv,On as C,Os as nE,P as u$1,Pa as Nv,Pn as _,Pr as f,Q as Le,Qi as EE,Ra as Ov,Rr as hr,S as X,Sr as Ur,Tr as Wr,Ui as $s,Ur as nn$1,Us as sM,V as Xt,Wo as bd,Wt as E,X as Fe$1,Xn as I$3,Yo as dM,Zo as dS,Zr as wn,Zs as uv,Zt as H,_c as u,_r as Pe,at as ht$1,ba as KS,ct as nt,do as VN,ds as h_,ea as F$,ec as wE,eo as Sp,fa as IE,fo as Vp,ga as JS,gr as N,gs as it,ha as JN,hc as s,ho as WS,hr as M$1,ia as G$,io as TS,ir as Ct$1,is as gS,it as gt$1,jn as J,jr as dt,kn as G,ls as hS,mc as r$1,ms as ib,oa as HN,pa as I_,q as xt$1,ro as TE,rr as Cn,rs as fv,rt as ft$1,sr as Et,st as mt$1,tc as wN,ti as zn,to as Sv,tt as bt$1,ua as I$2,ur as Kn,vn as p,wa as LN,wr as Vn,ws as le,yr as Sn,ys as k$,zn as j$1,zs as q$}from"./main-R7BFCWA7.js";var Gn=/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/;function mt(t){let n=(``+t).match(Gn);return Math.max(0,(n[1]?.length??0)-(+n[2]||0))}var Ut=(t,n,e,i,m,v,f,F)=>{let M=t[n+i];if(M==null||Math.abs(M-e)>=m)return e;if(F){let de=e+m*i;M=Ut(t,n+i,de,i,m,v,f,F),M=Math.max(Math.min(M,f),v),t[n+i]=M}return Math.abs(M-e)<m&&(e=M-m*i,t[n]=e),e};var $t=(t,n,e,i,m,v,f,F)=>{let M=t[n+i];if(M==null||Math.abs(M-e)<=m)return e;if(F){let de=e+m*i;M=$t(t,n+i,de,i,m,v,f,F),M=Math.max(Math.min(M,f),v),t[n+i]=M}return Math.abs(M-e)>m&&(e=M-m*i,t[n]=e),e};var Zi=(t,n,e,i,m,v,f)=>{let F=t[n],M=t[n-1],de=t[n+1];return M!=null&&F<M?F=t[n]=M:de!=null&&F>de&&(F=t[n]=de),e&&(F=Ut(t,n,F,1,e,m,v,f),F=Ut(t,n,F,-1,e,m,v,f)),i&&(F=$t(t,n,F,1,i,m,v,f),$t(t,n,F,-1,i,m,v,f)),t};var Ht={min:0,max:100,stepSize:1,pageStepSize:0,readonly:!1,disabled:!1,vertical:!1,className:``,ariaLabel:()=>`Value`,ariaLabelledBy:()=>``,ariaValueText:()=>``,onValuesChange:N,values:[0],showValueLabels:!0,showMinMaxLabels:!0,showTicks:!1,showTickValues:!0,tickInterval:0,minRange:0,maxRange:0,pushRange:!1,flip:!1,rtl:void 0};var Xn={min:I$1,max:I$1,stepSize:j$1(0,1/0,{strict:!0}),pageStepSize:j$1(0,1/0),readonly:C,disabled:C,vertical:C,ariaLabel:G,ariaLabelledBy:G,ariaValueText:G,onValuesChange:G,values:J,showValueLabels:C,showMinMaxLabels:C,showTicks:C,showTickValues:C,tickInterval:j$1(0,1/0,{strict:!0}),flip:C,rtl:C,className:_,minRange:j$1(0,1/0),maxRange:j$1(0,1/0),pushRange:C};var jt=(t,n,e,i,m)=>{let v=Math.pow(10,m);if(t>=e)return e;if(t<=n)return n;let f=Math.floor((t-n)*v/i);return+(((t-n)*v%i<i/2?f:f+1)*i/v+n).toFixed(m)};var Qn=.1;var Ie=(t,n,e)=>t&&n?e?1:-1:t&&!n?-1:!t&&n?e?-1:1:!t&&!n?-1:1;var W=t=>t!=null?`${t}%`:``;var ct=ae(`slider`,t=>{let[Qa,...Kn]=Sn(Ht,t,Xn),si=Qa,{min$:n,max$:e,minRange$:i,maxRange$:m,pushRange$:v,stepSize$:f$1,pageStepSize$:F,flip$:M$3,rtl$:de,values$:sn,ariaLabel$:mn,ariaLabelledBy$:cn,ariaValueText$:fn,onValuesChange$:pn,showValueLabels$:Ue,showMinMaxLabels$:$e,showTicks$:ve,showTickValues$:Pe$1,tickInterval$:qt}=si,He=u(si,[`min$`,`max$`,`minRange$`,`maxRange$`,`pushRange$`,`stepSize$`,`pageStepSize$`,`flip$`,`rtl$`,`values$`,`ariaLabel$`,`ariaLabelledBy$`,`ariaValueText$`,`onValuesChange$`,`showValueLabels$`,`showMinMaxLabels$`,`showTicks$`,`showTickValues$`,`tickInterval$`]),[un]=Kn,{vertical$:S,disabled$:Re,readonly$:Gt}=He,kt$2=/* @__PURE__ */ new Map,re=f(()=>{let o=n(),c=e();return o===c?Ht.min:Math.min(o,c)}),se=f(()=>{let o=n(),c=e();return o===c?Ht.max:Math.max(o,c)}),gn=f(()=>{let o=i();if(o<=0)return 0;let c=m();return c===0?o:Math.min(o,c)}),bn=f(()=>{let o=m();if(o<=0)return 0;let c=i();return c===0?o:Math.max(c,o)}),je=f(()=>Math.max(mt(f$1()),mt(re()),mt(se()))),Vt=f(()=>f$1()*Math.pow(10,je())),J$1=wn(sn,pn,o=>{let c=re(),p=se(),g=Vt(),b=je();return o.map(w=>jt(w,c,p,g,b))},J.equal),me=(o,c)=>{J$1.update(p=>{let g=re(),b=se(),w=Vt(),U=je(),R=[...p];if(R[o]=jt(c,g,b,w,U),R.length>1){let X=gn(),le=bn();(X||le)&&Zi(R,o,X,le,g,b,v())}return R})},{directive:yn,element$:Xt}=gr(),{directive:vn,element$:hn}=gr(),{directive:Dn,element$:Sn$1}=gr(),{directive:xn$1,elements$:Qt}=pr(),{directive:_n,dimensions$:Ye}=E(),{directive:wn$1,dimensionsMap$:Cn$1}=M(),{directive:Tn,dimensions$:kn}=E(),Vn=dt(Xt,(o,c)=>{if(!o)return c(!1),N;c(kt(o)===`rtl`);let p=new MutationObserver(()=>{c(kt(o)===`rtl`)}),g=o;for(;g;)p.observe(g,{attributes:!0,attributeFilter:[`dir`]}),g=g.parentElement;return()=>p.disconnect()},!1),Jt=f(()=>{let o=de();return o!==void 0?o:Vn()}),ie=f(()=>Jt()!==M$3()),Ke=h({}),Zt=f(()=>(Ye(),Ke(),Xt()?.getBoundingClientRect()??{}),{equal:Object.is}),Ln=f(()=>(Ye(),Ke(),hn()?.getBoundingClientRect()??{}),{equal:(o,c)=>Object.is(o,c)}),Mn=f(()=>(Ye(),Ke(),Sn$1()?.getBoundingClientRect()??{}),{equal:(o,c)=>Object.is(o,c)}),Nn=f(()=>Zt()[S()?`top`:`left`]),ei=f(()=>Zt()[S()?`height`:`width`]),qe=f(()=>[...J$1()].sort((o,c)=>o-c)),En=f(()=>J$1().map((o,c)=>({id:c,value:o})).sort((o,c)=>o.value-c.value)),In=f(()=>{let o=mn(),c=fn(),p=cn();return En().map((g,b)=>s(r$1({},g),{ariaLabel:p(b)?void 0:o(b),ariaLabelledBy:p(b)||void 0,ariaValueText:c(g.value,b)||void 0}))}),ti=f(()=>J$1().map(o=>et(o))),ze=f(()=>[...ti()].sort((o,c)=>o-c)),Ge=f(()=>S()?`height`:`width`),Fn=f(()=>S()?`top`:`left`),Pn=f(()=>Xe(Ln()[Ge()])),Rn=f(()=>Xe(Mn()[Ge()])),zn=f(()=>Ue()&&(!ve()||!Pe$1())),Xe=o=>o?o/ei()*100:0,Lt=f(()=>Xe(kn()?.contentRect[Ge()])),ii=f(()=>S()?Nt():Mt()),ce=o=>Xe(Cn$1().get(Qt()[o])?.contentRect[Ge()]),ni=f(()=>{if(!$e()||ve()&&Pe$1())return!1;if(!Ue())return!0;let o=Pn(),c=S(),p=ie();if(Qe()){let b=Lt(),w=ii();return p&&!c||c&&!p?w+b/2<100-o-1:w-b/2>o+1}let g=ze();return p?g[0]-ce(g.length-1)/2>o+1:g[0]-ce(0)/2>o+1}),ai=f(()=>{if(!$e()||ve()&&Pe$1())return!1;if(!Ue())return!0;let o=Rn(),c=S(),p=ie();if(Qe()){let b=Lt(),w=ii();return p&&!c||c&&!p?w-b/2>o+1:w+b/2<100-o-1}let g=ze();return p?100-g[g.length-1]-ce(0)/2>o+1:g[g.length-1]+ce(g.length-1)/2<100-o-1}),Qe=f(()=>Qt().length==2?An():!1);function An(){let o=xe(),c=Fn(),p=Ze(o[0][c],ce(0)),g=Ze(o[1][c],ce(1)),b=ce(0),w=ce(1);if(b===100||w===100)return!1;let U=p-b,R=p+b,X=g-w,le=g+w;return!(R<X||U>le)}let Je=f(()=>!Re()&&!Gt()),Mt=f(()=>{let o=ze(),c=Lt(),p=(o[0]+o[1])/2;return p=Ze(p,c),S()||o.length!=2?0:ie()?100-p:p}),Nt=f(()=>{let o=ze(),c=100-(o[0]+o[1])/2;return S()&&o.length==2?ie()?100-c:c:0}),xe=f(()=>{let o=S(),c=ie();return ti().map(p=>({left:c?o?null:100-p:o?null:p,top:c?o?p:null:o?100-p:null}))}),Ze=(o,c)=>R(o,100-c/2,c/2),Bn=f(()=>{let o=S(),c=ze(),p=ie();return c.length===1?[{left:o||p?null:0,right:o?null:p?0:null,bottom:o?p?null:0:null,top:o&&p?0:null,width:o?100:c[0],height:o?c[0]:100,id:0}]:c.map((g,b,w)=>({left:o||p?null:g,right:o?null:p?w[b]:null,bottom:o?p?null:g:null,top:o&&p?w[b]:null,width:o?100:b===w.length-1?g:w[b+1]-g,height:o?b===w.length-1?g:w[b+1]-g:100,id:b})).slice(0,c.length-1)}),Wn=f(()=>{if(!ve())return[];let o=S(),c=re(),p=se(),g=ie(),b=Pe$1(),w=qt()||f$1(),U=[],R=Vt(),X=je(),le=_e=>!!g!=!!o?100-_e:_e;for(let _e=c;_e<p;_e+=w){let mi=jt(_e,c,p,R,X),qn=et(mi);U.push({position:le(qn),selected:!1,value:mi,displayLabel:b})}return U.push({position:le(100),selected:!1,value:p,displayLabel:b}),U}),On=f(()=>{let o=qe(),c=p=>{let g=o.length>1,b=g?o[o.length-1]:o[0],w=g?o[0]:0;return p<=b&&p>=w};return Wn().map(p=>s(r$1({},p),{selected:c(p.value)}))}),et=o=>{let c=re(),p=se();return(o-c)*100/(p-c)},ri=o=>{let c=J$1();if(c.length===1)return 0;let p=qe(),g=p.find(R=>et(R)>o*100),b=g?p.indexOf(g):p.length-1,w=et(p[b-1]+(p[b]-p[b-1])/2),U=p[o*100<=w?b-1:b];return c.indexOf(U)},li=o=>{let c=ei(),p=Nn(),g=S()?(c-o+p)/c:(o-p)/c;return g=ie()?1-g:g,g},Et=(o,c)=>{if(Je()){let p=li(o),g=c??ri(p),b=p*(se()-re())+re();me(g,b)}},G=f(()=>!S()),Un=nn$1(()=>({classNames:{"df-slider":Cn,"df-slider-vertical":S,"df-slider-horizontal":G},attributes:{class:He.className$}})),$n=nn$1(()=>({attributes:{"aria-disabled":f(()=>Re()?`true`:void 0),class:He.className$},classNames:{"df-slider-content":Cn,"df-slider-vertical":S,"df-slider-horizontal":G,"df-slider-with-labels":f(()=>Ue()||$e()||Pe$1()&&ve()),"df-slider-disabled":Re}})),Hn=nn$1(()=>({classNames:{"df-slider-label-vertical":S,"df-slider-label-vertical-min":S,"df-slider-label":G,"df-slider-label-min":G,"df-slider-rtl":ie,"df-slider-invisible":f(()=>!ni())},attributes:{"aria-hidden":M$1(`true`)}})),jn=nn$1(()=>({classNames:{"df-slider-label-vertical":S,"df-slider-label-vertical-max":S,"df-slider-label":G,"df-slider-label-max":G,"df-slider-rtl":ie,"df-slider-invisible":f(()=>!ai())},attributes:{"aria-hidden":M$1(`true`)}})),Yn=Pe((o,c)=>{let p=()=>{kt$2.delete(c.item.id)},g=b=>{kt$2.set(b.item.id,o)};return g(c),{update:g,destroy:p}}),oi=(o,c)=>{let p=c!==void 0?kt$2.get(c):o.target;if(Je()){let b=S()?`clientY`:`clientX`,w=o[b];return Ke.set({}),p?.focus(),{onMove:U=>{p?.focus();let R=U[b];w!==R&&(w=R,Et(R,c))}}}},di=hr(nn$1(o=>({events:{keydown:c=>{let p=o().item.id,{key:g}=c,b=ie(),w=f$1(),U=re(),R=se(),X=S(),le=F()||(R-U)*Qn;if(Je()){switch(g){case`ArrowDown`:me(p,J$1()[p]+w*Ie(X,b,!0));break;case`ArrowLeft`:me(p,J$1()[p]+w*Ie(X,b,!1));break;case`ArrowUp`:me(p,J$1()[p]+w*-1*Ie(X,b,!0));break;case`ArrowRight`:me(p,J$1()[p]+w*-1*Ie(X,b,!1));break;case`Home`:me(p,U);break;case`End`:me(p,R);break;case`PageUp`:me(p,J$1()[p]+le*-1*Ie(X,b,!0));break;case`PageDown`:me(p,J$1()[p]+le*Ie(X,b,!0));break;default:return}c.preventDefault()}}}})),H((o,{item:{id:c}})=>oi(o,c)));return s(r$1({},xn(r$1({min$:re,max$:se,stepSize$:f$1,pageStepSize$:F,values$:J$1,sortedValues$:qe,sortedHandles$:In,minValueLabelDisplay$:ni,maxValueLabelDisplay$:ai,combinedLabelDisplay$:Qe,interactive$:Je,combinedLabelPositionLeft$:Mt,combinedLabelPositionTop$:Nt,progressDisplayOptions$:Bn,handleDisplayOptions$:xe,showValueLabels$:zn,showMinMaxLabels$:$e,showTicks$:ve,flip$:M$3,rtl$:Jt,ticks$:On},He))),{patch:un,api:{},directives:{sliderDirective:hr(yn,_n,dr(Ye),$n),containerDirective:Un,progressDisplayDirective:nn$1(o=>({styles:{left:f(()=>W(o().option.left)),right:f(()=>W(o().option.right)),top:f(()=>W(o().option.top)),bottom:f(()=>W(o().option.bottom)),width:f(()=>W(o().option.width)),height:f(()=>W(o().option.height))},classNames:{"df-slider-progress":Cn}})),clickableAreaDirective:hr(nn$1(()=>({classNames:{"df-slider-clickable-area":G,"df-slider-clickable-area-vertical":S,"df-slider-clickable-area-with-ticks":f(()=>ve()&&qt()===0)}})),H(o=>{let c=S()?o.clientY:o.clientX,p=ri(li(c));return Et(c,p),oi(o,p)})),handleEventsDirective:di,handleDirective:hr(Yn,di,nn$1(o=>({attributes:{role:M$1(`slider`),"aria-valuemin":re,"aria-valuemax":se,"aria-valuenow":f(()=>o().item.value),"aria-valuetext":f(()=>o().item.ariaValueText),"aria-label":f(()=>o().item.ariaLabel),"aria-labelledBy":f(()=>o().item.ariaLabelledBy),"aria-orientation":f(()=>S()?`vertical`:void 0),"aria-disabled":f(()=>Re()?`true`:void 0),disabled:Re,"aria-readonly":f(()=>Gt()?`true`:void 0)},styles:{left:f(()=>W(xe()[o().item.id].left)),top:f(()=>W(xe()[o().item.id].top))},classNames:{"df-slider-handle":Cn,"df-slider-handle-vertical":S,"df-slider-handle-horizontal":G}}))),minLabelDirective:hr(vn,Hn),maxLabelDirective:hr(Dn,jn),combinedHandleLabelDisplayDirective:hr(Tn,nn$1(()=>({classNames:{"df-slider-label-vertical":S,"df-slider-label-vertical-now":S,"df-slider-label":G,"df-slider-label-now":G},styles:{left:f(()=>S()?``:W(Mt())),top:f(()=>S()?W(Nt()):``)},attributes:{"aria-hidden":M$1(`true`)}}))),handleLabelDisplayDirective:hr(xn$1,wn$1,nn$1(o=>({classNames:{"df-slider-label-vertical":S,"df-slider-label-vertical-now":S,"df-slider-label":G,"df-slider-label-now":G},styles:{left:f(()=>{let c=o().index,p=xe()[c].left;return p===null?``:W(Ze(p,ce(c)))}),top:f(()=>W(xe()[o().index].top)),opacity:f(()=>Qe()?`0`:`1`)},attributes:{"aria-hidden":M$1(`true`)}}))),tickDirective:nn$1(o=>({classNames:{"df-slider-tick":Cn,"df-slider-tick-horizontal":G,"df-slider-tick-vertical":S},styles:{left:f(()=>S()?null:W(o().tick.position)),top:f(()=>S()?W(o().tick.position):null)},events:{click:c=>{Et(S()?c.clientY:c.clientX)}},attributes:{"aria-hidden":M$1(`true`)}})),tickLabelDirective:nn$1(o=>({classNames:{"df-slider-tick-label":Cn,"df-slider-tick-label-vertical":S,"df-slider-tick-label-now":f(()=>qe().some(c=>c===o().tick.value))},styles:{left:f(()=>S()?null:W(o().tick.position)),top:f(()=>S()?W(o().tick.position):null)},attributes:{"aria-hidden":M$1(`true`)}}))}})});var Jn=[`handle`];var Yt=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-slider-styles`]],decls:0,vars:0,template:function(e,i){},styles:[`:host{display:block}.df-slider{touch-action:none;height:100%;display:block}.df-slider.df-slider-horizontal{padding-inline:.625rem;padding-block:.75rem}.df-slider.df-slider-horizontal:has(.df-slider-with-labels){padding-block-start:calc(.5rem + var(--%NS%df-typo-sizing-default) * 1.5 + .1875rem)}.df-slider.df-slider-vertical{padding-block:.625rem;padding-inline:.75rem calc(.5rem + 4ch)}.df-slider .df-slider-content{border-radius:.125rem;font-size:var(--%NS%df-typo-sizing-default);line-height:1.5}.df-slider .df-slider-content.df-slider-horizontal{height:.25rem}.df-slider .df-slider-content.df-slider-horizontal .df-slider-handle-horizontal{top:calc(50% - .625rem)}.df-slider .df-slider-content.df-slider-horizontal .df-slider-tick-horizontal{top:calc(50% - .5rem)}.df-slider .df-slider-content.df-slider-vertical{width:.25rem}.df-slider .df-slider-content.df-slider-vertical .df-slider-handle-vertical{left:calc(50% - .625rem)}.df-slider .df-slider-content.df-slider-vertical .df-slider-tick-vertical{left:calc(50% - .5rem)}.df-slider .df-slider-content .df-slider-handle{width:1.25rem;height:1.25rem}.df-slider .df-slider-content .df-slider-progress{border-radius:.125rem}.df-slider .df-slider-content .df-slider-label{margin-block-start:calc(-1 * (var(--%NS%df-typo-sizing-default) * 1.5 + .5rem))}.df-slider .df-slider-content .df-slider-label-vertical{margin-inline-start:1rem}.df-slider .df-slider-content .df-slider-tick{height:1rem;width:1rem}.df-slider .df-slider-content .df-slider-tick svg{width:1rem;height:1rem}.df-slider .df-slider-content .df-slider-tick-label{margin-block-start:calc(-1 * (var(--%NS%df-typo-sizing-default) * 1.5 + .5rem))}.df-slider .df-slider-content .df-slider-tick-label-vertical{margin-inline-start:1rem}.df-slider.df-slider-sm.df-slider-horizontal{padding-inline:.5rem;padding-block:.6rem}.df-slider.df-slider-sm.df-slider-horizontal:has(.df-slider-with-labels){padding-block-start:calc(.4rem + var(--%NS%df-typo-sizing-small) * 1.5 + .1875rem)}.df-slider.df-slider-sm.df-slider-vertical{padding-block:.5rem;padding-inline:.6rem calc(.4rem + 4ch)}.df-slider.df-slider-sm .df-slider-content{border-radius:.1rem;font-size:var(--%NS%df-typo-sizing-small);line-height:1.5}.df-slider.df-slider-sm .df-slider-content.df-slider-horizontal{height:.2rem}.df-slider.df-slider-sm .df-slider-content.df-slider-horizontal .df-slider-handle-horizontal{top:calc(50% - .5rem)}.df-slider.df-slider-sm .df-slider-content.df-slider-horizontal .df-slider-tick-horizontal{top:calc(50% - .375rem)}.df-slider.df-slider-sm .df-slider-content.df-slider-vertical{width:.2rem}.df-slider.df-slider-sm .df-slider-content.df-slider-vertical .df-slider-handle-vertical{left:calc(50% - .5rem)}.df-slider.df-slider-sm .df-slider-content.df-slider-vertical .df-slider-tick-vertical{left:calc(50% - .375rem)}.df-slider.df-slider-sm .df-slider-content .df-slider-handle{width:1rem;height:1rem}.df-slider.df-slider-sm .df-slider-content .df-slider-progress{border-radius:.1rem}.df-slider.df-slider-sm .df-slider-content .df-slider-label{margin-block-start:calc(-1 * (var(--%NS%df-typo-sizing-small) * 1.5 + .4rem))}.df-slider.df-slider-sm .df-slider-content .df-slider-label-vertical{margin-inline-start:.85rem}.df-slider.df-slider-sm .df-slider-content .df-slider-tick{height:.75rem;width:.75rem}.df-slider.df-slider-sm .df-slider-content .df-slider-tick svg{width:.75rem;height:.75rem}.df-slider.df-slider-sm .df-slider-content .df-slider-tick-label{margin-block-start:calc(-1 * (var(--%NS%df-typo-sizing-small) * 1.5 + .4rem))}.df-slider.df-slider-sm .df-slider-content .df-slider-tick-label-vertical{margin-inline-start:.85rem}.df-slider.df-slider-lg.df-slider-horizontal{padding-inline:.75rem;padding-block:.890625rem}.df-slider.df-slider-lg.df-slider-horizontal:has(.df-slider-with-labels){padding-block-start:calc(.59375rem + var(--%NS%df-typo-sizing-large) * 1.5 + .1875rem)}.df-slider.df-slider-lg.df-slider-vertical{padding-block:.75rem;padding-inline:.890625rem calc(.59375rem + 4ch)}.df-slider.df-slider-lg .df-slider-content{border-radius:.15625rem;font-size:var(--%NS%df-typo-sizing-large);line-height:1.5}.df-slider.df-slider-lg .df-slider-content.df-slider-horizontal{height:.3125rem}.df-slider.df-slider-lg .df-slider-content.df-slider-horizontal .df-slider-handle-horizontal{top:calc(50% - .75rem)}.df-slider.df-slider-lg .df-slider-content.df-slider-horizontal .df-slider-tick-horizontal{top:calc(50% - .625rem)}.df-slider.df-slider-lg .df-slider-content.df-slider-vertical{width:.3125rem}.df-slider.df-slider-lg .df-slider-content.df-slider-vertical .df-slider-handle-vertical{left:calc(50% - .75rem)}.df-slider.df-slider-lg .df-slider-content.df-slider-vertical .df-slider-tick-vertical{left:calc(50% - .625rem)}.df-slider.df-slider-lg .df-slider-content .df-slider-handle{width:1.5rem;height:1.5rem}.df-slider.df-slider-lg .df-slider-content .df-slider-progress{border-radius:.15625rem}.df-slider.df-slider-lg .df-slider-content .df-slider-label{margin-block-start:calc(-1 * (var(--%NS%df-typo-sizing-large) * 1.5 + .59375rem))}.df-slider.df-slider-lg .df-slider-content .df-slider-label-vertical{margin-inline-start:1.15625rem}.df-slider.df-slider-lg .df-slider-content .df-slider-tick{height:1.25rem;width:1.25rem}.df-slider.df-slider-lg .df-slider-content .df-slider-tick svg{width:1.25rem;height:1.25rem}.df-slider.df-slider-lg .df-slider-content .df-slider-tick-label{margin-block-start:calc(-1 * (var(--%NS%df-typo-sizing-large) * 1.5 + .59375rem))}.df-slider.df-slider-lg .df-slider-content .df-slider-tick-label-vertical{margin-inline-start:1.15625rem}.df-slider .df-slider-content{display:flex;position:relative;background-color:var(--%NS%df-color-disabled-main-foreground)}.df-slider .df-slider-content.df-slider-horizontal{width:100%}.df-slider .df-slider-content.df-slider-horizontal .df-slider-handle-horizontal,.df-slider .df-slider-content.df-slider-horizontal .df-slider-tick-horizontal{transform:translate(-50%)}.df-slider .df-slider-content.df-slider-vertical{height:100%}.df-slider .df-slider-content.df-slider-vertical .df-slider-handle-vertical,.df-slider .df-slider-content.df-slider-vertical .df-slider-tick-vertical{transform:translateY(-50%)}.df-slider .df-slider-content .df-slider-handle{position:absolute;background-color:var(--%NS%df-color-primary-main-default-background);border:none;border-radius:50%;outline:none;padding:0;cursor:pointer}.df-slider .df-slider-content .df-slider-handle:not([disabled]):hover{background-color:var(--%NS%df-color-primary-main-hovered-background)}.df-slider .df-slider-content .df-slider-handle:not([disabled]):hover:focus-visible{box-shadow:0 0 0 2px var(--%NS%df-color-inert-neutral-main-background),0 0 0 4px var(--%NS%df-color-primary-main-hovered-border)}.df-slider .df-slider-content .df-slider-handle:focus-visible{box-shadow:0 0 0 2px var(--%NS%df-color-inert-neutral-main-background),0 0 0 4px var(--%NS%df-color-primary-main-default-border)}.df-slider .df-slider-content .df-slider-progress{position:absolute;background-color:var(--%NS%df-color-primary-main-default-background)}.df-slider .df-slider-content .df-slider-label{position:absolute;font-weight:var(--%NS%df-typo-weight-regular);text-wrap:nowrap}.df-slider .df-slider-content .df-slider-label.df-slider-label-min:not(.df-slider-rtl){left:0}.df-slider .df-slider-content .df-slider-label.df-slider-label-min.df-slider-rtl{right:0}.df-slider .df-slider-content .df-slider-label.df-slider-label-max:not(.df-slider-rtl){right:0}.df-slider .df-slider-content .df-slider-label.df-slider-label-max.df-slider-rtl{left:0}.df-slider .df-slider-content .df-slider-label.df-slider-label-now{font-weight:var(--%NS%df-typo-weight-medium);transform:translate(-50%)}.df-slider .df-slider-content .df-slider-label.df-slider-invisible{visibility:hidden}.df-slider .df-slider-content .df-slider-label-vertical{position:absolute;white-space:nowrap}.df-slider .df-slider-content .df-slider-label-vertical.df-slider-label-vertical-min:not(.df-slider-rtl){top:calc(100% - .5rem);transform:translateY(-75%)}.df-slider .df-slider-content .df-slider-label-vertical.df-slider-label-vertical-min.df-slider-rtl{top:.25rem;transform:translateY(-25%)}.df-slider .df-slider-content .df-slider-label-vertical.df-slider-label-vertical-max:not(.df-slider-rtl){top:.25rem;transform:translateY(-25%)}.df-slider .df-slider-content .df-slider-label-vertical.df-slider-label-vertical-max.df-slider-rtl{top:calc(100% - .5rem);transform:translateY(-75%)}.df-slider .df-slider-content .df-slider-label-vertical.df-slider-label-vertical-now{transform:translateY(-50%)}.df-slider .df-slider-content .df-slider-label-vertical.df-slider-invisible{visibility:hidden}.df-slider .df-slider-content .df-slider-tick{position:absolute;cursor:pointer}.df-slider .df-slider-content .df-slider-tick svg{display:block;fill:none}.df-slider .df-slider-content .df-slider-tick svg circle{cx:50%;cy:50%;fill:var(--%NS%df-color-neutral-alt-default-background)}.df-slider .df-slider-content .df-slider-tick svg circle.df-slider-tick-outer{r:45%;stroke:var(--%NS%df-color-neutral-main-default-border);stroke-width:1.5}.df-slider .df-slider-content .df-slider-tick svg circle.df-slider-tick-outer.df-slider-tick-disabled{stroke:var(--%NS%df-color-disabled-main-border)}.df-slider .df-slider-content .df-slider-tick svg circle.df-slider-tick-selected.df-slider-tick-outer{fill:var(--%NS%df-color-primary-main-default-border);stroke:none;r:50%}.df-slider .df-slider-content .df-slider-tick svg circle.df-slider-tick-selected.df-slider-tick-outer.df-slider-tick-disabled{fill:var(--%NS%df-color-disabled-main-border)}.df-slider .df-slider-content .df-slider-tick svg circle.df-slider-tick-selected.df-slider-tick-inner{r:25%}.df-slider .df-slider-content .df-slider-tick-label{position:absolute;text-wrap:nowrap;transform:translate(-50%)}.df-slider .df-slider-content .df-slider-tick-label-vertical{position:absolute;transform:translateY(75%)}.df-slider .df-slider-content .df-slider-tick-label-now{font-weight:var(--%NS%df-typo-weight-medium)}.df-slider .df-slider-content .df-slider-clickable-area{height:1.5rem;width:100%;transform:translateY(-50%);cursor:pointer}.df-slider .df-slider-content .df-slider-clickable-area-vertical{width:1.5rem;height:100%;transform:translate(-50%);flex-shrink:0;cursor:pointer}.df-slider .df-slider-content .df-slider-clickable-area-with-ticks{cursor:default}.df-slider .df-slider-content.df-slider-disabled{cursor:not-allowed;background-color:var(--%NS%df-color-disabled-main-background)}.df-slider .df-slider-content.df-slider-disabled .df-slider-label,.df-slider .df-slider-content.df-slider-disabled .df-slider-label-vertical,.df-slider .df-slider-content.df-slider-disabled .df-slider-tick-label,.df-slider .df-slider-content.df-slider-disabled .df-slider-tick-label-vertical{color:var(--%NS%df-color-disabled-main-foreground)}.df-slider .df-slider-content.df-slider-disabled .df-slider-progress,.df-slider .df-slider-content.df-slider-disabled .df-slider-handle{background-color:var(--%NS%df-color-disabled-main-foreground);cursor:not-allowed}.df-slider .df-slider-content.df-slider-disabled .df-slider-clickable-area,.df-slider .df-slider-content.df-slider-disabled .df-slider-clickable-area-vertical,.df-slider .df-slider-content.df-slider-disabled .df-slider-tick{cursor:not-allowed}
`],encapsulation:2})}};function Zn(){kt$1(Yt)}var ft={ariaLabel:()=>$localize`:@@df.slider.label:Value`};var en=t=>{let n=Wr(t);return typeof n==`number`&&Number.isFinite(n)?n:void 0};var Fe=class t extends U{constructor(e){super();this.touch=R$();this.min=k$(0,{transform:en});this.max=k$(100,{transform:en});this.stepSize=k$(1,{transform:q$});this.pageStepSize=k$(0,{transform:q$});this.readonly=k$(!1,{transform:G$});this.disabled=k$(!1,{transform:G$});this.vertical=k$(!1,{transform:G$});this.rtl=k$(void 0,{transform:Ur});this.flip=k$(!1,{transform:G$});this.showValueLabels=k$(!0,{transform:G$});this.showMinMaxLabels=k$(!0,{transform:G$});this.showTicks=k$(!1,{transform:G$});this.tickInterval=k$(0,{transform:q$});this.showTickValues=k$(!0,{transform:G$});this.ariaLabel=k$();this.ariaValueText=k$();this.handleElements=F$(`handle`);this.widget=e,Et(this.directives.containerDirective),I$2(le).onDestroy(()=>clearTimeout(this.updateTimeout)),ss(()=>{this.widget.patch({min:this.min(),max:this.max(),stepSize:this.stepSize(),pageStepSize:this.pageStepSize(),readonly:this.readonly(),disabled:this.disabled(),vertical:this.vertical(),rtl:this.rtl(),flip:this.flip(),showValueLabels:this.showValueLabels(),showMinMaxLabels:this.showMinMaxLabels(),showTicks:this.showTicks(),tickInterval:this.tickInterval()||void 0,showTickValues:this.showTickValues(),ariaLabel:this.ariaLabel(),ariaLabelledBy:i=>this.handleAriaLabelledBy(i)??``,ariaValueText:this.ariaValueText()})}),Zn()}get state(){return this.widget.state}get directives(){return this.widget.directives}focus(e){this.disabled()||this.handleElements()[0]?.nativeElement.focus(e)}onKeyDown(e){switch(e.key){case`ArrowDown`:case`ArrowLeft`:case`Home`:case`ArrowUp`:case`ArrowRight`:case`End`:case`PageUp`:case`PageDown`:clearTimeout(this.updateTimeout),this.updateTimeout=setTimeout(()=>{e.target?.focus()})}}static{this.ɵfac=function(i){I_()}}static{this.ɵdir=dM({type:t,viewQuery:function(i,m){i&1&&nE(m.handleElements,Jn,5),i&2&&KS()},inputs:{min:[1,`min`],max:[1,`max`],stepSize:[1,`stepSize`],pageStepSize:[1,`pageStepSize`],readonly:[1,`readonly`],disabled:[1,`disabled`],vertical:[1,`vertical`],rtl:[1,`rtl`],flip:[1,`flip`],showValueLabels:[1,`showValueLabels`],showMinMaxLabels:[1,`showMinMaxLabels`],showTicks:[1,`showTicks`],tickInterval:[1,`tickInterval`],showTickValues:[1,`showTickValues`],ariaLabel:[1,`ariaLabel`],ariaValueText:[1,`ariaValueText`]},outputs:{touch:`touch`},features:[uv]})}};var ea=t=>({option:t});var We=(t,n)=>[t,n];var nn=t=>({tick:t});var ta=t=>({item:t});var ia=t=>({index:t});var tn=(t,n)=>n.id;var na=(t,n)=>n.position;function aa(t,n){if(t&1&&Nv(0,`div`,1),t&2){let e=n.$implicit,i=WS();Sv(`dfUse`,HN(3,We,i.directives.progressDisplayDirective,VN(1,ea,e)))}}function ra(t,n){if(t&1&&($s(0,`div`,1),wN(1),bd(),$s(2,`div`,1),wN(3),bd()),t&2){let e=WS();Sv(`dfUse`,e.directives.minLabelDirective),ib(),EE(e.state.min()),ib(),Sv(`dfUse`,e.directives.maxLabelDirective),ib(),EE(e.state.max())}}function la(t,n){if(t&1&&wN(0),t&2){let e=WS(2);IE(` `,e.state.sortedValues()[1],` - `,e.state.sortedValues()[0],` `)}}function oa(t,n){if(t&1&&wN(0),t&2){let e=WS(2);IE(` `,e.state.sortedValues()[0],` - `,e.state.sortedValues()[1],` `)}}function da(t,n){if(t&1&&($s(0,`div`,1),lS(1,la,1,2)(2,oa,1,2),bd()),t&2){let e=WS();Sv(`dfUse`,e.directives.combinedHandleLabelDisplayDirective),ib(),dS(e.state.rtl()?1:2)}}function sa(t,n){if(t&1&&($s(0,`span`,1),wN(1),bd()),t&2){let e=WS().$implicit,i=WS();Sv(`dfUse`,HN(4,We,i.directives.tickLabelDirective,VN(2,nn,e))),ib(),Od(` `,e.value,` `)}}function ma(t,n){t&1&&(Vp(),Nv(0,`circle`,4))}function ca(t,n){if(t&1&&(lS(0,sa,2,7,`span`,1),$s(1,`span`,1),Vp(),$s(2,`svg`,2),Nv(3,`circle`,3),lS(4,ma,1,0,`circle`,4),bd()()),t&2){let e=n.$implicit,i=WS();dS(e.displayLabel?0:-1),ib(),Sv(`dfUse`,HN(9,We,i.directives.tickDirective,VN(7,nn,e))),ib(2),cE(`df-slider-tick-disabled`,i.state.disabled())(`df-slider-tick-selected`,e.selected),ib(),dS(e.selected?4:-1)}}function fa(t,n){if(t&1&&($s(0,`div`,1),wN(1),bd()),t&2){let e=WS().$index,i=WS();Sv(`dfUse`,HN(4,We,i.directives.handleLabelDisplayDirective,VN(2,ia,e))),ib(),EE(i.state.values()[e])}}function pa(t,n){if(t&1){let e=TS();$s(0,`span`,5,0),Zv(`keydown`,function(m){Sp(e);let v=WS();return Np(v.onKeyDown(m))})(`blur`,function(){Sp(e);let m=WS();return Np(m.touch.emit())}),bd(),lS(2,fa,2,7,`div`,1)}if(t&2){let e=n.$implicit,i=WS();Sv(`dfUse`,HN(7,We,i.directives.handleDirective,VN(5,ta,e))),Mv(`aria-describedby`,i.ariaDescribedByApplied())(`aria-invalid`,i.touchedInvalid()?`true`:null)(`tabindex`,i.state.disabled()?`-1`:`0`),ib(2),dS(i.state.showValueLabels()?2:-1)}}var O=class t extends Fe{constructor(){super(zn(ct,{defaultConfig:r$1({},ft)}));this.value=L$(0);this.ariaLabelledBy=k$();ss(()=>{this.widget.patch({values:[this.value()??0]})}),ss(()=>{this.value.set(this.state.values()[0]??0)})}handleAriaLabelledBy(){return this.ariaLabelledBy()??this.associatedLabelId()}static{this.ɵfac=function(i){return new(i||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-slider`]],hostVars:5,hostBindings:function(i,m){i&2&&(Mv(`id`,m.id()),cE(`df-slider-sm`,m.sizeApplied()===`sm`)(`df-slider-lg`,m.sizeApplied()===`lg`))},inputs:{value:[1,`value`],ariaLabelledBy:[1,`ariaLabelledBy`]},outputs:{value:`valueChange`},features:[LN([{provide:u$1,useExisting:t}]),uv],decls:10,vars:4,consts:[[`handle`,``],[3,`dfUse`],[`xmlns`,`http://www.w3.org/2000/svg`],[1,`df-slider-tick-outer`],[1,`df-slider-tick-inner`,`df-slider-tick-selected`],[3,`keydown`,`blur`,`dfUse`]],template:function(i,m){i&1&&($s(0,`div`,1),hS(1,aa,1,6,`div`,1,tn),Nv(3,`div`,1),lS(4,ra,4,4),lS(5,da,3,2,`div`,1),hS(6,ca,5,12,null,null,na),hS(8,pa,3,10,null,null,tn),bd()),i&2&&(Sv(`dfUse`,m.directives.sliderDirective),ib(),gS(m.state.progressDisplayOptions()),ib(2),Sv(`dfUse`,m.directives.clickableAreaDirective),ib(),dS(m.state.showMinMaxLabels()?4:-1),ib(),dS(m.state.showValueLabels()&&m.state.combinedLabelDisplay()?5:-1),ib(),gS(m.state.ticks()),ib(2),gS(m.state.sortedHandles()))},dependencies:[Ct$1],encapsulation:2})}};var ua=t=>({option:t});var Oe=(t,n)=>[t,n];var rn=t=>({tick:t});var ga=t=>({item:t});var ba=t=>({index:t});var an=(t,n)=>n.id;var ya=(t,n)=>n.position;function va(t,n){if(t&1&&Nv(0,`div`,1),t&2){let e=n.$implicit,i=WS();Sv(`dfUse`,HN(3,Oe,i.directives.progressDisplayDirective,VN(1,ua,e)))}}function ha(t,n){if(t&1&&($s(0,`div`,1),wN(1),bd(),$s(2,`div`,1),wN(3),bd()),t&2){let e=WS();Sv(`dfUse`,e.directives.minLabelDirective),ib(),EE(e.state.min()),ib(),Sv(`dfUse`,e.directives.maxLabelDirective),ib(),EE(e.state.max())}}function Da(t,n){if(t&1&&wN(0),t&2){let e=WS(2);IE(` `,e.state.sortedValues()[1],` - `,e.state.sortedValues()[0],` `)}}function Sa(t,n){if(t&1&&wN(0),t&2){let e=WS(2);IE(` `,e.state.sortedValues()[0],` - `,e.state.sortedValues()[1],` `)}}function xa(t,n){if(t&1&&($s(0,`div`,1),lS(1,Da,1,2)(2,Sa,1,2),bd()),t&2){let e=WS();Sv(`dfUse`,e.directives.combinedHandleLabelDisplayDirective),ib(),dS(e.state.rtl()?1:2)}}function _a(t,n){if(t&1&&($s(0,`span`,1),wN(1),bd()),t&2){let e=WS().$implicit,i=WS();Sv(`dfUse`,HN(4,Oe,i.directives.tickLabelDirective,VN(2,rn,e))),ib(),Od(` `,e.value,` `)}}function wa(t,n){t&1&&(Vp(),Nv(0,`circle`,4))}function Ca(t,n){if(t&1&&(lS(0,_a,2,7,`span`,1),$s(1,`span`,1),Vp(),$s(2,`svg`,2),Nv(3,`circle`,3),lS(4,wa,1,0,`circle`,4),bd()()),t&2){let e=n.$implicit,i=WS();dS(e.displayLabel?0:-1),ib(),Sv(`dfUse`,HN(9,Oe,i.directives.tickDirective,VN(7,rn,e))),ib(2),cE(`df-slider-tick-disabled`,i.state.disabled())(`df-slider-tick-selected`,e.selected),ib(),dS(e.selected?4:-1)}}function Ta(t,n){if(t&1&&($s(0,`div`,1),wN(1),bd()),t&2){let e=WS().$index,i=WS();Sv(`dfUse`,HN(4,Oe,i.directives.handleLabelDisplayDirective,VN(2,ba,e))),ib(),EE(i.state.values()[e])}}function ka(t,n){if(t&1){let e=TS();$s(0,`span`,5,0),Zv(`keydown`,function(m){Sp(e);let v=WS();return Np(v.onKeyDown(m))})(`blur`,function(){Sp(e);let m=WS();return Np(m.touch.emit())}),bd(),lS(2,Ta,2,7,`div`,1)}if(t&2){let e=n.$implicit,i=WS();Sv(`dfUse`,HN(7,Oe,i.directives.handleDirective,VN(5,ga,e))),Mv(`aria-describedby`,i.ariaDescribedByApplied())(`aria-invalid`,i.touchedInvalid()?`true`:null)(`tabindex`,i.state.disabled()?`-1`:`0`),ib(2),dS(i.state.showValueLabels()?2:-1)}}var Va=(t,n)=>t.length===n.length&&t.every((e,i)=>e===n[i]);var te=class t extends Fe{constructor(){super(zn(ct,{defaultConfig:r$1({},ft)}));this.value=L$([0]);this.ariaLabelledBy=k$();this.minRange=k$(0,{transform:q$});this.maxRange=k$(0,{transform:q$});this.pushRange=k$(!1,{transform:G$});ss(()=>{this.widget.patch({values:this.value()??[0],minRange:this.minRange(),maxRange:this.maxRange(),pushRange:this.pushRange()})}),ss(()=>{let e=this.value();(e==null||!Va(e,this.state.values()))&&this.value.set([...this.state.values()])})}handleAriaLabelledBy(e){return this.ariaLabelledBy()?.(e)}static{this.ɵfac=function(i){return new(i||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-range-slider`]],hostVars:5,hostBindings:function(i,m){i&2&&(Mv(`id`,m.id()),cE(`df-slider-sm`,m.sizeApplied()===`sm`)(`df-slider-lg`,m.sizeApplied()===`lg`))},inputs:{value:[1,`value`],ariaLabelledBy:[1,`ariaLabelledBy`],minRange:[1,`minRange`],maxRange:[1,`maxRange`],pushRange:[1,`pushRange`]},outputs:{value:`valueChange`},features:[LN([{provide:u$1,useExisting:t}]),uv],decls:10,vars:4,consts:[[`handle`,``],[3,`dfUse`],[`xmlns`,`http://www.w3.org/2000/svg`],[1,`df-slider-tick-outer`],[1,`df-slider-tick-inner`,`df-slider-tick-selected`],[3,`keydown`,`blur`,`dfUse`]],template:function(i,m){i&1&&($s(0,`div`,1),hS(1,va,1,6,`div`,1,an),Nv(3,`div`,1),lS(4,ha,4,4),lS(5,xa,3,2,`div`,1),hS(6,Ca,5,12,null,null,ya),hS(8,ka,3,10,null,null,an),bd()),i&2&&(Sv(`dfUse`,m.directives.sliderDirective),ib(),gS(m.state.progressDisplayOptions()),ib(2),Sv(`dfUse`,m.directives.clickableAreaDirective),ib(),dS(m.state.showMinMaxLabels()?4:-1),ib(),dS(m.state.showValueLabels()&&m.state.combinedLabelDisplay()?5:-1),ib(),gS(m.state.ticks()),ib(2),gS(m.state.sortedHandles()))},dependencies:[Ct$1],encapsulation:2})}};var ln=t=>t;var on=t=>bt$1(n=>{ht$1(n,Fe$1,()=>ln(ft$1)),ht$1(n,Le,()=>ln(gt$1)),ht$1(n,ft$1,()=>t().min),ht$1(n,gt$1,()=>t().max),F(n,({value:e})=>{let{min:i,max:m}=t();return[...i!==void 0&&e().some(v=>v<i)?[He(i)]:[],...m!==void 0&&e().some(v=>v>m)?[ze(m)]:[]]})});var dn=`slider`;Vn(dn);Kn(dn);var pt=class t{constructor(){this.value=it(50)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-basic`]],decls:4,vars:2,consts:[[`basicSlider`,``],[3,`for`],[`min`,`0`,`max`,`100`,3,`valueChange`,`value`]],template:function(e,i){if(e&1){let m=TS();$s(0,`df-label`,1),wN(1,`Label`),bd(),$s(2,`df-slider`,2,0),wE(`valueChange`,function(f){return Sp(m),_N(i.value,f)||(i.value=f),Np(f)}),bd()}if(e&2){let m=JS(3);Sv(`for`,m),ib(2),TE(`value`,i.value)}},dependencies:[M$2,O],encapsulation:2})}};function La(t,n){t&1&&Nv(0,`df-demo-slider-basic`)}function Ma(t,n){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Na(t,n){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var ut=class t{constructor(){this.title=k$(`Basic Usage`);this.layout=k$(`default`);this.files=[{name:`slider-basic.ts`,code:`import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfSlider } from '@design-factory/angular/slider';

@Component({
  selector: 'df-demo-slider-basic',
  template: \`
    <df-label [for]="basicSlider">Label</df-label>
    <df-slider #basicSlider min="0" max="100" [(value)]="value" />
  \`,
  imports: [DfLabel, DfSlider]
})
export class DfDemoSliderBasic {
  readonly value = signal(50);
}
`}];this.mainImport={name:`DfDemoSliderBasic`,path:`slider-basic`,tag:`df-demo-slider-basic`};this.componentName=`Slider`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,La,1,0,`ng-template`,null,0,JN),lS(2,Ma,2,4,`df-portal-common-demo-compact`,1)(3,Na,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[pt,j,L,en$1],encapsulation:2})}};var gt=class t{constructor(){this.showTicks=it(!1);this.showTickValues=it(!0);this.showValueLabels=it(!0);this.showMinMaxLabels=it(!0);this.disableShowTicksValues=me(()=>!this.showTicks());this.singleValue=it(50);this.rangeValue=it([20,80]);this.rangeAriaLabel=n=>n===0?`Minimum value`:`Maximum value`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-custom-features`]],decls:26,vars:21,consts:[[`singleSlider`,``],[`ticksToggle`,``],[`tickValuesToggle`,``],[`valueLabelsToggle`,``],[`minMaxLabelsToggle`,``],[3,`for`],[`min`,`0`,`max`,`100`,`tickInterval`,`20`,3,`valueChange`,`value`,`showTicks`,`showTickValues`,`showValueLabels`,`showMinMaxLabels`],[1,`mt-5`,`d-block`],[`min`,`0`,`max`,`100`,`tickInterval`,`20`,3,`valueChange`,`value`,`showTicks`,`showTickValues`,`showValueLabels`,`showMinMaxLabels`,`ariaLabel`],[1,`my-6`],[1,`d-inline-grid`,`gap-4`,`toggle-grid-columns`],[3,`checkedChange`,`checked`],[3,`checkedChange`,`checked`,`disabled`]],template:function(e,i){if(e&1){let m=TS();$s(0,`div`)(1,`df-label`,5),wN(2,`Single`),bd(),$s(3,`df-slider`,6,0),wE(`valueChange`,function(f){return Sp(m),_N(i.singleValue,f)||(i.singleValue=f),Np(f)}),bd(),$s(5,`df-label`,7),wN(6,`Range`),bd(),$s(7,`df-range-slider`,8),wE(`valueChange`,function(f){return Sp(m),_N(i.rangeValue,f)||(i.rangeValue=f),Np(f)}),bd()(),Nv(8,`df-separator`,9),$s(9,`div`,10)(10,`df-label`,5),wN(11,`Ticks`),bd(),$s(12,`df-toggle`,11,1),wE(`checkedChange`,function(f){return Sp(m),_N(i.showTicks,f)||(i.showTicks=f),Np(f)}),bd(),$s(14,`df-label`,5),wN(15,`Tick values`),bd(),$s(16,`df-toggle`,12,2),wE(`checkedChange`,function(f){return Sp(m),_N(i.showTickValues,f)||(i.showTickValues=f),Np(f)}),bd(),$s(18,`df-label`,5),wN(19,`Value labels`),bd(),$s(20,`df-toggle`,11,3),wE(`checkedChange`,function(f){return Sp(m),_N(i.showValueLabels,f)||(i.showValueLabels=f),Np(f)}),bd(),$s(22,`df-label`,5),wN(23,`Min/Max labels`),bd(),$s(24,`df-toggle`,11,4),wE(`checkedChange`,function(f){return Sp(m),_N(i.showMinMaxLabels,f)||(i.showMinMaxLabels=f),Np(f)}),bd()()}if(e&2){let m=JS(4),v=JS(13),f=JS(17),F=JS(21),M=JS(25);ib(),Sv(`for`,m),ib(2),TE(`value`,i.singleValue),Sv(`showTicks`,i.showTicks())(`showTickValues`,i.showTickValues())(`showValueLabels`,i.showValueLabels())(`showMinMaxLabels`,i.showMinMaxLabels()),ib(4),TE(`value`,i.rangeValue),Sv(`showTicks`,i.showTicks())(`showTickValues`,i.showTickValues())(`showValueLabels`,i.showValueLabels())(`showMinMaxLabels`,i.showMinMaxLabels())(`ariaLabel`,i.rangeAriaLabel),ib(3),Sv(`for`,v),ib(2),TE(`checked`,i.showTicks),ib(2),Sv(`for`,f),ib(2),TE(`checked`,i.showTickValues),Sv(`disabled`,i.disableShowTicksValues()),ib(2),Sv(`for`,F),ib(2),TE(`checked`,i.showValueLabels),ib(2),Sv(`for`,M),ib(2),TE(`checked`,i.showMinMaxLabels)}},dependencies:[te,O,p,M$2,I],styles:[`.toggle-grid-columns[_ngcontent-%COMP%]{grid-template-columns:auto auto}`]})}};function Ea(t,n){t&1&&Nv(0,`df-demo-slider-custom-features`)}function Ia(t,n){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Fa(t,n){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var bt=class t{constructor(){this.title=k$(`Custom Features`);this.layout=k$(`default`);this.files=[{name:`slider-custom-features.html`,code:`<div>
  <df-label [for]="singleSlider">Single</df-label>
  <df-slider
    min="0"
    max="100"
    tickInterval="20"
    #singleSlider
    [(value)]="singleValue"
    [showTicks]="showTicks()"
    [showTickValues]="showTickValues()"
    [showValueLabels]="showValueLabels()"
    [showMinMaxLabels]="showMinMaxLabels()"
  />

  <df-label class="mt-5 d-block">Range</df-label>
  <df-range-slider
    min="0"
    max="100"
    tickInterval="20"
    [(value)]="rangeValue"
    [showTicks]="showTicks()"
    [showTickValues]="showTickValues()"
    [showValueLabels]="showValueLabels()"
    [showMinMaxLabels]="showMinMaxLabels()"
    [ariaLabel]="rangeAriaLabel"
  />
</div>

<df-separator class="my-6" />

<div class="d-inline-grid gap-4 toggle-grid-columns">
  <df-label [for]="ticksToggle">Ticks</df-label>
  <df-toggle #ticksToggle [(checked)]="showTicks" />

  <df-label [for]="tickValuesToggle">Tick values</df-label>
  <df-toggle #tickValuesToggle [(checked)]="showTickValues" [disabled]="disableShowTicksValues()" />

  <df-label [for]="valueLabelsToggle">Value labels</df-label>
  <df-toggle #valueLabelsToggle [(checked)]="showValueLabels" />
  <df-label [for]="minMaxLabelsToggle">Min/Max labels</df-label>
  <df-toggle #minMaxLabelsToggle [(checked)]="showMinMaxLabels" />
</div>
`},{name:`slider-custom-features.ts`,code:`import { Component, signal, computed } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRangeSlider, DfSlider } from '@design-factory/angular/slider';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-slider-custom-features',
  templateUrl: './slider-custom-features.html',
  styles: \`
    .toggle-grid-columns {
      grid-template-columns: auto auto;
    }
  \`,
  imports: [DfRangeSlider, DfSlider, DfSeparator, DfLabel, DfToggle]
})
export class DfDemoSliderCustomFeatures {
  readonly showTicks = signal(false);
  readonly showTickValues = signal(true);
  readonly showValueLabels = signal(true);
  readonly showMinMaxLabels = signal(true);
  readonly disableShowTicksValues = computed(() => (!this.showTicks() ? true : false));

  readonly singleValue = signal(50);
  readonly rangeValue = signal([20, 80]);

  readonly rangeAriaLabel = (index: number) => (index === 0 ? 'Minimum value' : 'Maximum value');
}
`}];this.mainImport={name:`DfDemoSliderCustomFeatures`,path:`slider-custom-features`,tag:`df-demo-slider-custom-features`};this.componentName=`Slider`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-custom-features-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Ea,1,0,`ng-template`,null,0,JN),lS(2,Ia,2,4,`df-portal-common-demo-compact`,1)(3,Fa,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[gt,j,L,en$1],encapsulation:2})}};var yt=class t{constructor(){this.volume=it(50);this.min=0;this.max=100}stepVolume(n){this.volume.update(e=>Math.min(this.max,Math.max(this.min,e+n)))}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-programmatic`]],decls:12,vars:5,consts:[[`volumeSlider`,``],[3,`for`],[1,`d-flex`,`flex-wrap`,`align-items-center`,`gap-3`,`mt-4`],[`dfIconButton`,``,`appearance`,`outline`,`aria-label`,`Decrease volume`,1,`fal`,`fa-volume-down`,3,`click`],[1,`col`],[3,`valueChange`,`min`,`max`,`value`],[`dfIconButton`,``,`appearance`,`outline`,`aria-label`,`Increase volume`,1,`fal`,`fa-volume-up`,3,`click`],[1,`mt-3`,`mb-0`]],template:function(e,i){if(e&1){let m=TS();$s(0,`df-label`,1),wN(1,`Volume`),bd(),$s(2,`div`,2)(3,`button`,3),Zv(`click`,function(){return i.stepVolume(-10)}),bd(),$s(4,`div`,4)(5,`df-slider`,5,0),wE(`valueChange`,function(f){return Sp(m),_N(i.volume,f)||(i.volume=f),Np(f)}),bd()(),$s(7,`button`,6),Zv(`click`,function(){return i.stepVolume(10)}),bd()(),$s(8,`p`,7),wN(9,` Volume: `),$s(10,`strong`),wN(11),bd()()}if(e&2){let m=JS(6);Sv(`for`,m),ib(5),Sv(`min`,i.min)(`max`,i.max),TE(`value`,i.volume),ib(6),EE(i.volume())}},dependencies:[I$3,O,M$2],encapsulation:2})}};function Pa(t,n){t&1&&Nv(0,`df-demo-slider-programmatic`)}function Ra(t,n){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function za(t,n){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var vt=class t{constructor(){this.title=k$(`Programmatic Control`);this.layout=k$(`default`);this.files=[{name:`slider-programmatic.html`,code:`<df-label [for]="volumeSlider">Volume</df-label>
<div class="d-flex flex-wrap align-items-center gap-3 mt-4">
  <button
    dfIconButton
    appearance="outline"
    class="fal fa-volume-down"
    aria-label="Decrease volume"
    (click)="stepVolume(-10)"
  ></button>
  <div class="col">
    <df-slider #volumeSlider [min]="min" [max]="max" [(value)]="volume" />
  </div>
  <button
    dfIconButton
    appearance="outline"
    class="fal fa-volume-up"
    aria-label="Increase volume"
    (click)="stepVolume(10)"
  ></button>
</div>

<p class="mt-3 mb-0">
  Volume: <strong>{{ volume() }}</strong>
</p>
`},{name:`slider-programmatic.ts`,code:`import { Component, signal } from '@angular/core';
import { DfIconButton } from '@design-factory/angular/button';
import { DfSlider } from '@design-factory/angular/slider';
import { DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-slider-programmatic',
  templateUrl: './slider-programmatic.html',
  imports: [DfIconButton, DfSlider, DfLabel]
})
export class DfDemoSliderProgrammatic {
  readonly volume = signal(50);
  readonly min = 0;
  readonly max = 100;

  /**
   * Clamp before writing. The slider corrects an out-of-range value only when the core widget's own clamped state
   * changes, so a write that stays pinned at a bound (for example stepping past max while already at max) is not
   * corrected and the model can run past the bound.
   */
  stepVolume(delta: number): void {
    this.volume.update((value) => Math.min(this.max, Math.max(this.min, value + delta)));
  }
}
`}];this.mainImport={name:`DfDemoSliderProgrammatic`,path:`slider-programmatic`,tag:`df-demo-slider-programmatic`};this.componentName=`Slider`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-programmatic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Pa,1,0,`ng-template`,null,0,JN),lS(2,Ra,2,4,`df-portal-common-demo-compact`,1)(3,za,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[yt,j,L,en$1],encapsulation:2})}};var ht=class t{constructor(){this.volumeModel=it({volume:50});this.rangeModel=it({price:[20,80]});this.volumeForm=mt$1(this.volumeModel,n=>{Xt(n.volume,0),xt$1(n.volume,100)});this.priceForm=mt$1(this.rangeModel,n=>{nt(n.price,on(()=>({min:0,max:100})))});this.priceAriaLabel=n=>n===0?`Minimum price`:`Maximum price`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-form-integration`]],decls:18,vars:11,consts:[[`volumeSlider`,``],[3,`for`],[1,`row`,`form-row`,`align-items-center`],[1,`col`],[3,`stepSize`,`showValueLabels`,`formField`],[1,`col-auto`],[`dfNumberInput`,``,`inputmode`,`numeric`,`size`,`4`,`aria-label`,`Volume value`,1,`text-center`,3,`formField`],[1,`my-3`],[`dfNumberInput`,``,`inputmode`,`numeric`,`size`,`4`,`aria-label`,`Minimum price`,1,`text-center`,3,`formField`],[3,`stepSize`,`showValueLabels`,`ariaLabel`,`formField`],[`dfNumberInput`,``,`inputmode`,`numeric`,`size`,`4`,`aria-label`,`Maximum price`,1,`text-center`,3,`formField`]],template:function(e,i){if(e&1&&($s(0,`df-label`,1),wN(1,`Volume`),bd(),$s(2,`div`,2)(3,`div`,3)(4,`df-slider`,4,0),p_(),bd()(),$s(6,`div`,5)(7,`input`,6),p_(),bd()()(),Nv(8,`df-separator`,7),$s(9,`df-label`),wN(10,`Price range`),bd(),$s(11,`div`,2)(12,`div`,5)(13,`input`,8),p_(),bd()(),$s(14,`div`,3)(15,`df-range-slider`,9),p_(),bd()(),$s(16,`div`,5)(17,`input`,10),p_(),bd()()()),e&2){let m=JS(5);Sv(`for`,m),ib(4),Sv(`stepSize`,1)(`showValueLabels`,!1)(`formField`,i.volumeForm.volume),h_(),ib(3),Sv(`formField`,i.volumeForm.volume),h_(),ib(6),Sv(`formField`,i.priceForm.price[0]),h_(),ib(2),Sv(`stepSize`,1)(`showValueLabels`,!1)(`ariaLabel`,i.priceAriaLabel)(`formField`,i.priceForm.price),h_(),ib(2),Sv(`formField`,i.priceForm.price[1]),h_()}},dependencies:[M$2,X,te,p,O,rr],encapsulation:2})}};function Aa(t,n){t&1&&Nv(0,`df-demo-slider-form-integration`)}function Ba(t,n){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Wa(t,n){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var Dt=class t{constructor(){this.title=k$(`Form Integration`);this.layout=k$(`default`);this.files=[{name:`slider-form-integration.html`,code:`<df-label [for]="volumeSlider">Volume</df-label>
<div class="row form-row align-items-center">
  <div class="col">
    <df-slider #volumeSlider [stepSize]="1" [showValueLabels]="false" [formField]="volumeForm.volume" />
  </div>
  <div class="col-auto">
    <input
      class="text-center"
      dfNumberInput
      inputmode="numeric"
      size="4"
      aria-label="Volume value"
      [formField]="volumeForm.volume"
    />
  </div>
</div>

<df-separator class="my-3" />

<df-label>Price range</df-label>
<div class="row form-row align-items-center">
  <div class="col-auto">
    <input
      dfNumberInput
      inputmode="numeric"
      size="4"
      class="text-center"
      aria-label="Minimum price"
      [formField]="priceForm.price[0]"
    />
  </div>
  <div class="col">
    <df-range-slider
      [stepSize]="1"
      [showValueLabels]="false"
      [ariaLabel]="priceAriaLabel"
      [formField]="priceForm.price"
    />
  </div>
  <div class="col-auto">
    <input
      dfNumberInput
      inputmode="numeric"
      size="4"
      class="text-center"
      aria-label="Maximum price"
      [formField]="priceForm.price[1]"
    />
  </div>
</div>
`},{name:`slider-form-integration.ts`,code:`import { Component, signal } from '@angular/core';
import { apply, form, FormField, max, min } from '@angular/forms/signals';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfNumberInput } from '@design-factory/angular/input';
import { DfRangeSlider, DfSlider, rangeBounds } from '@design-factory/angular/slider';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-slider-form-integration',
  templateUrl: './slider-form-integration.html',
  imports: [DfLabel, DfNumberInput, DfRangeSlider, DfSeparator, DfSlider, FormField]
})
export class DfDemoSliderFormIntegration {
  private readonly volumeModel = signal({ volume: 50 });
  private readonly rangeModel = signal({ price: [20, 80] });

  /**
   * The \`min\` and \`max\` validators are forwarded to the slider bounds, so the slider and the number input share a
   * single field with no synchronization code. A value typed outside the bounds is pulled back to the nearest bound.
   */
  readonly volumeForm = form(this.volumeModel, (path) => {
    min(path.volume, 0);
    max(path.volume, 100);
  });

  /** \`min\` and \`max\` only accept numeric fields, so a range field uses \`rangeBounds\` to publish the same bounds. */
  readonly priceForm = form(this.rangeModel, (path) => {
    apply(
      path.price,
      rangeBounds(() => ({ min: 0, max: 100 }))
    );
  });

  readonly priceAriaLabel = (index: number) => (index === 0 ? 'Minimum price' : 'Maximum price');
}
`}];this.mainImport={name:`DfDemoSliderFormIntegration`,path:`slider-form-integration`,tag:`df-demo-slider-form-integration`};this.componentName=`Slider`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-form-integration-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Aa,1,0,`ng-template`,null,0,JN),lS(2,Ba,2,4,`df-portal-common-demo-compact`,1)(3,Wa,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[ht,j,L,en$1],encapsulation:2})}};var St=class t{constructor(){this.singleValue=it(50);this.rangeValue=it([20,80]);this.rangeAriaLabel=n=>n===0?`Minimum value`:`Maximum value`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-vertical`]],decls:11,vars:4,consts:[[`verticalSingleSlider`,``],[1,`d-flex`,`gap-0`],[1,`flex-fill`,3,`for`],[1,`flex-fill`],[1,`d-flex`,`gap-0`,`slider-container`],[`vertical`,``,`min`,`0`,`max`,`100`,3,`valueChange`,`value`],[`vertical`,``,`min`,`0`,`max`,`100`,3,`valueChange`,`value`,`ariaLabel`]],template:function(e,i){if(e&1){let m=TS();$s(0,`div`,1)(1,`df-label`,2),wN(2,`Single`),bd(),$s(3,`df-label`,3),wN(4,`Range`),bd()(),$s(5,`div`,4)(6,`div`,3)(7,`df-slider`,5,0),wE(`valueChange`,function(f){return Sp(m),_N(i.singleValue,f)||(i.singleValue=f),Np(f)}),bd()(),$s(9,`div`,3)(10,`df-range-slider`,6),wE(`valueChange`,function(f){return Sp(m),_N(i.rangeValue,f)||(i.rangeValue=f),Np(f)}),bd()()()}if(e&2){let m=JS(8);ib(),Sv(`for`,m),ib(6),TE(`value`,i.singleValue),ib(3),TE(`value`,i.rangeValue),Sv(`ariaLabel`,i.rangeAriaLabel)}},dependencies:[M$2,te,O],styles:[`.slider-container[_ngcontent-%COMP%]{height:300px}`]})}};function Oa(t,n){t&1&&Nv(0,`df-demo-slider-vertical`)}function Ua(t,n){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function $a(t,n){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var xt=class t{constructor(){this.title=k$(`Vertical`);this.layout=k$(`default`);this.files=[{name:`slider-vertical.ts`,code:`import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRangeSlider, DfSlider } from '@design-factory/angular/slider';

@Component({
  selector: 'df-demo-slider-vertical',
  template: \`
    <div class="d-flex gap-0">
      <df-label [for]="verticalSingleSlider" class="flex-fill">Single</df-label>
      <df-label class="flex-fill">Range</df-label>
    </div>
    <div class="d-flex gap-0 slider-container">
      <div class="flex-fill">
        <df-slider vertical min="0" max="100" #verticalSingleSlider [(value)]="singleValue" />
      </div>
      <div class="flex-fill">
        <df-range-slider vertical min="0" max="100" [(value)]="rangeValue" [ariaLabel]="rangeAriaLabel" />
      </div>
    </div>
  \`,
  styles: [
    \`
      .slider-container {
        height: 300px;
      }
    \`
  ],
  imports: [DfLabel, DfRangeSlider, DfSlider]
})
export class DfDemoSliderVertical {
  readonly singleValue = signal(50);
  readonly rangeValue = signal([20, 80]);

  readonly rangeAriaLabel = (index: number) => (index === 0 ? 'Minimum value' : 'Maximum value');
}
`}];this.mainImport={name:`DfDemoSliderVertical`,path:`slider-vertical`,tag:`df-demo-slider-vertical`};this.componentName=`Slider`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-vertical-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Oa,1,0,`ng-template`,null,0,JN),lS(2,Ua,2,4,`df-portal-common-demo-compact`,1)(3,$a,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[St,j,L,en$1],encapsulation:2})}};var _t=class t{constructor(){this.priceFormatter=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`,maximumFractionDigits:0});this.labelledByValue=it(50);this.labelValue=it([30,70]);this.valueTextValue=it([200,800]);this.rangeAriaLabel=n=>n===0?`Minimum temperature`:`Maximum temperature`;this.priceAriaLabel=n=>n===0?`Minimum price`:`Maximum price`;this.priceAriaValueText=n=>this.priceFormatter.format(n)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-accessibility`]],decls:22,vars:7,consts:[[`volumeSlider`,``],[1,`mb-2`],[3,`for`],[`min`,`0`,`max`,`100`,3,`valueChange`,`value`],[1,`mt-6`,`mb-2`],[`min`,`-20`,`max`,`40`,3,`valueChange`,`value`,`ariaLabel`],[`min`,`0`,`max`,`1000`,`stepSize`,`10`,3,`valueChange`,`value`,`ariaLabel`,`ariaValueText`]],template:function(e,i){if(e&1){let m=TS();$s(0,`p`,1),wN(1,`A `),$s(2,`code`),wN(3,`DfLabel`),bd(),wN(4,` associated through `),$s(5,`code`),wN(6,`[for]`),bd(),wN(7,` names the slider's handle.`),bd(),$s(8,`df-label`,2),wN(9,`Volume`),bd(),$s(10,`df-slider`,3,0),wE(`valueChange`,function(f){return Sp(m),_N(i.labelledByValue,f)||(i.labelledByValue=f),Np(f)}),bd(),$s(12,`p`,4)(13,`code`),wN(14,`ariaLabel`),bd(),wN(15,` provides a label per handle when no visible label exists.`),bd(),$s(16,`df-range-slider`,5),wE(`valueChange`,function(f){return Sp(m),_N(i.labelValue,f)||(i.labelValue=f),Np(f)}),bd(),$s(17,`p`,4)(18,`code`),wN(19,`ariaValueText`),bd(),wN(20,` exposes a human-readable value when the raw number isn't enough (e.g. currency, units).
`),bd(),$s(21,`df-range-slider`,6),wE(`valueChange`,function(f){return Sp(m),_N(i.valueTextValue,f)||(i.valueTextValue=f),Np(f)}),bd()}if(e&2){let m=JS(11);ib(8),Sv(`for`,m),ib(2),TE(`value`,i.labelledByValue),ib(6),TE(`value`,i.labelValue),Sv(`ariaLabel`,i.rangeAriaLabel),ib(5),TE(`value`,i.valueTextValue),Sv(`ariaLabel`,i.priceAriaLabel)(`ariaValueText`,i.priceAriaValueText)}},dependencies:[M$2,te,O],encapsulation:2})}};function Ha(t,n){t&1&&Nv(0,`df-demo-slider-accessibility`)}function ja(t,n){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Ya(t,n){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var wt=class t{constructor(){this.title=k$(`Accessibility`);this.layout=k$(`default`);this.files=[{name:`slider-accessibility.html`,code:`<p class="mb-2">A <code>DfLabel</code> associated through <code>[for]</code> names the slider's handle.</p>
<df-label [for]="volumeSlider">Volume</df-label>
<df-slider #volumeSlider min="0" max="100" [(value)]="labelledByValue" />

<p class="mt-6 mb-2"><code>ariaLabel</code> provides a label per handle when no visible label exists.</p>
<df-range-slider min="-20" max="40" [(value)]="labelValue" [ariaLabel]="rangeAriaLabel" />

<p class="mt-6 mb-2">
  <code>ariaValueText</code> exposes a human-readable value when the raw number isn't enough (e.g. currency, units).
</p>
<df-range-slider
  min="0"
  max="1000"
  stepSize="10"
  [(value)]="valueTextValue"
  [ariaLabel]="priceAriaLabel"
  [ariaValueText]="priceAriaValueText"
/>
`},{name:`slider-accessibility.ts`,code:`import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRangeSlider, DfSlider } from '@design-factory/angular/slider';

@Component({
  selector: 'df-demo-slider-accessibility',
  templateUrl: './slider-accessibility.html',
  imports: [DfLabel, DfRangeSlider, DfSlider]
})
export class DfDemoSliderAccessibility {
  private readonly priceFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  });

  readonly labelledByValue = signal(50);
  readonly labelValue = signal([30, 70]);
  readonly valueTextValue = signal([200, 800]);

  readonly rangeAriaLabel = (index: number) => (index === 0 ? 'Minimum temperature' : 'Maximum temperature');
  readonly priceAriaLabel = (index: number) => (index === 0 ? 'Minimum price' : 'Maximum price');
  readonly priceAriaValueText = (value: number) => this.priceFormatter.format(value);
}
`}];this.mainImport={name:`DfDemoSliderAccessibility`,path:`slider-accessibility`,tag:`df-demo-slider-accessibility`};this.componentName=`Slider`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-accessibility-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Ha,1,0,`ng-template`,null,0,JN),lS(2,ja,2,4,`df-portal-common-demo-compact`,1)(3,Ya,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[_t,j,L,en$1],encapsulation:2})}};var Ct=class t{constructor(){this.flip=it(!1);this.singleValue=it(50);this.rangeValue=it([20,80]);this.verticalSingleValue=it(50);this.verticalRangeValue=it([20,80]);this.rangeAriaLabel=n=>n===0?`Minimum value`:`Maximum value`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-direction`]],decls:30,vars:14,consts:[[`dirSingleSlider`,``],[`dirVerticalSingleSlider`,``],[`flipToggle`,``],[`dir`,`rtl`],[1,`text-muted`,`small`,`mb-3`],[3,`for`],[`min`,`0`,`max`,`100`,3,`valueChange`,`value`,`flip`],[1,`mt-5`,`d-block`],[`min`,`0`,`max`,`100`,3,`valueChange`,`value`,`flip`,`ariaLabel`],[1,`mt-8`,`d-flex`,`gap-0`],[1,`flex-fill`,3,`for`],[1,`flex-fill`],[1,`d-flex`,`gap-0`,`slider-container`],[`vertical`,``,`min`,`0`,`max`,`100`,3,`valueChange`,`value`,`flip`],[`vertical`,``,`min`,`0`,`max`,`100`,3,`valueChange`,`value`,`flip`,`ariaLabel`],[1,`my-6`],[1,`d-inline-grid`,`gap-4`,`toggle-grid-columns`],[3,`checkedChange`,`checked`]],template:function(e,i){if(e&1){let m=TS();$s(0,`div`,3)(1,`p`,4),wN(2,`This section is wrapped in a `),$s(3,`code`),wN(4,`dir="rtl"`),bd(),wN(5,` container`),bd(),$s(6,`df-label`,5),wN(7,`Single`),bd(),$s(8,`df-slider`,6,0),wE(`valueChange`,function(f){return Sp(m),_N(i.singleValue,f)||(i.singleValue=f),Np(f)}),bd(),$s(10,`df-label`,7),wN(11,`Range`),bd(),$s(12,`df-range-slider`,8),wE(`valueChange`,function(f){return Sp(m),_N(i.rangeValue,f)||(i.rangeValue=f),Np(f)}),bd(),$s(13,`div`,9)(14,`df-label`,10),wN(15,`Vertical single`),bd(),$s(16,`df-label`,11),wN(17,`Vertical range`),bd()(),$s(18,`div`,12)(19,`div`,11)(20,`df-slider`,13,1),wE(`valueChange`,function(f){return Sp(m),_N(i.verticalSingleValue,f)||(i.verticalSingleValue=f),Np(f)}),bd()(),$s(22,`div`,11)(23,`df-range-slider`,14),wE(`valueChange`,function(f){return Sp(m),_N(i.verticalRangeValue,f)||(i.verticalRangeValue=f),Np(f)}),bd()()()(),Nv(24,`df-separator`,15),$s(25,`div`,16)(26,`df-label`,5),wN(27,`Flip`),bd(),$s(28,`df-toggle`,17,2),wE(`checkedChange`,function(f){return Sp(m),_N(i.flip,f)||(i.flip=f),Np(f)}),bd()()}if(e&2){let m=JS(9),v=JS(21),f=JS(29);ib(6),Sv(`for`,m),ib(2),TE(`value`,i.singleValue),Sv(`flip`,i.flip()),ib(4),TE(`value`,i.rangeValue),Sv(`flip`,i.flip())(`ariaLabel`,i.rangeAriaLabel),ib(2),Sv(`for`,v),ib(6),TE(`value`,i.verticalSingleValue),Sv(`flip`,i.flip()),ib(3),TE(`value`,i.verticalRangeValue),Sv(`flip`,i.flip())(`ariaLabel`,i.rangeAriaLabel),ib(3),Sv(`for`,f),ib(2),TE(`checked`,i.flip)}},dependencies:[te,O,p,M$2,I],styles:[`.toggle-grid-columns[_ngcontent-%COMP%]{grid-template-columns:auto auto}.slider-container[_ngcontent-%COMP%]{height:300px}`]})}};function Ka(t,n){t&1&&Nv(0,`df-demo-slider-direction`)}function qa(t,n){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Ga(t,n){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var Tt=class t{constructor(){this.title=k$(`Direction`);this.layout=k$(`default`);this.files=[{name:`slider-direction.html`,code:`<div dir="rtl">
  <p class="text-muted small mb-3">This section is wrapped in a <code>dir="rtl"</code> container</p>

  <df-label [for]="dirSingleSlider">Single</df-label>
  <df-slider min="0" max="100" #dirSingleSlider [(value)]="singleValue" [flip]="flip()" />

  <df-label class="mt-5 d-block">Range</df-label>
  <df-range-slider min="0" max="100" [(value)]="rangeValue" [flip]="flip()" [ariaLabel]="rangeAriaLabel" />

  <div class="mt-8 d-flex gap-0">
    <df-label [for]="dirVerticalSingleSlider" class="flex-fill">Vertical single</df-label>
    <df-label class="flex-fill">Vertical range</df-label>
  </div>
  <div class="d-flex gap-0 slider-container">
    <div class="flex-fill">
      <df-slider vertical min="0" max="100" #dirVerticalSingleSlider [(value)]="verticalSingleValue" [flip]="flip()" />
    </div>
    <div class="flex-fill">
      <df-range-slider
        vertical
        min="0"
        max="100"
        [(value)]="verticalRangeValue"
        [flip]="flip()"
        [ariaLabel]="rangeAriaLabel"
      />
    </div>
  </div>
</div>

<df-separator class="my-6" />

<div class="d-inline-grid gap-4 toggle-grid-columns">
  <df-label [for]="flipToggle">Flip</df-label>
  <df-toggle #flipToggle [(checked)]="flip" />
</div>
`},{name:`slider-direction.ts`,code:`import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRangeSlider, DfSlider } from '@design-factory/angular/slider';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-slider-direction',
  templateUrl: './slider-direction.html',
  styles: \`
    .toggle-grid-columns {
      grid-template-columns: auto auto;
    }
    .slider-container {
      height: 300px;
    }
  \`,
  imports: [DfRangeSlider, DfSlider, DfSeparator, DfLabel, DfToggle]
})
export class DfDemoSliderDirection {
  readonly flip = signal(false);

  readonly singleValue = signal(50);
  readonly rangeValue = signal([20, 80]);
  readonly verticalSingleValue = signal(50);
  readonly verticalRangeValue = signal([20, 80]);

  readonly rangeAriaLabel = (index: number) => (index === 0 ? 'Minimum value' : 'Maximum value');
}
`}];this.mainImport={name:`DfDemoSliderDirection`,path:`slider-direction`,tag:`df-demo-slider-direction`};this.componentName=`Slider`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-direction-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Ka,1,0,`ng-template`,null,0,JN),lS(2,qa,2,4,`df-portal-common-demo-compact`,1)(3,Ga,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[Ct,j,L,en$1],encapsulation:2})}};var Kt=class t{constructor(){this.f1=`Basic Usage`;this.f2=`Advanced Options`;this.f3=`Programmatic Control`;this.f4=`Form Integration`;this.f5=`Vertical`;this.f6=`Accessibility`;this.f7=`Direction`;this.f8=`compact`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`md-route-components-slider-developer`]],decls:160,vars:14,consts:[[3,`title`],[1,`mb-5`],[3,`layout`]],template:function(e,i){e&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Use `),$s(3,`code`),wN(4,`DfSlider`),bd(),wN(5,` for simple value selection. Its `),$s(6,`code`),wN(7,`value`),bd(),wN(8,` model is a scalar number; use `),$s(9,`code`),wN(10,`DfRangeSlider`),bd(),wN(11,` and a `),$s(12,`code`),wN(13,`number[]`),bd(),wN(14,`
only when the control needs multiple handles.`),bd(),Nv(15,`df-demo-slider-basic-wrapped`,2)(16,`df-portal-common-title`,0),$s(17,`div`,1),wN(18,`Both single and range sliders support toggling ticks, tick values, value labels and min/max labels.`),bd(),Nv(19,`df-demo-slider-custom-features-wrapped`,2)(20,`df-portal-common-title`,0),$s(21,`div`,1)(22,`code`),wN(23,`value`),bd(),wN(24,` is a model, so `),$s(25,`code`),wN(26,`[(value)]`),bd(),wN(27,` binds it two ways: writing to your signal moves the handles.`),bd(),$s(28,`div`,1),wN(29,`When you update the model yourself, you are responsible for keeping the value within `),$s(30,`code`),wN(31,`min`),bd(),wN(32,` and `),$s(33,`code`),wN(34,`max`),bd(),wN(35,`.`),bd(),Nv(36,`df-demo-slider-programmatic-wrapped`,2)(37,`df-portal-common-title`,0),$s(38,`div`,1),wN(39,`Bind a field with `),$s(40,`code`),wN(41,`[formField]`),bd(),wN(42,`. `),$s(43,`code`),wN(44,`DfSlider`),bd(),wN(45,` takes a scalar value and `),$s(46,`code`),wN(47,`DfRangeSlider`),bd(),wN(48,` takes a `),$s(49,`code`),wN(50,`number[]`),bd(),wN(51,`. With signal
forms, `),$s(52,`code`),wN(53,`min`),bd(),wN(54,` and `),$s(55,`code`),wN(56,`max`),bd(),wN(57,` validators are forwarded to the slider bounds, so you declare them once on the form.`),bd(),$s(58,`div`,1)(59,`code`),wN(60,`min`),bd(),wN(61,` and `),$s(62,`code`),wN(63,`max`),bd(),wN(64,` validators do not accept an array field, so use
`),$s(65,`code`),wN(66,`rangeBounds()`),bd(),wN(67,` on a `),$s(68,`code`),wN(69,`DfRangeSlider`),bd(),wN(70,` field to get the same bounds.`),bd(),$s(71,`div`,1),wN(72,`A value outside the bounds is pulled back to the nearest bound, so a field bound to a slider does not stay invalid on
its bounds.`),bd(),Nv(73,`df-demo-slider-form-integration-wrapped`,2)(74,`df-portal-common-title`,0),$s(75,`div`,1),wN(76,`Set the `),$s(77,`code`),wN(78,`vertical`),bd(),wN(79,` attribute to render the slider vertically.`),bd(),Nv(80,`df-demo-slider-vertical-wrapped`,2)(81,`df-portal-common-title`,0),$s(82,`div`,1),wN(83,`Each slider handle exposes standard ARIA attributes so screen readers can announce what the user is adjusting and the
current value. Three inputs control them, and each is a function called per handle (receiving the sorted handle index,
and for `),$s(84,`code`),wN(85,`ariaValueText`),bd(),wN(86,` the current value):`),bd(),$s(87,`ul`),wN(88,`
`),$s(89,`li`)(90,`strong`)(91,`code`),wN(92,`ariaLabelledBy`),bd()(),wN(93,` returns the id of an existing element that labels the handle. Prefer this when a visible label
already exists in the DOM.`),bd(),wN(94,`
`),$s(95,`li`)(96,`strong`)(97,`code`),wN(98,`ariaLabel`),bd()(),wN(99,` returns a text label for the handle when no visible label exists, or when each handle needs its own
distinct label (e.g. "Minimum", "Maximum" in a range).`),bd(),wN(100,`
`),$s(101,`li`)(102,`strong`)(103,`code`),wN(104,`ariaValueText`),bd()(),wN(105,` returns a human-readable version of the value. Use this when the raw number isn't self-explanatory
(currencies, units, formatted dates, enumerations). The numeric `),$s(106,`code`),wN(107,`aria-valuenow`),bd(),wN(108,` is still set for assistive tech that
relies on it.`),bd(),wN(109,`
`),bd(),wN(110,`
`),$s(111,`div`,1),wN(112,`Handles are keyboard operable: the arrow keys move the value by `),$s(113,`code`),wN(114,`stepSize`),bd(),wN(115,`, `),$s(116,`code`),wN(117,`Home`),bd(),wN(118,` / `),$s(119,`code`),wN(120,`End`),bd(),wN(121,` jump to the minimum / maximum,
and `),$s(122,`code`),wN(123,`PageUp`),bd(),wN(124,` / `),$s(125,`code`),wN(126,`PageDown`),bd(),wN(127,` move it by 10% of the range (`),$s(128,`code`),wN(129,`max - min`),bd(),wN(130,`) in the same direction as
`),$s(131,`code`),wN(132,`ArrowUp`),bd(),wN(133,` / `),$s(134,`code`),wN(135,`ArrowDown`),bd(),wN(136,`. Set the optional `),$s(137,`code`),wN(138,`pageStepSize`),bd(),wN(139,` input to use a custom `),$s(140,`code`),wN(141,`PageUp`),bd(),wN(142,` / `),$s(143,`code`),wN(144,`PageDown`),bd(),wN(145,` increment instead
of the 10% default.`),bd(),Nv(146,`df-demo-slider-accessibility-wrapped`,2)(147,`df-portal-common-title`,0),$s(148,`div`,1),wN(149,`RTL mode is inherited automatically from the DOM direction (the computed CSS `),$s(150,`code`),wN(151,`direction`),bd(),wN(152,` of the slider's element), so
wrapping the slider in a `),$s(153,`code`),wN(154,`dir="rtl"`),bd(),wN(155,` container is enough. The `),$s(156,`code`),wN(157,`flip`),bd(),wN(158,` input is an explicit prop that visually reverses
the slider direction on top of that, and works on both horizontal and vertical sliders.`),bd(),Nv(159,`df-demo-slider-direction-wrapped`,2)),e&2&&(Sv(`title`,i.f1),ib(15),Sv(`layout`,i.f8),ib(),Sv(`title`,i.f2),ib(3),Sv(`layout`,i.f8),ib(),Sv(`title`,i.f3),ib(16),Sv(`layout`,i.f8),ib(),Sv(`title`,i.f4),ib(36),Sv(`layout`,i.f8),ib(),Sv(`title`,i.f5),ib(6),Sv(`layout`,i.f8),ib(),Sv(`title`,i.f6),ib(65),Sv(`layout`,i.f8),ib(),Sv(`title`,i.f7),ib(12),Sv(`layout`,i.f8))},dependencies:[r,ut,bt,vt,Dt,xt,wt,Tt],encapsulation:2})}};export{Kt as default};