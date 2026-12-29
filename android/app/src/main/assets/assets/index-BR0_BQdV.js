(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&o(s)}).observe(document,{childList:!0,subtree:!0});function a(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(n){if(n.ep)return;n.ep=!0;const r=a(n);fetch(n.href,r)}})();function Gm(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Ym={exports:{}},ys={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var J2=Symbol.for("react.transitional.element"),P2=Symbol.for("react.fragment");function Zm(e,t,a){var o=null;if(a!==void 0&&(o=""+a),t.key!==void 0&&(o=""+t.key),"key"in t){a={};for(var n in t)n!=="key"&&(a[n]=t[n])}else a=t;return t=a.ref,{$$typeof:J2,type:e,key:o,ref:t!==void 0?t:null,props:a}}ys.Fragment=P2;ys.jsx=Zm;ys.jsxs=Zm;Ym.exports=ys;var l=Ym.exports,Qm={exports:{}},te={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var td=Symbol.for("react.transitional.element"),K2=Symbol.for("react.portal"),$2=Symbol.for("react.fragment"),W2=Symbol.for("react.strict_mode"),eb=Symbol.for("react.profiler"),tb=Symbol.for("react.consumer"),ab=Symbol.for("react.context"),ob=Symbol.for("react.forward_ref"),nb=Symbol.for("react.suspense"),rb=Symbol.for("react.memo"),Fm=Symbol.for("react.lazy"),lb=Symbol.for("react.activity"),sb=Symbol.for("react.view_transition"),Zu=Symbol.iterator;function ib(e){return e===null||typeof e!="object"?null:(e=Zu&&e[Zu]||e["@@iterator"],typeof e=="function"?e:null)}var Xm={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Jm=Object.assign,Pm={};function _n(e,t,a){this.props=e,this.context=t,this.refs=Pm,this.updater=a||Xm}_n.prototype.isReactComponent={};_n.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};_n.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Km(){}Km.prototype=_n.prototype;function ad(e,t,a){this.props=e,this.context=t,this.refs=Pm,this.updater=a||Xm}var od=ad.prototype=new Km;od.constructor=ad;Jm(od,_n.prototype);od.isPureReactComponent=!0;var Qu=Array.isArray;function Hi(){}var Ne={H:null,A:null,T:null,S:null},$m=Object.prototype.hasOwnProperty;function nd(e,t,a){var o=a.ref;return{$$typeof:td,type:e,key:t,ref:o!==void 0?o:null,props:a}}function cb(e,t){return nd(e.type,t,e.props)}function rd(e){return typeof e=="object"&&e!==null&&e.$$typeof===td}function db(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var Fu=/\/+/g;function Ws(e,t){return typeof e=="object"&&e!==null&&e.key!=null?db(""+e.key):t.toString(36)}function ub(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Hi,Hi):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Qo(e,t,a,o,n){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(r){case"bigint":case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case td:case K2:s=!0;break;case Fm:return s=e._init,Qo(s(e._payload),t,a,o,n)}}if(s)return n=n(e),s=o===""?"."+Ws(e,0):o,Qu(n)?(a="",s!=null&&(a=s.replace(Fu,"$&/")+"/"),Qo(n,t,a,"",function(d){return d})):n!=null&&(rd(n)&&(n=cb(n,a+(n.key==null||e&&e.key===n.key?"":(""+n.key).replace(Fu,"$&/")+"/")+s)),t.push(n)),1;s=0;var i=o===""?".":o+":";if(Qu(e))for(var c=0;c<e.length;c++)o=e[c],r=i+Ws(o,c),s+=Qo(o,t,a,r,n);else if(c=ib(e),typeof c=="function")for(e=c.call(e),c=0;!(o=e.next()).done;)o=o.value,r=i+Ws(o,c++),s+=Qo(o,t,a,r,n);else if(r==="object"){if(typeof e.then=="function")return Qo(ub(e),t,a,o,n);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return s}function el(e,t,a){if(e==null)return e;var o=[],n=0;return Qo(e,o,"","",function(r){return t.call(a,r,n++)}),o}function mb(e){if(e._status===-1){var t=e._result,a=t();a.then(function(o){(e._status===0||e._status===-1)&&(e._status=1,e._result=o,a.status===void 0&&(a.status="fulfilled",a.value=o))},function(o){(e._status===0||e._status===-1)&&(e._status=2,e._result=o,a.status===void 0&&(a.status="rejected",a.reason=o))}),e._status===-1&&(e._status=0,e._result=a)}if(e._status===1)return e._result.default;throw e._result}var Xu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Wm(e){var t=Ne.T,a={};a.types=t!==null?t.types:null,Ne.T=a;try{var o=e(),n=Ne.S;n!==null&&n(a,o),typeof o=="object"&&o!==null&&typeof o.then=="function"&&o.then(Hi,Xu)}catch(r){Xu(r)}finally{t!==null&&a.types!==null&&(t.types=a.types),Ne.T=t}}function ef(e){var t=Ne.T;if(t!==null){var a=t.types;a===null?t.types=[e]:a.indexOf(e)===-1&&a.push(e)}else Wm(ef.bind(null,e))}var fb={map:el,forEach:function(e,t,a){el(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return el(e,function(){t++}),t},toArray:function(e){return el(e,function(t){return t})||[]},only:function(e){if(!rd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};te.Activity=lb;te.Children=fb;te.Component=_n;te.Fragment=$2;te.Profiler=eb;te.PureComponent=ad;te.StrictMode=W2;te.Suspense=nb;te.ViewTransition=sb;te.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ne;te.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ne.H.useMemoCache(e)}};te.addTransitionType=ef;te.cache=function(e){return function(){return e.apply(null,arguments)}};te.cacheSignal=function(){return null};te.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var o=Jm({},e.props),n=e.key;if(t!=null)for(r in t.key!==void 0&&(n=""+t.key),t)!$m.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(o[r]=t[r]);var r=arguments.length-2;if(r===1)o.children=a;else if(1<r){for(var s=Array(r),i=0;i<r;i++)s[i]=arguments[i+2];o.children=s}return nd(e.type,n,o)};te.createContext=function(e){return e={$$typeof:ab,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:tb,_context:e},e};te.createElement=function(e,t,a){var o,n={},r=null;if(t!=null)for(o in t.key!==void 0&&(r=""+t.key),t)$m.call(t,o)&&o!=="key"&&o!=="__self"&&o!=="__source"&&(n[o]=t[o]);var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){for(var i=Array(s),c=0;c<s;c++)i[c]=arguments[c+2];n.children=i}if(e&&e.defaultProps)for(o in s=e.defaultProps,s)n[o]===void 0&&(n[o]=s[o]);return nd(e,r,n)};te.createRef=function(){return{current:null}};te.forwardRef=function(e){return{$$typeof:ob,render:e}};te.isValidElement=rd;te.lazy=function(e){return{$$typeof:Fm,_payload:{_status:-1,_result:e},_init:mb}};te.memo=function(e,t){return{$$typeof:rb,type:e,compare:t===void 0?null:t}};te.startTransition=Wm;te.unstable_useCacheRefresh=function(){return Ne.H.useCacheRefresh()};te.use=function(e){return Ne.H.use(e)};te.useActionState=function(e,t,a){return Ne.H.useActionState(e,t,a)};te.useCallback=function(e,t){return Ne.H.useCallback(e,t)};te.useContext=function(e){return Ne.H.useContext(e)};te.useDebugValue=function(){};te.useDeferredValue=function(e,t){return Ne.H.useDeferredValue(e,t)};te.useEffect=function(e,t){return Ne.H.useEffect(e,t)};te.useEffectEvent=function(e){return Ne.H.useEffectEvent(e)};te.useId=function(){return Ne.H.useId()};te.useImperativeHandle=function(e,t,a){return Ne.H.useImperativeHandle(e,t,a)};te.useInsertionEffect=function(e,t){return Ne.H.useInsertionEffect(e,t)};te.useLayoutEffect=function(e,t){return Ne.H.useLayoutEffect(e,t)};te.useMemo=function(e,t){return Ne.H.useMemo(e,t)};te.useOptimistic=function(e,t){return Ne.H.useOptimistic(e,t)};te.useReducer=function(e,t,a){return Ne.H.useReducer(e,t,a)};te.useRef=function(e){return Ne.H.useRef(e)};te.useState=function(e){return Ne.H.useState(e)};te.useSyncExternalStore=function(e,t,a){return Ne.H.useSyncExternalStore(e,t,a)};te.useTransition=function(){return Ne.H.useTransition()};te.version="19.3.0";Qm.exports=te;var j=Qm.exports;const pb=Gm(j);var tf={exports:{}},ws={},af={exports:{}},of={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(T,G){var U=T.length;T.push(G);e:for(;0<U;){var C=U-1>>>1,_=T[C];if(0<n(_,G))T[C]=G,T[U]=_,U=C;else break e}}function a(T){return T.length===0?null:T[0]}function o(T){if(T.length===0)return null;var G=T[0],U=T.pop();if(U!==G){T[0]=U;e:for(var C=0,_=T.length,Y=_>>>1;C<Y;){var F=2*(C+1)-1,ue=T[F],L=F+1,J=T[L];if(0>n(ue,U))L<_&&0>n(J,ue)?(T[C]=J,T[L]=U,C=L):(T[C]=ue,T[F]=U,C=F);else if(L<_&&0>n(J,U))T[C]=J,T[L]=U,C=L;else break e}}return G}function n(T,G){var U=T.sortIndex-G.sortIndex;return U!==0?U:T.id-G.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var r=performance;e.unstable_now=function(){return r.now()}}else{var s=Date,i=s.now();e.unstable_now=function(){return s.now()-i}}var c=[],d=[],g=1,b=null,m=3,f=!1,x=!1,y=!1,M=!1,h=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;function w(T){for(var G=a(d);G!==null;){if(G.callback===null)o(d);else if(G.startTime<=T)o(d),G.sortIndex=G.expirationTime,t(c,G);else break;G=a(d)}}function S(T){if(y=!1,w(T),!x)if(a(c)!==null)x=!0,R||(R=!0,O());else{var G=a(d);G!==null&&ee(S,G.startTime-T)}}var R=!1,z=-1,B=5,H=-1;function V(){return M?!0:!(e.unstable_now()-H<B)}function P(){if(M=!1,R){var T=e.unstable_now();H=T;var G=!0;try{e:{x=!1,y&&(y=!1,p(z),z=-1),f=!0;var U=m;try{t:{for(w(T),b=a(c);b!==null&&!(b.expirationTime>T&&V());){var C=b.callback;if(typeof C=="function"){b.callback=null,m=b.priorityLevel;var _=C(b.expirationTime<=T);if(T=e.unstable_now(),typeof _=="function"){b.callback=_,w(T),G=!0;break t}b===a(c)&&o(c),w(T)}else o(c);b=a(c)}if(b!==null)G=!0;else{var Y=a(d);Y!==null&&ee(S,Y.startTime-T),G=!1}}break e}finally{b=null,m=U,f=!1}G=void 0}}finally{G?O():R=!1}}}var O;if(typeof v=="function")O=function(){v(P)};else if(typeof MessageChannel<"u"){var X=new MessageChannel,Z=X.port2;X.port1.onmessage=P,O=function(){Z.postMessage(null)}}else O=function(){h(P,0)};function ee(T,G){z=h(function(){T(e.unstable_now())},G)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(T){T.callback=null},e.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<T?Math.floor(1e3/T):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_next=function(T){switch(m){case 1:case 2:case 3:var G=3;break;default:G=m}var U=m;m=G;try{return T()}finally{m=U}},e.unstable_requestPaint=function(){M=!0},e.unstable_runWithPriority=function(T,G){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var U=m;m=T;try{return G()}finally{m=U}},e.unstable_scheduleCallback=function(T,G,U){var C=e.unstable_now();switch(typeof U=="object"&&U!==null?(U=U.delay,U=typeof U=="number"&&0<U?C+U:C):U=C,T){case 1:var _=-1;break;case 2:_=250;break;case 5:_=1073741823;break;case 4:_=1e4;break;default:_=5e3}return _=U+_,T={id:g++,callback:G,priorityLevel:T,startTime:U,expirationTime:_,sortIndex:-1},U>C?(T.sortIndex=U,t(d,T),a(c)===null&&T===a(d)&&(y?(p(z),z=-1):y=!0,ee(S,U-C))):(T.sortIndex=_,t(c,T),x||f||(x=!0,R||(R=!0,O()))),T},e.unstable_shouldYield=V,e.unstable_wrapCallback=function(T){var G=m;return function(){var U=m;m=G;try{return T.apply(this,arguments)}finally{m=U}}}})(of);af.exports=of;var hb=af.exports,nf={exports:{}},at={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gb=j;function rf(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ta(){}var it={d:{f:Ta,r:function(){throw Error(rf(522))},D:Ta,C:Ta,L:Ta,m:Ta,X:Ta,S:Ta,M:Ta},p:0,findDOMNode:null},bb=Symbol.for("react.portal"),vb=Symbol.for("react.recoverable"),Ju=Symbol.for("react.optimistic_key");function xb(e,t,a){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:bb,key:o==null?null:o===Ju?Ju:""+o,children:e,containerInfo:t,implementation:a}}var or=gb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ks(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}at.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=it;at.browser=function(e){return{$$typeof:vb,_reason:e}};at.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(rf(299));return xb(e,t,null,a)};at.flushSync=function(e){var t=or.T,a=it.p;try{if(or.T=null,it.p=2,e)return e()}finally{or.T=t,it.p=a,it.d.f()}};at.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,it.d.C(e,t))};at.prefetchDNS=function(e){typeof e=="string"&&it.d.D(e)};at.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,o=ks(a,t.crossOrigin),n=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?it.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:o,integrity:n,fetchPriority:r}):a==="script"&&it.d.X(e,{crossOrigin:o,integrity:n,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};at.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=ks(t.as,t.crossOrigin);it.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&it.d.M(e)};at.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,o=ks(a,t.crossOrigin);it.d.L(e,a,{crossOrigin:o,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};at.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=ks(t.as,t.crossOrigin);it.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else it.d.m(e)};at.requestFormReset=function(e){it.d.r(e)};at.unstable_batchedUpdates=function(e,t){return e(t)};at.useFormState=function(e,t,a){return or.H.useFormState(e,t,a)};at.useFormStatus=function(){return or.H.useHostTransitionStatus()};at.version="19.3.0";function lf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(lf)}catch(e){console.error(e)}}lf(),nf.exports=at;var yb=nf.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ve=hb,sf=j,wb=yb;function E(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function cf(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Br(e){for(var t=e,a=t;a&&!a.alternate;)t=a,t.flags&4098&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function df(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function uf(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Pu(e){if(Br(e)!==e)throw Error(E(188))}function kb(e){var t=e.alternate;if(!t){if(t=Br(e),t===null)throw Error(E(188));return t!==e?null:e}for(var a=e,o=t;;){var n=a.return;if(n===null)break;var r=n.alternate;if(r===null){if(o=n.return,o!==null){a=o;continue}break}if(n.child===r.child){for(r=n.child;r;){if(r===a)return Pu(n),e;if(r===o)return Pu(n),t;r=r.sibling}throw Error(E(188))}if(a.return!==o.return)a=n,o=r;else{for(var s=!1,i=n.child;i;){if(i===a){s=!0,a=n,o=r;break}if(i===o){s=!0,o=n,a=r;break}i=i.sibling}if(!s){for(i=r.child;i;){if(i===a){s=!0,a=r,o=n;break}if(i===o){s=!0,o=r,a=n;break}i=i.sibling}if(!s)throw Error(E(189))}}if(a.alternate!==o)throw Error(E(190))}if(a.tag!==3)throw Error(E(188));return a.stateNode.current===a?e:t}function mf(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=mf(e),t!==null)return t;e=e.sibling}return null}function gt(e,t,a,o,n,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,o,n,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&gt(e.child,t,a,o,n,r))return!0;e=e.sibling}return!1}function Ro(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Ku(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function ff(e){var t=[null,null],a=Ro(e);return a===null||pf(t,e,a.child,{foundSelf:!1}),t}function pf(e,t,a,o){for(;a!==null;){if(a===t)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&pf(e,t,a.child,o))return!0;a=a.sibling}return!1}function qe(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(E(559))}}var Ko=null,Ui=null;function jb(e,t,a){return e===a?!0:e===t?(Ko=e,!0):!1}function Nb(e,t,a){return e===a?(Ui=e,!1):e===t?(Ui!==null&&(Ko=e),!0):!1}function $u(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Li(e,t,a){for(var o=0,n=e;n;n=a(n))o++;n=0;for(var r=t;r;r=a(r))n++;for(;0<o-n;)e=a(e),o--;for(;0<n-o;)t=a(t),n--;for(;o--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var we=Object.assign,Cb=Symbol.for("react.element"),tl=Symbol.for("react.transitional.element"),$n=Symbol.for("react.portal"),$o=Symbol.for("react.fragment"),hf=Symbol.for("react.strict_mode"),qi=Symbol.for("react.profiler"),gf=Symbol.for("react.consumer"),na=Symbol.for("react.context"),ld=Symbol.for("react.forward_ref"),Vi=Symbol.for("react.suspense"),Ii=Symbol.for("react.suspense_list"),sd=Symbol.for("react.memo"),Ra=Symbol.for("react.lazy"),Gi=Symbol.for("react.activity"),Sb=Symbol.for("react.legacy_hidden"),Eb=Symbol.for("react.memo_cache_sentinel"),Yi=Symbol.for("react.view_transition"),Ab=Symbol.for("react.recoverable"),Wu=Symbol.iterator;function Zn(e){return e===null||typeof e!="object"?null:(e=Wu&&e[Wu]||e["@@iterator"],typeof e=="function"?e:null)}var Mb=Symbol.for("react.client.reference");function Zi(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Mb?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case $o:return"Fragment";case qi:return"Profiler";case hf:return"StrictMode";case Vi:return"Suspense";case Ii:return"SuspenseList";case Gi:return"Activity";case Yi:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case $n:return"Portal";case na:return e.displayName||"Context";case gf:return(e._context.displayName||"Context")+".Consumer";case ld:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case sd:return t=e.displayName||null,t!==null?t:Zi(e.type)||"Memo";case Ra:t=e._payload,e=e._init;try{return Zi(e(t))}catch{}}return null}var Wn=Array.isArray,K=sf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fe=wb.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ko={pending:!1,data:null,method:null,action:null},Qi=[],Wo=-1;function ma(e){return{current:e}}function Ke(e){0>Wo||(e.current=Qi[Wo],Qi[Wo]=null,Wo--)}function Ce(e,t){Wo++,Qi[Wo]=e.current,e.current=t}var ia=ma(null),vr=ma(null),Qa=ma(null),ql=ma(null);function Vl(e,t){switch(Ce(Qa,t),Ce(vr,e),Ce(ia,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?mm(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=mm(t),e=Uh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ke(ia),Ce(ia,e)}function yn(){Ke(ia),Ke(vr),Ke(Qa)}function Fi(e){var t=e.memoizedState;t!==null&&(zn._currentValue=t.memoizedState,Ce(ql,e)),t=ia.current;var a=Uh(t,e.type);t!==a&&(Ce(vr,e),Ce(ia,a))}function Il(e){vr.current===e&&(Ke(ia),Ke(vr)),ql.current===e&&(Ke(ql),zn._currentValue=ko)}var ei,e0;function _a(e){if(ei===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);ei=t&&t[1]||"",e0=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ei+e+e0}var ti=!1;function ai(e,t){if(!e||ti)return"";ti=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(t){var b=function(){throw Error()};if(Object.defineProperty(b.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(b,[])}catch(x){var m=x}Reflect.construct(e,[],b)}else{try{b.call()}catch(x){m=x}b=!1;try{var f=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),b=!0,new e}finally{b&&(f!==void 0?Object.defineProperty(e.prototype,"props",f):delete e.prototype.props)}}}else{try{throw Error()}catch(x){m=x}(b=e())&&typeof b.catch=="function"&&b.catch(function(){})}}catch(x){if(x&&m&&typeof x.stack=="string")return[x.stack,m.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=o.DetermineComponentFrameRoot(),s=r[0],i=r[1];if(s&&i){var c=s.split(`
`),d=i.split(`
`);for(n=o=0;o<c.length&&!c[o].includes("DetermineComponentFrameRoot");)o++;for(;n<d.length&&!d[n].includes("DetermineComponentFrameRoot");)n++;if(o===c.length||n===d.length)for(o=c.length-1,n=d.length-1;1<=o&&0<=n&&c[o]!==d[n];)n--;for(;1<=o&&0<=n;o--,n--)if(c[o]!==d[n]){if(o!==1||n!==1)do if(o--,n--,0>n||c[o]!==d[n]){var g=`
`+c[o].replace(" at new "," at ");return e.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",e.displayName)),g}while(1<=o&&0<=n);break}}}finally{ti=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?_a(a):""}function zb(e,t){switch(e.tag){case 26:case 27:case 5:return _a(e.type);case 16:return _a("Lazy");case 13:return e.child!==t&&t!==null?_a("Suspense Fallback"):_a("Suspense");case 19:return _a("SuspenseList");case 0:case 15:return ai(e.type,!1);case 11:return ai(e.type.render,!1);case 1:return ai(e.type,!0);case 31:return _a("Activity");case 30:return _a("ViewTransition");default:return""}}function t0(e){try{var t="",a=null;do t+=zb(e,a),a=e,e=e.return;while(e);return t}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Xi=Object.prototype.hasOwnProperty,id=Ve.unstable_scheduleCallback,oi=Ve.unstable_cancelCallback,Db=Ve.unstable_shouldYield,Tb=Ve.unstable_requestPaint,Et=Ve.unstable_now,Ob=Ve.unstable_getCurrentPriorityLevel,bf=Ve.unstable_ImmediatePriority,vf=Ve.unstable_UserBlockingPriority,Gl=Ve.unstable_NormalPriority,_b=Ve.unstable_LowPriority,xf=Ve.unstable_IdlePriority,Bb=Ve.log,Rb=Ve.unstable_setDisableYieldValue,Rr=null,At=null;function La(e){if(typeof Bb=="function"&&Rb(e),At&&typeof At.setStrictMode=="function")try{At.setStrictMode(Rr,e)}catch{}}var Mt=Math.clz32?Math.clz32:Lb,Hb=Math.log,Ub=Math.LN2;function Lb(e){return e>>>=0,e===0?32:31-(Hb(e)/Ub|0)|0}var al=256,ol=262144,nl=4194304;function go(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function js(e,t,a){var o=e.pendingLanes;if(o===0)return 0;var n=0,r=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var i=o&134217727;return i!==0?(o=i&~r,o!==0?n=go(o):(s&=i,s!==0?n=go(s):a||(a=i&~e,a!==0&&(n=go(a))))):(i=o&~r,i!==0?n=go(i):s!==0?n=go(s):a||(a=o&~e,a!==0&&(n=go(a)))),n===0?0:t!==0&&t!==n&&!(t&r)&&(r=n&-n,a=t&-t,r>=a||r===32&&(a&4194048)!==0)?t:n}function Hr(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function yf(e,t){t&8&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var o=31-Mt(a),n=1<<o;t|=e[o],a&=~n}return t}function qb(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wf(){var e=nl;return nl<<=1,!(nl&62914560)&&(nl=4194304),e}function ni(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Ur(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Vb(e,t,a,o,n,r){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var i=e.entanglements,c=e.expirationTimes,d=e.hiddenUpdates;for(a=s&~a;0<a;){var g=31-Mt(a),b=1<<g;i[g]=0,c[g]=-1;var m=d[g];if(m!==null)for(d[g]=null,g=0;g<m.length;g++){var f=m[g];f!==null&&(f.lane&=-536870913)}a&=~b}o!==0&&kf(e,o,0),r!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=r&~(s&~t))}function kf(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var o=31-Mt(t);e.entangledLanes|=t,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function jf(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var o=31-Mt(a),n=1<<o;n&t|e[o]&t&&(e[o]|=t),a&=~n}}function Nf(e,t){var a=t&-t;return a=a&42?1:cd(a),a&(e.suspendedLanes|t)?0:a}function cd(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function dd(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Cf(){var e=fe.p;return e!==0?e:(e=window.event,e===void 0?32:rg(e.type))}function a0(e,t){var a=fe.p;try{return fe.p=e,t()}finally{fe.p=a}}var Ma=Math.random().toString(36).slice(2),Je="__reactFiber$"+Ma,bt="__reactProps$"+Ma,Bn="__reactContainer$"+Ma,o0="__reactEvents$"+Ma,Ib="__reactListeners$"+Ma,Gb="__reactHandles$"+Ma,n0="__reactResources$"+Ma,Lr="__reactMarker$"+Ma,Yl="__reactLoad$"+Ma;function Ns(e){delete e[Je],delete e[bt],delete e[Ib],delete e[Gb]}function xo(e){var t;if(t=e[Je])return t;for(var a=e.parentNode;a;){if(t=a[Bn]||a[Je]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=ym(e);e!==null;){if(a=e[Je])return a;e=ym(e)}return t}e=a,a=e.parentNode}return null}function Rn(e){if(e=e[Je]||e[Bn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function er(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(E(33))}function dn(e){var t=e[n0];return t||(t=e[n0]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ze(e){e[Lr]=!0}function Sf(e){e[Yl]=void 0}var Ef=new Set,Af={};function Ho(e,t){wn(e,t),wn(e+"Capture",t)}function wn(e,t){for(Af[e]=t,e=0;e<t.length;e++)Ef.add(t[e])}var Yb=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),r0={},l0={};function Zb(e){return Xi.call(l0,e)?!0:Xi.call(r0,e)?!1:Yb.test(e)?l0[e]=!0:(r0[e]=!0,!1)}var de=!1;function s0(){var e=de;return de=!1,e}function yl(e,t,a){if(Zb(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var o=t.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function rl(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function ba(e,t,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,o)}}function wt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Mf(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Qb(e,t,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var n=o.get,r=o.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(s){a=""+s,r.call(this,s)}}),Object.defineProperty(e,t,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ji(e){if(!e._valueTracker){var t=Mf(e)?"checked":"value";e._valueTracker=Qb(e,t,""+e[t])}}function zf(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),o="";return e&&(o=Mf(e)?e.checked?"true":"false":e.value),e=o,e!==a?(t.setValue(e),!0):!1}var Fb=/[\n"\\]/g;function Lt(e){return e.replace(Fb,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Pi(e,t,a,o,n,r,s,i){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+wt(t)):e.value!==""+wt(t)&&(e.value=""+wt(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?s==="number"&&e.value==t?ri(e,wt(e.value)):ri(e,wt(t)):a!=null?ri(e,wt(a)):o!=null&&e.removeAttribute("value"),n==null&&r!=null&&(e.defaultChecked=!!r),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.name=""+wt(i):e.removeAttribute("name")}function Df(e,t,a,o,n,r,s,i){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||a!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){Ji(e);return}a=a!=null?""+wt(a):"",t=t!=null?""+wt(t):a,i||t===e.value||(e.value=t),e.defaultValue=t}o=o??n,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=i?e.checked:!!o,e.defaultChecked=!!o,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Ji(e)}function ri(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function un(e,t,a,o){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&o&&(e[a].defaultSelected=!0)}else{for(a=""+wt(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,o&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function Tf(e,t,a){if(t!=null&&(t=""+wt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+wt(a):""}function Of(e,t,a,o){if(t==null){if(o!=null){if(a!=null)throw Error(E(92));if(Wn(o)){if(1<o.length)throw Error(E(93));o=o[0]}a=o}a==null&&(a=""),t=a}a=wt(t),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),Ji(e)}function kn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Xb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function i0(e,t,a){var o=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":o?e.setProperty(t,a):typeof a!="number"||a===0||Xb.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function _f(e,t,a){if(t!=null&&typeof t!="object")throw Error(E(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||t!=null&&t.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",de=!0);for(var n in t)o=t[n],t.hasOwnProperty(n)&&a[n]!==o&&(i0(e,n,o),de=!0)}else for(var r in t)t.hasOwnProperty(r)&&i0(e,r,t[r])}function ud(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Jb=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Pb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function wl(e){return Pb.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ra(){}var Ki=null;function md(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var en=null,mn=null;function c0(e){var t=Rn(e);if(t&&(e=t.stateNode)){var a=e[bt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Pi(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Lt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var o=a[t];if(o!==e&&o.form===e.form){var n=o[bt]||null;if(!n)throw Error(E(90));Pi(o,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)o=a[t],o.form===e.form&&zf(o)}break e;case"textarea":Tf(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&un(e,!!a.multiple,t,!1)}}}var li=!1;function Bf(e,t,a){if(li)return e(t,a);li=!0;try{var o=e(t);return o}finally{if(li=!1,(en!==null||mn!==null)&&(Us(),en&&(t=en,e=mn,mn=en=null,c0(t),e)))for(t=0;t<e.length;t++)c0(e[t])}}function xr(e,t){var a=e.stateNode;if(a===null)return null;var o=a[bt]||null;if(o===null)return null;a=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(E(231,t,typeof a));return a}var ja=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$i=!1;if(ja)try{var Qn={};Object.defineProperty(Qn,"passive",{get:function(){$i=!0}}),window.addEventListener("test",Qn,Qn),window.removeEventListener("test",Qn,Qn)}catch{$i=!1}var qa=null,fd=null,kl=null;function Rf(){if(kl)return kl;var e,t=fd,a=t.length,o,n="value"in qa?qa.value:qa.textContent,r=n.length;for(e=0;e<a&&t[e]===n[e];e++);var s=a-e;for(o=1;o<=s&&t[a-o]===n[r-o];o++);return kl=n.slice(e,1<o?1-o:void 0)}function jl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ll(){return!0}function d0(){return!1}function ct(e){function t(a,o,n,r,s){this._reactName=a,this._targetInst=n,this.type=o,this.nativeEvent=r,this.target=s,this.currentTarget=null;for(var i in e)e.hasOwnProperty(i)&&(a=e[i],this[i]=a?a(r):r[i]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?ll:d0,this.isPropagationStopped=d0,this}return we(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ll)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ll)},persist:function(){},isPersistent:ll}),t}var co={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cs=ct(co),qr=we({},co,{view:0,detail:0}),Kb=ct(qr),si,ii,Fn,Ss=we({},qr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Fn&&(Fn&&e.type==="mousemove"?(si=e.screenX-Fn.screenX,ii=e.screenY-Fn.screenY):ii=si=0,Fn=e),si)},movementY:function(e){return"movementY"in e?e.movementY:ii}}),u0=ct(Ss),$b=we({},Ss,{dataTransfer:0}),Wb=ct($b),ev=we({},qr,{relatedTarget:0}),ci=ct(ev),tv=we({},co,{animationName:0,elapsedTime:0,pseudoElement:0}),av=ct(tv),ov=we({},co,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),nv=ct(ov),rv=we({},co,{data:0}),m0=ct(rv),lv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},iv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function cv(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=iv[e])?!!t[e]:!1}function pd(){return cv}var dv=we({},qr,{key:function(e){if(e.key){var t=lv[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=jl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?sv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pd,charCode:function(e){return e.type==="keypress"?jl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?jl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),uv=ct(dv),mv=we({},Ss,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),f0=ct(mv),fv=we({},co,{submitter:0}),pv=ct(fv),hv=we({},qr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pd}),gv=ct(hv),bv=we({},co,{propertyName:0,elapsedTime:0,pseudoElement:0}),vv=ct(bv),xv=we({},Ss,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),yv=ct(xv),wv=we({},co,{newState:0,oldState:0,source:0}),kv=ct(wv),jv=[9,13,27,32],hd=ja&&"CompositionEvent"in window,nr=null;ja&&"documentMode"in document&&(nr=document.documentMode);var Nv=ja&&"TextEvent"in window&&!nr,Hf=ja&&(!hd||nr&&8<nr&&11>=nr),p0=" ",h0=!1;function Uf(e,t){switch(e){case"keyup":return jv.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Lf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var tn=!1;function Cv(e,t){switch(e){case"compositionend":return Lf(t);case"keypress":return t.which!==32?null:(h0=!0,p0);case"textInput":return e=t.data,e===p0&&h0?null:e;default:return null}}function Sv(e,t){if(tn)return e==="compositionend"||!hd&&Uf(e,t)?(e=Rf(),kl=fd=qa=null,tn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Hf&&t.locale!=="ko"?null:t.data;default:return null}}var Ev={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function g0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ev[e.type]:t==="textarea"}function qf(e,t,a,o){en?mn?mn.push(o):mn=[o]:en=o,t=ms(t,"onChange"),0<t.length&&(a=new Cs("onChange","change",null,a,o),e.push({event:a,listeners:t}))}var rr=null,yr=null;function Av(e){Bh(e,0)}function Es(e){var t=er(e);if(zf(t))return e}function b0(e,t){if(e==="change")return t}var Vf=!1;if(ja){var di;if(ja){var ui="oninput"in document;if(!ui){var v0=document.createElement("div");v0.setAttribute("oninput","return;"),ui=typeof v0.oninput=="function"}di=ui}else di=!1;Vf=di&&(!document.documentMode||9<document.documentMode)}function x0(){rr&&(rr.detachEvent("onpropertychange",If),yr=rr=null)}function If(e){if(e.propertyName==="value"&&Es(yr)){var t=[];qf(t,yr,e,md(e)),Bf(Av,t)}}function Mv(e,t,a){e==="focusin"?(x0(),rr=t,yr=a,rr.attachEvent("onpropertychange",If)):e==="focusout"&&x0()}function zv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Es(yr)}function Dv(e,t){if(e==="click")return Es(t)}function Tv(e,t){if(e==="input"||e==="change")return Es(t)}function Ov(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Dt=typeof Object.is=="function"?Object.is:Ov;function wr(e,t){if(Dt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),o=Object.keys(t);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var n=a[o];if(!Xi.call(t,n)||!Dt(e[n],t[n]))return!1}return!0}function Wi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function y0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function w0(e,t){var a=y0(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=t&&o>=t)return{node:a,offset:t-e};e=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=y0(a)}}function Gf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Gf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Yf(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Wi(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Wi(e.document)}return t}function gd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var _v=ja&&"documentMode"in document&&11>=document.documentMode,an=null,ec=null,lr=null,tc=!1;function k0(e,t,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;tc||an==null||an!==Wi(o)||(o=an,"selectionStart"in o&&gd(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),lr&&wr(lr,o)||(lr=o,o=ms(ec,"onSelect"),0<o.length&&(t=new Cs("onSelect","select",null,t,a),e.push({event:t,listeners:o}),t.target=an)))}function fo(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var on={animationend:fo("Animation","AnimationEnd"),animationiteration:fo("Animation","AnimationIteration"),animationstart:fo("Animation","AnimationStart"),transitionrun:fo("Transition","TransitionRun"),transitionstart:fo("Transition","TransitionStart"),transitioncancel:fo("Transition","TransitionCancel"),transitionend:fo("Transition","TransitionEnd")},mi={},Zf={};ja&&(Zf=document.createElement("div").style,"AnimationEvent"in window||(delete on.animationend.animation,delete on.animationiteration.animation,delete on.animationstart.animation),"TransitionEvent"in window||delete on.transitionend.transition);function Uo(e){if(mi[e])return mi[e];if(!on[e])return e;var t=on[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Zf)return mi[e]=t[a];return e}var Qf=Uo("animationend"),Ff=Uo("animationiteration"),Xf=Uo("animationstart"),Bv=Uo("transitionrun"),Rv=Uo("transitionstart"),Hv=Uo("transitioncancel"),Jf=Uo("transitionend"),Pf=new Map,ac="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ac.push("scrollEnd");function Kt(e,t){Pf.set(e,t),Ho(t,[e])}var Uv=0;function Na(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Jt.identifierPrefix;var a=Uv++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function j0(e){if(e==null||typeof e=="string")return e;var t=null,a=xn;if(a!==null)for(var o=0;o<a.length;o++){var n=e[a[o]];if(n!=null){if(n==="none")return"none";t=t==null?n:t+(" "+n)}}return t??e.default}function za(e,t){return e=j0(e),t=j0(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Zl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Rt=[],nn=0,bd=0;function As(){for(var e=nn,t=bd=nn=0;t<e;){var a=Rt[t];Rt[t++]=null;var o=Rt[t];Rt[t++]=null;var n=Rt[t];Rt[t++]=null;var r=Rt[t];if(Rt[t++]=null,o!==null&&n!==null){var s=o.pending;s===null?n.next=n:(n.next=s.next,s.next=n),o.pending=n}r!==0&&Kf(a,n,r)}}function Ms(e,t,a,o){Rt[nn++]=e,Rt[nn++]=t,Rt[nn++]=a,Rt[nn++]=o,bd|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function vd(e,t,a,o){return Ms(e,t,a,o),Ql(e)}function Lo(e,t){return Ms(e,null,null,t),Ql(e)}function Kf(e,t,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var n=!1,r=e.return;r!==null;)r.childLanes|=a,o=r.alternate,o!==null&&(o.childLanes|=a),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(n=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,n&&t!==null&&(n=31-Mt(a),e=r.hiddenUpdates,o=e[n],o===null?e[n]=[t]:o.push(t),t.lane=a|536870912),r):null}function Ql(e){if(50<gr)throw gr=0,Ol=null,Error(E(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var rn={};function Lv(e,t,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pt(e,t,a,o){return new Lv(e,t,a,o)}function xd(e){return e=e.prototype,!(!e||!e.isReactComponent)}function wa(e,t){var a=e.alternate;return a===null?(a=pt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function $f(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Nl(e,t,a,o,n,r){var s=0;if(o=e,typeof o=="function")xd(o)&&(s=1);else if(typeof o=="string")s=f1(e,a,ia.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(o){case Gi:return e=pt(31,a,t,n),e.elementType=Gi,e.lanes=r,e;case $o:return jo(a.children,n,r,t);case hf:s=8,n|=24;break;case qi:return e=pt(12,a,t,n|2),e.elementType=qi,e.lanes=r,e;case Vi:return e=pt(13,a,t,n),e.elementType=Vi,e.lanes=r,e;case Ii:return e=pt(19,a,t,n),e.elementType=Ii,e.lanes=r,e;case Sb:case Yi:return e=n|32,e=pt(30,a,t,e),e.elementType=Yi,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case na:s=10;break e;case gf:s=9;break e;case ld:s=11;break e;case sd:s=14;break e;case Ra:s=16,o=null;break e}s=29,a=Error(E(130,e===null?"null":typeof e,"")),o=null}return t=pt(s,a,t,n),t.elementType=e,t.type=o,t.lanes=r,t}function jo(e,t,a,o){return e=pt(7,e,o,t),e.lanes=a,e}function fi(e,t,a){return e=pt(6,e,null,t),e.lanes=a,e}function Wf(e){var t=pt(18,null,null,0);return t.stateNode=e,t}function pi(e,t,a){return t=pt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var N0=new WeakMap;function qt(e,t){if(typeof e=="object"&&e!==null){var a=N0.get(e);return a!==void 0?a:(t={value:e,source:t,stack:t0(t)},N0.set(e,t),t)}return{value:e,source:t,stack:t0(t)}}var ln=[],sn=0,Fl=null,kr=0,Ht=[],Ut=0,oo=null,la=1,sa="";function xa(e,t){ln[sn++]=kr,ln[sn++]=Fl,Fl=e,kr=t}function ep(e,t,a){Ht[Ut++]=la,Ht[Ut++]=sa,Ht[Ut++]=oo,oo=e;var o=la;e=sa;var n=32-Mt(o)-1;o&=~(1<<n),a+=1;var r=32-Mt(t)+n;if(30<r){var s=n-n%5;r=(o&(1<<s)-1).toString(32),o>>=s,n-=s,la=1<<32-Mt(t)+n|a<<n|o,sa=r+e}else la=1<<r|a<<n|o,sa=e}function zs(e){e.return!==null&&(xa(e,1),ep(e,1,0))}function yd(e){for(;e===Fl;)Fl=ln[--sn],ln[sn]=null,kr=ln[--sn],ln[sn]=null;for(;e===oo;)oo=Ht[--Ut],Ht[Ut]=null,sa=Ht[--Ut],Ht[Ut]=null,la=Ht[--Ut],Ht[Ut]=null}function tp(e,t){Ht[Ut++]=la,Ht[Ut++]=sa,Ht[Ut++]=oo,la=t.id,sa=t.overflow,oo=e}var Qe=null,je=null,re=!1,Fa=null,Vt=!1,oc=Error(E(519));function no(e){var t=Error(E(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw jr(qt(t,e)),oc}function C0(e){var t=e.stateNode,a=e.type,o=e.memoizedProps;switch(t[Je]=e,t[bt]=o,a){case"dialog":le("cancel",t),le("close",t);break;case"iframe":case"object":case"embed":le("load",t);break;case"video":case"audio":for(a=0;a<Er.length;a++)le(Er[a],t);break;case"source":le("error",t);break;case"img":case"image":case"link":le("error",t),le("load",t);break;case"details":le("toggle",t);break;case"input":le("invalid",t),Df(t,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":le("invalid",t);break;case"textarea":le("invalid",t),Of(t,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||o.suppressHydrationWarning===!0||Hh(t.textContent,a)?(o.popover!=null&&(le("beforetoggle",t),le("toggle",t)),o.onScroll!=null&&le("scroll",t),o.onScrollEnd!=null&&le("scrollend",t),o.onClick!=null&&(t.onclick=ra),t=!0):t=!1,t||no(e,!0)}function Xl(e){for(Qe=e.return;Qe;)switch(Qe.tag){case 5:case 31:case 13:Vt=!1;return;case 27:case 3:Vt=!0;return;default:Qe=Qe.return}}function Yo(e){if(e!==Qe)return!1;if(!re)return Xl(e),re=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Vc(e.type,e.memoizedProps)),a=!a),a&&je&&no(e),Xl(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));je=xm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));je=xm(e)}else t===27?(t=je,uo(e.type)?(e=Zc,Zc=null,je=e):je=t):je=Qe?It(e.stateNode.nextSibling):null;return!0}function Eo(){je=Qe=null,re=!1}function hi(){var e=Fa;return e!==null&&(mt===null?mt=e:mt.push.apply(mt,e),Fa=null),e}function jr(e){Fa===null?Fa=[e]:Fa.push(e)}var nc=ma(null),qo=null,ya=null;function Va(e,t,a){Ce(nc,t._currentValue),t._currentValue=a}function ka(e){e._currentValue=nc.current,Ke(nc)}function Cl(e,t,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===a)break;e=e.return}}function rc(e,t,a,o){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var r=n.dependencies;if(r!==null){var s=n.child;r=r.firstContext;e:for(;r!==null;){var i=r;r=n;for(var c=0;c<t.length;c++)if(i.context===t[c]){r.lanes|=a,i=r.alternate,i!==null&&(i.lanes|=a),Cl(r.return,a,e),o||(s=null);break e}r=i.next}}else if(n.tag===18){if(s=n.return,s===null)throw Error(E(341));s.lanes|=a,r=s.alternate,r!==null&&(r.lanes|=a),Cl(s,a,e),s=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=a,s=n.alternate,s!==null&&(s.lanes|=a),Cl(n.return,a,e),s=n.child,s=s!==null?s.sibling:null):s=n.child;if(s!==null)s.return=n;else for(s=n;s!==null;){if(s===e){s=null;break}if(n=s.sibling,n!==null){n.return=s.return,s=n;break}s=s.return}n=s}}function Ao(e,t,a,o){e=null;for(var n=t,r=!1;n!==null;){if(!r){if(n.flags&524288)r=!0;else if(n.flags&262144)break}if(n.tag===10){var s=n.alternate;if(s===null)throw Error(E(387));if(s=s.memoizedProps,s!==null){var i=n.type;Dt(n.pendingProps.value,s.value)||(e!==null?e.push(i):e=[i])}}else if(n===ql.current){if(s=n.alternate,s===null)throw Error(E(387));s.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(zn):e=[zn])}n=n.return}return e!==null&&rc(t,e,a,o),t.flags|=262144,e!==null}function Jl(e){for(e=e.firstContext;e!==null;){if(!Dt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Mo(e){qo=e,ya=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Pe(e){return ap(qo,e)}function sl(e,t){return qo===null&&Mo(e),ap(e,t)}function ap(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},ya===null){if(e===null)throw Error(E(308));ya=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ya=ya.next=t;return a}var qv=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},Vv=Ve.unstable_scheduleCallback,Iv=Ve.unstable_NormalPriority,Be={$$typeof:na,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function wd(){return{controller:new qv,data:new Map,refCount:0}}function Vr(e){e.refCount--,e.refCount===0&&Vv(Iv,function(){e.controller.abort()})}function S0(e,t){if(e.pendingLanes&4194048){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var o=t[e];a.indexOf(o)===-1&&a.push(o)}}}var tr=null;function Gv(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var sr=null,lc=0,zo=0,fn=null;function Yv(e,t){if(sr===null){var a=sr=[];lc=0,zo=Jd(),fn={status:"pending",value:void 0,then:function(o){a.push(o)}}}return lc++,t.then(E0,E0),t}function E0(){if(--lc===0&&(tr=null,sr!==null)){fn!==null&&(fn.status="fulfilled");var e=sr;sr=null,zo=0,fn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Zv(e,t){var a=[],o={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){o.status="fulfilled",o.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(o.status="rejected",o.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),o}var A0=K.S;K.S=function(e,t){if(yh=Et(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Yv(e,t),tr!==null)for(var a=En;a!==null;)S0(a,tr),a=a.next;if(a=e.types,a!==null){for(var o=En;o!==null;)S0(o,a),o=o.next;if(zo!==0){o=tr,o===null&&(o=tr=[]);for(var n=0;n<a.length;n++){var r=a[n];o.indexOf(r)===-1&&o.push(r)}}}A0!==null&&A0(e,t)};var No=ma(null);function kd(){var e=No.current;return e!==null?e:ye.pooledCache}function Sl(e,t){t===null?Ce(No,No.current):Ce(No,t.pool)}function op(){var e=kd();return e===null?null:{parent:Be._currentValue,pool:e}}var Hn=Error(E(460)),jd=Error(E(474)),Ds=Error(E(542)),Pl={then:function(){}};function M0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function np(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(ra,ra),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,D0(e),e===void 0&&!("reason"in t)?Error(E(600)):e;default:if(typeof t.status=="string")t.then(ra,ra);else{if(e=ye,e!==null&&100<e.shellSuspendCounter)throw Error(E(482));e=t,e.status="pending",e.then(function(o){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=o}},function(o){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=o}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,D0(e),e}throw Co=t,Hn}}function bo(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Co=a,Hn):a}}var Co=null;function z0(){if(Co===null)throw Error(E(459));var e=Co;return Co=null,e}function D0(e){if(e===Hn||e===Ds)throw Error(E(483))}var pn=null,Nr=0;function il(e){var t=Nr;return Nr+=1,pn===null&&(pn=[]),np(pn,e,t)}function Oa(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function cl(e,t){throw t.$$typeof===Cb?Error(E(525)):(e=Object.prototype.toString.call(t),Error(E(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function rp(e){function t(h,p){if(e){var v=h.deletions;v===null?(h.deletions=[p],h.flags|=16):v.push(p)}}function a(h,p){if(!e)return null;for(;p!==null;)t(h,p),p=p.sibling;return null}function o(h){for(var p=new Map;h!==null;)h.key===null?p.set(h.index,h):p.set(h.key,h),h=h.sibling;return p}function n(h,p){return h=wa(h,p),h.index=0,h.sibling=null,h}function r(h,p,v){return h.index=v,e?(v=h.alternate,v!==null?(v=v.index,v<p?(h.flags|=2,p):v):(h.flags|=134217730,p)):(h.flags|=1048576,p)}function s(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function i(h,p,v,w){return p===null||p.tag!==6?(p=fi(v,h.mode,w),p.return=h,p):(p=n(p,v),p.return=h,p)}function c(h,p,v,w){var S=v.type;return S===$o?(h=g(h,p,v.props.children,w,v.key),Oa(h,v),h):p!==null&&(p.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Ra&&bo(S)===p.type)?(p=n(p,v.props),Oa(p,v),p.return=h,p):(p=Nl(v.type,v.key,v.props,null,h.mode,w),Oa(p,v),p.return=h,p)}function d(h,p,v,w){return p===null||p.tag!==4||p.stateNode.containerInfo!==v.containerInfo||p.stateNode.implementation!==v.implementation?(p=pi(v,h.mode,w),p.return=h,p):(p=n(p,v.children||[]),p.return=h,p)}function g(h,p,v,w,S){return p===null||p.tag!==7?(p=jo(v,h.mode,w,S),p.return=h,p):(p=n(p,v),p.return=h,p)}function b(h,p,v){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=fi(""+p,h.mode,v),p.return=h,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case tl:return v=Nl(p.type,p.key,p.props,null,h.mode,v),Oa(v,p),v.return=h,v;case $n:return p=pi(p,h.mode,v),p.return=h,p;case Ra:return p=bo(p),b(h,p,v)}if(Wn(p)||Zn(p))return p=jo(p,h.mode,v,null),p.return=h,p;if(typeof p.then=="function")return b(h,il(p),v);if(p.$$typeof===na)return b(h,sl(h,p),v);cl(h,p)}return null}function m(h,p,v,w){var S=p!==null?p.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return S!==null?null:i(h,p,""+v,w);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case tl:return v.key===S?c(h,p,v,w):null;case $n:return v.key===S?d(h,p,v,w):null;case Ra:return v=bo(v),m(h,p,v,w)}if(Wn(v)||Zn(v))return S!==null?null:g(h,p,v,w,null);if(typeof v.then=="function")return m(h,p,il(v),w);if(v.$$typeof===na)return m(h,p,sl(h,v),w);cl(h,v)}return null}function f(h,p,v,w,S){if(typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint")return h=h.get(v)||null,i(p,h,""+w,S);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case tl:return h=h.get(w.key===null?v:w.key)||null,c(p,h,w,S);case $n:return h=h.get(w.key===null?v:w.key)||null,d(p,h,w,S);case Ra:return w=bo(w),f(h,p,v,w,S)}if(Wn(w)||Zn(w))return h=h.get(v)||null,g(p,h,w,S,null);if(typeof w.then=="function")return f(h,p,v,il(w),S);if(w.$$typeof===na)return f(h,p,v,sl(p,w),S);cl(p,w)}return null}function x(h,p,v,w){for(var S=null,R=null,z=p,B=p=0,H=null;z!==null&&B<v.length;B++){z.index>B?(H=z,z=null):H=z.sibling;var V=m(h,z,v[B],w);if(V===null){z===null&&(z=H);break}e&&z&&V.alternate===null&&t(h,z),p=r(V,p,B),R===null?S=V:R.sibling=V,R=V,z=H}if(B===v.length)return a(h,z),re&&xa(h,B),S;if(z===null){for(;B<v.length;B++)z=b(h,v[B],w),z!==null&&(p=r(z,p,B),R===null?S=z:R.sibling=z,R=z);return re&&xa(h,B),S}for(z=o(z);B<v.length;B++)H=f(z,h,B,v[B],w),H!==null&&(e&&(V=H.alternate,V!==null&&z.delete(V.key===null?B:V.key)),p=r(H,p,B),R===null?S=H:R.sibling=H,R=H);return e&&z.forEach(function(P){return t(h,P)}),re&&xa(h,B),S}function y(h,p,v,w){if(v==null)throw Error(E(151));for(var S=null,R=null,z=p,B=p=0,H=null,V=v.next();z!==null&&!V.done;B++,V=v.next()){z.index>B?(H=z,z=null):H=z.sibling;var P=m(h,z,V.value,w);if(P===null){z===null&&(z=H);break}e&&z&&P.alternate===null&&t(h,z),p=r(P,p,B),R===null?S=P:R.sibling=P,R=P,z=H}if(V.done)return a(h,z),re&&xa(h,B),S;if(z===null){for(;!V.done;B++,V=v.next())V=b(h,V.value,w),V!==null&&(p=r(V,p,B),R===null?S=V:R.sibling=V,R=V);return re&&xa(h,B),S}for(z=o(z);!V.done;B++,V=v.next())V=f(z,h,B,V.value,w),V!==null&&(e&&(H=V.alternate,H!==null&&z.delete(H.key===null?B:H.key)),p=r(V,p,B),R===null?S=V:R.sibling=V,R=V);return e&&z.forEach(function(O){return t(h,O)}),re&&xa(h,B),S}function M(h,p,v,w){if(typeof v=="object"&&v!==null&&v.type===$o&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case tl:e:{for(var S=v.key;p!==null;){if(p.key===S){if(S=v.type,S===$o){if(p.tag===7){a(h,p.sibling),w=n(p,v.props.children),Oa(w,v),w.return=h,h=w;break e}}else if(p.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Ra&&bo(S)===p.type){a(h,p.sibling),w=n(p,v.props),Oa(w,v),w.return=h,h=w;break e}a(h,p);break}else t(h,p);p=p.sibling}v.type===$o?(w=jo(v.props.children,h.mode,w,v.key),Oa(w,v),w.return=h,h=w):(w=Nl(v.type,v.key,v.props,null,h.mode,w),Oa(w,v),w.return=h,h=w)}return s(h);case $n:e:{for(S=v.key;p!==null;){if(p.key===S)if(p.tag===4&&p.stateNode.containerInfo===v.containerInfo&&p.stateNode.implementation===v.implementation){a(h,p.sibling),w=n(p,v.children||[]),w.return=h,h=w;break e}else{a(h,p);break}else t(h,p);p=p.sibling}w=pi(v,h.mode,w),w.return=h,h=w}return s(h);case Ra:return v=bo(v),M(h,p,v,w)}if(Wn(v))return x(h,p,v,w);if(Zn(v)){if(S=Zn(v),typeof S!="function")throw Error(E(150));return v=S.call(v),y(h,p,v,w)}if(typeof v.then=="function")return M(h,p,il(v),w);if(v.$$typeof===na)return M(h,p,sl(h,v),w);cl(h,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,p!==null&&p.tag===6?(a(h,p.sibling),w=n(p,v),w.return=h,h=w):(a(h,p),w=fi(v,h.mode,w),w.return=h,h=w),s(h)):a(h,p)}return function(h,p,v,w){try{Nr=0;var S=M(h,p,v,w);return pn=null,S}catch(z){if(z===Hn||z===Ds)throw z;var R=pt(29,z,null,h.mode);return R.lanes=w,R.return=h,R}finally{}}}var Do=rp(!0),lp=rp(!1),Ha=!1;function Nd(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function sc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Xa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ja(e,t,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,me&2){var n=o.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),o.pending=t,t=Ql(e),Kf(e,null,a),t}return Ms(e,o,t,a),Ql(e)}function ir(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,jf(e,a)}}function gi(e,t){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var n=null,r=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};r===null?n=r=s:r=r.next=s,a=a.next}while(a!==null);r===null?n=r=t:r=r.next=t}else n=r=t;a={baseState:o.baseState,firstBaseUpdate:n,lastBaseUpdate:r,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var ic=!1;function cr(){if(ic){var e=fn;if(e!==null)throw e}}function dr(e,t,a,o){ic=!1;var n=e.updateQueue;Ha=!1;var r=n.firstBaseUpdate,s=n.lastBaseUpdate,i=n.shared.pending;if(i!==null){n.shared.pending=null;var c=i,d=c.next;c.next=null,s===null?r=d:s.next=d,s=c;var g=e.alternate;g!==null&&(g=g.updateQueue,i=g.lastBaseUpdate,i!==s&&(i===null?g.firstBaseUpdate=d:i.next=d,g.lastBaseUpdate=c))}if(r!==null){var b=n.baseState;s=0,g=d=c=null,i=r;do{var m=i.lane&-536870913,f=m!==i.lane;if(f?(ie&m)===m:(o&m)===m){m!==0&&m===zo&&(ic=!0),g!==null&&(g=g.next={lane:0,tag:i.tag,payload:i.payload,callback:null,next:null});e:{var x=e,y=i;m=t;var M=a;switch(y.tag){case 1:if(x=y.payload,typeof x=="function"){b=x.call(M,b,m);break e}b=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=y.payload,m=typeof x=="function"?x.call(M,b,m):x,m==null)break e;b=we({},b,m);break e;case 2:Ha=!0}}m=i.callback,m!==null&&(e.flags|=64,f&&(e.flags|=8192),f=n.callbacks,f===null?n.callbacks=[m]:f.push(m))}else f={lane:m,tag:i.tag,payload:i.payload,callback:i.callback,next:null},g===null?(d=g=f,c=b):g=g.next=f,s|=m;if(i=i.next,i===null){if(i=n.shared.pending,i===null)break;f=i,i=f.next,f.next=null,n.lastBaseUpdate=f,n.shared.pending=null}}while(!0);g===null&&(c=b),n.baseState=c,n.firstBaseUpdate=d,n.lastBaseUpdate=g,r===null&&(n.shared.lanes=0),so|=s,e.lanes=s,e.memoizedState=b}}function sp(e,t){if(typeof e!="function")throw Error(E(191,e));e.call(t)}function ip(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)sp(a[e],t)}var ro=ma(null),Kl=ma(0);function T0(e,t){e=Aa,Ce(Kl,e),Ce(ro,t),Aa=e|t.baseLanes}function cc(){Ce(Kl,Aa),Ce(ro,ro.current)}function Cd(){Aa=Kl.current,Ke(ro),Ke(Kl)}var et=ma(null),tt=null;function Pa(e){var t=e.alternate;Ce($e,$e.current&1),Ce(et,e),tt===null&&(t===null||ro.current!==null||t.memoizedState!==null)&&(tt=e)}function dc(e){Ce($e,$e.current),Ce(et,e),tt===null&&(tt=e)}function cp(e){e.tag===22?(Ce($e,$e.current),Ce(et,e),tt===null&&(tt=e)):Ka()}function Ka(){Ce($e,$e.current),Ce(et,et.current)}function kt(e){Ke(et),tt===e&&(tt=null),Ke($e)}var $e=ma(0);function Cr(e,t){Ce(et,et.current),Ce($e,t)}function Sd(e){Ke($e),Ke(et),tt===e&&(tt=null)}function $l(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Yc(a)||Wd(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ca=0,oe=null,xe=null,_e=null,Wl=!1,hn=!1,To=!1,es=0,Sr=0,gn=null,Qv=0;function ze(){throw Error(E(321))}function Ed(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Dt(e[a],t[a]))return!1;return!0}function Ad(e,t,a,o,n,r){return Ca=r,oe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,K.H=e===null||e.memoizedState===null?qp:Vp,To=!1,r=a(o,n),To=!1,hn&&(r=up(t,a,o,n)),dp(e),r}function dp(e){K.H=ts;var t=xe!==null&&xe.next!==null;if(Ca=0,_e=xe=oe=null,Wl=!1,Sr=0,gn=null,t)throw Error(E(300));e===null||Re||(e=e.dependencies,e!==null&&Jl(e)&&(Re=!0))}function up(e,t,a,o){oe=e;var n=0;do{if(hn&&(gn=null),Sr=0,hn=!1,25<=n)throw Error(E(301));if(n+=1,_e=xe=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}K.H=ex,r=t(a,o)}while(hn);return r}function Fv(){var e=K.H,t=e.useState()[0];return t=typeof t.then=="function"?Ir(t):t,e=e.useState()[0],(xe!==null?xe.memoizedState:null)!==e&&(oe.flags|=1024),t}function Md(){var e=es!==0;return es=0,e}function zd(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Dd(e){if(Wl){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Wl=!1}Ca=0,_e=xe=oe=null,hn=!1,Sr=es=0,gn=null}function lt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _e===null?oe.memoizedState=_e=e:_e=_e.next=e,_e}function Oe(){if(xe===null){var e=oe.alternate;e=e!==null?e.memoizedState:null}else e=xe.next;var t=_e===null?oe.memoizedState:_e.next;if(t!==null)_e=t,xe=e;else{if(e===null)throw oe.alternate===null?Error(E(467)):Error(E(310));xe=e,e={memoizedState:xe.memoizedState,baseState:xe.baseState,baseQueue:xe.baseQueue,queue:xe.queue,next:null},_e===null?oe.memoizedState=_e=e:_e=_e.next=e}return _e}function Ts(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ir(e){var t=Sr;return Sr+=1,gn===null&&(gn=[]),e=np(gn,e,t),t=oe,(_e===null?t.memoizedState:_e.next)===null&&(t=t.alternate,K.H=t===null||t.memoizedState===null?qp:Vp),e}function Os(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ir(e);if(e.$$typeof===Ab)return;if(e.$$typeof===na)return Pe(e)}throw Error(E(438,String(e)))}function Td(e){var t=null,a=oe.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var o=oe.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(t={data:o.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Ts(),oe.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),o=0;o<e;o++)a[o]=Eb;return t.index++,a}function Sa(e,t){return typeof t=="function"?t(e):t}function El(e){var t=Oe();return Od(t,xe,e)}function Od(e,t,a){var o=e.queue;if(o===null)throw Error(E(311));o.lastRenderedReducer=a;var n=e.baseQueue,r=o.pending;if(r!==null){if(n!==null){var s=n.next;n.next=r.next,r.next=s}t.baseQueue=n=r,o.pending=null}if(r=e.baseState,n===null)e.memoizedState=r;else{t=n.next;var i=s=null,c=null,d=t,g=!1;do{var b=d.lane&-536870913;if(b!==d.lane?(ie&b)===b:(Ca&b)===b){var m=d.revertLane;if(m===0)c!==null&&(c=c.next={lane:0,revertLane:0,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),b===zo&&(g=!0);else if((Ca&m)===m){d=d.next,m===zo&&(g=!0);continue}else b={lane:0,revertLane:d.revertLane,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},c===null?(i=c=b,s=r):c=c.next=b,oe.lanes|=m,so|=m;b=d.action,To&&a(r,b),r=d.hasEagerState?d.eagerState:a(r,b)}else m={lane:b,revertLane:d.revertLane,gesture:d.gesture,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},c===null?(i=c=m,s=r):c=c.next=m,oe.lanes|=b,so|=b;d=d.next}while(d!==null&&d!==t);if(c===null?s=r:c.next=i,!Dt(r,e.memoizedState)&&(Re=!0,g&&(a=fn,a!==null)))throw a;e.memoizedState=r,e.baseState=s,e.baseQueue=c,o.lastRenderedState=r}return n===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function bi(e){var t=Oe(),a=t.queue;if(a===null)throw Error(E(311));a.lastRenderedReducer=e;var o=a.dispatch,n=a.pending,r=t.memoizedState;if(n!==null){a.pending=null;var s=n=n.next;do r=e(r,s.action),s=s.next;while(s!==n);Dt(r,t.memoizedState)||(Re=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),a.lastRenderedState=r}return[r,o]}function mp(e,t,a){var o=oe,n=Oe(),r=re;if(r){if(a===void 0)throw Error(E(407));a=a()}else a=t();var s=!Dt((xe||n).memoizedState,a);if(s&&(n.memoizedState=a,Re=!0),n=n.queue,_d(hp.bind(null,o,n,e),[e]),e=n.getSnapshot!==t||s||_e!==null&&(_e.memoizedState.tag&1)!==0,jn(e?9:8,{destroy:void 0},pp.bind(null,o,n,a,t),null),e){if(o.flags|=2048,ye===null)throw Error(E(349));r||Ca&127||fp(o,t,a)}return a}function fp(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=oe.updateQueue,t===null?(t=Ts(),oe.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function pp(e,t,a,o){t.value=a,t.getSnapshot=o,gp(t)&&bp(e)}function hp(e,t,a){return a(function(){gp(t)&&bp(e)})}function gp(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Dt(e,a)}catch{return!0}}function bp(e){var t=Lo(e,2);t!==null&&ht(t,e,2)}function uc(e){var t=lt();if(typeof e=="function"){var a=e;if(e=a(),To){La(!0);try{a()}finally{La(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:e},t}function vp(e,t,a,o){return e.baseState=a,Od(e,xe,typeof o=="function"?o:Sa)}function Xv(e,t,a,o,n){if(Bs(e))throw Error(E(485));if(e=t.action,e!==null){var r={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){r.listeners.push(s)}};K.T!==null?a(!0):r.isTransition=!1,o(r),a=t.pending,a===null?(r.next=t.pending=r,xp(t,r)):(r.next=a.next,t.pending=a.next=r)}}function xp(e,t){var a=t.action,o=t.payload,n=e.state;if(t.isTransition){var r=K.T,s={};s.types=r!==null?r.types:null,K.T=s;try{var i=a(n,o),c=K.S;c!==null&&c(s,i),O0(e,t,i)}catch(d){mc(e,t,d)}finally{r!==null&&s.types!==null&&(r.types=s.types),K.T=r}}else try{r=a(n,o),O0(e,t,r)}catch(d){mc(e,t,d)}}function O0(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){_0(e,t,o)},function(o){return mc(e,t,o)}):_0(e,t,a)}function _0(e,t,a){t.status="fulfilled",t.value=a,yp(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,xp(e,a)))}function mc(e,t,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do t.status="rejected",t.reason=a,yp(t),t=t.next;while(t!==o)}e.action=null}function yp(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function wp(e,t){return t}function B0(e,t){if(re){var a=ye.formState;if(a!==null){e:{var o=oe;if(re){if(je){t:{for(var n=je,r=Vt;n.nodeType!==8;){if(!r){n=null;break t}if(n=It(n.nextSibling),n===null){n=null;break t}}r=n.data,n=r==="F!"||r==="F"?n:null}if(n){je=It(n.nextSibling),o=n.data==="F!";break e}}no(o)}o=!1}o&&(t=a[0])}}return a=lt(),a.memoizedState=a.baseState=t,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wp,lastRenderedState:t},a.queue=o,a=Hp.bind(null,oe,o),o.dispatch=a,o=uc(!1),r=Ud.bind(null,oe,!1,o.queue),o=lt(),n={state:t,dispatch:null,action:e,pending:null},o.queue=n,a=Xv.bind(null,oe,n,r,a),n.dispatch=a,o.memoizedState=e,[t,a,!1]}function R0(e){var t=Oe();return kp(t,xe,e)}function kp(e,t,a){if(t=Od(e,t,wp)[0],e=El(Sa)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var o=Ir(t)}catch(s){throw s===Hn?Ds:s}else o=t;t=Oe();var n=t.queue,r=n.dispatch;return a!==t.memoizedState&&(oe.flags|=2048,jn(9,{destroy:void 0},Jv.bind(null,n,a),null)),[o,r,e]}function Jv(e,t){e.action=t}function H0(e){var t=Oe(),a=xe;if(a!==null)return kp(t,a,e);Oe(),t=t.memoizedState,a=Oe();var o=a.queue.dispatch;return a.memoizedState=e,[t,o,!1]}function jn(e,t,a,o){return e={tag:e,create:a,deps:o,inst:t,next:null},t=oe.updateQueue,t===null&&(t=Ts(),oe.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,t.lastEffect=e),e}function jp(){return Oe().memoizedState}function Al(e,t,a,o){var n=lt();oe.flags|=e,n.memoizedState=jn(1|t,{destroy:void 0},a,o===void 0?null:o)}function _s(e,t,a,o){var n=Oe();o=o===void 0?null:o;var r=n.memoizedState.inst;xe!==null&&o!==null&&Ed(o,xe.memoizedState.deps)?n.memoizedState=jn(t,r,a,o):(oe.flags|=e,n.memoizedState=jn(1|t,r,a,o))}function U0(e,t){Al(8390656,8,e,t)}function _d(e,t){_s(2048,8,e,t)}function Pv(e){oe.flags|=4;var t=oe.updateQueue;if(t===null)t=Ts(),oe.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Np(e){var t=Oe().memoizedState;return Pv({ref:t,nextImpl:e}),function(){if(me&2)throw Error(E(440));return t.impl.apply(void 0,arguments)}}function Cp(e,t){return _s(4,2,e,t)}function Sp(e,t){return _s(4,4,e,t)}function Ep(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ap(e,t,a){a=a!=null?a.concat([e]):null,_s(4,4,Ep.bind(null,t,e),a)}function Bd(){}function Mp(e,t){var a=Oe();t=t===void 0?null:t;var o=a.memoizedState;return t!==null&&Ed(t,o[1])?o[0]:(a.memoizedState=[e,t],e)}function zp(e,t){var a=Oe();t=t===void 0?null:t;var o=a.memoizedState;if(t!==null&&Ed(t,o[1]))return o[0];if(o=e(),To){La(!0);try{e()}finally{La(!1)}}return a.memoizedState=[o,t],o}function Rd(e,t,a){return a===void 0||Ca&1073741824&&!(ie&261930)?e.memoizedState=t:(e.memoizedState=a,e=kh(),oe.lanes|=e,so|=e,a)}function Dp(e,t,a,o){return Dt(a,t)?a:ro.current!==null?(e=Rd(e,a,o),Dt(e,t)||(Re=!0),e):!(Ca&106)||Ca&1073741824&&!(ie&261930)?(Re=!0,e.memoizedState=a):(e=kh(),oe.lanes|=e,so|=e,t)}function Tp(e,t,a,o,n){var r=fe.p;fe.p=r!==0&&8>r?r:8;var s=K.T,i={};i.types=s!==null?s.types:null,K.T=i,Ud(e,!1,t,a);try{var c=n(),d=K.S;if(d!==null&&d(i,c),c!==null&&typeof c=="object"&&typeof c.then=="function"){var g=Zv(c,o);ur(e,t,g,zt(e))}else ur(e,t,o,zt(e))}catch(b){ur(e,t,{then:function(){},status:"rejected",reason:b},zt())}finally{fe.p=r,s!==null&&i.types!==null&&(s.types=i.types),K.T=s}}function Kv(){}function fc(e,t,a,o){if(e.tag!==5)throw Error(E(476));var n=Op(e).queue;Tp(e,n,t,ko,a===null?Kv:function(){return _p(e),a(o)})}function Op(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ko,baseState:ko,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:ko},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function _p(e){var t=Op(e);t.next===null&&(t=e.alternate.memoizedState),ur(e,t.next.queue,{},zt())}function Hd(){return Pe(zn)}function Bp(){return Oe().memoizedState}function Rp(){return Oe().memoizedState}function $v(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=zt();e=Xa(a);var o=Ja(t,e,a);o!==null&&(ht(o,t,a),ir(o,t,a)),t={cache:wd()},e.payload=t;return}t=t.return}}function Wv(e,t,a){var o=zt();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Bs(e)?Up(t,a):(a=vd(e,t,a,o),a!==null&&(ht(a,e,o),Lp(a,t,o)))}function Hp(e,t,a){var o=zt();ur(e,t,a,o)}function ur(e,t,a,o){var n={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Bs(e))Up(t,n);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var s=t.lastRenderedState,i=r(s,a);if(n.hasEagerState=!0,n.eagerState=i,Dt(i,s))return Ms(e,t,n,0),ye===null&&As(),!1}catch{}finally{}if(a=vd(e,t,n,o),a!==null)return ht(a,e,o),Lp(a,t,o),!0}return!1}function Ud(e,t,a,o){if(o={lane:2,revertLane:Jd(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Bs(e)){if(t)throw Error(E(479))}else t=vd(e,a,o,2),t!==null&&ht(t,e,2)}function Bs(e){var t=e.alternate;return e===oe||t!==null&&t===oe}function Up(e,t){hn=Wl=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Lp(e,t,a){if(a&4194048){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,jf(e,a)}}var ts={readContext:Pe,use:Os,useCallback:ze,useContext:ze,useEffect:ze,useImperativeHandle:ze,useLayoutEffect:ze,useInsertionEffect:ze,useMemo:ze,useReducer:ze,useRef:ze,useState:ze,useDebugValue:ze,useDeferredValue:ze,useTransition:ze,useSyncExternalStore:ze,useId:ze,useHostTransitionStatus:ze,useFormState:ze,useActionState:ze,useOptimistic:ze,useMemoCache:ze,useCacheRefresh:ze,useEffectEvent:ze},qp={readContext:Pe,use:Os,useCallback:function(e,t){return lt().memoizedState=[e,t===void 0?null:t],e},useContext:Pe,useEffect:U0,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Al(4194308,4,Ep.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Al(4194308,4,e,t)},useInsertionEffect:function(e,t){Al(4,2,e,t)},useMemo:function(e,t){var a=lt();t=t===void 0?null:t;var o=e();if(To){La(!0);try{e()}finally{La(!1)}}return a.memoizedState=[o,t],o},useReducer:function(e,t,a){var o=lt();if(a!==void 0){var n=a(t);if(To){La(!0);try{a(t)}finally{La(!1)}}}else n=t;return o.memoizedState=o.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},o.queue=e,e=e.dispatch=Wv.bind(null,oe,e),[o.memoizedState,e]},useRef:function(e){var t=lt();return e={current:e},t.memoizedState=e},useState:function(e){e=uc(e);var t=e.queue,a=Hp.bind(null,oe,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Bd,useDeferredValue:function(e,t){var a=lt();return Rd(a,e,t)},useTransition:function(){var e=uc(!1);return e=Tp.bind(null,oe,e.queue,!0,!1),lt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var o=oe,n=lt();if(re){if(a===void 0)throw Error(E(407));a=a()}else{if(a=t(),ye===null)throw Error(E(349));ie&127||fp(o,t,a)}n.memoizedState=a;var r={value:a,getSnapshot:t};return n.queue=r,U0(hp.bind(null,o,r,e),[e]),o.flags|=2048,jn(9,{destroy:void 0},pp.bind(null,o,r,a,t),null),a},useId:function(){var e=lt(),t=ye.identifierPrefix;if(re){var a=sa,o=la;a=(o&~(1<<32-Mt(o)-1)).toString(32)+a,t="_"+t+"R_"+a,a=es++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Qv++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Hd,useFormState:B0,useActionState:B0,useOptimistic:function(e){var t=lt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Ud.bind(null,oe,!0,a),a.dispatch=t,[e,t]},useMemoCache:Td,useCacheRefresh:function(){return lt().memoizedState=$v.bind(null,oe)},useEffectEvent:function(e){var t=lt(),a={impl:e};return t.memoizedState=a,function(){if(me&2)throw Error(E(440));return a.impl.apply(void 0,arguments)}}},Vp={readContext:Pe,use:Os,useCallback:Mp,useContext:Pe,useEffect:_d,useImperativeHandle:Ap,useInsertionEffect:Cp,useLayoutEffect:Sp,useMemo:zp,useReducer:El,useRef:jp,useState:function(){return El(Sa)},useDebugValue:Bd,useDeferredValue:function(e,t){var a=Oe();return Dp(a,xe.memoizedState,e,t)},useTransition:function(){var e=El(Sa)[0],t=Oe().memoizedState;return[typeof e=="boolean"?e:Ir(e),t]},useSyncExternalStore:mp,useId:Bp,useHostTransitionStatus:Hd,useFormState:R0,useActionState:R0,useOptimistic:function(e,t){var a=Oe();return vp(a,xe,e,t)},useMemoCache:Td,useCacheRefresh:Rp,useEffectEvent:Np},ex={readContext:Pe,use:Os,useCallback:Mp,useContext:Pe,useEffect:_d,useImperativeHandle:Ap,useInsertionEffect:Cp,useLayoutEffect:Sp,useMemo:zp,useReducer:bi,useRef:jp,useState:function(){return bi(Sa)},useDebugValue:Bd,useDeferredValue:function(e,t){var a=Oe();return xe===null?Rd(a,e,t):Dp(a,xe.memoizedState,e,t)},useTransition:function(){var e=bi(Sa)[0],t=Oe().memoizedState;return[typeof e=="boolean"?e:Ir(e),t]},useSyncExternalStore:mp,useId:Bp,useHostTransitionStatus:Hd,useFormState:H0,useActionState:H0,useOptimistic:function(e,t){var a=Oe();return xe!==null?vp(a,xe,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Td,useCacheRefresh:Rp,useEffectEvent:Np};function vi(e,t,a,o){t=e.memoizedState,a=a(o,t),a=a==null?t:we({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var pc={enqueueSetState:function(e,t,a){e=e._reactInternals;var o=zt(),n=Xa(o);n.payload=t,a!=null&&(n.callback=a),t=Ja(e,n,o),t!==null&&(ht(t,e,o),ir(t,e,o))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var o=zt(),n=Xa(o);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=Ja(e,n,o),t!==null&&(ht(t,e,o),ir(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=zt(),o=Xa(a);o.tag=2,t!=null&&(o.callback=t),t=Ja(e,o,a),t!==null&&(ht(t,e,a),ir(t,e,a))}};function L0(e,t,a,o,n,r,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,r,s):t.prototype&&t.prototype.isPureReactComponent?!wr(a,o)||!wr(n,r):!0}function q0(e,t,a,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,o),t.state!==e&&pc.enqueueReplaceState(t,t.state,null)}function Oo(e,t){var a=t;if("ref"in t){a={};for(var o in t)o!=="ref"&&(a[o]=t[o])}if(e=e.defaultProps){a===t&&(a=we({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}function Ip(e){Zl(e)}function Gp(e){console.error(e)}function Yp(e){Zl(e)}function as(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(o){setTimeout(function(){throw o})}}function V0(e,t,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function hc(e,t,a){return a=Xa(a),a.tag=3,a.payload={element:null},a.callback=function(){as(e,t)},a}function Zp(e){return e=Xa(e),e.tag=3,e}function Qp(e,t,a,o){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var r=o.value;e.payload=function(){return n(r)},e.callback=function(){V0(t,a,o)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){V0(t,a,o),typeof n!="function"&&($a===null?$a=new Set([this]):$a.add(this));var i=o.stack;this.componentDidCatch(o.value,{componentStack:i!==null?i:""})})}function tx(e,t,a,o,n){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(t=a.alternate,t!==null&&Ao(t,a,n,!0),a=et.current,a!==null){switch(a.tag){case 31:case 13:case 19:return tt===null?ds():a.alternate===null&&Te===0&&(Te=3),a.flags&=-257,a.flags|=65536,a.lanes=n,o===Pl?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([o]):t.add(o),Ci(e,o,n)),!1;case 22:return a.flags|=65536,o===Pl?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([o]):a.add(o)),Ci(e,o,n)),!1}throw Error(E(435,a.tag))}return Ci(e,o,n),ds(),!1}if(re)return t=et.current,t!==null?(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=n,o!==oc&&(e=Error(E(422),{cause:o}),jr(qt(e,a)))):(o!==oc&&(t=Error(E(423),{cause:o}),jr(qt(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,o=qt(o,a),n=hc(e.stateNode,o,n),gi(e,n),Te!==4&&(Te=2)),!1;var r=Error(E(520),{cause:o});if(r=qt(r,a),hr===null?hr=[r]:hr.push(r),Te!==4&&(Te=2),t===null)return!0;o=qt(o,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=hc(a.stateNode,o,e),gi(a,e),!1;case 1:if(t=a.type,r=a.stateNode,!(a.flags&128)&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&($a===null||!$a.has(r))))return a.flags|=65536,n&=-n,a.lanes|=n,n=Zp(n),Qp(n,e,a,o),gi(a,n),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Ld=Error(E(461)),Re=!1;function Le(e,t,a,o){t.child=e===null?lp(t,null,a,o):Do(t,e.child,a,o)}function I0(e,t,a,o,n){a=a.render;var r=t.ref;if("ref"in o){var s={};for(var i in o)i!=="ref"&&(s[i]=o[i])}else s=o;return Mo(t),o=Ad(e,t,a,s,r,n),i=Md(),e!==null&&!Re?(zd(e,t,n),Ea(e,t,n)):(re&&i&&zs(t),t.flags|=1,Le(e,t,o,n),t.child)}function G0(e,t,a,o,n){if(e===null){var r=a.type;return typeof r=="function"&&!xd(r)&&r.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=r,Fp(e,t,r,o,n)):(e=Nl(a.type,null,o,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!Vd(e,n)){var s=r.memoizedProps;if(a=a.compare,a=a!==null?a:wr,a(s,o)&&e.ref===t.ref)return Ea(e,t,n)}return t.flags|=1,e=wa(r,o),e.ref=t.ref,e.return=t,t.child=e}function Fp(e,t,a,o,n){if(e!==null){var r=e.memoizedProps;if(wr(r,o)&&e.ref===t.ref)if(Re=!1,t.pendingProps=o=r,Vd(e,n))e.flags&131072&&(Re=!0);else return t.lanes=e.lanes,Ea(e,t,n)}return gc(e,t,a,o,n)}function Xp(e,t,a,o){var n=o.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if(t.flags&128){if(r=r!==null?r.baseLanes|a:a,e!==null){for(o=t.child=e.child,n=0;o!==null;)n=n|o.lanes|o.childLanes,o=o.sibling;o=n&~r}else o=0,t.child=null;return Y0(e,t,r,a,o)}if(a&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Sl(t,r!==null?r.cachePool:null),r!==null?T0(t,r):cc(),cp(t);else return o=t.lanes=536870912,Y0(e,t,r!==null?r.baseLanes|a:a,a,o)}else r!==null?(Sl(t,r.cachePool),T0(t,r),Ka(),t.memoizedState=null):(e!==null&&Sl(t,null),cc(),Ka());return Le(e,t,n,a),t.child}function mr(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Y0(e,t,a,o,n){var r=kd();return r=r===null?null:{parent:Be._currentValue,pool:r},t.memoizedState={baseLanes:a,cachePool:r},e!==null&&Sl(t,null),cc(),cp(t),e!==null&&Ao(e,t,o,!0),t.childLanes=n,null}function Ml(e,t){return t=Rs({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Z0(e,t,a){return Do(t,e.child,null,a),e=Ml(t,t.pendingProps),e.flags|=2,kt(t),t.memoizedState=null,e}function ax(e,t,a){var o=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(re){if(o.mode==="hidden")return e=Ml(t,o),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},mr(null,e);if(dc(t),(e=je)?(e=Fh(e,Vt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:oo!==null?{id:la,overflow:sa}:null,retryLane:536870912,hydrationErrors:null},a=Wf(e),a.return=t,t.child=a,Qe=t,je=null)):e=null,e===null)throw no(t);return t.lanes=536870912,null}return Ml(t,o)}var r=e.memoizedState;if(r!==null){var s=r.dehydrated;if(dc(t),n)if(t.flags&256)t.flags&=-257,t=Z0(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(E(558));else if(Re||Ao(e,t,a,!1),n=(a&e.childLanes)!==0,Re||n){if(ro.current===null){if(o=ye,o!==null&&(s=Nf(o,a),s!==0&&s!==r.retryLane))throw r.retryLane=s,Lo(e,s),ht(o,e,s),Ld;ds()}t=Z0(e,t,a)}else e=r.treeContext,je=It(s.nextSibling),Qe=t,re=!0,Fa=null,Vt=!1,e!==null&&tp(t,e),t=Ml(t,o),t.flags|=134221824;return t}return e=wa(e.child,{mode:o.mode,children:o.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Fo(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(E(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function gc(e,t,a,o,n){return Mo(t),a=Ad(e,t,a,o,void 0,n),o=Md(),e!==null&&!Re?(zd(e,t,n),Ea(e,t,n)):(re&&o&&zs(t),t.flags|=1,Le(e,t,a,n),t.child)}function Q0(e,t,a,o,n,r){return Mo(t),t.updateQueue=null,a=up(t,o,a,n),dp(e),o=Md(),e!==null&&!Re?(zd(e,t,r),Ea(e,t,r)):(re&&o&&zs(t),t.flags|=1,Le(e,t,a,r),t.child)}function F0(e,t,a,o,n){if(Mo(t),t.stateNode===null){var r=rn,s=a.contextType;typeof s=="object"&&s!==null&&(r=Pe(s)),r=new a(o,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=pc,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=o,r.state=t.memoizedState,r.refs={},Nd(t),s=a.contextType,r.context=typeof s=="object"&&s!==null?Pe(s):rn,r.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(vi(t,a,s,o),r.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(s=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),s!==r.state&&pc.enqueueReplaceState(r,r.state,null),dr(t,o,r,n),cr(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),o=!0}else if(e===null){r=t.stateNode;var i=t.memoizedProps,c=Oo(a,i);r.props=c;var d=r.context,g=a.contextType;s=rn,typeof g=="object"&&g!==null&&(s=Pe(g));var b=a.getDerivedStateFromProps;g=typeof b=="function"||typeof r.getSnapshotBeforeUpdate=="function",i=t.pendingProps!==i,g||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(i||d!==s)&&q0(t,r,o,s),Ha=!1;var m=t.memoizedState;r.state=m,dr(t,o,r,n),cr(),d=t.memoizedState,i||m!==d||Ha?(typeof b=="function"&&(vi(t,a,b,o),d=t.memoizedState),(c=Ha||L0(t,a,c,o,m,d,s))?(g||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=d),r.props=o,r.state=d,r.context=s,o=c):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{r=t.stateNode,sc(e,t),s=t.memoizedProps,g=Oo(a,s),r.props=g,b=t.pendingProps,m=r.context,d=a.contextType,c=rn,typeof d=="object"&&d!==null&&(c=Pe(d)),i=a.getDerivedStateFromProps,(d=typeof i=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(s!==b||m!==c)&&q0(t,r,o,c),Ha=!1,m=t.memoizedState,r.state=m,dr(t,o,r,n),cr();var f=t.memoizedState;s!==b||m!==f||Ha||e!==null&&e.dependencies!==null&&Jl(e.dependencies)?(typeof i=="function"&&(vi(t,a,i,o),f=t.memoizedState),(g=Ha||L0(t,a,g,o,m,f,c)||e!==null&&e.dependencies!==null&&Jl(e.dependencies))?(d||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(o,f,c),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(o,f,c)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=f),r.props=o,r.state=f,r.context=c,o=g):(typeof r.componentDidUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),o=!1)}return r=o,Fo(e,t),o=(t.flags&128)!==0,r||o?(r=t.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&o?(t.child=Do(t,e.child,null,n),t.child=Do(t,null,a,n)):Le(e,t,a,n),t.memoizedState=r.state,e=t.child):e=Ea(e,t,n),e}function X0(e,t,a,o){return Eo(),t.flags|=256,Le(e,t,a,o),t.child}var bc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function vc(e){return{baseLanes:e,cachePool:op()}}function xc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Ct),e}function Jp(e,t,a){var o=t.pendingProps,n=!1,r=(t.flags&128)!==0,s;if((s=r)||(s=e!==null&&e.memoizedState===null?!1:($e.current&2)!==0),s&&(n=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(re){if(n?Pa(t):Ka(),(e=je)?(e=Fh(e,Vt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:oo!==null?{id:la,overflow:sa}:null,retryLane:536870912,hydrationErrors:null},a=Wf(e),a.return=t,t.child=a,Qe=t,je=null)):e=null,e===null)throw no(t);return Wd(e)?t.lanes=32:t.lanes=536870912,null}return r=o.children,o=o.fallback,n?(Ka(),n=t.mode,r=Rs({mode:"hidden",children:r},n),o=jo(o,n,a,null),r.return=t,o.return=t,r.sibling=o,t.child=r,o=t.child,o.memoizedState=vc(a),o.childLanes=xc(e,s,a),t.memoizedState=bc,mr(null,o)):(Pa(t),qd(t,r))}var i=e.memoizedState;if(i!==null){var c=i.dehydrated;if(c!==null)return ox(e,t,r,s,o,c,i,a)}return n?(Ka(),n=o.fallback,r=t.mode,i=e.child,c=i.sibling,o=wa(i,{mode:"hidden",children:o.children}),o.subtreeFlags=i.subtreeFlags&1206910976,c!==null?n=wa(c,n):(n=jo(n,r,a,null),n.flags|=2),n.return=t,o.return=t,o.sibling=n,t.child=o,mr(null,o),o=t.child,n=e.child.memoizedState,n===null?n=vc(a):(r=n.cachePool,r!==null?(i=Be._currentValue,r=r.parent!==i?{parent:i,pool:i}:r):r=op(),n={baseLanes:n.baseLanes|a,cachePool:r}),o.memoizedState=n,o.childLanes=xc(e,s,a),t.memoizedState=bc,mr(e.child,o)):(Pa(t),a=e.child,e=a.sibling,a=wa(a,{mode:"visible",children:o.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a)}function qd(e,t){return t=Rs({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Rs(e,t){return e=pt(22,e,null,t),e.lanes=0,e}function dl(e,t,a){return Do(t,e.child,null,a),e=qd(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ox(e,t,a,o,n,r,s,i){if(a)return t.flags&256?(Pa(t),t.flags&=-257,dl(e,t,i)):t.memoizedState!==null?(Ka(),t.child=e.child,t.flags|=128,null):(Ka(),r=n.fallback,s=t.mode,n=Rs({mode:"visible",children:n.children},s),r=jo(r,s,i,null),r.flags|=2,n.return=t,r.return=t,n.sibling=r,t.child=n,Do(t,e.child,null,i),n=t.child,n.memoizedState=vc(i),n.childLanes=xc(e,o,i),t.memoizedState=bc,mr(null,n));if(Pa(t),Wd(r)){if(o=r.nextSibling&&r.nextSibling.dataset,o)var c=o.dgst;return o=c,o!==""&&(n=Error(E(419)),n.stack="",n.digest=o,jr({value:n,source:null,stack:null})),dl(e,t,i)}if(Re||Ao(e,t,i,!1),o=(i&e.childLanes)!==0,Re||o){if(ro.current!==null)return dl(e,t,i);if(o=ye,o!==null&&(n=Nf(o,i),n!==0&&n!==s.retryLane))throw s.retryLane=n,Lo(e,n),ht(o,e,n),Ld;return Yc(r)||ds(),dl(e,t,i)}return Yc(r)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,je=It(r.nextSibling),Qe=t,re=!0,Fa=null,Vt=!1,e!==null&&tp(t,e),t=qd(t,n.children),t.flags|=134221824,t)}function J0(e,t,a){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),Cl(e.return,t,a)}function P0(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&$l(a)===null&&(t=e),e=e.sibling}return t}function ul(e,t,a,o,n,r){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:n,treeForkCount:r}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=o,s.tail=a,s.tailMode=n,s.treeForkCount=r)}function xi(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function yc(e,t,a){var o=t.pendingProps,n=o.revealOrder,r=o.tail;o=o.children;var s=$e.current;if(t.flags&128)return Cr(t,s),null;var i=(s&2)!==0;if(i?(s=s&1|2,t.flags|=128):s&=1,Cr(t,s),n==="backwards"&&e!==null?(xi(e),Le(e,t,o,a),xi(e)):Le(e,t,o,a),o=re?kr:0,!i&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&J0(e,a,t);else if(e.tag===19)J0(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"backwards":a=P0(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null,xi(t)),ul(t,!0,n,null,r,o);break;case"unstable_legacy-backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&$l(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}ul(t,!0,a,null,r,o);break;case"together":ul(t,!1,null,null,void 0,o);break;case"independent":t.memoizedState=null;break;default:a=P0(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),ul(t,!1,n,a,r,o)}return t.child}function K0(e,t,a){var o=t.pendingProps;return Va(t,t.type,o.value),Le(e,t,o.children,a),t.child}function Ea(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),so|=t.lanes,!(a&t.childLanes))if(e!==null){if(Ao(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(E(153));if(t.child!==null){for(e=t.child,a=wa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=wa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Vd(e,t){return e.lanes&t?!0:(e=e.dependencies,!!(e!==null&&Jl(e)))}function nx(e,t,a){switch(t.tag){case 3:Vl(t,t.stateNode.containerInfo),Va(t,Be,e.memoizedState.cache),Eo();break;case 27:case 5:Fi(t);break;case 4:Vl(t,t.stateNode.containerInfo);break;case 10:Va(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,dc(t),null;break;case 13:var o=t.memoizedState;if(o!==null){if(o.dehydrated!==null)return Pa(t),t.flags|=128,null;o=Ao(e,t,a,!1);var n=t.child.childLanes;return o||a&n?Jp(e,t,a):(Pa(t),e=Ea(e,t,a),e!==null?e.sibling:null)}Pa(t);break;case 19:if(t.flags&128)return yc(e,t,a);if(n=(e.flags&128)!==0,o=(a&t.childLanes)!==0,o||(Ao(e,t,a,!1),o=(a&t.childLanes)!==0),n){if(o)return yc(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),Cr(t,$e.current),o)break;return null;case 22:return t.lanes=0,Xp(e,t,a,t.pendingProps);case 24:Va(t,Be,e.memoizedState.cache)}return Ea(e,t,a)}function Pp(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Re=!0;else{if(!Vd(e,a)&&!(t.flags&128))return Re=!1,nx(e,t,a);Re=!!(e.flags&131072)}else Re=!1,re&&t.flags&1048576&&ep(t,kr,t.index);switch(t.lanes=0,t.tag){case 16:e:{var o=t.pendingProps;if(e=bo(t.elementType),t.type=e,typeof e=="function")xd(e)?(o=Oo(e,o),t.tag=1,t=F0(null,t,e,o,a)):(t.tag=0,t=gc(null,t,e,o,a));else{if(e!=null){var n=e.$$typeof;if(n===ld){t.tag=11,t=I0(null,t,e,o,a);break e}else if(n===sd){t.tag=14,t=G0(null,t,e,o,a);break e}else if(n===na){t.tag=10,t.type=e,t=K0(null,t,a);break e}}throw t=Zi(e)||e,Error(E(306,t,""))}}return t;case 0:return gc(e,t,t.type,t.pendingProps,a);case 1:return o=t.type,n=Oo(o,t.pendingProps),F0(e,t,o,n,a);case 3:e:{if(Vl(t,t.stateNode.containerInfo),e===null)throw Error(E(387));o=t.pendingProps;var r=t.memoizedState;n=r.element,sc(e,t),dr(t,o,null,a);var s=t.memoizedState;if(o=s.cache,Va(t,Be,o),o!==r.cache&&rc(t,[Be],a,!0),cr(),o=s.element,r.isDehydrated)if(r={element:o,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=X0(e,t,o,a);break e}else if(o!==n){n=qt(Error(E(424)),t),jr(n),t=X0(e,t,o,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(je=It(e.firstChild),Qe=t,re=!0,Fa=null,Vt=!0,a=lp(t,null,o,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Eo(),o===n){t=Ea(e,t,a);break e}Le(e,t,o,a)}t=t.child}return t;case 26:return Fo(e,t),e===null?(a=km(t.type,null,t.pendingProps,null))?t.memoizedState=a:re||(t.stateNode=Lh(t.type,t.pendingProps,Qa.current,t)):t.memoizedState=km(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Fi(t),e===null&&re&&(o=t.stateNode=Xh(t.type,t.pendingProps,Qa.current),Qe=t,Vt=!0,n=je,uo(t.type)?(Zc=n,je=It(o.firstChild)):je=n),Le(e,t,t.pendingProps.children,a),Fo(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&re&&((n=o=je)&&(o=$x(o,t.type,t.pendingProps,Vt),o!==null?(t.stateNode=o,Qe=t,je=It(o.firstChild),Vt=!1,n=!0):n=!1),n||no(t)),Fi(t),n=t.type,r=t.pendingProps,s=e!==null?e.memoizedProps:null,o=r.children,Vc(n,r)?o=null:s!==null&&Vc(n,s)&&(t.flags|=32),t.memoizedState!==null&&(n=Ad(e,t,Fv,null,null,a),zn._currentValue=n),Fo(e,t),Le(e,t,o,a),t.child;case 6:return e===null&&re&&((e=a=je)&&(a=Wx(a,t.pendingProps,Vt),a!==null?(t.stateNode=a,Qe=t,je=null,e=!0):e=!1),e||no(t)),null;case 13:return Jp(e,t,a);case 4:return Vl(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=Do(t,null,o,a):Le(e,t,o,a),t.child;case 11:return I0(e,t,t.type,t.pendingProps,a);case 7:return o=t.pendingProps,Fo(e,t),Le(e,t,o,a),t.child;case 8:return Le(e,t,t.pendingProps.children,a),t.child;case 12:return Le(e,t,t.pendingProps.children,a),t.child;case 10:return K0(e,t,a);case 9:return n=t.type._context,o=t.pendingProps.children,Mo(t),n=Pe(n),o=o(n),t.flags|=1,Le(e,t,o,a),t.child;case 14:return G0(e,t,t.type,t.pendingProps,a);case 15:return Fp(e,t,t.type,t.pendingProps,a);case 19:return yc(e,t,a);case 31:return ax(e,t,a);case 22:return Xp(e,t,a,t.pendingProps);case 24:return Mo(t),o=Pe(Be),e===null?(n=kd(),n===null&&(n=ye,r=wd(),n.pooledCache=r,r.refCount++,r!==null&&(n.pooledCacheLanes|=a),n=r),t.memoizedState={parent:o,cache:n},Nd(t),Va(t,Be,n)):(e.lanes&a&&(sc(e,t),dr(t,null,null,a),cr()),n=e.memoizedState,r=t.memoizedState,n.parent!==o?(n={parent:o,cache:o},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),Va(t,Be,o)):(o=r.cache,Va(t,Be,o),o!==n.cache&&rc(t,[Be],a,!0))),Le(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=t.pendingProps,o.name!=null&&o.name!=="auto"?t.flags|=e===null?18882560:18874368:re&&zs(t),e!==null&&e.memoizedProps.name!==o.name?t.flags|=4194816:Fo(e,t),Le(e,t,o.children,a),t.child;case 29:throw t.pendingProps}throw Error(E(156,t.tag))}function va(e){e.flags|=4}function yi(e,t,a,o,n){var r;if((r=(e.mode&32)!==0)&&(r=a===null?Cm(t,o):Cm(t,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),r){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(Ch())e.flags|=8192;else throw Co=Pl,jd}else e.flags&=-16777217}function $0(e,t){if(t.type!=="stylesheet"||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!$h(t))if(Ch())e.flags|=8192;else throw Co=Pl,jd}function ml(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?wf():536870912,e.lanes|=t,Nn|=t)}function Xn(e,t){if(!re)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function ke(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,o|=n.subtreeFlags&1206910976,o|=n.flags&1206910976,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,o|=n.subtreeFlags,o|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=o,e.childLanes=a,t}function rx(e,t,a){var o=t.pendingProps;switch(yd(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ke(t),null;case 1:return ke(t),null;case 3:return a=t.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),t.memoizedState.cache!==o&&(t.flags|=2048),ka(Be),yn(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Yo(t)?va(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,hi())),ke(t),null;case 26:var n=t.type,r=t.memoizedState;return e===null?(va(t),r!==null?(ke(t),$0(t,r)):(ke(t),yi(t,n,null,o,a))):r?r!==e.memoizedState?(va(t),ke(t),$0(t,r)):(ke(t),t.flags&=-16777217):(e=e.memoizedProps,e!==o&&va(t),ke(t),yi(t,n,e,o,a)),null;case 27:if(Il(t),a=Qa.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==o&&va(t);else{if(!o){if(t.stateNode===null)throw Error(E(166));return ke(t),t.subtreeFlags&=-33554433,null}e=ia.current,Yo(t)?C0(t):(e=Xh(n,o,a),t.stateNode=e,va(t))}return ke(t),t.subtreeFlags&=-33554433,null;case 5:if(Il(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==o&&va(t);else{if(!o){if(t.stateNode===null)throw Error(E(166));return ke(t),t.subtreeFlags&=-33554433,null}if(r=ia.current,Yo(t))C0(t);else{var s=Mr(Qa.current);switch(r){case 1:r=s.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:r=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":r=s.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":r=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":r=s.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof o.is=="string"?s.createElement("select",{is:o.is}):s.createElement("select"),o.multiple?r.multiple=!0:o.size&&(r.size=o.size);break;default:r=typeof o.is=="string"?s.createElement(n,{is:o.is}):s.createElement(n)}}r[Je]=t,r[bt]=o;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)r.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=r;e:switch(We(r,n,o),n){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&va(t)}}return ke(t),t.subtreeFlags&=-33554433,yi(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==o&&va(t);else{if(typeof o!="string"&&t.stateNode===null)throw Error(E(166));if(e=Qa.current,Yo(t)){if(e=t.stateNode,a=t.memoizedProps,o=null,n=Qe,n!==null)switch(n.tag){case 27:case 5:o=n.memoizedProps}e[Je]=t,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Hh(e.nodeValue,a)),e||no(t,!0)}else e=Mr(e).createTextNode(o),e[Je]=t,t.stateNode=e}return ke(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(o=Yo(t),a!==null){if(e===null){if(!o)throw Error(E(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(557));e[Je]=t}else Eo(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ke(t),e=!1}else a=hi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(kt(t),t):(kt(t),null);if(t.flags&128)throw Error(E(558))}return ke(t),null;case 13:if(o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=Yo(t),o!==null&&o.dehydrated!==null){if(e===null){if(!n)throw Error(E(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(E(317));n[Je]=t}else Eo(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ke(t),n=!1}else n=hi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(kt(t),t):(kt(t),null)}return kt(t),t.flags&128?(t.lanes=a,t):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=t.child,n=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(n=o.alternate.memoizedState.cachePool.pool),r=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(r=o.memoizedState.cachePool.pool),r!==n&&(o.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),ml(t,t.updateQueue),ke(t),null);case 4:return yn(),e===null&&Pd(t.stateNode.containerInfo),t.flags|=67108864,ke(t),null;case 10:return ka(t.type),ke(t),null;case 19:if(Sd(t),o=t.memoizedState,o===null)return ke(t),null;if(n=(t.flags&128)!==0,r=o.rendering,r===null)if(n)Xn(o,!1);else{if(Te!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(r=$l(e),r!==null){for(t.flags|=128,Xn(o,!1),e=r.updateQueue,t.updateQueue=e,ml(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)$f(a,e),a=a.sibling;return Cr(t,$e.current&1|2),re&&xa(t,o.treeForkCount),t.child}e=e.sibling}o.tail!==null&&Et()>is&&(t.flags|=128,n=!0,Xn(o,!1),t.lanes=4194304)}else{if(!n)if(e=$l(r),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,ml(t,e),Xn(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!r.alternate&&!re)return ke(t),null}else 2*Et()-o.renderingStartTime>is&&a!==536870912&&(t.flags|=128,n=!0,Xn(o,!1),t.lanes=4194304);o.isBackwards?(r.sibling=t.child,t.child=r):(e=o.last,e!==null?e.sibling=r:t.child=r,o.last=r)}if(o.tail!==null){e=o.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Et(),e.sibling=null,r=$e.current,r=n?r&1|2:r&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||re?Cr(t,r):(a=r,Ce(et,t),Ce($e,a),tt===null&&(tt=t)),re&&xa(t,o.treeForkCount),e}return ke(t),null;case 22:case 23:return kt(t),Cd(),o=t.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(t.flags|=8192):o&&(t.flags|=8192),o?a&536870912&&!(t.flags&128)&&(ke(t),t.subtreeFlags&6&&(t.flags|=8192)):ke(t),a=t.updateQueue,a!==null&&ml(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(o=t.memoizedState.cachePool.pool),o!==a&&(t.flags|=2048),e!==null&&Ke(No),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),ka(Be),ke(t),null;case 25:return null;case 30:return t.flags|=33554432,ke(t),null}throw Error(E(156,t.tag))}function lx(e,t){switch(yd(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ka(Be),yn(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Il(t),null;case 31:if(t.memoizedState!==null){if(kt(t),t.alternate===null)throw Error(E(340));Eo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(kt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(E(340));Eo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Sd(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return yn(),null;case 10:return ka(t.type),null;case 22:case 23:return kt(t),Cd(),e!==null&&Ke(No),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ka(Be),null;case 25:return null;default:return null}}function Kp(e,t){switch(yd(t),t.tag){case 3:ka(Be),yn();break;case 26:case 27:case 5:Il(t);break;case 4:yn();break;case 31:t.memoizedState!==null&&kt(t);break;case 13:kt(t);break;case 19:Sd(t);break;case 10:ka(t.type);break;case 22:case 23:kt(t),Cd(),e!==null&&Ke(No);break;case 24:ka(Be)}}function Gr(e,t){try{var a=t.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var n=o.next;a=n;do{if((a.tag&e)===e){o=void 0;var r=a.create,s=a.inst;o=r(),s.destroy=o}a=a.next}while(a!==n)}}catch(i){ve(t,t.return,i)}}function lo(e,t,a){try{var o=t.updateQueue,n=o!==null?o.lastEffect:null;if(n!==null){var r=n.next;o=r;do{if((o.tag&e)===e){var s=o.inst,i=s.destroy;if(i!==void 0){s.destroy=void 0,n=t;var c=a,d=i;try{d()}catch(g){ve(n,c,g)}}}o=o.next}while(o!==r)}}catch(g){ve(t,t.return,g)}}function $p(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{ip(t,a)}catch(o){ve(e,e.return,o)}}}function Wp(e,t,a){a.props=Oo(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){ve(e,t,o)}}function aa(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var n=e.stateNode,r=Na(e.memoizedProps,n);(n.ref===null||n.ref.name!==r)&&(n.ref=Ih(r)),o=n.ref;break;case 7:if(e.stateNode===null){var s=new Ot(e);gt(e.child,!1,Px,s,void 0,void 0),e.stateNode=s}o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(i){ve(e,t,i)}}function Xe(e,t){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(n){ve(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){ve(e,t,n)}else a.current=null}function os(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)Qh(e.stateNode,t[a])}function W0(e){for(var t=e.return;t!==null&&(Gd(t)&&Qh(e.stateNode,t.stateNode),!Id(t));)t=t.return}function fr(e){for(var t=e.return;t!==null&&(Gd(t)&&Kx(e.stateNode,t.stateNode),!Id(t));)t=t.return}function Id(e){return e.tag===5||e.tag===3||e.tag===27}function Gd(e){return e&&e.tag===7&&e.stateNode!==null}function wc(e){var t=e.type,a=e.memoizedProps,o=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(n){ve(e,e.return,n)}}function wi(e,t,a){try{var o=e.stateNode;Tx(o,e.type,a,t),o[bt]=t}catch(n){ve(e,e.return,n)}}function eh(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&uo(e.type)||e.tag===4}function ki(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||eh(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&uo(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function kc(e,t,a,o){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(n,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(n),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=ra)),os(e,o),de=!0;else if(n!==4&&(n===27&&(os(e,o),o=null,uo(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(kc(e,t,a,o),e=e.sibling;e!==null;)kc(e,t,a,o),e=e.sibling}function ns(e,t,a,o){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?a.insertBefore(n,t):a.appendChild(n),os(e,o),de=!0;else if(n!==4&&(n===27&&(os(e,o),o=null,uo(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(ns(e,t,a,o),e=e.sibling;e!==null;)ns(e,t,a,o),e=e.sibling}function th(e){var t=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);We(t,o,a),t[Je]=e,t[bt]=a}catch(r){ve(e,e.return,r)}}var rs=!1,jt=null;function em(e){(e.tag===30||e.subtreeFlags&33554432)&&(rs=!0)}var oa=null;function tm(){var e=oa;return oa=null,e}var ft=0;function Un(e,t,a,o,n){return ft=0,ah(e.child,t,a,o,n)}function ah(e,t,a,o,n){for(var r=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(o!==null){var i=Ic(s);o.push(i),i.view&&(r=!0)}else r||Ic(s).view&&(r=!0);rs=!0,qh(s,ft===0?t:t+"_"+ft,a),ft++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||ah(e.child,t,a,o,n)&&(r=!0));e=e.sibling}return r}function ua(e,t){for(;e!==null;)e.tag===5?Vh(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||ua(e.child,t)),e=e.sibling}function zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(zl(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(E(544));var a=t.name;t=za(t.default,t.share),t!=="none"&&(Un(e,a,t,null,!1)||ua(e.child,!1))}e=e.sibling}}function jc(e,t){if(e.tag===30){var a=e.stateNode,o=e.memoizedProps,n=Na(o,a),r=za(o.default,a.paired?o.share:o.enter);r!=="none"?Un(e,n,r,null,!1)?(zl(e),a.paired||t||Cn(e,o.onEnter)):ua(e.child,!1):zl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)jc(e,t),e=e.sibling;else zl(e)}function Nc(e){if(jt!==null&&jt.size!==0){var t=jt;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var a=e.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var n=t.get(o);if(n!==void 0){var r=za(a.default,a.share);if(r!=="none"&&(Un(e,o,r,null,!1)?(r=e.stateNode,n.paired=r,r.paired=n,Cn(e,a.onShare)):ua(e.child,!1)),t.delete(o),t.size===0)break}}}Nc(e)}e=e.sibling}}}function Cc(e){if(e.tag===30){var t=e.memoizedProps,a=Na(t,e.stateNode),o=jt!==null?jt.get(a):void 0,n=za(t.default,o!==void 0?t.share:t.exit);n!=="none"&&(Un(e,a,n,null,!1)?o!==void 0?(n=e.stateNode,o.paired=n,n.paired=o,jt.delete(a),Cn(e,t.onShare)):Cn(e,t.onExit):ua(e.child,!1)),jt!==null&&Nc(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Cc(e),e=e.sibling;else jt!==null&&Nc(e)}function oh(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=Na(t,e.stateNode);t=za(t.default,t.update),e.flags&=-5,t!=="none"&&Un(e,a,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&oh(e);e=e.sibling}}function Sc(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,ua(e.child,!1))}Sc(e)}e=e.sibling}}function Dl(e){if(e.tag===30)e.stateNode.paired=null,ua(e.child,!1),Sc(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Dl(e),e=e.sibling;else Sc(e)}function nh(e){for(e=e.child;e!==null;)e.tag===30?ua(e.child,!1):e.subtreeFlags&33554432&&nh(e),e=e.sibling}function Yd(e,t,a,o,n,r,s){for(var i=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(r!==null&&ft<r.length){var d=r[ft],g=Ic(c);(d.view||g.view)&&(i=!0);var b;if(b=(e.flags&4)===0)if(g.clip)b=!0;else{b=d.rect;var m=g.rect;b=b.y!==m.y||b.x!==m.x||b.height!==m.height||b.width!==m.width}b&&(e.flags|=4),g.abs?g=!d.abs:(d=d.rect,g=g.rect,g=d.height!==g.height||d.width!==g.width),g&&(e.flags|=32)}else e.flags|=32;e.flags&4&&qh(c,ft===0?a:a+"_"+ft,n),i&&e.flags&4||(oa===null&&(oa=[]),oa.push(c,ft===0?o:o+"_"+ft,t.memoizedProps)),ft++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&s?e.flags|=t.flags&32:Yd(e,t.child,a,o,n,r,s)&&(i=!0));t=t.sibling}return i}function rh(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,o=e.stateNode,n=Na(a,o),r=za(a.default,a.update),s;s=e.memoizedState,e.memoizedState=null,o=e;var i=e.child;ft=0,n=Yd(o,i,n,n,r,s,!1),e.flags&4&&n&&Cn(e,a.onUpdate)}else e.subtreeFlags&33554432&&rh(e);e=e.sibling}}var Ge=!1,he=!1,Wt=!1,ji=!1,am=typeof WeakSet=="function"?WeakSet:Set,Ye=null,ea=!1,ar=!1,ls=!1,Ec=!1;function sx(e,t,a){if(e=e.containerInfo,Lc=Dn,e=Yf(e),gd(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else e:{o=(o=e.ownerDocument)&&o.defaultView||window;var n=o.getSelection&&o.getSelection();if(n&&n.rangeCount!==0){o=n.anchorNode;var r=n.anchorOffset,s=n.focusNode;n=n.focusOffset;try{o.nodeType,s.nodeType}catch{o=null;break e}var i=0,c=-1,d=-1,g=0,b=0,m=e,f=null;t:for(;;){for(var x;m!==o||r!==0&&m.nodeType!==3||(c=i+r),m!==s||n!==0&&m.nodeType!==3||(d=i+n),m.nodeType===3&&(i+=m.nodeValue.length),(x=m.firstChild)!==null;)f=m,m=x;for(;;){if(m===e)break t;if(f===o&&++g===r&&(c=i),f===s&&++b===n&&(d=i),(x=m.nextSibling)!==null)break;m=f,f=m.parentNode}m=x}o=c===-1||d===-1?null:{start:c,end:d}}else o=null}o=o||{start:0,end:0}}else o=null;for(qc={focusedElem:e,selectionRange:o},Dn=!1,a=(a&335544064)===a,Ye=t,t=a?9270:1024;Ye!==null;){if(e=Ye,a&&(o=e.deletions,o!==null))for(r=0;r<o.length;r++)a&&Cc(o[r]);if(e.alternate===null&&e.flags&2)a&&em(e),fl(a);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&Cc(o),fl(a);continue}else if(o!==null&&o.memoizedState!==null){a&&em(e),fl(a);continue}}o=e.child,e.subtreeFlags&t&&o!==null?(o.return=e,Ye=o):(a&&oh(e),fl(a))}}jt=null}function fl(e){for(;Ye!==null;){var t=Ye,a=e,o=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(n&1024&&o!==null){a=void 0,n=o.memoizedProps,o=o.memoizedState;var r=t.stateNode;try{var s=Oo(t.type,n);a=r.getSnapshotBeforeUpdate(s,o),r.__reactInternalSnapshotBeforeUpdate=a}catch(i){ve(t,t.return,i)}}break;case 3:if(n&1024){if(o=t.stateNode.containerInfo,a=o.nodeType,a===9)Gc(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Gc(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=Na(o.memoizedProps,o.stateNode),n=t.memoizedProps,n=za(n.default,n.update),n!=="none"&&Un(o,a,n,o.memoizedState=[],!0));break;default:if(n&1024)throw Error(E(163))}if(o=t.sibling,o!==null){o.return=t.return,Ye=o;break}Ye=t.return}}function lh(e,t,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:ta(e,a),o&4&&Gr(5,a);break;case 1:if(ta(e,a),o&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){ve(a,a.return,s)}else{var n=Oo(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){ve(a,a.return,s)}}o&64&&$p(a),o&512&&aa(a,a.return);break;case 3:if(ta(e,a),o&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{ip(e,t)}catch(s){ve(a,a.return,s)}}break;case 27:t===null&&o&4&&th(a);case 26:case 5:ta(e,a),t===null&&o&4&&wc(a),o&512&&aa(a,a.return);break;case 12:ta(e,a);break;case 31:ta(e,a),o&4&&dh(e,a);break;case 13:ta(e,a),o&4&&uh(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=xx.bind(null,a),e1(e,a))));break;case 22:if(o=a.memoizedState!==null||Ge,!o){var r=t!==null&&t.memoizedState!==null||he;t=Ge,n=he,Ge=o,(he=r)&&!n?(o=2,a.subtreeFlags&8772&&(o|=1),Qt(e,a,o)):ta(e,a),Ge=t,he=n}break;case 30:ta(e,a),o&512&&aa(a,a.return);break;case 7:o&512&&aa(a,a.return);default:ta(e,a)}}function Ac(e,t){for(e=e.child;e!==null;)sh(e,t),e=e.sibling}function sh(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var n=e.stateNode,r=e.memoizedProps.style,s=r!=null&&r.hasOwnProperty("display")?r.display:null;n.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(c){ve(e,e.return,c)}Mc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,de=!0}catch(c){ve(e,e.return,c)}break;case 18:try{var i=e.stateNode;t?gm(i,!0):gm(e.stateNode,!1)}catch(c){ve(e,e.return,c)}break;case 22:case 23:e.memoizedState===null&&Ac(e,t);break;default:Ac(e,t)}}function Mc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,o=t;switch(a.tag){case 4:sh(a,o);break e;case 22:a.memoizedState===null&&Mc(a,o);break e;default:Mc(a,o)}}e=e.sibling}}function ih(e){var t=e.alternate;t!==null&&(e.alternate=null,ih(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ns(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ae=null,ut=!1;function Zt(e,t,a){for(a=a.child;a!==null;)ch(e,t,a),a=a.sibling}function ch(e,t,a){if(At&&typeof At.onCommitFiberUnmount=="function")try{At.onCommitFiberUnmount(Rr,a)}catch{}switch(a.tag){case 26:he||Xe(a,t),Zt(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!he&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:he||Xe(a,t),fr(a);var o=Ae,n=ut;uo(a.type)&&(Ae=a.stateNode,ut=!1),Zt(e,t,a),Jh(a.stateNode,a.type,a.memoizedProps),Ae=o,ut=n;break;case 5:he||Xe(a,t),fr(a);case 6:if(a.tag===6&&fr(a),o=Ae,n=ut,Ae=null,Zt(e,t,a),Ae=o,ut=n,Ae!==null)if(ut)try{(Ae.nodeType===9?Ae.body:Ae.nodeName==="HTML"?Ae.ownerDocument.body:Ae).removeChild(a.stateNode),de=!0}catch(r){ve(a,t,r)}else try{Ae.removeChild(a.stateNode),de=!0}catch(r){ve(a,t,r)}break;case 18:Ae!==null&&(ut?(e=Ae,hm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Tn(e)):hm(Ae,a.stateNode));break;case 4:o=Ae,n=ut,Ae=a.stateNode.containerInfo,ut=!0,Zt(e,t,a),Ae=o,ut=n;break;case 0:case 11:case 14:case 15:lo(2,a,t),he||lo(4,a,t),Zt(e,t,a);break;case 1:he||(Xe(a,t),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Wp(a,t,o)),Zt(e,t,a);break;case 21:Zt(e,t,a);break;case 22:he=(o=he)||a.memoizedState!==null,Zt(e,t,a),he=o;break;case 30:Xe(a,t),Zt(e,t,a);break;case 7:he||Xe(a,t),Zt(e,t,a);break;default:Zt(e,t,a)}}function dh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Tn(e)}catch(a){ve(t,t.return,a)}}}function uh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Tn(e)}catch(a){ve(t,t.return,a)}}function ix(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new am),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new am),t;default:throw Error(E(435,e.tag))}}function pl(e,t){var a=ix(e);t.forEach(function(o){if(!a.has(o)){a.add(o);var n=yx.bind(null,e,o);o.then(n,n)}})}function nt(e,t,a){var o=t.deletions;if(o!==null)for(var n=0;n<o.length;n++){var r=o[n],s=e,i=t,c=i;e:for(;c!==null;){switch(c.tag){case 27:if(uo(c.type)){Ae=c.stateNode,ut=!1;break e}break;case 5:Ae=c.stateNode,ut=!1;break e;case 3:case 4:Ae=c.stateNode.containerInfo,ut=!0;break e}c=c.return}if(Ae===null)throw Error(E(160));ch(s,i,r),Ae=null,ut=!1,s=r.alternate,s!==null&&(s.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)mh(t,e,a),t=t.sibling}var Ft=null;function mh(e,t,a){var o=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(n&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var r=0;r<o.length;r++){var s=o[r];s.ref.impl=s.nextImpl}nt(t,e,a),rt(e),n&4&&(lo(3,e,e.return),Gr(3,e),lo(5,e,e.return));break;case 1:nt(t,e,a),rt(e),n&512&&(he||o===null||Xe(o,o.return)),n&64&&Ge&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(r=Ft,nt(t,e,a),rt(e),n&512&&(he||o===null||Xe(o,o.return)),n&4)if(n=o!==null?o.memoizedState:null,a=e.memoizedState,o===null)if(a===null)if(e.stateNode===null)if(Ge)e.stateNode=Lh(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,n=r.ownerDocument||r;t:switch(t){case"title":o=n.getElementsByTagName("title")[0],(!o||o[Lr]||o[Je]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=n.createElement(t),n.head.insertBefore(o,n.querySelector("head > title"))),We(o,t,a),o[Je]=e,Ze(o),t=o;break e;case"link":if(r=Nm("link","href",n).get(t+(a.href||""))){for(s=0;s<r.length;s++)if(o=r[s],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(s,1);break t}}o=n.createElement(t),We(o,t,a),n.head.appendChild(o);break;case"meta":if(r=Nm("meta","content",n).get(t+(a.content||""))){for(s=0;s<r.length;s++)if(o=r[s],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(s,1);break t}}o=n.createElement(t),We(o,t,a),n.head.appendChild(o);break;default:throw Error(E(468,t))}o[Je]=e,Ze(o),t=o}e.stateNode=t}else Ge||Qc(r,e.type,e.stateNode);else e.stateNode=jm(r,a,e.memoizedProps);else n!==a?(n===null?(t=o.stateNode,t===null||he||t.parentNode.removeChild(t)):n.count--,a===null?Ge||Qc(r,e.type,e.stateNode):jm(r,a,e.memoizedProps)):a===null&&e.stateNode!==null&&wi(e,e.memoizedProps,o.memoizedProps);break;case 27:nt(t,e,a),rt(e),n&512&&(he||o===null||Xe(o,o.return)),o!==null&&n&4&&wi(e,e.memoizedProps,o.memoizedProps);break;case 5:if(r=Wt,Wt=!1,nt(t,e,a),Wt=r,rt(e),n&512&&(he||o===null||Xe(o,o.return)),e.flags&32){t=e.stateNode;try{kn(t,""),de=!0}catch(g){ve(e,e.return,g)}}n&4&&e.stateNode!=null&&(t=e.memoizedProps,wi(e,t,o!==null?o.memoizedProps:t)),n&1024&&(ji=!0);break;case 6:if(nt(t,e,a),rt(e),n&4){if(e.stateNode===null)throw Error(E(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,de=!0}catch(g){ve(e,e.return,g)}}break;case 3:if(de=!1,Bl=null,r=Ft,Ft=zr(t.containerInfo),nt(t,e,a),Ft=r,rt(e),n&4&&o!==null&&o.memoizedState.isDehydrated)try{Tn(t.containerInfo)}catch(g){ve(e,e.return,g)}ji&&(ji=!1,fh(e)),de=!1;break;case 4:n=Wt,Wt=Ge,o=s0(),r=Ft,Ft=zr(e.stateNode.containerInfo),nt(t,e,a),rt(e),Ft=r,de&&ar&&(ls=!0),de=o,Wt=n;break;case 12:nt(t,e,a),rt(e);break;case 31:nt(t,e,a),rt(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,pl(e,t)));break;case 13:nt(t,e,a),rt(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Hs=Et()),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,pl(e,t)));break;case 22:r=e.memoizedState!==null,s=o!==null&&o.memoizedState!==null;var i=Ge,c=he,d=Wt;Ge=i||r,Wt=d||r,he=c||s,nt(t,e,a),he=c,Wt=d,Ge=i,rt(e),n&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||o===null||s||Ge||he||(t=s||he,a=Ge,o=he,Ge=r||Ge,he=t,Ba(e,2),Ge=a,he=o),!r&&Wt||Ac(e,r)),n&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,pl(e,a))));break;case 19:nt(t,e,a),rt(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,pl(e,t)));break;case 30:n&512&&(he||o===null||Xe(o,o.return)),n=s0(),r=ar,s=(a&335544064)===a,i=e.memoizedProps,ar=s&&za(i.default,i.update)!=="none",nt(t,e,a),rt(e),s&&o!==null&&de&&(e.flags|=4),ar=r,de=n;break;case 21:break;case 7:n&512&&(he||o===null||Xe(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:nt(t,e,a),rt(e)}}function rt(e){var t=e.flags;if(t&2){try{for(var a,o=e.return;o!==null;){if(eh(o)){a=o;break}o=o.return}o=null;for(var n=e.return;n!==null;){if(Gd(n)){var r=n.stateNode;o===null?o=[r]:o.push(r)}if(Id(n))break;n=n.return}var s=o;if(a==null)throw Error(E(160));switch(a.tag){case 27:var i=a.stateNode,c=ki(e);ns(e,c,i,s);break;case 5:var d=a.stateNode;a.flags&32&&(kn(d,""),a.flags&=-33);var g=ki(e);ns(e,g,d,s);break;case 3:case 4:var b=a.stateNode.containerInfo,m=ki(e);kc(e,m,b,s);break;default:throw Error(E(161))}}catch(f){ve(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function fh(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;fh(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Dn=!0,t.reset(),Dn=!1),e=e.sibling}}function Zo(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)ph(t,e),t=t.sibling;else rh(t)}function ph(e,t){var a=e.alternate;if(a===null)jc(e,!1);else switch(e.tag){case 3:if(Ec=ea=!1,tm(),Zo(t,e),!ea&&!ls){if(e=oa,e!==null)for(var o=0;o<e.length;o+=3){a=e[o];var n=e[o+1];Vh(a,e[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ec=!0}oa=null;break;case 5:Zo(t,e);break;case 4:o=ea,ea=!1,Zo(t,e),ea&&(ls=!0),ea=o;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?jc(e,!1):Zo(t,e));break;case 30:o=ea,n=tm(),ea=!1,Zo(t,e),ea&&(e.flags|=4);var r=e.memoizedProps,s=e.stateNode;t=Na(r,s),s=Na(a.memoizedProps,s);var i=za(r.default,r.update);i==="none"?t=!1:(r=a.memoizedState,a.memoizedState=null,a=e.child,ft=0,t=Yd(e,a,t,s,i,r,!0),ft!==(r===null?0:r.length)&&(e.flags|=32)),e.flags&4&&t?(Cn(e,e.memoizedProps.onUpdate),oa=n):n!==null&&(n.push.apply(n,oa),oa=n),ea=e.flags&32?!0:o;break;default:Zo(t,e)}}function ta(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)lh(e,t.alternate,t),t=t.sibling}function Ba(e,t){for(e=e.child;e!==null;){var a=e,o=t;switch(a.tag){case 0:case 11:case 14:case 15:lo(4,a,a.return),Ba(a,o);break;case 1:Xe(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&Wp(a,a.return,n),Ba(a,o);break;case 27:o&2&&Jh(a.stateNode,a.type,a.memoizedProps);case 5:Xe(a,a.return),a.tag!==5&&a.tag!==27||fr(a),Ba(a,o);break;case 6:fr(a);break;case 26:Xe(a,a.return),n=a.stateNode,a.memoizedState!==null||n===null||he||n.parentNode.removeChild(n),Ba(a,o);break;case 22:a.memoizedState===null&&Ba(a,o);break;case 30:Xe(a,a.return),Ba(a,o);break;case 7:Xe(a,a.return);default:Ba(a,o)}e=e.sibling}}function Qt(e,t,a){for(a=t.subtreeFlags&8772?a:a&-2,t=t.child;t!==null;){var o=t.alternate,n=e,r=t,s=r.flags,i=(a&1)!==0;switch(r.tag){case 0:case 11:case 15:Qt(n,r,a),Gr(4,r);break;case 1:if(Qt(n,r,a),o=r,n=o.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(g){ve(o,o.return,g)}if(o=r,n=o.updateQueue,n!==null){var c=o.stateNode;try{var d=n.shared.hiddenCallbacks;if(d!==null)for(n.shared.hiddenCallbacks=null,n=0;n<d.length;n++)sp(d[n],c)}catch(g){ve(o,o.return,g)}}i&&s&64&&$p(r),aa(r,r.return);break;case 27:a&2&&th(r);case 5:r.tag!==5&&r.tag!==27||W0(r),Qt(n,r,a),i&&o===null&&s&4&&wc(r),aa(r,r.return);break;case 6:W0(r);break;case 26:c=r.stateNode,r.memoizedState!==null||c===null||Ge||Qc(zr(c.ownerDocument),r.type,c),Qt(n,r,a),i&&o===null&&s&4&&wc(r),aa(r,r.return);break;case 12:Qt(n,r,a);break;case 31:Qt(n,r,a),i&&s&4&&dh(n,r);break;case 13:Qt(n,r,a),i&&s&4&&uh(n,r);break;case 22:r.memoizedState===null&&Qt(n,r,a),aa(r,r.return);break;case 30:Qt(n,r,a),aa(r,r.return);break;case 7:aa(r,r.return);default:Qt(n,r,a)}t=t.sibling}}function Zd(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Vr(a))}function Qd(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Vr(e))}function Bt(e,t,a,o){var n=(a&335544064)===a;if(t.subtreeFlags&(n?10262:10256))for(t=t.child;t!==null;)hh(e,t,a,o),t=t.sibling;else n&&nh(t)}function hh(e,t,a,o){var n=(a&335544064)===a;n&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Dl(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:Bt(e,t,a,o),r&2048&&Gr(9,t);break;case 1:Bt(e,t,a,o);break;case 3:Bt(e,t,a,o),n&&Ec&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&Vr(r)));break;case 12:if(r&2048){Bt(e,t,a,o),r=t.stateNode;try{var s=t.memoizedProps,i=s.id,c=s.onPostCommit;typeof c=="function"&&c(i,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(d){ve(t,t.return,d)}}else Bt(e,t,a,o);break;case 31:Bt(e,t,a,o);break;case 13:Bt(e,t,a,o);break;case 23:break;case 22:s=t.stateNode,i=t.alternate,t.memoizedState!==null?(n&&i!==null&&i.memoizedState===null&&Dl(i),s._visibility&2?Bt(e,t,a,o):pr(e,t)):(n&&i!==null&&i.memoizedState!==null&&Dl(t),s._visibility&2?Bt(e,t,a,o):(s._visibility|=2,Xo(e,t,a,o,(t.subtreeFlags&10256)!==0||!1))),r&2048&&Zd(i,t);break;case 24:Bt(e,t,a,o),r&2048&&Qd(t.alternate,t);break;case 30:n&&(r=t.alternate,r!==null&&(ua(r.child,!0),ua(t.child,!0))),Bt(e,t,a,o);break;default:Bt(e,t,a,o)}}function Xo(e,t,a,o,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,s=t,i=a,c=o,d=s.flags;switch(s.tag){case 0:case 11:case 15:Xo(r,s,i,c,n),Gr(8,s);break;case 23:break;case 22:var g=s.stateNode;s.memoizedState!==null?g._visibility&2?Xo(r,s,i,c,n):pr(r,s):(g._visibility|=2,Xo(r,s,i,c,n)),n&&d&2048&&Zd(s.alternate,s);break;case 24:Xo(r,s,i,c,n),n&&d&2048&&Qd(s.alternate,s);break;default:Xo(r,s,i,c,n)}t=t.sibling}}function pr(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,o=t,n=o.flags;switch(o.tag){case 22:pr(a,o),n&2048&&Zd(o.alternate,o);break;case 24:pr(a,o),n&2048&&Qd(o.alternate,o);break;default:pr(a,o)}t=t.sibling}}var vo=8192;function po(e,t,a){if(e.subtreeFlags&vo)for(e=e.child;e!==null;)gh(e,t,a),e=e.sibling}function gh(e,t,a){switch(e.tag){case 26:po(e,t,a),e.flags&vo&&(e.memoizedState!==null?p1(a,Ft,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Sm(a,e)));break;case 5:po(e,t,a),e.flags&vo&&(e=e.stateNode,(t&335544128)===t&&Sm(a,e));break;case 3:case 4:var o=Ft;Ft=zr(e.stateNode.containerInfo),po(e,t,a),Ft=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=vo,vo=16777216,po(e,t,a),vo=o):po(e,t,a));break;case 30:if(e.flags&vo&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var n=e.stateNode;n.paired=null,jt===null&&(jt=new Map),jt.set(o,n)}po(e,t,a);break;default:po(e,t,a)}}function bh(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Jn(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var a=0;a<t.length;a++){var o=t[a];Ye=o,xh(o,e)}bh(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)vh(e),e=e.sibling}function vh(e){switch(e.tag){case 0:case 11:case 15:Jn(e),e.flags&2048&&lo(9,e,e.return);break;case 3:Jn(e);break;case 12:Jn(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Tl(e)):Jn(e);break;default:Jn(e)}}function Tl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var a=0;a<t.length;a++){var o=t[a];Ye=o,xh(o,e)}bh(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:lo(8,t,t.return),Tl(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Tl(t));break;default:Tl(t)}e=e.sibling}}function xh(e,t){for(;Ye!==null;){var a=Ye;switch(a.tag){case 0:case 11:case 15:lo(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Vr(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,Ye=o;else e:for(a=e;Ye!==null;){o=Ye;var n=o.sibling,r=o.return;if(ih(o),o===a){Ye=null;break e}if(n!==null){n.return=r,Ye=n;break e}Ye=r}}}var cx={getCacheForType:function(e){var t=Pe(Be),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return Pe(Be).controller.signal}},dx=typeof WeakMap=="function"?WeakMap:Map,me=0,ye=null,se=null,ie=0,ge=0,yt=null,Ia=!1,Ln=!1,Fd=!1,Aa=0,Te=0,so=0,So=0,ss=0,Ct=0,Nn=0,hr=null,mt=null,zc=!1,Hs=0,yh=0,is=1/0,cs=null,$a=null,Me=0,Jt=null,_o=null,ca=0,Dc=0,Tc=null,wh=null,bn=null,vn=null,xn=null,gr=0,Ol=null;function zt(){return me&2&&ie!==0?ie&-ie:K.T!==null?Jd():Cf()}function kh(){if(Ct===0)if(!(ie&536870912)||re){var e=ol;ol<<=1,!(ol&3932160)&&(ol=262144),Ct=e}else Ct=536870912;return e=et.current,e!==null&&(e.flags|=32),Ct}function Cn(e,t){if(t!=null){var a=e.stateNode,o=a.ref;o===null&&(o=a.ref=Ih(Na(e.memoizedProps,a))),vn===null&&(vn=[]),vn.push(t.bind(null,o))}}function ht(e,t,a){(e===ye&&(ge===2||ge===9)||e.cancelPendingCommit!==null)&&(Sn(e,0),Ga(e,ie,Ct,!1)),Ur(e,a),(!(me&2)||e!==ye)&&(e===ye&&(!(me&2)&&(So|=a),Te===4&&Ga(e,ie,Ct,!1)),fa(e))}function jh(e,t,a){if(me&6)throw Error(E(327));var o=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Hr(e,t),n=o?fx(e,t):Ni(e,t,!0),r=o;do{if(n===0){Ln&&!o&&Ga(e,t,0,!1);break}else{if(a=e.current.alternate,r&&!ux(a)){n=Ni(e,t,!1),r=!1;continue}if(n===2){if(r=t,e.errorRecoveryDisabledLanes&r)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var i=e;n=hr;var c=i.current.memoizedState.isDehydrated;if(c&&(Sn(i,s).flags|=256),s=Ni(i,s,!1),s!==2&&s!==6){if(Fd&&!c){i.errorRecoveryDisabledLanes|=r,So|=r,n=4;break e}r=mt,mt=n,r!==null&&(mt===null?mt=r:mt.push.apply(mt,r))}n=s}if(r=!1,n!==2)continue}}if(n===1){Sn(e,0),Ga(e,t,0,!0);break}e:{switch(o=e,r=n,r){case 0:case 1:throw Error(E(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Ga(o,t,Ct,!Ia);break e;case 2:mt=null;break;case 3:case 5:break;default:throw Error(E(329))}if((t&62914560)===t&&(n=Hs+300-Et(),10<n)){if(Ga(o,t,Ct,!Ia),js(o,0,!0)!==0)break e;ca=t,o.timeoutHandle=Kd(om.bind(null,o,a,mt,cs,zc,t,Ct,So,Nn,Ia,r,"Throttled",-0,0),n);break e}om(o,a,mt,cs,zc,t,Ct,So,Nn,Ia,r,null,-0,0)}}break}while(!0);fa(e)}function om(e,t,a,o,n,r,s,i,c,d,g,b,m,f){e.timeoutHandle=-1;var x=t.subtreeFlags,y=(r&335544064)===r;if(b=null,(y||x&8192||(x&16785408)===16785408)&&(b={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ra},jt=null,gh(t,r,b),y&&(x=b,y=e.containerInfo,y=(y.nodeType===9?y:y.ownerDocument).__reactViewTransition,y!=null&&(x.count++,x.waitingForViewTransition=!0,x=Dr.bind(x),y.finished.then(x,x))),x=(r&62914560)===r?Hs-Et():(r&4194048)===r?yh-Et():0,x=h1(b,x),x!==null)){ca=r,e.cancelPendingCommit=x(rm.bind(null,e,t,r,a,o,n,s,i,c,d,g,b,null,m,f)),Ga(e,r,s,!d);return}rm(e,t,r,a,o,n,s,i,c,d,g,b)}function ux(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var n=a[o],r=n.getSnapshot;n=n.value;try{if(!Dt(r(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ga(e,t,a,o){t=yf(e,t),t&=~ss,t&=~So,e.suspendedLanes|=t,e.pingedLanes&=~t,o&&(e.warmLanes|=t),o=e.expirationTimes;for(var n=t;0<n;){var r=31-Mt(n),s=1<<r;o[r]=-1,n&=~s}a!==0&&kf(e,a,t)}function Us(){return me&6?!0:(Yr(0),!1)}function Xd(){if(se!==null){if(ge===0)var e=se.return;else e=se,ya=qo=null,Dd(e),pn=null,Nr=0,e=se;for(;e!==null;)Kp(e.alternate,e),e=e.return;se=null}}function Sn(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,Bx(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ca=0,Xd(),ye=e,se=a=wa(e.current,null),ie=t,ge=0,yt=null,Ia=!1,Ln=Hr(e,t),Fd=!1,Nn=Ct=ss=So=so=Te=0,mt=hr=null,zc=!1,Aa=yf(e,t),As(),a}function Nh(e,t){oe=null,K.H=ts,t===Hn||t===Ds?(t=z0(),ge=3):t===jd?(t=z0(),ge=4):ge=t===Ld?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,yt=t,se===null&&(Te=1,as(e,qt(t,e.current)))}function Ch(){var e=et.current;return e===null?!0:(ie&4194048)===ie?tt===null:(ie&62914560)===ie||ie&536870912?e===tt:!1}function Sh(){var e=K.H;return K.H=ts,e===null?ts:e}function Eh(){var e=K.A;return K.A=cx,e}function ds(){Te=4,Ia||(ie&4194048)!==ie&&et.current!==null||(Ln=!0),!(so&134217727)&&!(So&134217727)||ye===null||Ga(ye,ie,Ct,!1)}function Ni(e,t,a){var o=me;me|=2;var n=Sh(),r=Eh();(ye!==e||ie!==t)&&(cs=null,Sn(e,t)),t=!1;var s=Te;e:do try{if(ge!==0&&se!==null){var i=se,c=yt;switch(ge){case 8:Xd(),s=6;break e;case 3:case 2:case 9:case 6:et.current===null&&(t=!0);var d=ge;if(ge=0,yt=null,cn(e,i,c,d),a&&Ln){s=0;break e}break;default:d=ge,ge=0,yt=null,cn(e,i,c,d)}}mx(),s=Te;break}catch(g){Nh(e,g)}while(!0);return t&&e.shellSuspendCounter++,ya=qo=null,me=o,K.H=n,K.A=r,se===null&&(ye=null,ie=0,As()),s}function mx(){for(;se!==null;)Ah(se)}function fx(e,t){var a=me;me|=2;var o=Sh(),n=Eh();ye!==e||ie!==t?(cs=null,is=Et()+500,Sn(e,t)):Ln=Hr(e,t);e:do try{if(ge!==0&&se!==null){t=se;var r=yt;t:switch(ge){case 1:ge=0,yt=null,cn(e,t,r,1);break;case 2:case 9:if(M0(r)){ge=0,yt=null,nm(t);break}t=function(){ge!==2&&ge!==9||ye!==e||(ge=7),fa(e)},r.then(t,t);break e;case 3:ge=7;break e;case 4:ge=5;break e;case 7:M0(r)?(ge=0,yt=null,nm(t)):(ge=0,yt=null,cn(e,t,r,7));break;case 5:var s=null;switch(se.tag){case 26:s=se.memoizedState;case 5:case 27:var i=se;if(s?$h(s):i.stateNode.complete){ge=0,yt=null;var c=i.sibling;if(c!==null)se=c;else{var d=i.return;d!==null?(se=d,Ls(d)):se=null}break t}}ge=0,yt=null,cn(e,t,r,5);break;case 6:ge=0,yt=null,cn(e,t,r,6);break;case 8:Xd(),Te=6;break e;default:throw Error(E(462))}}px();break}catch(g){Nh(e,g)}while(!0);return ya=qo=null,K.H=o,K.A=n,me=a,se!==null?0:(ye=null,ie=0,As(),Te)}function px(){for(;se!==null&&!Db();)Ah(se)}function Ah(e){var t=Pp(e.alternate,e,Aa);e.memoizedProps=e.pendingProps,t===null?Ls(e):se=t}function nm(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Q0(a,t,t.pendingProps,t.type,void 0,ie);break;case 11:t=Q0(a,t,t.pendingProps,t.type.render,t.ref,ie);break;case 5:Dd(t);var o=t;o===Qe&&(re?(Xl(o),o.tag===5&&o.stateNode!=null&&(je=o.stateNode)):(Xl(o),re=!0));default:Kp(a,t),t=se=$f(t,Aa),t=Pp(a,t,Aa)}e.memoizedProps=e.pendingProps,t===null?Ls(e):se=t}function cn(e,t,a,o){ya=qo=null,Dd(t),pn=null,Nr=0;var n=t.return;try{if(tx(e,n,t,a,ie)){Te=1,as(e,qt(a,e.current)),se=null;return}}catch(r){if(n!==null)throw se=n,r;Te=1,as(e,qt(a,e.current)),se=null;return}t.flags&32768?(re||o===1?e=!0:Ln||ie&536870912?e=!1:(Ia=e=!0,(o===2||o===9||o===3||o===6)&&(o=et.current,o!==null&&o.tag===13&&(o.flags|=16384))),Mh(t,e)):Ls(t)}function Ls(e){var t=e;do{if(t.flags&32768){Mh(t,Ia);return}e=t.return;var a=rx(t.alternate,t,Aa);if(a!==null){se=a;return}if(t=t.sibling,t!==null){se=t;return}se=t=e}while(t!==null);Te===0&&(Te=5)}function Mh(e,t){do{var a=lx(e.alternate,e);if(a!==null){a.flags&=32767,se=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){se=e;return}se=e=a}while(e!==null);Te=6,se=null}function rm(e,t,a,o,n,r,s,i,c,d,g,b){e.cancelPendingCommit=null;do qs();while(Me!==0);if(me&6)throw Error(E(327));if(t!==null){if(t===e.current)throw Error(E(177));e===ye&&(se=ye=null,ie=0),_o=t,Jt=e,ca=a,Tc=n,wh=o,hx(e,t,a,s,i,c,b)}}function hx(e,t,a,o,n,r,s){var i=t.lanes|t.childLanes;if(Dc=i,i|=bd,Vb(e,a,i,o,n,r),vn=null,(a&335544064)===a?(xn=Gv(e),o=10262):(xn=null,o=10256),t.subtreeFlags&o||t.flags&o?(e.callbackNode=null,e.callbackPriority=0,wx(Gl,function(){return Rc(),null})):(e.callbackNode=null,e.callbackPriority=0),rs=!1,o=(t.flags&13878)!==0,t.subtreeFlags&13878||o){o=K.T,K.T=null,n=fe.p,fe.p=2,r=me,me|=4;try{sx(e,t,a)}finally{me=r,fe.p=n,K.T=o}}Me=1,rs?bn=Vx(s,e.containerInfo,xn,Oc,_c,bx,Bc,Rc,gx):(Oc(),_c(),Bc())}function gx(e){if(Me!==0){var t=Jt.onRecoverableError;t(e,{componentStack:null})}}function bx(){Me===3&&(Me=0,ph(_o,Jt),Me=4)}function Oc(){if(Me===1){Me=0;var e=Jt,t=_o,a=ca,o=(t.flags&13878)!==0;if(t.subtreeFlags&13878||o){o=K.T,K.T=null;var n=fe.p;fe.p=2;var r=me;me|=4;try{ar=ls=!1,mh(t,e,a),a=qc;var s=Yf(e.containerInfo),i=a.focusedElem,c=a.selectionRange;if(s!==i&&i&&i.ownerDocument&&Gf(i.ownerDocument.documentElement,i)){if(c!==null&&gd(i)){var d=c.start,g=c.end;if(g===void 0&&(g=d),"selectionStart"in i)i.selectionStart=d,i.selectionEnd=Math.min(g,i.value.length);else{var b=i.ownerDocument||document,m=b&&b.defaultView||window;if(m.getSelection){var f=m.getSelection(),x=i.textContent.length,y=Math.min(c.start,x),M=c.end===void 0?y:Math.min(c.end,x);!f.extend&&y>M&&(s=M,M=y,y=s);var h=w0(i,y),p=w0(i,M);if(h&&p&&(f.rangeCount!==1||f.anchorNode!==h.node||f.anchorOffset!==h.offset||f.focusNode!==p.node||f.focusOffset!==p.offset)){var v=b.createRange();v.setStart(h.node,h.offset),f.removeAllRanges(),y>M?(f.addRange(v),f.extend(p.node,p.offset)):(v.setEnd(p.node,p.offset),f.addRange(v))}}}}for(b=[],f=i;f=f.parentNode;)f.nodeType===1&&b.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof i.focus=="function"&&i.focus(),i=0;i<b.length;i++){var w=b[i];w.element.scrollLeft=w.left,w.element.scrollTop=w.top}}Dn=!!Lc,qc=Lc=null}finally{me=r,fe.p=n,K.T=o}}e.current=t,Me=2}}function _c(){if(Me===2){Me=0;var e=Jt,t=_o,a=(t.flags&8772)!==0;if(t.subtreeFlags&8772||a){a=K.T,K.T=null;var o=fe.p;fe.p=2;var n=me;me|=4;try{lh(e,t.alternate,t)}finally{me=n,fe.p=o,K.T=a}}Me=3}}function Bc(){if(Me===4||Me===3){Me=0;var e=bn;bn=null,Tb();var t=Jt,a=_o,o=ca,n=wh,r=(o&335544064)===o?10262:10256;if(a.subtreeFlags&r||a.flags&r?Me=5:(Me=0,_o=Jt=null,zh(t,t.pendingLanes)),r=t.pendingLanes,r===0&&($a=null),dd(o),a=a.stateNode,At&&typeof At.onCommitFiberRoot=="function")try{At.onCommitFiberRoot(Rr,a,void 0,(a.current.flags&128)===128)}catch{}if(n!==null){a=K.T,r=fe.p,fe.p=2,K.T=null;try{for(var s=t.onRecoverableError,i=0;i<n.length;i++){var c=n[i];s(c.value,{componentStack:c.stack})}}finally{K.T=a,fe.p=r}}if(n=vn,s=xn,xn=null,n!==null&&(vn=null,s===null&&(s=[]),e!==null))for(c=0;c<n.length;c++)a=(0,n[c])(s),a!==void 0&&e.finished.finally(a);ca&3&&qs(),fa(t),r=t.pendingLanes,o&261930&&r&42?t===Ol?gr++:(gr=0,Ol=t):(gr=0,Ol=null),Yr(0)}}function zh(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Vr(t)))}function qs(){return bn!==null&&(bn.skipTransition(),bn=null),Oc(),_c(),Bc(),Rc()}function Rc(){if(Me!==5)return!1;var e=Jt,t=Dc;Dc=0;var a=dd(ca),o=K.T,n=fe.p;try{fe.p=32>a?32:a,K.T=null,a=Tc,Tc=null;var r=Jt,s=ca;if(Me=0,_o=Jt=null,ca=0,me&6)throw Error(E(331));var i=me;if(me|=4,vh(r.current),hh(r,r.current,s,a),me=i,Yr(0,!1),At&&typeof At.onPostCommitFiberRoot=="function")try{At.onPostCommitFiberRoot(Rr,r)}catch{}return!0}finally{fe.p=n,K.T=o,zh(e,t)}}function lm(e,t,a){t=qt(a,t),t=hc(e.stateNode,t,2),e=Ja(e,t,2),e!==null&&(Ur(e,2),fa(e))}function ve(e,t,a){if(e.tag===3)lm(e,e,a);else for(;t!==null;){if(t.tag===3){lm(t,e,a);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&($a===null||!$a.has(o))){e=qt(a,e),a=Zp(2),o=Ja(t,a,2),o!==null&&(Qp(a,o,t,e),Ur(o,2),fa(o));break}}t=t.return}}function Ci(e,t,a){var o=e.pingCache;if(o===null){o=e.pingCache=new dx;var n=new Set;o.set(t,n)}else n=o.get(t),n===void 0&&(n=new Set,o.set(t,n));n.has(a)||(Fd=!0,n.add(a),e=vx.bind(null,e,t,a),t.then(e,e))}function vx(e,t,a){var o=e.pingCache;o!==null&&o.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,ye===e&&(ie&a)===a&&(Te===4||Te===3&&(ie&62914560)===ie&&300>Et()-Hs?me&2?ss|=a:Sn(e,0):ss|=a,Nn===ie&&(Nn=0)),fa(e)}function Dh(e,t){t===0&&(t=wf()),e=Lo(e,t),e!==null&&(Ur(e,t),fa(e))}function xx(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Dh(e,a)}function yx(e,t){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(E(314))}o!==null&&o.delete(t),Dh(e,a)}function wx(e,t){return id(e,t)}var En=null,Jo=null,Hc=!1,us=!1,Si=!1,Ya=0;function fa(e){e!==Jo&&e.next===null&&(Jo===null?En=Jo=e:Jo=Jo.next=e),us=!0,Hc||(Hc=!0,jx())}function Yr(e,t){if(!Si&&us){Si=!0;do for(var a=!1,o=En;o!==null;){if(e!==0){var n=o.pendingLanes;if(n===0)var r=0;else{var s=o.suspendedLanes,i=o.pingedLanes;r=(1<<31-Mt(42|e)+1)-1,r&=n&~(s&~i),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(a=!0,sm(o,r))}else r=ie,r=js(o,o===ye?r:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),!(r&3)||Hr(o,r)||(a=!0,sm(o,r));o=o.next}while(a);Si=!1}}function kx(){Th()}function Th(){us=Hc=!1;var e=0;Ya!==0&&_x()&&(e=Ya);for(var t=Et(),a=null,o=En;o!==null;){var n=o.next,r=Oh(o,t);r===0?(o.next=null,a===null?En=n:a.next=n,n===null&&(Jo=a)):(a=o,(e!==0||r&3)&&(us=!0)),o=n}Me!==0&&Me!==5||Yr(e),Ya!==0&&(Ya=0)}function Oh(e,t){for(var a=e.suspendedLanes,o=e.pingedLanes,n=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var s=31-Mt(r),i=1<<s,c=n[s];c===-1?(!(i&a)||i&o)&&(n[s]=qb(i,t)):c<=t&&(e.expiredLanes|=i),r&=~i}if(t=ye,a=ie,a=js(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===t&&(ge===2||ge===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&oi(o),e.callbackNode=null,e.callbackPriority=0;if(!(a&3)||Hr(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(o!==null&&oi(o),dd(a)){case 2:case 8:a=vf;break;case 32:a=Gl;break;case 268435456:a=xf;break;default:a=Gl}return o=_h.bind(null,e),a=id(a,o),e.callbackPriority=t,e.callbackNode=a,t}return o!==null&&o!==null&&oi(o),e.callbackPriority=2,e.callbackNode=null,2}function _h(e,t){if(Me!==0&&Me!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(qs()&&e.callbackNode!==a)return null;var o=ie;return o=js(e,e===ye?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(jh(e,o,t),Oh(e,Et()),e.callbackNode!=null&&e.callbackNode===a?_h.bind(null,e):null)}function sm(e,t){if(qs())return null;jh(e,t,!0)}function jx(){Rx(function(){me&6?id(bf,kx):Th()})}function Jd(){if(Ya===0){var e=zo;e===0&&(e=al,al<<=1,!(al&261888)&&(al=256)),Ya=e}return Ya}function im(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:wl(e)}function Nx(e,t,a,o,n){if(t==="submit"&&a&&a.stateNode===n){var r=im((n[bt]||null).action),s=o.submitter;s&&(t=(t=s[bt]||null)?im(t.formAction):s.getAttribute("formAction"),t!==null&&(r=t,s=null));var i=new Cs("action","action",null,o,n);e.push({event:i,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ya!==0){var c=new FormData(n,s);fc(a,{pending:!0,data:c,method:n.method,action:r},null,c)}}else typeof r=="function"&&(i.preventDefault(),c=new FormData(n,s),fc(a,{pending:!0,data:c,method:n.method,action:r},r,c))},currentTarget:n}]})}}for(var Ei=0;Ei<ac.length;Ei++){var Ai=ac[Ei],Cx=Ai.toLowerCase(),Sx=Ai[0].toUpperCase()+Ai.slice(1);Kt(Cx,"on"+Sx)}Kt(Qf,"onAnimationEnd");Kt(Ff,"onAnimationIteration");Kt(Xf,"onAnimationStart");Kt("dblclick","onDoubleClick");Kt("focusin","onFocus");Kt("focusout","onBlur");Kt(Bv,"onTransitionRun");Kt(Rv,"onTransitionStart");Kt(Hv,"onTransitionCancel");Kt(Jf,"onTransitionEnd");wn("onMouseEnter",["mouseout","mouseover"]);wn("onMouseLeave",["mouseout","mouseover"]);wn("onPointerEnter",["pointerout","pointerover"]);wn("onPointerLeave",["pointerout","pointerover"]);Ho("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ho("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ho("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ho("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ho("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ho("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Er="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ex=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Er));function Bh(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],n=o.event;o=o.listeners;e:{var r=void 0;if(t)for(var s=o.length-1;0<=s;s--){var i=o[s],c=i.instance,d=i.currentTarget;if(i=i.listener,c!==r&&n.isPropagationStopped())break e;r=i,n.currentTarget=d;try{r(n)}catch(g){Zl(g)}n.currentTarget=null,r=c}else for(s=0;s<o.length;s++){if(i=o[s],c=i.instance,d=i.currentTarget,i=i.listener,c!==r&&n.isPropagationStopped())break e;r=i,n.currentTarget=d;try{r(n)}catch(g){Zl(g)}n.currentTarget=null,r=c}}}}function le(e,t){var a=t[o0];a===void 0&&(a=t[o0]=new Set);var o=e+"__bubble";a.has(o)||(Rh(t,e,2,!1),a.add(o))}function Mi(e,t,a){var o=0;t&&(o|=4),Rh(a,e,o,t)}var hl="_reactListening"+Math.random().toString(36).slice(2);function Pd(e){if(!e[hl]){e[hl]=!0,Ef.forEach(function(a){a!=="selectionchange"&&(Ex.has(a)||Mi(a,!1,e),Mi(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[hl]||(t[hl]=!0,Mi("selectionchange",!1,t))}}function Rh(e,t,a,o){switch(rg(t)){case 2:var n=x1;break;case 8:n=y1;break;default:n=ou}a=n.bind(null,t,a,e),n=void 0,!$i||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),o?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function zi(e,t,a,o,n){var r=o;if(!(t&1)&&!(t&2)&&o!==null)e:for(;;){if(o===null)return;var s=o.tag;if(s===3||s===4){var i=o.stateNode.containerInfo;if(i===n)break;if(s===4)for(s=o.return;s!==null;){var c=s.tag;if((c===3||c===4)&&s.stateNode.containerInfo===n)return;s=s.return}for(;i!==null;){if(s=xo(i),s===null)return;if(c=s.tag,c===5||c===6||c===26||c===27){o=r=s;continue e}i=i.parentNode}}o=o.return}Bf(function(){var d=r,g=md(a),b=[];e:{var m=Pf.get(e);if(m!==void 0){var f=Cs,x=e;switch(e){case"keypress":if(jl(a)===0)break e;case"keydown":case"keyup":f=uv;break;case"focusin":x="focus",f=ci;break;case"focusout":x="blur",f=ci;break;case"beforeblur":case"afterblur":f=ci;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=u0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=Wb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=gv;break;case Qf:case Ff:case Xf:f=av;break;case Jf:f=vv;break;case"scroll":case"scrollend":f=Kb;break;case"wheel":f=yv;break;case"copy":case"cut":case"paste":f=nv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=f0;break;case"submit":f=pv;break;case"toggle":case"beforetoggle":f=kv}var y=(t&4)!==0,M=!y&&(e==="scroll"||e==="scrollend"),h=y?m!==null?m+"Capture":null:m;y=[];for(var p=d,v;p!==null;){var w=p;if(v=w.stateNode,w=w.tag,w!==5&&w!==26&&w!==27||v===null||h===null||(w=xr(p,h),w!=null&&y.push(Ar(p,w,v))),M)break;p=p.return}0<y.length&&(m=new f(m,x,null,a,g),b.push({event:m,listeners:y}))}}if(!(t&7)){e:{if(f=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",f&&a!==Ki&&(x=a.relatedTarget||a.fromElement)&&(xo(x)||x[Bn]))break e;(m||f)&&(x=g.window===g?g:(f=g.ownerDocument)?f.defaultView||f.parentWindow:window,m?(f=a.relatedTarget||a.toElement,m=d,f=f?xo(f):null,f!==null&&(M=Br(f),y=f.tag,f!==M||y!==5&&y!==27&&y!==6)&&(f=null)):(m=null,f=d),m!==f&&(y=u0,w="onMouseLeave",h="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(y=f0,w="onPointerLeave",h="onPointerEnter",p="pointer"),M=m==null?x:er(m),v=f==null?x:er(f),x=new y(w,p+"leave",m,a,g),x.target=M,x.relatedTarget=v,w=null,xo(g)===d&&(y=new y(h,p+"enter",f,a,g),y.target=v,y.relatedTarget=M,w=y),M=w,y=m&&f?Li(m,f,Ax):null,m!==null&&cm(b,x,m,y,!1),f!==null&&M!==null&&cm(b,M,f,y,!0)))}e:{if(m=d?er(d):window,f=m.nodeName&&m.nodeName.toLowerCase(),f==="select"||f==="input"&&m.type==="file")var S=b0;else if(g0(m))if(Vf)S=Tv;else{S=zv;var R=Mv}else f=m.nodeName,!f||f.toLowerCase()!=="input"||m.type!=="checkbox"&&m.type!=="radio"?d&&ud(d.elementType)&&(S=b0):S=Dv;if(S&&(S=S(e,d))){qf(b,S,a,g);break e}R&&R(e,m,d)}switch(R=d?er(d):window,e){case"focusin":(g0(R)||R.contentEditable==="true")&&(an=R,ec=d,lr=null);break;case"focusout":lr=ec=an=null;break;case"mousedown":tc=!0;break;case"contextmenu":case"mouseup":case"dragend":tc=!1,k0(b,a,g);break;case"selectionchange":if(_v)break;case"keydown":case"keyup":k0(b,a,g)}var z;if(hd)e:{switch(e){case"compositionstart":var B="onCompositionStart";break e;case"compositionend":B="onCompositionEnd";break e;case"compositionupdate":B="onCompositionUpdate";break e}B=void 0}else tn?Uf(e,a)&&(B="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(B="onCompositionStart");B&&(Hf&&a.locale!=="ko"&&(tn||B!=="onCompositionStart"?B==="onCompositionEnd"&&tn&&(z=Rf()):(qa=g,fd="value"in qa?qa.value:qa.textContent,tn=!0)),R=ms(d,B),0<R.length&&(B=new m0(B,e,null,a,g),b.push({event:B,listeners:R}),z?B.data=z:(z=Lf(a),z!==null&&(B.data=z)))),(z=Nv?Cv(e,a):Sv(e,a))&&(B=ms(d,"onBeforeInput"),0<B.length&&(R=new m0("onBeforeInput","beforeinput",null,a,g),b.push({event:R,listeners:B}),R.data=z)),Nx(b,e,d,a,g)}Bh(b,t)})}function Ar(e,t,a){return{instance:e,listener:t,currentTarget:a}}function ms(e,t){for(var a=t+"Capture",o=[];e!==null;){var n=e,r=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||r===null||(n=xr(e,a),n!=null&&o.unshift(Ar(e,n,r)),n=xr(e,t),n!=null&&o.push(Ar(e,n,r))),e.tag===3)return o;e=e.return}return[]}function Ax(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function cm(e,t,a,o,n){for(var r=t._reactName,s=[];a!==null&&a!==o;){var i=a,c=i.alternate,d=i.stateNode;if(i=i.tag,c!==null&&c===o)break;i!==5&&i!==26&&i!==27||d===null||(c=d,n?(d=xr(a,r),d!=null&&s.unshift(Ar(a,d,c))):n||(d=xr(a,r),d!=null&&s.push(Ar(a,d,c)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var Mx=/\r\n?/g,zx=/\u0000|\uFFFD/g;function dm(e){return(typeof e=="string"?e:""+e).replace(Mx,`
`).replace(zx,"")}function Hh(e,t){return t=dm(t),dm(e)===t}function be(e,t,a,o,n,r){switch(a){case"children":if(typeof o=="string")t==="body"||t==="textarea"&&o===""||kn(e,o);else if(typeof o=="number"||typeof o=="bigint")t!=="body"&&kn(e,""+o);else return;break;case"className":rl(e,"class",o);break;case"tabIndex":rl(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":rl(e,a,o);break;case"style":_f(e,o,r);return;case"data":if(t!=="object"){rl(e,"data",o);break}case"src":case"href":if(o===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=wl(o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(a==="formAction"?(t!=="input"&&be(e,t,"name",n.name,n,null),be(e,t,"formEncType",n.formEncType,n,null),be(e,t,"formMethod",n.formMethod,n,null),be(e,t,"formTarget",n.formTarget,n,null)):(be(e,t,"encType",n.encType,n,null),be(e,t,"method",n.method,n,null),be(e,t,"target",n.target,n,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=wl(o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=ra);return;case"onScroll":o!=null&&le("scroll",e);return;case"onScrollEnd":o!=null&&le("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(E(61));if(a=o.__html,a!=null){if(n.children!=null)throw Error(E(60));(r!=null?r.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=wl(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":le("beforetoggle",e),le("toggle",e),yl(e,"popover",o);break;case"xlinkActuate":ba(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":ba(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":ba(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":ba(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":ba(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":ba(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":ba(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":ba(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":ba(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":yl(e,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Jb.get(a)||a,yl(e,a,o);else return}de=!0}function Uc(e,t,a,o,n,r){switch(a){case"style":_f(e,o,r);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(E(61));if(a=o.__html,a!=null){if(n.children!=null)throw Error(E(60));(r!=null?r.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof o=="string")kn(e,o);else if(typeof o=="number"||typeof o=="bigint")kn(e,""+o);else return;break;case"onScroll":o!=null&&le("scroll",e);return;case"onScrollEnd":o!=null&&le("scrollend",e);return;case"onClick":o!=null&&(e.onclick=ra);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Af.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),r=a.slice(2,n?a.length-7:void 0),t=e[bt]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(r,t,n),typeof o=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(r,o,n);break e}de=!0,a in e?e[a]=o:o===!0?e.setAttribute(a,""):yl(e,a,o)}return}de=!0}function We(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":le("error",e),le("load",e);var o=!1,n=!1,r;for(r in a)if(a.hasOwnProperty(r)){var s=a[r];if(s!=null)switch(r){case"src":o=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(E(137,t));default:be(e,t,r,s,a,null)}}n&&be(e,t,"srcSet",a.srcSet,a,null),o&&be(e,t,"src",a.src,a,null);return;case"input":le("invalid",e);var i=r=s=n=null,c=null,d=null;for(o in a)if(a.hasOwnProperty(o)){var g=a[o];if(g!=null)switch(o){case"name":n=g;break;case"type":s=g;break;case"checked":c=g;break;case"defaultChecked":d=g;break;case"value":r=g;break;case"defaultValue":i=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(E(137,t));break;default:be(e,t,o,g,a,null)}}Df(e,r,i,c,d,s,n,!1);return;case"select":le("invalid",e),o=s=r=null;for(n in a)if(a.hasOwnProperty(n)&&(i=a[n],i!=null))switch(n){case"value":r=i;break;case"defaultValue":s=i;break;case"multiple":o=i;default:be(e,t,n,i,a,null)}t=r,a=s,e.multiple=!!o,t!=null?un(e,!!o,t,!1):a!=null&&un(e,!!o,a,!0);return;case"textarea":le("invalid",e),r=n=o=null;for(s in a)if(a.hasOwnProperty(s)&&(i=a[s],i!=null))switch(s){case"value":o=i;break;case"defaultValue":n=i;break;case"children":r=i;break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(E(91));break;default:be(e,t,s,i,a,null)}Of(e,o,n,r);return;case"option":for(c in a)if(a.hasOwnProperty(c)&&(o=a[c],o!=null))switch(c){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:be(e,t,c,o,a,null)}return;case"dialog":le("beforetoggle",e),le("toggle",e),le("cancel",e),le("close",e);break;case"iframe":case"object":le("load",e);break;case"video":case"audio":for(o=0;o<Er.length;o++)le(Er[o],e);break;case"image":le("error",e),le("load",e);break;case"details":le("toggle",e);break;case"embed":case"source":case"link":le("error",e),le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(d in a)if(a.hasOwnProperty(d)&&(o=a[d],o!=null))switch(d){case"children":case"dangerouslySetInnerHTML":throw Error(E(137,t));default:be(e,t,d,o,a,null)}return;default:if(ud(t)){for(g in a)a.hasOwnProperty(g)&&(o=a[g],o!==void 0&&Uc(e,t,g,o,a,void 0));return}}for(i in a)a.hasOwnProperty(i)&&(o=a[i],o!=null&&be(e,t,i,o,a,null))}var Dx={};function Tx(e,t,a,o){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,r=null,s=null,i=null,c=null,d=null,g=null;for(f in a){var b=a[f];if(a.hasOwnProperty(f)&&b!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":c=b;default:o.hasOwnProperty(f)||be(e,t,f,null,o,b)}}for(var m in o){var f=o[m];if(b=a[m],o.hasOwnProperty(m)&&(f!=null||b!=null))switch(m){case"type":f!==b&&(de=!0),r=f;break;case"name":f!==b&&(de=!0),n=f;break;case"checked":f!==b&&(de=!0),d=f;break;case"defaultChecked":f!==b&&(de=!0),g=f;break;case"value":f!==b&&(de=!0),s=f;break;case"defaultValue":f!==b&&(de=!0),i=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(E(137,t));break;default:f!==b&&be(e,t,m,f,o,b)}}Pi(e,s,i,c,d,g,r,n);return;case"select":f=s=i=m=null;for(r in a)if(c=a[r],a.hasOwnProperty(r)&&c!=null)switch(r){case"value":break;case"multiple":f=c;default:o.hasOwnProperty(r)||be(e,t,r,null,o,c)}for(n in o)if(r=o[n],c=a[n],o.hasOwnProperty(n)&&(r!=null||c!=null))switch(n){case"value":r!==c&&(de=!0),m=r;break;case"defaultValue":r!==c&&(de=!0),i=r;break;case"multiple":r!==c&&(de=!0),s=r;default:r!==c&&be(e,t,n,r,o,c)}t=i,a=s,o=f,m!=null?un(e,!!a,m,!1):!!o!=!!a&&(t!=null?un(e,!!a,t,!0):un(e,!!a,a?[]:"",!1));return;case"textarea":f=m=null;for(i in a)if(n=a[i],a.hasOwnProperty(i)&&n!=null&&!o.hasOwnProperty(i))switch(i){case"value":break;case"children":break;default:be(e,t,i,null,o,n)}for(s in o)if(n=o[s],r=a[s],o.hasOwnProperty(s)&&(n!=null||r!=null))switch(s){case"value":n!==r&&(de=!0),m=n;break;case"defaultValue":n!==r&&(de=!0),f=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(E(91));break;default:n!==r&&be(e,t,s,n,o,r)}Tf(e,m,f);return;case"option":for(var x in a)if(m=a[x],a.hasOwnProperty(x)&&m!=null&&!o.hasOwnProperty(x))switch(x){case"selected":e.selected=!1;break;default:be(e,t,x,null,o,m)}for(c in o)if(m=o[c],f=a[c],o.hasOwnProperty(c)&&m!==f&&(m!=null||f!=null))switch(c){case"selected":m!==f&&(de=!0),e.selected=m&&typeof m!="function"&&typeof m!="symbol";break;default:be(e,t,c,m,o,f)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in a)m=a[y],a.hasOwnProperty(y)&&m!=null&&!o.hasOwnProperty(y)&&be(e,t,y,null,o,m);for(d in o)if(m=o[d],f=a[d],o.hasOwnProperty(d)&&m!==f&&(m!=null||f!=null))switch(d){case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(E(137,t));break;default:be(e,t,d,m,o,f)}return;default:if(ud(t)){for(var M in a)m=a[M],a.hasOwnProperty(M)&&m!==void 0&&!o.hasOwnProperty(M)&&Uc(e,t,M,void 0,o,m);for(g in o)m=o[g],f=a[g],!o.hasOwnProperty(g)||m===f||m===void 0&&f===void 0||Uc(e,t,g,m,o,f);return}}for(var h in a)m=a[h],a.hasOwnProperty(h)&&m!=null&&!o.hasOwnProperty(h)&&be(e,t,h,null,o,m);for(b in o)m=o[b],f=a[b],!o.hasOwnProperty(b)||m===f||m==null&&f==null||be(e,t,b,m,o,f)}function um(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Ox(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var n=a[o],r=n.transferSize,s=n.initiatorType,i=n.duration;if(r&&i&&um(s)){for(s=0,i=n.responseEnd,o+=1;o<a.length;o++){var c=a[o],d=c.startTime;if(d>i)break;var g=c.transferSize,b=c.initiatorType;g&&um(b)&&(c=c.responseEnd,s+=g*(c<i?1:(i-d)/(c-d)))}if(--o,t+=8*(r+s)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Lc=null,qc=null;function Mr(e){return e.nodeType===9?e:e.ownerDocument}function mm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Uh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Lh(e,t,a,o){return a=Mr(a).createElement(e),a[Je]=o,a[bt]=t,We(a,e,t),Ze(a),a}function Vc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Di=null;function _x(){var e=window.event;return e&&e.type==="popstate"?e===Di?!1:(Di=e,!0):(Di=null,!1)}var Kd=typeof setTimeout=="function"?setTimeout:void 0,Bx=typeof clearTimeout=="function"?clearTimeout:void 0,fm=typeof Promise=="function"?Promise:void 0,pm=typeof requestAnimationFrame=="function"?requestAnimationFrame:Kd,Rx=typeof queueMicrotask=="function"?queueMicrotask:typeof fm<"u"?function(e){return fm.resolve(null).then(e).catch(Hx)}:Kd;function Hx(e){setTimeout(function(){throw e})}function uo(e){return e==="head"}function hm(e,t){var a=t,o=0;do{var n=a.nextSibling;if(e.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(n),Tn(t);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Oi(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Oi(a);for(var r=a.firstChild;r;){var s=r.nextSibling,i=r.nodeName;r[Lr]||i==="SCRIPT"||i==="STYLE"||i==="LINK"&&r.rel.toLowerCase()==="stylesheet"||a.removeChild(r),r=s}}else a==="body"&&Oi(e.ownerDocument.body);a=n}while(a);Tn(t)}function gm(e,t){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function qh(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var o=1;else for(var n=o=0;n<t.length;n++){var r=t[n];0<r.width&&0<r.height&&o++}o===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Vh(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Ux(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Ic(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return Ux(t,a,e)}function Lx(e){return e.documentElement.clientHeight}function qx(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Vx(e,t,a,o,n,r,s,i,c){var d=t.nodeType===9?t:t.ownerDocument;try{var g=d.startViewTransition({update:function(){var m=d.defaultView,f=m.navigation&&m.navigation.transition,x=d.fonts.status;o();var y=[];if(x==="loaded"&&(Lx(d),d.fonts.status==="loading"&&y.push(d.fonts.ready)),x=y.length,e!==null)for(var M=e.suspenseyImages,h=0,p=0;p<M.length;p++){var v=M[p];if(!v.complete){var w=v.getBoundingClientRect();if(0<w.bottom&&0<w.right&&w.top<m.innerHeight&&w.left<m.innerWidth){if(h+=Wh(v),h>Rl){y.length=x;break}v=new Promise(qx.bind(v)),y.push(v)}}}if(0<y.length)return m=Promise.race([Promise.all(y),new Promise(function(S){return setTimeout(S,500)})]).then(n,n),(f?Promise.allSettled([f.finished,m]):m).then(r,r);if(n(),f)return f.finished.then(r,r);r()},types:a});d.__reactViewTransition=g;var b=[];return g.ready.then(function(){for(var m=d.documentElement.getAnimations({subtree:!0}),f=0;f<m.length;f++){var x=m[f],y=x.effect,M=y.pseudoElement;if(M!=null&&M.startsWith("::view-transition")){b.push(x),x=y.getKeyframes();for(var h=M=void 0,p=!0,v=0;v<x.length;v++){var w=x[v],S=w.width;if(M===void 0)M=S;else if(M!==S){p=!1;break}if(S=w.height,h===void 0)h=S;else if(h!==S){p=!1;break}delete w.width,delete w.height,w.transform==="none"&&delete w.transform}p&&M!==void 0&&h!==void 0&&(y.setKeyframes(x),p=getComputedStyle(y.target,y.pseudoElement),p.width!==M||p.height!==h)&&(p=x[0],p.width=M,p.height=h,p=x[x.length-1],p.width=M,p.height=h,y.setKeyframes(x))}}s()},function(m){d.__reactViewTransition===g&&(d.__reactViewTransition=null);try{if(typeof m=="object"&&m!==null)switch(m.name){case"InvalidStateError":(m.message==="View transition was skipped because document visibility state is hidden."||m.message==="Skipping view transition because document visibility state has become hidden."||m.message==="Skipping view transition because viewport size changed."||m.message==="Transition was aborted because of invalid state")&&(m=null)}m!==null&&c(m)}finally{o(),n(),s()}}),g.finished.finally(function(){for(var m=0;m<b.length;m++)b[m].cancel();d.__reactViewTransition===g&&(d.__reactViewTransition=null),i()}),g}catch{return o(),n(),s(),null}}function yo(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}yo.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:we({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};yo.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),o=[],n=0;n<a.length;n++){var r=a[n].effect;r!==null&&r.target===e&&r.pseudoElement===t&&o.push(a[n])}return o};yo.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Ih(e){return{name:e,group:new yo("group",e),imagePair:new yo("image-pair",e),old:new yo("old",e),new:new yo("new",e)}}function Ot(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ot.prototype.addEventListener=function(e,t,a){var o=null,n=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(Gh(r,e,t,a)===-1){var s=this,i=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(i=function(c){s.removeEventListener(e,t,a),typeof t=="function"?t.call(this,c):t.handleEvent(c)}),o!==null&&(n=s.removeEventListener.bind(s,e,t,a),o.addEventListener("abort",n,{once:!0}),n=o.removeEventListener.bind(o,"abort",n)),o=An(a),r.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:i,cleanup:n}),gt(this._fragmentFiber.child,!1,Ix,e,i,o)}this._eventListeners=r}};function Ix(e,t,a,o){return qe(e).addEventListener(t,a,o),!1}Ot.prototype.removeEventListener=function(e,t,a){var o=this._eventListeners;if(o!==null&&(t=Gh(o,e,t,a),t!==-1)){var n=o[t];a=n.attachedListener;var r=n.cleanup;n=An(n.optionsOrUseCapture),gt(this._fragmentFiber.child,!1,Gx,e,a,n),o.splice(t,1),r!==null&&r()}};function Gx(e,t,a,o){return qe(e).removeEventListener(t,a,o),!1}function An(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function bm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Gh(e,t,a,o){if(e.length===0)return-1;o=bm(o);for(var n=0;n<e.length;n++){var r=e[n];if(r.type===t&&r.listener===a&&bm(r.optionsOrUseCapture)===o)return n}return-1}Ot.prototype.dispatchEvent=function(e){var t=Ro(this._fragmentFiber);if(t===null)return!0;t=qe(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var o=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var n=0;n<a.length;n++){var r=a[n];o.addEventListener(r.type,r.attachedListener,An(r.optionsOrUseCapture))}if(t.appendChild(o),e=o.dispatchEvent(e),a)for(n=0;n<a.length;n++)r=a[n],o.removeEventListener(r.type,r.attachedListener,An(r.optionsOrUseCapture));return t.removeChild(o),e}return t.dispatchEvent(e)};Ot.prototype.focus=function(e){gt(this._fragmentFiber.child,!0,Yh,e,void 0,void 0)};function Yh(e,t){return e.tag===6?!1:(e=qe(e),t1(e,t))}Ot.prototype.focusLast=function(e){var t=[];gt(this._fragmentFiber.child,!0,$d,t,void 0,void 0);for(var a=t.length-1;0<=a&&!Yh(t[a],e);a--);};function $d(e,t){return t.push(e),!1}Ot.prototype.blur=function(){var e=Ro(this._fragmentFiber);e!==null&&(e=qe(e),e=Mr(e).activeElement,e!==null&&gt(this._fragmentFiber.child,!1,Yx,e,void 0,void 0))};function Yx(e,t){return e.tag===6?!1:(e=qe(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Ot.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),gt(this._fragmentFiber.child,!1,Zx,e,void 0,void 0)};function Zx(e,t){return e.tag===6||(e=qe(e),t.observe(e)),!1}Ot.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),gt(this._fragmentFiber.child,!1,Qx,e,void 0,void 0);for(var a=t=0;a<Xt.length;a++){var o=Xt[a];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):Xt[t++]=o}Xt.length=t}};function Qx(e,t){return e.tag===6||(e=qe(e),t.unobserve(e)),!1}var Xt=[],Ti=!1;function Fx(e,t,a){Xt.push({fragmentInstance:e,observer:t,instance:a}),Ti||(Ti=!0,a1(function(){Ti=!1;var o=Xt;Xt=[];for(var n=0;n<o.length;n++){var r=o[n];r.observer.unobserve(r.instance)}}))}Ot.prototype.getClientRects=function(){var e=[];return gt(this._fragmentFiber.child,!1,Xx,e,void 0,void 0),e};function Xx(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=qe(e),t.push.apply(t,e.getClientRects());return!1}Ot.prototype.getRootNode=function(e){var t=Ro(this._fragmentFiber);return t===null?this:qe(t).getRootNode(e)};Ot.prototype.compareDocumentPosition=function(e){var t=Ro(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];gt(this._fragmentFiber.child,!1,$d,a,void 0,void 0);var o=qe(t);if(a.length===0){if(a=o,Ku(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var n=o=a.compareDocumentPosition(e);return a===e?n=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=ff(t)[1],a===null?n=Node.DOCUMENT_POSITION_PRECEDING:(e=qe(a).compareDocumentPosition(e),n=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=qe(a[0]),n=qe(a[a.length-1]);var r=Ku(this._fragmentFiber)?t.parentElement:o;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=t.compareDocumentPosition(e),i=n.compareDocumentPosition(e),c=s&Node.DOCUMENT_POSITION_CONTAINED_BY||i&Node.DOCUMENT_POSITION_CONTAINED_BY;return i=o&&r&&s&Node.DOCUMENT_POSITION_FOLLOWING&&i&Node.DOCUMENT_POSITION_PRECEDING,t=o&&t===e||r&&n===e||c||i?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&t===e||!r&&n===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Jx(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Jx(e,t,a,o,n){var r=xo(n);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){a=!0;break e}r=r.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=n.ownerDocument,n===r||n===r.documentElement||n===r.body;e:{for(r=t,t=Ro(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===a)&&(t=Li(a,r,$u),t===null?t=!1:(gt(t,!0,jb,r,a),r=Ko,Ko=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===o)&&(t=Li(o,r,$u),t===null?t=!1:(gt(t,!0,Nb,r,o),r=Ko,Ui=Ko=null,t=r!==null)),t):!1}function vm(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ot.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(E(566));var t=[];gt(this._fragmentFiber.child,!1,$d,t,void 0,void 0);var a=e!==!1;if(t.length===0){var o=ff(this._fragmentFiber);if(o=a?o[1]||o[0]||Ro(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=qe(o),vm(e,a);return}if(o=qe(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=a?t.length-1:0;o!==(a?-1:t.length);){var n=t[o];n.tag===6?(n=qe(n),vm(n,a)):qe(n).scrollIntoView(e),o+=a?-1:1}};function Px(e,t){return e=qe(e),Zh(e,t),!1}function Zh(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Qh(e,t){var a=t._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var n=a[o];e.addEventListener(n.type,n.attachedListener,An(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(r){for(var s=0,i=0;i<Xt.length;i++){var c=Xt[i];(c.fragmentInstance!==t||c.observer!==r||c.instance!==e)&&(Xt[s++]=c)}Xt.length=s,r.observe(e)}),Zh(e,t))}function Kx(e,t){var a=t._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var n=a[o];e.removeEventListener(n.type,n.attachedListener,An(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(r){typeof r.rootMargin=="string"?Fx(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Gc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Gc(a),Ns(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function $x(e,t,a,o){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[Lr])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=It(e.nextSibling),e===null)break}return null}function Wx(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=It(e.nextSibling),e===null))return null;return e}function Fh(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=It(e.nextSibling),e===null))return null;return e}function Yc(e){return e.data==="$?"||e.data==="$~"}function Wd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function e1(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var o=function(){t(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function It(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Zc=null;function xm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return It(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function ym(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function t1(e,t){function a(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return o}function a1(e){pm(function(){pm(function(t){return e(t)})})}function Xh(e,t,a){switch(t=Mr(a),e){case"html":if(e=t.documentElement,!e)throw Error(E(452));return e;case"head":if(e=t.head,!e)throw Error(E(453));return e;case"body":if(e=t.body,!e)throw Error(E(454));return e;default:throw Error(E(451))}}function Jh(e,t,a){for(var o in a){var n=a[o];a.hasOwnProperty(o)&&n!=null&&be(e,t,o,null,Dx,n)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ra&&(e.onclick=null),Ns(e)}function Oi(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ns(e)}var Gt=new Map,wm=new Set;function zr(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Da=fe.d;fe.d={f:o1,r:n1,D:r1,C:l1,L:s1,m:i1,X:d1,S:c1,M:u1};function o1(){var e=Da.f(),t=Us();return e||t}function n1(e){var t=Rn(e);t!==null&&t.tag===5&&t.type==="form"?_p(t):Da.r(e)}var qn=typeof document>"u"?null:document;function Ph(e,t,a){var o=qn;if(o&&typeof t=="string"&&t){var n=Lt(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),wm.has(n)||(wm.add(n),e={rel:e,crossOrigin:a,href:t},o.querySelector(n)===null&&(t=o.createElement("link"),We(t,"link",e),Ze(t),o.head.appendChild(t)))}}function r1(e){Da.D(e),Ph("dns-prefetch",e,null)}function l1(e,t){Da.C(e,t),Ph("preconnect",e,t)}function s1(e,t,a){Da.L(e,t,a);var o=qn;if(o&&e&&t){var n='link[rel="preload"][as="'+Lt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+Lt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+Lt(a.imageSizes)+'"]')):n+='[href="'+Lt(e)+'"]';var r=n;switch(t){case"style":r=Mn(e);break;case"script":r=Vn(e)}if(!(Gt.has(r)||(e=we({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Gt.set(r,e),o.querySelector(n)!==null||t==="style"&&o.querySelector(Zr(r))||t==="script"&&o.querySelector(Qr(r))))){var s=o.createElement("link");We(s,"link",e),t==="style"&&(s[Yl]=!0,s.onload=s.onerror=function(){Sf(s)}),Ze(s),o.head.appendChild(s)}}}function i1(e,t){Da.m(e,t);var a=qn;if(a&&e){var o=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+Lt(o)+'"][href="'+Lt(e)+'"]',r=n;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Vn(e)}if(!Gt.has(r)&&(e=we({rel:"modulepreload",href:e},t),Gt.set(r,e),a.querySelector(n)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Qr(r)))return}o=a.createElement("link"),We(o,"link",e),Ze(o),a.head.appendChild(o)}}}function c1(e,t,a){Da.S(e,t,a);var o=qn;if(o&&e){var n=dn(o).hoistableStyles,r=Mn(e);t=t||"default";var s=n.get(r);if(!s){var i={loading:0,preload:null};if(s=o.querySelector(Zr(r)))i.loading=5;else{e=we({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Gt.get(r))&&eu(e,a);var c=s=o.createElement("link");Ze(c),We(c,"link",e),c._p=new Promise(function(d,g){c.onload=d,c.onerror=g}),c.addEventListener("load",function(){i.loading|=1}),c.addEventListener("error",function(){i.loading|=2}),i.loading|=4,_l(s,t,o)}s={type:"stylesheet",instance:s,count:1,state:i},n.set(r,s)}}}function d1(e,t){Da.X(e,t);var a=qn;if(a&&e){var o=dn(a).hoistableScripts,n=Vn(e),r=o.get(n);r||(r=a.querySelector(Qr(n)),r||(e=we({src:e,async:!0},t),(t=Gt.get(n))&&tu(e,t),r=a.createElement("script"),Ze(r),We(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},o.set(n,r))}}function u1(e,t){Da.M(e,t);var a=qn;if(a&&e){var o=dn(a).hoistableScripts,n=Vn(e),r=o.get(n);r||(r=a.querySelector(Qr(n)),r||(e=we({src:e,async:!0,type:"module"},t),(t=Gt.get(n))&&tu(e,t),r=a.createElement("script"),Ze(r),We(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},o.set(n,r))}}function km(e,t,a,o){var n=(n=Qa.current)?zr(n):null;if(!n)throw Error(E(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Mn(a.href),t=dn(n).hoistableStyles,o=t.get(a),o||(o={type:"style",instance:null,count:0,state:null},t.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Mn(a.href);var r=dn(n).hoistableStyles,s=r.get(e);if(s||(n=n.ownerDocument||n,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,s),(r=n.querySelector(Zr(e)))?r._p||(s.instance=r,s.state.loading=5):(r=Gt.get(e),r||(r={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Gt.set(e,r)),m1(n,e,r,s.state))),t&&o===null)throw Error(E(528,""));return s}if(t&&o!==null)throw Error(E(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=Vn(a),t=dn(n).hoistableScripts,o=t.get(a),o||(o={type:"script",instance:null,count:0,state:null},t.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(E(444,e))}}function Mn(e){return'href="'+Lt(e)+'"'}function Zr(e){return'link[rel="stylesheet"]['+e+"]"}function Kh(e){return we({},e,{"data-precedence":e.precedence,precedence:null})}function m1(e,t,a,o){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Yl]!==!0){o.loading=1;return}}else t=e.createElement("link"),t[Yl]=!0,t.onload=t.onerror=Sf.bind(null,t),We(t,"link",a),Ze(t),e.head.appendChild(t);o.preload=t,t.addEventListener("load",function(){return o.loading|=1}),t.addEventListener("error",function(){return o.loading|=2})}function Vn(e){return'[src="'+Lt(e)+'"]'}function Qr(e){return"script[async]"+e}function jm(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var o=e.querySelector('style[data-href~="'+Lt(a.href)+'"]');if(o)return t.instance=o,Ze(o),o;var n=we({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),Ze(o),We(o,"style",n),_l(o,a.precedence,e),t.instance=o;case"stylesheet":n=Mn(a.href);var r=e.querySelector(Zr(n));if(r)return t.state.loading|=4,t.instance=r,Ze(r),r;o=Kh(a),(n=Gt.get(n))&&eu(o,n),r=(e.ownerDocument||e).createElement("link"),Ze(r);var s=r;return s._p=new Promise(function(i,c){s.onload=i,s.onerror=c}),We(r,"link",o),t.state.loading|=4,_l(r,a.precedence,e),t.instance=r;case"script":return r=Vn(a.src),(n=e.querySelector(Qr(r)))?(t.instance=n,Ze(n),n):(o=a,(n=Gt.get(r))&&(o=we({},a),tu(o,n)),e=e.ownerDocument||e,n=e.createElement("script"),Ze(n),We(n,"link",o),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(E(443,t.type))}else t.type==="stylesheet"&&!(t.state.loading&4)&&(o=t.instance,t.state.loading|=4,_l(o,a.precedence,e));return t.instance}function _l(e,t,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=o.length?o[o.length-1]:null,r=n,s=0;s<o.length;s++){var i=o[s];if(i.dataset.precedence===t)r=i;else if(r!==n)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function eu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function tu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Bl=null;function Nm(e,t,a){if(Bl===null){var o=new Map,n=Bl=new Map;n.set(a,o)}else n=Bl,o=n.get(a),o||(o=new Map,n.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var r=a[n];if(!(r[Lr]||r[Je]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var s=r.getAttribute(t)||"";s=e+s;var i=o.get(s);i?i.push(r):o.set(s,[r])}}return o}function Qc(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function f1(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Cm(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function $h(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function Wh(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Sm(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Wh(t),e.suspenseyImages.push(t)),e=g1.bind(e),t.decode().then(e,e))}function p1(e,t,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&!(a.state.loading&4)){if(a.instance===null){var n=Mn(o.href),r=t.querySelector(Zr(n));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Dr.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=r,Ze(r);return}r=t.ownerDocument||t,o=Kh(o),(n=Gt.get(n))&&eu(o,n),r=r.createElement("link"),Ze(r);var s=r;s._p=new Promise(function(i,c){s.onload=i,s.onerror=c}),We(r,"link",o),a.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&!(a.state.loading&3)&&(e.count++,a=Dr.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var Rl=0;function h1(e,t){return e.stylesheets&&e.count===0&&Hl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&Hl(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&Rl===0&&(Rl=62500*Ox());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Hl(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Rl?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(n)}}:null}function eg(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Hl(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Dr(){this.count--,eg(this)}function g1(){this.imgCount--,eg(this)}var fs=null;function Hl(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,fs=new Map,t.forEach(b1,e),fs=null,Dr.call(e))}function b1(e,t){if(!(t.state.loading&4)){var a=fs.get(e);if(a)var o=a.get(null);else{a=new Map,fs.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<n.length;r++){var s=n[r];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),o=s)}o&&a.set(null,o)}n=t.instance,s=n.getAttribute("data-precedence"),r=a.get(s)||o,r===o&&a.set(null,n),a.set(s,n),this.count++,o=Dr.bind(this),n.addEventListener("load",o),n.addEventListener("error",o),r?r.parentNode.insertBefore(n,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var zn={$$typeof:na,Provider:null,Consumer:null,_currentValue:ko,_currentValue2:ko,_threadCount:0};function v1(e,t,a,o,n,r,s,i,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ni(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ni(0),this.hiddenUpdates=ni(null),this.identifierPrefix=o,this.onUncaughtError=n,this.onCaughtError=r,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function tg(e,t,a,o,n,r,s,i,c,d,g,b){return e=new v1(e,t,a,s,c,d,g,b,i),t=1,r===!0&&(t|=24),r=pt(3,null,null,t),e.current=r,r.stateNode=e,t=wd(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:o,isDehydrated:a,cache:t},Nd(r),e}function ag(e){return e?(e=rn,e):rn}function og(e,t,a,o,n,r){n=ag(n),o.context===null?o.context=n:o.pendingContext=n,o=Xa(t),o.payload={element:a},r=r===void 0?null:r,r!==null&&(o.callback=r),a=Ja(e,o,t),a!==null&&(ht(a,e,t),ir(a,e,t))}function Em(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function au(e,t){Em(e,t),(e=e.alternate)&&Em(e,t)}function ng(e){if(e.tag===13||e.tag===31){var t=Lo(e,67108864);t!==null&&ht(t,e,67108864),au(e,67108864)}}function Am(e){if(e.tag===13||e.tag===31){var t=zt();t=cd(t);var a=Lo(e,t);a!==null&&ht(a,e,t),au(e,t)}}var Dn=!0;function x1(e,t,a,o){var n=K.T;K.T=null;var r=fe.p;try{fe.p=2,ou(e,t,a,o)}finally{fe.p=r,K.T=n}}function y1(e,t,a,o){var n=K.T;K.T=null;var r=fe.p;try{fe.p=8,ou(e,t,a,o)}finally{fe.p=r,K.T=n}}function ou(e,t,a,o){if(Dn){var n=Fc(o);if(n===null)zi(e,t,o,ps,a),Mm(e,o);else if(k1(n,e,t,a,o))o.stopPropagation();else if(Mm(e,o),t&4&&-1<w1.indexOf(e)){for(;n!==null;){var r=Rn(n);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var s=go(r.pendingLanes);if(s!==0){var i=r;for(i.pendingLanes|=2,i.entangledLanes|=2;s;){var c=1<<31-Mt(s);i.entanglements[1]|=c,s&=~c}fa(r),!(me&6)&&(is=Et()+500,Yr(0))}}break;case 31:case 13:i=Lo(r,2),i!==null&&ht(i,r,2),Us(),au(r,2)}if(r=Fc(o),r===null&&zi(e,t,o,ps,a),r===n)break;n=r}n!==null&&o.stopPropagation()}else zi(e,t,o,null,a)}}function Fc(e){return e=md(e),nu(e)}var ps=null;function nu(e){if(ps=null,e=xo(e),e!==null){var t=Br(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=df(t),e!==null)return e;e=null}else if(a===31){if(e=uf(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return ps=e,null}function rg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ob()){case bf:return 2;case vf:return 8;case Gl:case _b:return 32;case xf:return 268435456;default:return 32}default:return 32}}var Xc=!1,Wa=null,eo=null,to=null,Tr=new Map,Or=new Map,Ua=[],w1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Mm(e,t){switch(e){case"focusin":case"focusout":Wa=null;break;case"dragenter":case"dragleave":eo=null;break;case"mouseover":case"mouseout":to=null;break;case"pointerover":case"pointerout":Tr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Or.delete(t.pointerId)}}function Pn(e,t,a,o,n,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:a,eventSystemFlags:o,nativeEvent:r,targetContainers:[n]},t!==null&&(t=Rn(t),t!==null&&ng(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function k1(e,t,a,o,n){switch(t){case"focusin":return Wa=Pn(Wa,e,t,a,o,n),!0;case"dragenter":return eo=Pn(eo,e,t,a,o,n),!0;case"mouseover":return to=Pn(to,e,t,a,o,n),!0;case"pointerover":var r=n.pointerId;return Tr.set(r,Pn(Tr.get(r)||null,e,t,a,o,n)),!0;case"gotpointercapture":return r=n.pointerId,Or.set(r,Pn(Or.get(r)||null,e,t,a,o,n)),!0}return!1}function lg(e){var t=xo(e.target);if(t!==null){var a=Br(t);if(a!==null){if(t=a.tag,t===13){if(t=df(a),t!==null){e.blockedOn=t,a0(e.priority,function(){Am(a)});return}}else if(t===31){if(t=uf(a),t!==null){e.blockedOn=t,a0(e.priority,function(){Am(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ul(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Fc(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);Ki=o,a.target.dispatchEvent(o),Ki=null}else return t=Rn(a),t!==null&&ng(t),e.blockedOn=a,!1;t.shift()}return!0}function zm(e,t,a){Ul(e)&&a.delete(t)}function j1(){Xc=!1,Wa!==null&&Ul(Wa)&&(Wa=null),eo!==null&&Ul(eo)&&(eo=null),to!==null&&Ul(to)&&(to=null),Tr.forEach(zm),Or.forEach(zm)}function gl(e,t){e.blockedOn===t&&(e.blockedOn=null,Xc||(Xc=!0,Ve.unstable_scheduleCallback(Ve.unstable_NormalPriority,j1)))}var bl=null;function Dm(e){bl!==e&&(bl=e,Ve.unstable_scheduleCallback(Ve.unstable_NormalPriority,function(){bl===e&&(bl=null);for(var t=0;t<e.length;t+=3){var a=e[t],o=e[t+1],n=e[t+2];if(typeof o!="function"){if(nu(o||a)===null)continue;break}var r=Rn(a);r!==null&&(e.splice(t,3),t-=3,fc(r,{pending:!0,data:n,method:a.method,action:o},o,n))}}))}function Tn(e){function t(c){return gl(c,e)}Wa!==null&&gl(Wa,e),eo!==null&&gl(eo,e),to!==null&&gl(to,e),Tr.forEach(t),Or.forEach(t);for(var a=0;a<Ua.length;a++){var o=Ua[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Ua.length&&(a=Ua[0],a.blockedOn===null);)lg(a),a.blockedOn===null&&Ua.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var n=a[o],r=a[o+1],s=n[bt]||null;if(typeof r=="function")s||Dm(a);else if(s){var i=null;if(r&&r.hasAttribute("formAction")){if(n=r,s=r[bt]||null)i=s.formAction;else if(nu(n)!==null)continue}else i=s.action;typeof i=="function"?a[o+1]=i:(a.splice(o,3),o-=3),Dm(a)}}}function sg(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(s){return n=s})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function ru(e){this._internalRoot=e}Vs.prototype.render=ru.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(E(409));var a=t.current,o=zt();og(a,o,e,t,null,null)};Vs.prototype.unmount=ru.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;og(e.current,2,null,e,null,null),Us(),t[Bn]=null}};function Vs(e){this._internalRoot=e}Vs.prototype.unstable_scheduleHydration=function(e){if(e){var t=Cf();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Ua.length&&t!==0&&t<Ua[a].priority;a++);Ua.splice(a,0,e),a===0&&lg(e)}};var Tm=sf.version;if(Tm!=="19.3.0")throw Error(E(527,Tm,"19.3.0"));fe.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(E(188)):(e=Object.keys(e).join(","),Error(E(268,e)));return e=kb(t),e=e!==null?mf(e):null,e=e===null?null:e.stateNode,e};var N1={bundleType:0,version:"19.3.0",rendererPackageName:"react-dom",currentDispatcherRef:K,reconcilerVersion:"19.3.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vl.isDisabled&&vl.supportsFiber)try{Rr=vl.inject(N1),At=vl}catch{}}ws.createRoot=function(e,t){if(!cf(e))throw Error(E(299));var a=!1,o="",n=Ip,r=Gp,s=Yp;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=tg(e,1,!1,null,null,a,o,null,n,r,s,sg),e[Bn]=t.current,Pd(e),new ru(t)};ws.hydrateRoot=function(e,t,a){if(!cf(e))throw Error(E(299));var o=!1,n="",r=Ip,s=Gp,i=Yp,c=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(i=a.onRecoverableError),a.formState!==void 0&&(c=a.formState)),t=tg(e,1,!0,t,a??null,o,n,c,r,s,i,sg),t.context=ag(null),a=t.current,o=zt(),o=cd(o),n=Xa(o),n.callback=null,Ja(a,n,o),a=o,t.current.lanes=a,Ur(t,a),fa(t),e[Bn]=t.current,Pd(e),new Vs(t)};ws.version="19.3.0";function ig(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ig)}catch(e){console.error(e)}}ig(),tf.exports=ws;var C1=tf.exports;const S1=Gm(C1),Kn={chair:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20600%22%20width%3D%22800%22%20height%3D%22600%22%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23e0f2fe%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23bae6fd%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%3Cfilter%20id%3D%22sh%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%0A%20%20%20%20%20%20%20%20%3CfeDropShadow%20dx%3D%220%22%20dy%3D%228%22%20stdDeviation%3D%2216%22%20flood-color%3D%22%23000000%22%20flood-opacity%3D%220.18%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2Ffilter%3E%0A%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22url(%23g)%22%20%2F%3E%0A%20%20%20%20%3Cg%20filter%3D%22url(%23sh)%22%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%22180%22%20y%3D%2280%22%20width%3D%22440%22%20height%3D%22440%22%20rx%3D%2232%22%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.95%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20transform%3D%22translate(300%2C%20140)%22%3E%0A%20%20%20%20%20%20%20%20%3Csvg%20width%3D%22200%22%20height%3D%22200%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%230284c7%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M19%209V6a2%202%200%200%200-2-2H7a2%202%200%200%200-2%202v3%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M5%2011a2%202%200%200%200-2%202v2a2%202%200%200%200%202%202h14a2%202%200%200%200%202-2v-2a2%202%200%200%200-2-2z%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M6%2017v4%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M18%2017v4%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M9%204v7%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M15%204v7%22%2F%3E%0A%3C%2Fsvg%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22420%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20fill%3D%22%231c1917%22%20text-anchor%3D%22middle%22%3ESilla%20Acapulco%3C%2Ftext%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22460%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22500%22%20fill%3D%22%2378716c%22%20text-anchor%3D%22middle%22%3EMuebles%20de%20Exterior%3C%2Ftext%3E%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%3C%2Fsvg%3E",lamp:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20600%22%20width%3D%22800%22%20height%3D%22600%22%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23fef3c7%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23fde68a%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%3Cfilter%20id%3D%22sh%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%0A%20%20%20%20%20%20%20%20%3CfeDropShadow%20dx%3D%220%22%20dy%3D%228%22%20stdDeviation%3D%2216%22%20flood-color%3D%22%23000000%22%20flood-opacity%3D%220.18%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2Ffilter%3E%0A%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22url(%23g)%22%20%2F%3E%0A%20%20%20%20%3Cg%20filter%3D%22url(%23sh)%22%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%22180%22%20y%3D%2280%22%20width%3D%22440%22%20height%3D%22440%22%20rx%3D%2232%22%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.95%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20transform%3D%22translate(300%2C%20140)%22%3E%0A%20%20%20%20%20%20%20%20%3Csvg%20width%3D%22200%22%20height%3D%22200%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23d97706%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M9%202h6%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M12%202v4%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M5%2012l2-6h10l2%206%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M5%2012a7%207%200%200%200%2014%200%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M12%2019v3%22%2F%3E%0A%3C%2Fsvg%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22420%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20fill%3D%22%231c1917%22%20text-anchor%3D%22middle%22%3ELámpara%20Mimbre%3C%2Ftext%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22460%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22500%22%20fill%3D%22%2378716c%22%20text-anchor%3D%22middle%22%3EIluminación%3C%2Ftext%3E%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%3C%2Fsvg%3E",pot:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20600%22%20width%3D%22800%22%20height%3D%22600%22%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23dcfce7%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23bbf7d0%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%3Cfilter%20id%3D%22sh%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%0A%20%20%20%20%20%20%20%20%3CfeDropShadow%20dx%3D%220%22%20dy%3D%228%22%20stdDeviation%3D%2216%22%20flood-color%3D%22%23000000%22%20flood-opacity%3D%220.18%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2Ffilter%3E%0A%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22url(%23g)%22%20%2F%3E%0A%20%20%20%20%3Cg%20filter%3D%22url(%23sh)%22%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%22180%22%20y%3D%2280%22%20width%3D%22440%22%20height%3D%22440%22%20rx%3D%2232%22%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.95%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20transform%3D%22translate(300%2C%20140)%22%3E%0A%20%20%20%20%20%20%20%20%3Csvg%20width%3D%22200%22%20height%3D%22200%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2316a34a%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M7%2010h10%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M6%2010l1.5%209h9L18%2010%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M12%2010V3%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M8%205l4-2%204%202%22%2F%3E%0A%3C%2Fsvg%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22420%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20fill%3D%22%231c1917%22%20text-anchor%3D%22middle%22%3EMacetero%20Geométrico%3C%2Ftext%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22460%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22500%22%20fill%3D%22%2378716c%22%20text-anchor%3D%22middle%22%3EDecoración%20y%20Jardín%3C%2Ftext%3E%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%3C%2Fsvg%3E",table:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20600%22%20width%3D%22800%22%20height%3D%22600%22%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ffedd5%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23fed7aa%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%3Cfilter%20id%3D%22sh%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%0A%20%20%20%20%20%20%20%20%3CfeDropShadow%20dx%3D%220%22%20dy%3D%228%22%20stdDeviation%3D%2216%22%20flood-color%3D%22%23000000%22%20flood-opacity%3D%220.18%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2Ffilter%3E%0A%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22url(%23g)%22%20%2F%3E%0A%20%20%20%20%3Cg%20filter%3D%22url(%23sh)%22%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%22180%22%20y%3D%2280%22%20width%3D%22440%22%20height%3D%22440%22%20rx%3D%2232%22%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.95%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20transform%3D%22translate(300%2C%20140)%22%3E%0A%20%20%20%20%20%20%20%20%3Csvg%20width%3D%22200%22%20height%3D%22200%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23ea580c%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M3%208h18%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M4%208v11%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M20%208v11%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M8%208v11%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M16%208v11%22%2F%3E%0A%3C%2Fsvg%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22420%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20fill%3D%22%231c1917%22%20text-anchor%3D%22middle%22%3EMesa%20de%20Centro%3C%2Ftext%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22460%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22500%22%20fill%3D%22%2378716c%22%20text-anchor%3D%22middle%22%3EMuebles%20de%20Interior%3C%2Ftext%3E%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%3C%2Fsvg%3E",cushion:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20600%22%20width%3D%22800%22%20height%3D%22600%22%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23f3e8ff%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23e9d5ff%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%3Cfilter%20id%3D%22sh%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%0A%20%20%20%20%20%20%20%20%3CfeDropShadow%20dx%3D%220%22%20dy%3D%228%22%20stdDeviation%3D%2216%22%20flood-color%3D%22%23000000%22%20flood-opacity%3D%220.18%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2Ffilter%3E%0A%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22url(%23g)%22%20%2F%3E%0A%20%20%20%20%3Cg%20filter%3D%22url(%23sh)%22%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%22180%22%20y%3D%2280%22%20width%3D%22440%22%20height%3D%22440%22%20rx%3D%2232%22%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.95%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20transform%3D%22translate(300%2C%20140)%22%3E%0A%20%20%20%20%20%20%20%20%3Csvg%20width%3D%22200%22%20height%3D%22200%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%239333ea%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2218%22%20height%3D%2218%22%20rx%3D%224%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M3%203l18%2018%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M21%203L3%2021%22%2F%3E%0A%3C%2Fsvg%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22420%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20fill%3D%22%231c1917%22%20text-anchor%3D%22middle%22%3ECojín%20de%20Lino%3C%2Ftext%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22460%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22500%22%20fill%3D%22%2378716c%22%20text-anchor%3D%22middle%22%3ETelas%20y%20Textiles%3C%2Ftext%3E%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%3C%2Fsvg%3E"},E1=[{id:"prod-5",name:"Cojín de Lino Lavado Boho",sku:"TEXT-CUS88",price:15,currency:"USD",category:"Telas y Textiles",description:"Funda de cojín confeccionada en lino 100% lavado belga con flecos rústicos deshilachados en los bordes. Tacto ultra suave, transpirable y resistente. Cremallera invisible para fácil lavado.",dimensions:"45 cm x 45 cm",material:"Lino Lavado",moq:30,images:[Kn.cushion],tags:["Suave","Orgánico","Textiles","Boho-chic"],colors:["Lino Natural","Mostaza","Terracota","Salvia"],createdAt:1700000005e3},{id:"prod-4",name:"Mesa de Centro Rústica de Roble",sku:"MUEB-TAB22",price:195,currency:"USD",category:"Muebles de Interior",description:"Mesa de centro construida con madera recuperada de roble europeo certificado. Conserva las vetas, texturas y nudos rústicos naturales protegidos con barniz ecológico mate de base acuosa. Patas de horquilla de hierro industrial.",dimensions:"110 cm x 60 cm x 45 cm",material:"Roble Recuperado y Hierro",moq:5,images:[Kn.table],tags:["Madera Real","Industrial","Ecológico","Duradero"],colors:["Roble Natural","Roble Ahumado"],createdAt:1700000004e3},{id:"prod-3",name:"Macetero Geométrico Cerámico",sku:"JARD-POT12",price:18,currency:"USD",category:"Decoración y Jardín",description:"Maceta de cerámica esmaltada de alta cocción con base de madera de bambú natural. Diseño contemporáneo y minimalista con detalles en relieve hexagonal y orificio de drenaje inteligente.",dimensions:"Diámetro 18 cm, Alto 20 cm",material:"Cerámica y Madera de Bambú",moq:50,images:[Kn.pot],tags:["Minimalista","Geométrico","Elegante","Premium"],colors:["Blanco Mate","Gris Arena","Verde Oliva"],createdAt:1700000003e3},{id:"prod-2",name:"Lámpara de Techo de Mimbre",sku:"ILUM-LMP05",price:45.5,currency:"USD",category:"Iluminación",description:"Hermosa lámpara de techo tejida de fibra de ratán / mimbre 100% natural sostenible. Proporciona una luz ambiental cálida con sombras orgánicas proyectadas en las paredes. Apto para bombillas LED E27.",dimensions:"Diámetro 40 cm, Alto 30 cm",material:"Mimbre y Cable Textil",moq:25,images:[Kn.lamp],tags:["Sostenible","Naturaleza","Tejido","Boho"],colors:["Marrón Natural","Negro Mate"],createdAt:1700000002e3},{id:"prod-1",name:"Silla Acapulco Clásica",sku:"MUEB-CHR01",price:89.99,currency:"USD",category:"Muebles de Exterior",description:"La icónica silla mexicana tejida a mano con hilos de PVC flexible de alta calidad y marco de acero con recubrimiento de polvo negro. Resistente a rayos UV, ideal para jardín, balcón o espacios interiores retro.",dimensions:"75 cm x 85 cm x 90 cm",material:"PVC y Acero",moq:10,images:[Kn.chair],tags:["Icónico","Tejido","Retro","Exterior"],colors:["Azul Turquesa","Amarillo","Negro","Coral"],createdAt:1700000001e3}],Nt=[{id:"favorites",label:"Productos Favoritos",iconName:"Heart",color:"neutral",visible:!0},{id:"share",label:"Compartir catálogo",iconName:"Share2",color:"neutral",visible:!0},{id:"whatsapp",label:"Contactar por WhatsApp",iconName:"Phone",color:"#10b981",visible:!0,content:"Hola, me interesa ver más detalles de tu catálogo."},{id:"company",label:"Información de la empresa",iconName:"Building",color:"#f59e0b",visible:!0},{id:"about",label:"Información del Catálogo",iconName:"Info",color:"#6366f1",visible:!0},{id:"how_it_works",label:"¿Cómo funciona?",iconName:"HelpCircle",color:"#8b5cf6",visible:!0,steps:[{title:"Explora sin compromiso",desc:"Este es un catálogo 100% de exhibición."},{title:"Contacta si te gusta",desc:"¿Viste algo que te encantó? Puedes contactarnos y pedir más detalles."},{title:"Encuentra lo que buscas",desc:"Usa el buscador por nombre, categoría o material para ir directo al grano."},{title:"Guarda tus favoritos",desc:"Haz clic en el corazón ❤️ para marcar tus piezas preferidas y encontrarlas fácilmente después."},{title:"Comparte con quien quieras",desc:"¿Tienes un amigo al que le encantaría esto? Compártelo directamente por WhatsApp con un solo toque."}]}],De={shareCatalog:`¡Hola! Te invito a explorar nuestro catálogo digital interactivo *{nombre_catalogo}*:

🌐 *Ver Catálogo:* {url}`,shareProduct:`¡Hola! Mira este producto de nuestro catálogo:

🖼️ *Foto:* {imagen}
📦 *Producto:* {nombre}
🏷️ *Categoría:* {categoria}

🌐 *Catálogo:* {url}`,consultProduct:`Hola, estoy interesado en consultar sobre el siguiente producto de su catálogo:

*Producto:* {nombre}
*Categoría:* {categoria}
{precio}

🌐 *Catálogo:* {url}

¿Podría brindarme más detalles?`,contactWhatsapp:"Hola, me interesa ver más detalles de tu catálogo."},Za=[{id:"proj-1",name:"Deja tu Huella",subtitle:"Diseño natural, moderno y regalos que marcan",createdAt:Date.now()-3*24*3600*1e3,description:`Catálogo de exhibición de artículos variados en madera y corte láser. Fotos reales. Pregunta sin compromiso. El detalle perfecto, natural y moderno.

Hay regalos que marcan para siempre. Deja tu Huella.`,products:E1,categories:["TODOS","Muebles de Exterior","Muebles de Interior","Iluminación","Decoración y Jardín","Telas y Textiles"],tags:["Icónico","Tejido","Retro","Exterior","Sostenible","Naturaleza","Boho","Minimalista","Geométrico","Elegante","Premium","Madera Real","Industrial","Ecológico","Duradero","Suave","Orgánico","Textiles","Boho-chic"],contact:{name:"Sofía Valenzuela",email:"export@artesaniasglobales.com",phone:"+52 55 1234 5678",company:"Artesanías Globales S.A.",address:"Paseo de la Reforma 450, Ciudad de México, México",website:"www.artesaniasglobales.com"},design:{primaryColor:"#8c6d58",secondaryColor:"#2b3a32",fontFamily:"serif",footerText:"© 2026 Artesanías Globales S.A. | Reservados todos los derechos.",layoutGrid:"2x2",subtitle:"Diseño natural, moderno y regalos que marcan",bannerImage:"",bannerPositionY:50,bannerZoom:100,logoImage:"",logoPosition:"left"},favorites:[],menuOptions:Nt,messages:De}],A1="CatalogExporterDB",M1=2,io="projects_store",hs="blocks_store";function Is(){return new Promise(e=>{if(typeof window>"u"||!window.indexedDB){e(null);return}try{const t=indexedDB.open(A1,M1);t.onupgradeneeded=()=>{const a=t.result;a.objectStoreNames.contains(io)||a.createObjectStore(io),a.objectStoreNames.contains(hs)||a.createObjectStore(hs)},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null)}catch{e(null)}})}async function z1(e){if(e){try{localStorage.setItem("catalog-active-project-id",e)}catch{}try{const t=await Is();t&&await new Promise(a=>{const r=t.transaction(io,"readwrite").objectStore(io).put(e,"catalog-active-project-id");r.onsuccess=()=>a(),r.onerror=()=>a()})}catch{}}}async function D1(e){if(!(!e||!Array.isArray(e))){try{const t=await Is();t&&await new Promise(a=>{const r=t.transaction(io,"readwrite").objectStore(io).put(e,"catalog-all-projects");r.onsuccess=()=>a(),r.onerror=()=>a()})}catch(t){console.warn("[DBService] IndexedDB save error:",t)}try{localStorage.setItem("catalog-all-projects",JSON.stringify(e))}catch{console.warn("[DBService] LocalStorage quota exceeded. Data kept in IndexedDB.")}}}async function T1(){try{const e=await Is();if(e){const t=await new Promise(a=>{const r=e.transaction(io,"readonly").objectStore(io).get("catalog-all-projects");r.onsuccess=()=>a(r.result||null),r.onerror=()=>a(null)});if(t&&Array.isArray(t)&&t.length>0)return t}}catch(e){console.warn("[DBService] IndexedDB load error:",e)}try{const e=localStorage.getItem("catalog-all-projects");if(e){const t=JSON.parse(e);if(Array.isArray(t)&&t.length>0)return t}}catch{}return null}async function O1(){try{const e=await Is();if(e){const t=await new Promise(a=>{const r=e.transaction(hs,"readonly").objectStore(hs).get("catalog-custom-blocks");r.onsuccess=()=>a(r.result||null),r.onerror=()=>a(null)});if(t&&Array.isArray(t))return t}}catch{}try{const e=localStorage.getItem("catalog-custom-blocks");if(e){const t=JSON.parse(e);if(Array.isArray(t))return t}}catch{}return null}function _1(e,t=[]){var x,y,M,h,p,v,w,S,R,z,B,H,V,P,O,X,Z,ee,T,G,U;const a=Za[0],o=((x=e.design)==null?void 0:x.subtitle)!==void 0?e.design.subtitle:e.subtitle!==void 0?e.subtitle:"",n=e.menuOptions&&e.menuOptions.length>0?e.menuOptions:Nt,r=n.find(C=>C.id==="whatsapp"),s=((y=e.messages)==null?void 0:y.contactWhatsapp)!==void 0?e.messages.contactWhatsapp:(r==null?void 0:r.content)!==void 0?r.content:De.contactWhatsapp||"Hola, me interesa ver más detalles de tu catálogo.",i=n.map(C=>({id:C.id,label:C.label,iconName:C.iconName,visible:C.visible!==!1,color:C.color,content:C.id==="whatsapp"?s:C.content,steps:C.steps})),c={contactWhatsapp:s,shareCatalog:((M=e.messages)==null?void 0:M.shareCatalog)!==void 0?e.messages.shareCatalog:De.shareCatalog,shareProduct:((h=e.messages)==null?void 0:h.shareProduct)!==void 0?e.messages.shareProduct:De.shareProduct,consultProduct:((p=e.messages)==null?void 0:p.consultProduct)!==void 0?e.messages.consultProduct:De.consultProduct},d={name:((v=e.contact)==null?void 0:v.name)??a.contact.name,company:((w=e.contact)==null?void 0:w.company)??a.contact.company,phone:((S=e.contact)==null?void 0:S.phone)??a.contact.phone,email:((R=e.contact)==null?void 0:R.email)??a.contact.email,address:((z=e.contact)==null?void 0:z.address)??a.contact.address??"",website:((B=e.contact)==null?void 0:B.website)??a.contact.website??""},g={primaryColor:((H=e.design)==null?void 0:H.primaryColor)||a.design.primaryColor,secondaryColor:((V=e.design)==null?void 0:V.secondaryColor)||a.design.secondaryColor,fontFamily:((P=e.design)==null?void 0:P.fontFamily)||a.design.fontFamily,layoutGrid:((O=e.design)==null?void 0:O.layoutGrid)||a.design.layoutGrid||"2x2",footerText:((X=e.design)==null?void 0:X.footerText)!==void 0?e.design.footerText:a.design.footerText??"",bannerImage:((Z=e.design)==null?void 0:Z.bannerImage)??"",bannerPositionY:typeof((ee=e.design)==null?void 0:ee.bannerPositionY)=="number"?e.design.bannerPositionY:50,bannerZoom:typeof((T=e.design)==null?void 0:T.bannerZoom)=="number"?e.design.bannerZoom:100,logoImage:((G=e.design)==null?void 0:G.logoImage)??"",logoPosition:((U=e.design)==null?void 0:U.logoPosition)||"left",subtitle:o},b=Array.isArray(t)?t:Array.isArray(e.customBlocks)?e.customBlocks:[],m={...e,id:e.id||"proj-1",name:e.name!==void 0?e.name:a.name,subtitle:o,createdAt:e.createdAt||Date.now(),description:e.description!==void 0?e.description:a.description,products:Array.isArray(e.products)?e.products:[],categories:Array.isArray(e.categories)&&e.categories.length>0?e.categories:["TODOS"],tags:Array.isArray(e.tags)?e.tags:[],contact:d,design:g,favorites:Array.isArray(e.favorites)?e.favorites:[],menuOptions:i,messages:c,customBlocks:b},f={version:"29.0",exportDate:new Date().toISOString(),project:m,customBlocks:b};return JSON.stringify(f,null,2)}function lu(e){var v,w,S,R,z,B,H,V,P,O,X,Z,ee,T,G,U,C,_,Y,F,ue;let t=(e||"").trim();if(t.startsWith("<!DOCTYPE")||t.startsWith("<html")){const L=t.match(/<script[^>]*id=["']catalog-project-data["'][^>]*>([\s\S]*?)<\/script>/i);L&&L[1]&&(t=L[1].trim())}const a=JSON.parse(t);if(!a||typeof a!="object")throw new Error("El archivo JSON no tiene un formato válido.");let o,n=[];if(a.project&&typeof a.project=="object")o=a.project,Array.isArray(a.customBlocks)?n=a.customBlocks:Array.isArray(a.project.customBlocks)&&(n=a.project.customBlocks);else if(a.name!==void 0||Array.isArray(a.products))o=a,Array.isArray(a.customBlocks)&&(n=a.customBlocks);else throw new Error("No se encontró información de catálogo válida en el archivo JSON.");const r=Za[0],s=new Map(Nt.map(L=>[L.id,L])),i=((v=o.design)==null?void 0:v.subtitle)!==void 0?o.design.subtitle:o.subtitle!==void 0?o.subtitle:"",c=Array.isArray(o.menuOptions)&&o.menuOptions.length>0?o.menuOptions.map(L=>{const J=s.get(L.id);return{...J,...L,id:L.id||(J==null?void 0:J.id)||`opt-${Date.now()}`,label:L.label!==void 0?L.label:(J==null?void 0:J.label)||"",iconName:L.iconName||(J==null?void 0:J.iconName)||"Info",visible:L.visible!==void 0?L.visible:(J==null?void 0:J.visible)??!0,color:L.color||(J==null?void 0:J.color)||(L.id==="favorites"||L.id==="share"?"neutral":void 0),steps:L.steps&&L.steps.length>0?L.steps:J==null?void 0:J.steps}}):Nt,d=c.find(L=>L.id==="whatsapp"),g=((w=o.messages)==null?void 0:w.contactWhatsapp)!==void 0?o.messages.contactWhatsapp:(d==null?void 0:d.content)!==void 0?d.content:De.contactWhatsapp||"Hola, me interesa ver más detalles de tu catálogo.",b=c.map(L=>L.id==="whatsapp"?{...L,content:g}:L),m={contactWhatsapp:g,shareCatalog:((S=o.messages)==null?void 0:S.shareCatalog)!==void 0?o.messages.shareCatalog:De.shareCatalog,shareProduct:((R=o.messages)==null?void 0:R.shareProduct)!==void 0?o.messages.shareProduct:De.shareProduct,consultProduct:((z=o.messages)==null?void 0:z.consultProduct)!==void 0?o.messages.consultProduct:De.consultProduct},f={name:((B=o.contact)==null?void 0:B.name)!==void 0?o.contact.name:r.contact.name,company:((H=o.contact)==null?void 0:H.company)!==void 0?o.contact.company:r.contact.company,phone:((V=o.contact)==null?void 0:V.phone)!==void 0?o.contact.phone:r.contact.phone,email:((P=o.contact)==null?void 0:P.email)!==void 0?o.contact.email:r.contact.email,address:((O=o.contact)==null?void 0:O.address)!==void 0?o.contact.address:r.contact.address||"",website:((X=o.contact)==null?void 0:X.website)!==void 0?o.contact.website:r.contact.website||""},x={primaryColor:((Z=o.design)==null?void 0:Z.primaryColor)||r.design.primaryColor,secondaryColor:((ee=o.design)==null?void 0:ee.secondaryColor)||r.design.secondaryColor,fontFamily:((T=o.design)==null?void 0:T.fontFamily)||r.design.fontFamily,layoutGrid:((G=o.design)==null?void 0:G.layoutGrid)||r.design.layoutGrid||"2x2",footerText:((U=o.design)==null?void 0:U.footerText)!==void 0?o.design.footerText:r.design.footerText||"",bannerImage:((C=o.design)==null?void 0:C.bannerImage)!==void 0?o.design.bannerImage:"",bannerPositionY:typeof((_=o.design)==null?void 0:_.bannerPositionY)=="number"?o.design.bannerPositionY:50,bannerZoom:typeof((Y=o.design)==null?void 0:Y.bannerZoom)=="number"?o.design.bannerZoom:100,logoImage:((F=o.design)==null?void 0:F.logoImage)!==void 0?o.design.logoImage:"",logoPosition:((ue=o.design)==null?void 0:ue.logoPosition)||"left",subtitle:i},y=Array.isArray(o.products)?o.products.map(L=>({...L,id:L.id||`prod-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,name:L.name??"",sku:L.sku??"",price:typeof L.price=="number"?L.price:Number(L.price)||0,currency:L.currency||"USD",category:L.category||"General",categories:Array.isArray(L.categories)?L.categories:L.category?[L.category]:[],description:L.description??"",dimensions:L.dimensions??"",material:L.material??"",moq:L.moq,images:Array.isArray(L.images)?L.images:[],tags:Array.isArray(L.tags)?L.tags:[],colors:Array.isArray(L.colors)?L.colors:[],affiliateLinks:Array.isArray(L.affiliateLinks)?L.affiliateLinks.filter(J=>J&&typeof J.url=="string"&&J.url.trim().length>0).map(J=>({url:J.url.trim(),...J.icon&&typeof J.icon=="string"&&J.icon.trim().length>0?{icon:J.icon.trim()}:{}})):void 0,createdAt:L.createdAt||Date.now(),views:L.views,highlighted:L.highlighted})):[],M=Array.isArray(o.categories)&&o.categories.length>0?o.categories:["TODOS"],h=M.includes("TODOS")?M:["TODOS",...M];return{project:{...o,id:o.id||"proj-1",name:o.name!==void 0?o.name:r.name,subtitle:i,createdAt:o.createdAt||Date.now(),description:o.description!==void 0?o.description:r.description,products:y,categories:h,tags:Array.isArray(o.tags)?o.tags:[],contact:f,design:x,favorites:Array.isArray(o.favorites)?o.favorites:[],menuOptions:b,messages:m,customBlocks:n},customBlocks:n}}function B1(e){const t=(e||"").trim();if(!t)throw new Error("El archivo HTML no contiene datos válidos del catálogo");let a="";if(typeof DOMParser<"u")try{const n=new DOMParser().parseFromString(t,"text/html").getElementById("catalog-project-data");n&&n.textContent&&(a=n.textContent.trim())}catch{}if(!a){const o=t.match(/<script[^>]*id=["']catalog-project-data["'][^>]*>([\s\S]*?)<\/script>/i);o&&o[1]&&(a=o[1].trim())}if(!a)throw new Error("El archivo HTML no contiene datos válidos del catálogo");try{const o=JSON.parse(a);if(!o||typeof o!="object")throw new Error("Invalid JSON");const{project:n,customBlocks:r}=lu(a);if(!n||!Array.isArray(n.products))throw new Error("Invalid project data");return{extractedJson:a,project:n,customBlocks:r}}catch{throw new Error("El archivo HTML no contiene datos válidos del catálogo")}}/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=e=>e==null?void 0:e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function H1(e,t,a=[]){if(t==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:R1(e),size:24,node:t,...a.length>0?{aliases:a}:{}}}/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U1=e=>{let t="",a=!1;for(const o of e){if(o==="-"||o==="_"||o<=" "){a=t.length>0;continue}t.length===0?t+=o.toLowerCase():t+=a?o.toUpperCase():o,a=!1}return t};/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=e=>{const t=U1(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jc=(...e)=>e.filter((t,a,o)=>!!t&&t.trim()!==""&&o.indexOf(t)===a).join(" ").trim();/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ho={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function _i(e){return e!=null}function q1(e,t={}){var m,f;const a=t.attributeNames??{},o=x=>a[x]??x,n=e.size??e.width??ho.width,r=e.size??e.height??ho.height,s=((m=e.aliases)==null?void 0:m.filter(x=>typeof x=="string"&&x.trim()!=="").map(x=>`lucide-${x}`))??[],i=[...e.name?[`lucide-${e.name}`]:[],...s],c=((f=t.className)==null?void 0:f.split(" ").filter(Boolean))??[],d=t.includeDefaultClasses===!1?Jc(...c):Jc("lucide",...i,...c),g=t.absoluteStrokeWidth?Number(t.strokeWidth??ho["stroke-width"])*Number(e.size??e.width??ho.width)/Number(t.size??t.width??ho.width):t.strokeWidth??ho["stroke-width"];return["svg",{...Object.entries(ho).reduce((x,[y,M])=>(x[o(y)]=M,x),{}),..."color"in t&&t.color&&{[o("stroke")]:t.color},..."size"in t&&_i(t.size)&&{[o("width")]:t.size,[o("height")]:t.size},..."width"in t&&_i(t.width)&&{[o("width")]:t.width},..."height"in t&&_i(t.height)&&{[o("height")]:t.height},[o("stroke-width")]:g,...d&&{[o("class")]:d},[o("viewBox")]:`0 0 ${n} ${r}`,...t.hasA11yProp===!1?{[o("aria-hidden")]:"true"}:{},..."attributes"in t&&t.attributes},e.node.map(x=>{const[y,M,h]=x,p=t.nonScalingStroke?{[o("vector-effect")]:"non-scaling-stroke",...M}:M;return h?[y,p,h]:[y,p]})]}/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function V1(e,t={}){return q1(e,{...t,attributeNames:{...t.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I1=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},G1=j.createContext({}),Y1=()=>j.useContext(G1),Z1=j.forwardRef(({color:e,size:t,width:a,height:o,strokeWidth:n,absoluteStrokeWidth:r,nonScalingStroke:s,className:i="",children:c,iconNode:d=[],icon:g={node:d,aliases:[],size:24},...b},m)=>{const{size:f=24,strokeWidth:x=2,absoluteStrokeWidth:y=!1,nonScalingStroke:M=!1,color:h="currentColor",className:p=""}=Y1()??{},v=!!c||I1(b),[w,S,R=[]]=V1(g,{color:e??h,width:a??t??f,height:o??t??f,strokeWidth:n??x,absoluteStrokeWidth:r??y,nonScalingStroke:s??M,className:Jc(p,i),hasA11yProp:v,attributes:b});return j.createElement(w,{ref:m,...S},[...R.map(([z,B])=>j.createElement(z,B)),...Array.isArray(c)?c:[c]])});/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function I(e,t=[],a=[]){const o=typeof e=="string"?H1(e,t,a):e,n=j.forwardRef(({className:r,...s},i)=>j.createElement(Z1,{ref:i,icon:o,className:r,...s}));return o.name&&(n.displayName=L1(o.name)),n}/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg={name:"arrow-down-a-z",size:24,node:[["path",{d:"m3 16 4 4 4-4",key:"1co6wj"}],["path",{d:"M7 20V4",key:"1yoxec"}],["path",{d:"M20 8h-5",key:"1vsyxs"}],["path",{d:"M15 10V6.5a2.5 2.5 0 0 1 5 0V10",key:"ag13bf"}],["path",{d:"M15 14h5l-5 6h5",key:"ur5jdg"}]],aliases:["arrow-down-az"]};cg.node;const Q1=I(cg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg={name:"arrow-down",size:24,node:[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]};dg.node;const F1=I(dg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};ug.node;const Bi=I(ug);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg={name:"arrow-up-down",size:24,node:[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]};mg.node;const X1=I(mg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg={name:"arrow-up-z-a",size:24,node:[["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}],["path",{d:"M15 4h5l-5 6h5",key:"8asdl1"}],["path",{d:"M15 20v-3.5a2.5 2.5 0 0 1 5 0V20",key:"r6l5cz"}],["path",{d:"M20 18h-5",key:"18j1r2"}]],aliases:["arrow-up-za"]};fg.node;const J1=I(fg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg={name:"arrow-up",size:24,node:[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]};pg.node;const hg=I(pg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg={name:"award",size:24,node:[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]};gg.node;const P1=I(gg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]]};bg.node;const vg=I(bg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg={name:"building",size:24,node:[["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M12 6h.01",key:"1vi96p"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M16 6h.01",key:"1x0f13"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M8 6h.01",key:"1dz90k"}],["path",{d:"M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3",key:"cabbwy"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2",key:"1uxh74"}]]};xg.node;const su=I(xg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};yg.node;const wo=I(yg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};wg.node;const Yt=I(wg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kg={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};kg.node;const Om=I(kg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jg={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};jg.node;const _m=I(jg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ng={name:"chevron-up",size:24,node:[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]};Ng.node;const Pt=I(Ng);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cg={name:"circle-alert",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],aliases:["alert-circle"]};Cg.node;const Sg=I(Cg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eg={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};Eg.node;const K1=I(Eg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ag={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};Ag.node;const Pc=I(Ag);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg={name:"clock",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]]};Mg.node;const $1=I(Mg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zg={name:"download",size:24,node:[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]]};zg.node;const Bm=I(zg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dg={name:"eye-off",size:24,node:[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]};Dg.node;const W1=I(Dg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tg={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};Tg.node;const gs=I(Tg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Og={name:"file-braces",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1",key:"1oajmo"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1",key:"mpwhp6"}]],aliases:["file-json"]};Og.node;const _g=I(Og);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bg={name:"file-code",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}]]};Bg.node;const Rm=I(Bg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rg={name:"flame",size:24,node:[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]]};Rg.node;const Ri=I(Rg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hg={name:"folder-open",size:24,node:[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]};Hg.node;const ey=I(Hg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ug={name:"gift",size:24,node:[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8",key:"1sqzm4"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5",key:"kc0143"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1",key:"1hberx"}]]};Ug.node;const ty=I(Ug);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lg={name:"globe",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]};Lg.node;const iu=I(Lg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qg={name:"hash",size:24,node:[["line",{x1:"4",x2:"20",y1:"9",y2:"9",key:"4lhtct"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15",key:"vyu0kd"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21",key:"1ggp8o"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21",key:"weycgp"}]]};qg.node;const ay=I(qg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vg={name:"heart",size:24,node:[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]]};Vg.node;const Po=I(Vg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ig={name:"image",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]};Ig.node;const bs=I(Ig);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gg={name:"info",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]};Gg.node;const Kc=I(Gg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yg={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};Yg.node;const oy=I(Yg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zg={name:"layout-grid",size:24,node:[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]};Zg.node;const Hm=I(Zg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qg={name:"log-out",size:24,node:[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]]};Qg.node;const Fg=I(Qg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xg={name:"mail",size:24,node:[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]]};Xg.node;const cu=I(Xg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jg={name:"map-pin",size:24,node:[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]};Jg.node;const du=I(Jg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pg={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};Pg.node;const ny=I(Pg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kg={name:"message-circle",size:24,node:[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]]};Kg.node;const $g=I(Kg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wg={name:"message-square",size:24,node:[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}]]};Wg.node;const ry=I(Wg);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e2={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};e2.node;const ly=I(e2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t2={name:"move-vertical",size:24,node:[["path",{d:"M12 2v20",key:"t6zp3m"}],["path",{d:"m8 18 4 4 4-4",key:"bh5tu3"}],["path",{d:"m8 6 4-4 4 4",key:"ybng9g"}]]};t2.node;const sy=I(t2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a2={name:"package-open",size:24,node:[["path",{d:"M12 22v-9",key:"x3hkom"}],["path",{d:"M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z",key:"2ntwy6"}],["path",{d:"M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13",key:"1pmm1c"}],["path",{d:"M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z",key:"12ttoo"}]]};a2.node;const iy=I(a2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o2={name:"package",size:24,node:[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]};o2.node;const uu=I(o2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n2={name:"palette",size:24,node:[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",key:"e79jfc"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}]]};n2.node;const cy=I(n2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r2={name:"panels-top-left",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M9 21V9",key:"1oto5p"}]],aliases:["layout"]};r2.node;const Um=I(r2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l2={name:"pen",size:24,node:[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}]],aliases:["edit-2"]};l2.node;const Gs=I(l2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s2={name:"pencil",size:24,node:[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]};s2.node;const dy=I(s2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i2={name:"phone",size:24,node:[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]]};i2.node;const vs=I(i2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c2={name:"plus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]};c2.node;const ao=I(c2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d2={name:"rotate-ccw-clock",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],aliases:["history"]};d2.node;const uy=I(d2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u2={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};u2.node;const m2=I(u2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f2={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};f2.node;const $c=I(f2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p2={name:"share-2",size:24,node:[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]};p2.node;const Ll=I(p2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h2={name:"shield-alert",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]};h2.node;const my=I(h2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g2={name:"shopping-bag",size:24,node:[["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}],["path",{d:"M3.103 6.034h17.794",key:"awc11p"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",key:"o988cm"}]]};g2.node;const b2=I(g2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v2={name:"sliders-horizontal",size:24,node:[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]]};v2.node;const br=I(v2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x2={name:"sliders-vertical",size:24,node:[["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M12 21v-9",key:"17s77i"}],["path",{d:"M12 8V3",key:"13r4qs"}],["path",{d:"M17 16h4",key:"h1uq16"}],["path",{d:"M19 12V3",key:"o1uvq1"}],["path",{d:"M19 21v-5",key:"qua636"}],["path",{d:"M3 14h4",key:"bcjad9"}],["path",{d:"M5 10V3",key:"cb8scm"}],["path",{d:"M5 21v-7",key:"1w1uti"}]],aliases:["sliders"]};x2.node;const fy=I(x2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y2={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};y2.node;const Ys=I(y2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w2={name:"star",size:24,node:[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]};w2.node;const k2=I(w2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j2={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};j2.node;const py=I(j2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N2={name:"tag",size:24,node:[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]]};N2.node;const mu=I(N2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C2={name:"text-align-center",size:24,node:[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M17 12H7",key:"16if0g"}],["path",{d:"M19 19H5",key:"vjpgq2"}]],aliases:["align-center"]};C2.node;const hy=I(C2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S2={name:"text-align-end",size:24,node:[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M21 19H7",key:"4cu937"}]],aliases:["align-right"]};S2.node;const gy=I(S2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E2={name:"text-align-start",size:24,node:[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M15 12H3",key:"6jk70r"}],["path",{d:"M17 19H3",key:"z6ezky"}]],aliases:["text","align-left"]};E2.node;const Lm=I(E2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A2={name:"trash",size:24,node:[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],aliases:["trash-2"]};A2.node;const da=I(A2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M2={name:"triangle-alert",size:24,node:[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["alert-triangle"]};M2.node;const z2=I(M2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D2={name:"type",size:24,node:[["path",{d:"M12 4v16",key:"1654pz"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2",key:"e0r10z"}],["path",{d:"M9 20h6",key:"s66wpe"}]]};D2.node;const by=I(D2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T2={name:"upload",size:24,node:[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]]};T2.node;const xs=I(T2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O2={name:"user",size:24,node:[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]};O2.node;const vy=I(O2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _2={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};_2.node;const st=I(_2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B2={name:"zoom-in",size:24,node:[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]};B2.node;const R2=I(B2);/**
 * @license lucide-react v1.52.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H2={name:"zoom-out",size:24,node:[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]};H2.node;const xy=I(H2),Tt="catalogo-madera-laser",fu="https://abacus.jasoncameron.dev",yy=5e3,pu=6,U2="catalog-pending-counter-hits";function Wc(e){return e&&e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"catalogo"}function L2(e){if(!e)return Tt;const t=Wc(e);return t.startsWith("catalogo-")?t:`catalogo-${t}`}function Zs(e){return e?e.replace(/[^a-zA-Z0-9_-]/g,"_").toLowerCase():"general"}async function wy(e,t={},a=yy){const o=new AbortController,n=setTimeout(()=>o.abort(),a);try{return await fetch(e,{...t,credentials:"omit",signal:o.signal})}finally{clearTimeout(n)}}async function hu(e,t={},a=2){let o=0,n=1e3;for(;;)try{const r=await wy(e,t);if(r.ok||r.status===404)return r;if(r.status===429&&o<a){await new Promise(s=>setTimeout(s,n)),n*=2,o++;continue}return r}catch(r){if(o<a){await new Promise(s=>setTimeout(s,n)),n*=2,o++;continue}throw r}}function q2(e=Tt){try{const t=localStorage.getItem(`${U2}-${e}`);return t?JSON.parse(t):{}}catch{return{}}}function V2(e,t=Tt){try{localStorage.setItem(`${U2}-${t}`,JSON.stringify(e))}catch{}}function qm(e,t=Tt){const a=q2(t);a[e]=(a[e]||0)+1,V2(a,t)}function Bo(e,t=Tt){try{const a=`cat_max_views_${t}_${Zs(e)}`,o=localStorage.getItem(a);return o&&parseInt(o,10)||0}catch{return 0}}function On(e,t,a=Tt){const o=Bo(e,a),n=Math.max(o,t||0);try{const r=`cat_max_views_${a}_${Zs(e)}`;localStorage.setItem(r,String(n))}catch{}return n}async function ky(e,t=Tt){const a=Zs(e),o=t||Tt,n=Bo(e,o),r=`${fu}/get/${encodeURIComponent(o)}/${encodeURIComponent(a)}`;try{const s=await hu(r,{method:"GET"});if(!s.ok)return n>0?n:null;const i=await s.json();if(typeof i.value=="number"){const c=Math.max(i.value,n);return On(e,c,o)}return n>0?n:null}catch{return n>0?n:null}}async function jy(e,t=Tt){const a=Zs(e),o=t||Tt,r=Bo(e,o)+1;On(e,r,o);const s=`${fu}/hit/${encodeURIComponent(o)}/${encodeURIComponent(a)}`;try{const i=await hu(s,{method:"GET"});if(!i.ok)return qm(a,o),r;const c=await i.json();if(typeof c.value=="number"){const d=Math.max(c.value,r,Bo(e,o));return On(e,d,o)}return r}catch{return qm(a,o),r}}async function Ny(e=Tt){const t=e||Tt,a=q2(t),o=Object.keys(a);if(o.length===0)return;const n={};await I2(o,async r=>{const s=a[r];for(let i=0;i<s;i++){const c=`${fu}/hit/${encodeURIComponent(t)}/${encodeURIComponent(r)}`;try{(await hu(c,{method:"GET"},1)).ok||(n[r]=(n[r]||0)+1)}catch{n[r]=(n[r]||0)+1}}},pu),V2(n,t)}async function I2(e,t,a=pu){if(!e||e.length===0)return;let o=0;async function n(){for(;o<e.length;){const s=o++;try{await t(e[s])}catch{}}}const r=Array.from({length:Math.min(a,e.length)},()=>n());await Promise.all(r)}async function Cy(e,t,a=Tt){!e||e.length===0||await I2(e,async o=>{const n=await ky(o,a);if(n!==null&&n>=0){const r=Bo(o,a),s=Math.max(r,n);On(o,s,a),t(o,s)}},pu)}const Sy=["prod-1","prod-2","prod-3","prod-4","prod-5","prod-1785815071398","prod-1785816961280","prod-1786334061118","prod-1786334469584","prod-1786334712033","prod-1786334896287","prod-1786335220716","prod-1786335525853","prod-1786335600799","prod-1786336038010","prod-1786336681682","prod-1786508437646","prod-1786654500119","prod-1786655205374","prod-1786656194815","prod-1786656567057","prod-1787250790361","prod-1787093566184","prod-1787248810166","prod-1786336181559"],ed=new Map;Sy.forEach((e,t)=>{ed.set(e,1785e9+t*36e5)});function Ey(e){if(!e)return 0;if(e.id&&ed.has(e.id))return ed.get(e.id);if(typeof e.createdAt=="number"&&!isNaN(e.createdAt)&&e.createdAt>0)return e.createdAt;if(typeof e.createdAt=="string"&&e.createdAt.trim()!==""){const t=Number(e.createdAt);if(!isNaN(t)&&t>0)return t;const a=Date.parse(e.createdAt);if(!isNaN(a)&&a>0)return a}return 0}function Ay(e){if(!Array.isArray(e)||e.length<=1)return Array.isArray(e)?e:[];const t=e.map((a,o)=>({product:a,index:o,ts:Ey(a)}));return t.sort((a,o)=>a.ts!==o.ts&&a.ts>0&&o.ts>0?o.ts-a.ts:a.ts>0&&o.ts===0?-1:o.ts>0&&a.ts===0?1:a.index-o.index),t.map(a=>a.product)}function My(e){if(!e)return 0;if(typeof e.createdAt=="number"&&!isNaN(e.createdAt)&&e.createdAt>0)return e.createdAt;if(typeof e.createdAt=="string"&&e.createdAt.trim()!==""){const t=Number(e.createdAt);if(!isNaN(t)&&t>0)return t;const a=Date.parse(e.createdAt);if(!isNaN(a)&&a>0)return a}if(e.id&&typeof e.id=="string"){const t=e.id.match(/\d{10,}/);if(t){const a=parseInt(t[0],10);if(!isNaN(a)&&a>0)return a}}return 0}function zy(e){return!e||!Array.isArray(e)?[]:e.map((t,a)=>({block:t,index:a,ts:My(t)})).sort((t,a)=>t.ts!==a.ts&&t.ts>0&&a.ts>0?a.ts-t.ts:t.ts>0&&a.ts===0?-1:a.ts>0&&t.ts===0?1:t.index-a.index).map(t=>t.block)}function Dy({isOpen:e,onCancel:t,onConfirmExit:a,primaryColor:o="#8c6d58",fontFamily:n="serif"}){if(!e)return null;const r=n==="serif"?"font-serif":n==="mono"?"font-mono":"font-sans";return l.jsx("div",{id:"exit-confirm-modal-overlay",style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md transition-all duration-300 select-none",onClick:t,children:l.jsxs("div",{id:"exit-confirm-modal-card",style:{overscrollBehavior:"contain"},className:`modal-overscroll-contain overscroll-contain bg-white dark:bg-stone-900 rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center border border-stone-200/80 dark:border-stone-800 transform transition-all scale-100 ${r}`,onClick:s=>s.stopPropagation(),children:[l.jsx("div",{className:"w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center text-white shadow-md",style:{backgroundColor:o},children:l.jsx(Fg,{className:"w-7 h-7"})}),l.jsx("h3",{className:"text-xl font-bold text-stone-900 dark:text-stone-100 mb-2 leading-snug",children:"¡Estás saliendo del Catálogo!"}),l.jsx("p",{className:"text-stone-600 dark:text-stone-400 text-sm mb-6 leading-relaxed",children:"¿Estás seguro que deseas salir?"}),l.jsxs("div",{className:"flex items-center justify-center gap-3",children:[l.jsx("button",{type:"button",id:"btn-exit-cancel",onClick:t,className:"flex-1 px-4 py-2.5 text-sm font-semibold text-stone-700 dark:text-stone-200 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 rounded-xl transition-all cursor-pointer active:scale-95",children:"Cancelar"}),l.jsx("button",{type:"button",id:"btn-exit-confirm",onClick:a,className:"flex-1 px-4 py-2.5 text-sm font-semibold text-white rounded-xl shadow-md transition-all cursor-pointer active:scale-95",style:{backgroundColor:o},children:"Salir"})]})]})})}function Ty({project:e,customBlocks:t=[],onOpenAdmin:a}){var Eu,Au,Mu,zu,Du,Tu,Ou,_u,Bu,Ru,Hu,Uu,Lu,qu,Vu,Iu,Gu,Yu;const[o,n]=j.useState("TODOS"),[r,s]=j.useState(""),[i,c]=j.useState(null),[d,g]=j.useState(null),[b,m]=j.useState(0),[f,x]=j.useState(!1),[y,M]=j.useState(1),h=j.useRef(null),[p,v]=j.useState(e.favorites||[]),[w,S]=j.useState(!1),[R,z]=j.useState(!1),[B,H]=j.useState(!1),[V,P]=j.useState(null),[O,X]=j.useState({}),[Z,ee]=j.useState(!1),[T,G]=j.useState(()=>localStorage.getItem("cat_theme")||"light"),U=()=>{const u=T==="light"?"dark":"light";G(u),localStorage.setItem("cat_theme",u),u==="dark"?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark")};j.useEffect(()=>{T==="dark"?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark")},[T]),j.useEffect(()=>{if(typeof document>"u"||!document.head)return;let u=document.head.querySelector('meta[name="fo-verify"]');if(u)u.content="a6374b0a-b4b5-480c-9127-f396cff2fa82";else{u=document.createElement("meta"),u.name="fo-verify",u.content="a6374b0a-b4b5-480c-9127-f396cff2fa82";const k=document.head.querySelector("title");k?document.head.insertBefore(u,k):document.head.appendChild(u)}},[]),j.useEffect(()=>{!i||!i.images||i.images.forEach(u=>{if(u){const k=new Image;k.decoding="async",k.src=u}})},[i]);const[C,_]=j.useState("default"),[Y,F]=j.useState(!1),ue=j.useRef(null),[L,J]=j.useState("2x2"),[Ie,He]=j.useState(!1),vt=j.useRef(null),[Fr,Vo]=j.useState(!1);j.useEffect(()=>{const u=k=>{if(k.key==="Escape"){if(f){x(!1);return}if(i){c(null);return}if(d){g(null);return}if(V){P(null),B&&z(!0);return}if(R){z(!1);return}if(w){S(!1),B&&z(!0);return}}};return window.addEventListener("keydown",u),()=>window.removeEventListener("keydown",u)},[f,i,d,V,R,w]);const _t=j.useRef([]),pa=j.useRef(0),Xr=j.useRef(0),Jr=j.useRef(0),ha=()=>{try{Xr.current+=1,window.history.pushState({catalogNav:"guard",seq:Xr.current},""),pa.current+=1}catch{}},Pr=(u=6)=>{const k=Math.max(u,_t.current.length+4);for(;pa.current<k;)ha()},ot=u=>{_t.current=_t.current.filter(k=>k!==u)},xt=u=>{const k=_t.current.includes(u);ot(u),_t.current.push(u),Pr(_t.current.length+4),k||ha()};j.useEffect(()=>{w?xt("favorites"):ot("favorites")},[w]),j.useEffect(()=>{r&&r.trim().length>0?xt("search"):ot("search")},[r]),j.useEffect(()=>{o&&o!=="TODOS"?xt("category"):ot("category")},[o]),j.useEffect(()=>{C!=="default"?xt("sort"):ot("sort")},[C]),j.useEffect(()=>{i?xt("detail"):ot("detail")},[i]),j.useEffect(()=>{f?xt("zoom"):ot("zoom")},[f]),j.useEffect(()=>{d?xt("promo"):ot("promo")},[d]),j.useEffect(()=>{V?xt("info"):ot("info")},[V]),j.useEffect(()=>{R?xt("menu"):ot("menu")},[R]),j.useEffect(()=>{Y||Ie?xt("dropdown"):ot("dropdown")},[Y,Ie]),j.useEffect(()=>{Z?xt("exit"):ot("exit")},[Z]),j.useEffect(()=>(!!(i||f||R||V||d||Z)?(document.documentElement.style.overflow="hidden",document.documentElement.style.overscrollBehavior="none",document.body.style.overflow="hidden",document.body.style.overscrollBehavior="none",document.documentElement.classList.add("modal-scroll-locked"),document.body.classList.add("modal-scroll-locked")):(document.documentElement.style.overflow="",document.documentElement.style.overscrollBehavior="",document.body.style.overflow="",document.body.style.overscrollBehavior="",document.documentElement.classList.remove("modal-scroll-locked"),document.body.classList.remove("modal-scroll-locked")),()=>{document.documentElement.style.overflow="",document.documentElement.style.overscrollBehavior="",document.body.style.overflow="",document.body.style.overscrollBehavior="",document.documentElement.classList.remove("modal-scroll-locked"),document.body.classList.remove("modal-scroll-locked")}),[i,f,R,V,d,Z]),j.useEffect(()=>{const u=["click","touchend","pointerup","keydown"],k=()=>{Pr(6)};return u.forEach(A=>document.addEventListener(A,k,{capture:!0,passive:!0})),ha(),ha(),()=>{u.forEach(A=>document.removeEventListener(A,k,{capture:!0}))}},[]),j.useEffect(()=>{const u=k=>{if(k&&typeof k.preventDefault=="function")try{k.preventDefault()}catch{}const A=Date.now();if(!(A-Jr.current<250)){Jr.current=A;try{window.history.pushState({catalogNav:"guard",seq:A},"")}catch{}if(f){x(!1);return}if(i){c(null);return}if(w){S(!1),H(!1),ot("favorites");return}if(Z){ee(!1);return}if(d){g(null);return}if(V){P(null),H(!1);return}if(R){z(!1);return}if(Y||Ie){F(!1),He(!1);return}for(;_t.current.length>0;){const N=_t.current.pop();if(N==="search"&&r){s("");return}if(N==="category"&&o!=="TODOS"){n("TODOS");return}if(N==="sort"&&C!=="default"){_("default");return}}if(r){s("");return}if(o!=="TODOS"){n("TODOS");return}if(C!=="default"){_("default");return}ee(!0)}};return window.addEventListener("popstate",u),()=>window.removeEventListener("popstate",u)},[f,i,d,V,R,Y,Ie,Z,w,r,o,C]),j.useEffect(()=>{const u=()=>{Vo(window.scrollY>300)};return window.addEventListener("scroll",u,{passive:!0}),u(),()=>window.removeEventListener("scroll",u)},[]);const Qs=()=>{window.scrollTo({top:0,behavior:"smooth"})};j.useEffect(()=>{function u(k){ue.current&&!ue.current.contains(k.target)&&F(!1),vt.current&&!vt.current.contains(k.target)&&He(!1)}return document.addEventListener("mousedown",u),()=>document.removeEventListener("mousedown",u)},[]);const Fs=[{id:"1x1",label:"1 Columna (Grande)",icon:l.jsx("svg",{className:"w-4 h-4 text-stone-600 shrink-0",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:l.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"2"})})},{id:"2x2",label:"2 Columnas (Estándar)",icon:l.jsxs("svg",{className:"w-4 h-4 text-stone-600 dark:text-stone-300 shrink-0",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[l.jsx("rect",{x:"3",y:"3",width:"8",height:"18",rx:"1.5"}),l.jsx("rect",{x:"13",y:"3",width:"8",height:"18",rx:"1.5"})]})},{id:"3x3",label:"3 Columnas (Compacto)",icon:l.jsxs("svg",{className:"w-4 h-4 text-stone-600 dark:text-stone-300 shrink-0",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[l.jsx("rect",{x:"3",y:"3",width:"5",height:"18",rx:"1"}),l.jsx("rect",{x:"9.5",y:"3",width:"5",height:"18",rx:"1"}),l.jsx("rect",{x:"16",y:"3",width:"5",height:"18",rx:"1"})]})}],Xs=[{id:"default",label:"Orden por defecto (Más recientes)",icon:l.jsx($1,{className:"w-4 h-4 text-stone-600 dark:text-stone-300 shrink-0"})},{id:"az",label:"De la A a la Z",icon:l.jsx(Q1,{className:"w-4 h-4 text-indigo-500 shrink-0"})},{id:"za",label:"De la Z a la A",icon:l.jsx(J1,{className:"w-4 h-4 text-purple-500 shrink-0"})},{id:"price_asc",label:"Precio: de Menor a Mayor",icon:l.jsxs("svg",{className:"w-4 h-4 text-emerald-600 shrink-0",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[l.jsx("path",{d:"M8 18V6"}),l.jsx("path",{d:"m4 10 4-4 4 4"}),l.jsx("path",{d:"M17 9a2 2 0 0 0-2-2h-1a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-2a2 2 0 0 1-2-2"}),l.jsx("path",{d:"M16 5v14"})]})},{id:"price_desc",label:"Precio: de Mayor a Menor",icon:l.jsxs("svg",{className:"w-4 h-4 text-amber-600 shrink-0",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[l.jsx("path",{d:"M8 6v12"}),l.jsx("path",{d:"m4 14 4 4 4-4"}),l.jsx("path",{d:"M17 9a2 2 0 0 0-2-2h-1a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-2a2 2 0 0 1-2-2"}),l.jsx("path",{d:"M16 5v14"})]})},{id:"popular",label:"Más Vistos (Popularidad)",icon:l.jsx(Ri,{className:"flame-icon-solid w-4 h-4 text-orange-500 fill-orange-500 shrink-0",style:{color:"#f97316",fill:"#f97316",stroke:"#f97316"}})}],ne=e.design,In=(ne==null?void 0:ne.primaryColor)||"#8c6d58";ne!=null&&ne.secondaryColor;const Gn=(ne==null?void 0:ne.fontFamily)||"serif",Kr=((Eu=ne==null?void 0:ne.subtitle)==null?void 0:Eu.trim())||"",D=((Au=ne==null?void 0:ne.logoImage)==null?void 0:Au.trim())||"",$=((Mu=ne==null?void 0:ne.bannerImage)==null?void 0:Mu.trim())||"",pe=typeof(ne==null?void 0:ne.bannerPositionY)=="number"?ne.bannerPositionY:50,Se=typeof(ne==null?void 0:ne.bannerZoom)=="number"?ne.bannerZoom:100,ce=(D?1.05:1)*(Se/100),Ee=(ne==null?void 0:ne.logoPosition)||"left",G2=Gn==="serif"?"font-serif":Gn==="mono"?"font-mono":"font-sans",$t=j.useMemo(()=>Ay(e.products||[]),[e.products]),Yn=j.useMemo(()=>zy(t),[t]),Js=j.useRef(null);j.useEffect(()=>{if(Yn.length<=1)return;const u=setInterval(()=>{if(!Js.current)return;const k=Js.current,A=k.scrollWidth-k.clientWidth,N=k.clientWidth*.85;k.scrollLeft>=A-15?k.scrollTo({left:0,behavior:"smooth"}):k.scrollTo({left:k.scrollLeft+N,behavior:"smooth"})},5e3);return()=>clearInterval(u)},[Yn.length]);const Ps=j.useRef(!1),ga=j.useMemo(()=>L2(e.name),[e.name]);j.useEffect(()=>{X({})},[e.id]),j.useEffect(()=>{e!=null&&e.products&&X(u=>{const k={...u};return e.products.forEach(A=>{const N=Bo(A.id,ga),q=k[A.id]||0;k[A.id]=Math.max(q,N,A.views||0)}),k})},[e.products,ga]);const gu=async()=>{if(!Ps.current){Ps.current=!0;try{const u=$t.map(k=>k.id);await Cy(u,(k,A)=>{X(N=>{const q=N[k]||0,Q=Math.max(q,A);return On(k,Q,ga),{...N,[k]:Q}})},ga),await Ny(ga)}catch(u){console.warn("Counter fetch error:",u)}finally{Ps.current=!1}}};j.useEffect(()=>{gu();const u=setInterval(()=>{gu()},12e3);return()=>clearInterval(u)},[$t,ga]);const bu=(u,k)=>{k&&k.stopPropagation(),v(A=>A.includes(u)?A.filter(N=>N!==u):[...A,u])},vu=async u=>{c(u),m(0),x(!1),M(1),h.current&&(h.current.scrollTop=0),requestAnimationFrame(()=>{h.current&&(h.current.scrollTop=0)}),setTimeout(()=>{h.current&&(h.current.scrollTop=0)},20);const k=Bo(u.id,ga),A=O[u.id]??u.views??0,N=Math.max(k,A)+1;On(u.id,N,ga),X(q=>({...q,[u.id]:Math.max(q[u.id]||0,N)}));try{const q=await jy(u.id,ga);q!==null&&X(Q=>({...Q,[u.id]:Math.max(Q[u.id]||0,q)}))}catch{}};j.useEffect(()=>{if(i&&h.current){h.current.scrollTop=0,requestAnimationFrame(()=>{h.current&&(h.current.scrollTop=0)});const u=setTimeout(()=>{h.current&&(h.current.scrollTop=0)},30);return()=>clearTimeout(u)}},[i==null?void 0:i.id]);const xu=j.useMemo(()=>{if(!i)return[];const u=(i.category||"").trim().toLowerCase(),k=(i.tags||[]).map(N=>N.trim().toLowerCase().replace(/^#+/,"")).filter(Boolean),A=e.products.filter(N=>N.id!==i.id).map(N=>{const q=(N.category||"").trim().toLowerCase(),Q=u&&q&&u===q?1:0,ae=(N.tags||[]).map(dt=>dt.trim().toLowerCase().replace(/^#+/,"")).filter(Boolean);let W=0;k.length>0&&(W=k.filter(X2=>ae.includes(X2)).length/k.length);const Ue=.7*Q+.3*W,Fe=O[N.id]??N.views??0;return{product:N,score:Ue,views:Fe}}).filter(N=>N.score>0);return A.sort((N,q)=>Math.abs(q.score-N.score)>1e-4?q.score-N.score:q.views-N.views),A.slice(0,3).map(N=>N.product)},[i,e.products,O]),yu=j.useMemo(()=>{const u=N=>N?N.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim():"",k=u(r);let A=$t.filter(N=>{const q=!k||u(N.name).includes(k)||u(N.category).includes(k)||N.categories&&N.categories.some(W=>u(W).includes(k))||u(N.sku).includes(k)||u(N.description).includes(k)||u(N.material).includes(k)||N.tags&&N.tags.some(W=>u(W).includes(k)),Q=o==="TODOS"||N.category===o,ae=!w||p.includes(N.id);return q&&Q&&ae});return C==="az"?A=[...A].sort((N,q)=>N.name.localeCompare(q.name,"es",{sensitivity:"base"})):C==="za"?A=[...A].sort((N,q)=>q.name.localeCompare(N.name,"es",{sensitivity:"base"})):C==="price_asc"?A=[...A].sort((N,q)=>(Number(N.price)||0)-(Number(q.price)||0)):C==="price_desc"?A=[...A].sort((N,q)=>(Number(q.price)||0)-(Number(N.price)||0)):C==="popular"&&(A=[...A].sort((N,q)=>{const Q=O[N.id]??N.views??0;return(O[q.id]??q.views??0)-Q})),A},[$t,r,o,w,p,C,O]),Io=j.useMemo(()=>{if($t.length===0)return{message:"El catálogo está vacío",icon:"package"};if(w)return{message:"No se encontraron productos seleccionados como favoritos",icon:"heart"};const u=r.trim().length>0,k=o!=="TODOS";return u&&k?{message:"No hay productos que coincidan con los filtros aplicados",icon:"filter"}:u?{message:"No se encontraron productos para tu búsqueda",icon:"search"}:k?{message:"No hay productos en esta categoría",icon:"category"}:{message:"No hay productos que coincidan con los filtros aplicados",icon:"filter"}},[$t.length,w,r,o]),$r=j.useMemo(()=>{let u=0;for(const k of $t){const A=O[k.id]??k.views??0;A>u&&(u=A)}return u},[$t,O]),mo=j.useRef({}),Wr=j.useRef({});j.useEffect(()=>{$t.forEach(u=>{var A,N;const k=(N=(A=u.images)==null?void 0:A[0])==null?void 0:N.trim();if(k&&!Wr.current[k]){const q=new Image;k.startsWith("data:")||(q.crossOrigin="anonymous"),q.decoding="async",q.src=k,Wr.current[k]=q}})},[$t]);const Ks=()=>{var A;const u=window.location.href.split("#")[0],k=u.toLowerCase();if(k.startsWith("http://")||k.startsWith("https://"))return u;if((A=e.contact)!=null&&A.website&&e.contact.website.trim().length>0){const N=e.contact.website.trim();return!N.toLowerCase().startsWith("http://")&&!N.toLowerCase().startsWith("https://")?`https://${N}`:N}return""},wu=(u,k)=>`${(u||"producto").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9-_]+/g,"-").replace(/^-+|-+$/g,"")||"producto"}${k}`,ku=(u,k)=>{if(!u||!u.startsWith("data:image/"))return null;const A=u.indexOf(",");if(A===-1)return null;const N=u.substring(0,A).toLowerCase(),q=u.substring(A+1);if(!N.includes(";base64"))return null;let Q="image/jpeg",ae=".jpg";if(N.startsWith("data:image/png"))Q="image/png",ae=".png";else if(N.startsWith("data:image/jpeg")||N.startsWith("data:image/jpg"))Q="image/jpeg",ae=".jpg";else return null;try{const W=atob(q),Ue=W.length,Fe=new Uint8Array(Ue);for(let dt=0;dt<Ue;dt++)Fe[dt]=W.charCodeAt(dt);return new File([Fe],wu(k,ae),{type:Q,lastModified:Date.now()})}catch{return null}},$s=(u,k)=>{if(!u||!u.complete||!u.naturalWidth||!u.naturalHeight)return null;try{let A=u.naturalWidth||800,N=u.naturalHeight||600;const q=1200;(A>q||N>q)&&(A>N?(N=Math.round(N*q/A),A=q):(A=Math.round(A*q/N),N=q));const Q=document.createElement("canvas");Q.width=A,Q.height=N;const ae=Q.getContext("2d");if(!ae)return null;ae.fillStyle="#ffffff",ae.fillRect(0,0,A,N),ae.drawImage(u,0,0,A,N);const W=Q.toDataURL("image/jpeg",.92);return ku(W,k)}catch{return null}},ju=u=>{var Q,ae;if(mo.current[u.id])return mo.current[u.id];const k=(ae=(Q=u.images)==null?void 0:Q[0])==null?void 0:ae.trim();if(!k)return null;const A=ku(k,u.name);if(A)return mo.current[u.id]=A,A;const N=Wr.current[k];if(N&&N.complete&&N.naturalWidth>0){const W=$s(N,u.name);if(W)return mo.current[u.id]=W,W}const q=document.querySelectorAll("img");for(let W=0;W<q.length;W++){const Ue=q[W];if((Ue.getAttribute("src")===k||Ue.src===k)&&Ue.complete&&Ue.naturalWidth>0){const Fe=$s(Ue,u.name);if(Fe)return mo.current[u.id]=Fe,Fe}}return null},Y2=u=>{var N,q;const k=ju(u);if(k)return Promise.resolve(k);const A=(q=(N=u.images)==null?void 0:N[0])==null?void 0:q.trim();return A?new Promise(Q=>{const ae=new Image;A.startsWith("data:")||(ae.crossOrigin="anonymous"),ae.onload=()=>{Wr.current[A]=ae;const W=$s(ae,u.name);if(W){mo.current[u.id]=W,Q(W);return}Q(null)},ae.onerror=()=>{fetch(A).then(W=>W.blob()).then(W=>{const Ue=W.type==="image/png"?".png":".jpg",Fe=W.type==="image/png"?"image/png":"image/jpeg",dt=new File([W],wu(u.name,Ue),{type:Fe,lastModified:Date.now()});mo.current[u.id]=dt,Q(dt)}).catch(()=>Q(null))},ae.src=A}):Promise.resolve(null)},Nu=(u,k,A)=>{const N=Ks(),q=A?`Precio: $${k.price} ${k.currency||"USD"}`:`$${k.price} ${k.currency||"USD"}`,Q=(u||"").split(`
`),ae=[];for(const Fe of Q){if(Fe.includes("{imagen}")||Fe.includes("{url}")&&!N)continue;const dt=Fe.split("{nombre}").join(k.name||"").split("{categoria}").join(k.category||"General").split("{precio}").join(q).split("{descripcion}").join(k.description||"").split("{url}").join(N);dt.includes("content://")||dt.includes("file://")||ae.push(dt)}const W=[];let Ue=0;for(const Fe of ae)Fe.trim()===""?(Ue++,Ue<=1&&W.push("")):(Ue=0,W.push(Fe));return W.join(`
`).trim()},Go=u=>{const k=document.createElement("a");k.href=u,k.target="_blank",k.rel="noopener noreferrer",k.style.display="none",document.body.appendChild(k),k.click(),setTimeout(()=>{k.parentNode&&k.parentNode.removeChild(k)},150)},Cu=(u,k,A)=>{var q;const N=ju(u);if(N&&typeof navigator<"u"&&typeof navigator.share=="function"){let Q=!0;if(typeof navigator.canShare=="function")try{Q=navigator.canShare({files:[N]})}catch{Q=!0}if(Q){navigator.share({files:[N],title:u.name||"Producto",text:k}).catch(ae=>{ae&&ae.name==="AbortError"||navigator.share({files:[N],text:k}).catch(W=>{W&&W.name==="AbortError"||Go(A)})});return}}if(((q=u.images)==null?void 0:q.length)>0&&typeof navigator<"u"&&typeof navigator.share=="function"){Y2(u).then(Q=>{if(Q){let ae=!0;if(typeof navigator.canShare=="function")try{ae=navigator.canShare({files:[Q]})}catch{ae=!0}if(ae)return navigator.share({files:[Q],title:u.name||"Producto",text:k}).catch(W=>{if(!(W&&W.name==="AbortError"))return navigator.share({files:[Q],text:k})})}Go(A)}).catch(Q=>{Q&&Q.name==="AbortError"||Go(A)});return}Go(A)},Z2=()=>{var N;const u=Ks(),A=(((N=e.messages)==null?void 0:N.shareCatalog)||"Catálogo {nombre_catalogo}: {url}").split("{nombre_catalogo}").join(e.name).split("{url}").join(u);Go(`https://wa.me/?text=${encodeURIComponent(A)}`)},Su=(u,k)=>{var W;k&&(k.stopPropagation(),k.preventDefault());const A=((W=e.messages)==null?void 0:W.shareProduct)||"",q=!A||A.includes("Te comparto {nombre}")?`¡Hola! Mira este producto de nuestro catálogo:

📦 *Producto:* {nombre}
🏷️ *Categoría:* {categoria}

🌐 *Catálogo:* {url}`:A,Q=Nu(q,u,!1),ae=`https://wa.me/?text=${encodeURIComponent(Q)}`;Cu(u,Q,ae)},Q2=(u,k)=>{var ae,W;const A=((ae=e.messages)==null?void 0:ae.consultProduct)||`Hola, estoy interesado en consultar sobre el siguiente producto de su catálogo:

*Producto:* {nombre}
*Categoría:* {categoria}
{precio}

🌐 *Catálogo:* {url}

¿Podría brindarme más detalles?`,N=Nu(A,u,!0),q=(W=e.contact)!=null&&W.phone?e.contact.phone.replace(/[^0-9]/g,""):"",Q=q?`https://wa.me/${q}?text=${encodeURIComponent(N)}`:`https://wa.me/?text=${encodeURIComponent(N)}`;Cu(u,N,Q)},F2=()=>{var u,k;ee(!1);try{const A=window;if((u=A.AndroidBridge)!=null&&u.closeApp){A.AndroidBridge.closeApp();return}if((k=A.AndroidBridge)!=null&&k.exitApp){A.AndroidBridge.exitApp();return}}catch{}try{window.close()}catch{}try{window.location.replace("https://www.google.com")}catch{window.location.href="https://www.google.com"}setTimeout(()=>{try{window.location.href="https://www.google.com"}catch{}},50)};return l.jsxs("div",{className:`catalog-page-bg min-h-screen transition-colors duration-200 ${G2} relative flex flex-col ${T==="dark"?"dark bg-stone-950 text-stone-100":"bg-stone-100/70 text-stone-900"}`,children:[l.jsxs("header",{className:"sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs transition-all",children:[l.jsxs("div",{className:`relative overflow-hidden transition-all ${$?D?"py-5 sm:py-7 px-4 sm:px-6":"min-h-[160px] sm:min-h-[210px] md:min-h-[250px] py-10 sm:py-14 md:py-16 px-4 sm:px-8 flex flex-col justify-center":"py-3.5 px-4 sm:px-6"}`,children:[$?l.jsxs(l.Fragment,{children:[l.jsx("img",{src:$,alt:"",style:{objectPosition:`50% ${pe}%`,transform:`scale(${ce})`,transformOrigin:`50% ${pe}%`},className:`absolute inset-0 w-full h-full object-cover transition-all ${D?"blur-sm brightness-70":"brightness-95 contrast-[1.03]"}`}),l.jsx("div",{className:`absolute inset-0 transition-colors ${D?"bg-black/35 backdrop-blur-[2px]":Ee==="center"?"bg-gradient-to-t from-black/80 via-black/45 to-black/30 dark:from-stone-950/85 dark:via-black/60 dark:to-black/40":Ee==="right"?"bg-gradient-to-l from-black/80 via-black/50 to-black/20 dark:from-stone-950/85 dark:via-black/60 dark:to-stone-950/30":"bg-gradient-to-r from-black/80 via-black/50 to-black/20 dark:from-stone-950/85 dark:via-black/60 dark:to-stone-950/30"}`})]}):null,l.jsxs("div",{className:`max-w-7xl mx-auto w-full relative z-10 ${Ee==="center"?"relative flex items-center justify-center min-h-[56px]":Ee==="right"?"flex items-center justify-between gap-4 flex-row-reverse":"flex items-center justify-between gap-4"}`,children:[l.jsxs("div",{className:`min-w-0 ${Ee==="center"?"flex flex-col sm:flex-row items-center justify-center text-center gap-2 sm:gap-3.5 max-w-full px-16 sm:px-24 mx-auto":Ee==="right"?"flex items-center gap-3.5 text-right justify-end flex-row-reverse":"flex items-center gap-3.5 text-left justify-start"}`,children:[D?l.jsx("div",{className:"w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden shrink-0 flex items-center justify-center transition-all bg-white/90 dark:bg-stone-900/85 backdrop-blur-sm border border-stone-200/60 dark:border-stone-700/70 shadow-sm",children:l.jsx("img",{src:D,alt:e.name,className:"w-full h-full object-contain p-0.5"})}):null,l.jsxs("div",{className:`min-w-0 ${Ee==="center"?"text-center":Ee==="right"?"text-right":"text-left"}`,children:[e.name?l.jsx("h1",{className:`tracking-tight truncate leading-tight transition-colors ${$?D?"text-lg sm:text-2xl font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]":"text-xl sm:text-3xl md:text-4xl font-extrabold text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.95)]":"text-lg sm:text-2xl font-bold text-stone-900 dark:text-stone-100"}`,children:e.name}):null,Kr?l.jsx("p",{className:`leading-normal transition-colors ${$?D?"text-xs sm:text-sm text-stone-100/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] mt-0.5":"text-sm sm:text-base md:text-lg font-medium text-stone-100/95 drop-shadow-[0_2px_5px_rgba(0,0,0,0.9)] mt-1 sm:mt-1.5":"text-xs sm:text-sm text-stone-600 dark:text-stone-300 font-medium mt-0.5"}`,children:Kr}):null]})]}),l.jsxs("div",{className:`flex items-center gap-1.5 sm:gap-2 shrink-0 ${Ee==="center"?"absolute right-0 top-1/2 -translate-y-1/2 z-20":""}`,children:[a&&l.jsxs("button",{type:"button",id:"btn-nav-admin",onClick:a,className:`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${$?"bg-white/90 hover:bg-white text-stone-800 shadow-sm":"bg-stone-100 hover:bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700"}`,children:[l.jsx(br,{className:"w-3.5 h-3.5"})," Gestor"]}),l.jsx("button",{type:"button",id:"btn-theme-toggle",onClick:U,className:`p-2 rounded-xl transition-colors cursor-pointer ${$?"bg-white/85 dark:bg-stone-900/80 hover:bg-white dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 shadow-sm border border-stone-200/50 dark:border-stone-700/60":"text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"}`,title:T==="dark"?"Modo oscuro activado (clic para cambiar a claro)":"Modo claro activado (clic para cambiar a oscuro)","aria-label":T==="dark"?"Cambiar a modo claro":"Cambiar a modo oscuro",children:T==="dark"?l.jsx(ly,{className:"w-6 h-6 text-amber-300 fill-amber-300/20"}):l.jsx(py,{className:"w-6 h-6 text-amber-500"})}),l.jsx("button",{type:"button",id:"btn-header-menu",onClick:()=>z(!0),className:`p-2 rounded-xl transition-colors cursor-pointer ${$?"bg-white/85 dark:bg-stone-900/80 hover:bg-white dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 shadow-sm border border-stone-200/50 dark:border-stone-700/60":"text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"}`,"aria-label":"Abrir Menú",children:l.jsx(ny,{className:"w-6 h-6"})})]})]})]}),l.jsx("div",{className:`max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3 ${$?"border-t border-stone-200/70 bg-white/95":"pt-1 pb-3"}`,children:l.jsxs("div",{className:"flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-1 relative z-50",style:{position:"relative",zIndex:50},children:[l.jsxs("div",{className:"relative flex-1 min-w-0",children:[l.jsx($c,{className:"w-4 h-4 text-stone-500 dark:text-stone-300 absolute left-3.5 top-1/2 -translate-y-1/2"}),l.jsx("input",{type:"text",id:"catalog-search-input",value:r,onChange:u=>s(u.target.value),placeholder:"Buscar...",className:"w-full text-xs sm:text-sm pl-10 pr-4 py-2 bg-stone-50/90 border border-stone-200/90 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-400/20 text-stone-900 dark:text-stone-100"}),r&&l.jsx("button",{type:"button",onClick:()=>s(""),className:"absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-700 dark:text-stone-300 dark:hover:text-white cursor-pointer",children:l.jsx(st,{className:"w-4 h-4"})})]}),l.jsxs("div",{className:"relative shrink-0 z-50",ref:ue,children:[l.jsxs("button",{type:"button",id:"btn-catalog-sort",onClick:()=>{F(!Y),He(!1)},className:`p-2 sm:px-3 sm:py-2 border rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${Y||C!=="default"?"bg-stone-900 text-white border-stone-900 shadow-xs":"bg-stone-50/90 border-stone-200/90 hover:bg-stone-100 text-stone-700 dark:text-stone-200"}`,title:"Ordenar catálogo",children:[l.jsx(X1,{className:"w-4 h-4"}),l.jsx("span",{className:"hidden md:inline text-xs font-semibold",children:"Ordenar"})]}),Y&&l.jsxs("div",{className:"catalog-dropdown-menu absolute top-full right-0 sm:left-0 sm:right-auto mt-2 w-64 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-2xl py-1.5 z-[100] overflow-hidden",style:{position:"absolute",top:"100%",marginTop:"0.5rem",zIndex:999},children:[l.jsx("div",{className:"catalog-dropdown-header px-3.5 py-2 text-[11px] font-bold text-stone-600 dark:text-stone-300 uppercase tracking-wider border-b border-stone-200 dark:border-stone-700 bg-stone-50/80 dark:bg-stone-800/90",children:"Ordenar por"}),Xs.map(u=>{const k=C===u.id;return l.jsxs("button",{type:"button",onClick:()=>{_(u.id),F(!1)},className:`catalog-dropdown-item w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer text-left ${k?"bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-white font-semibold":"text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800/60"}`,children:[l.jsx("span",{className:"w-5 h-5 flex items-center justify-center shrink-0",children:u.icon}),l.jsx("span",{className:"flex-1 truncate",children:u.label}),k&&l.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-stone-900 dark:bg-amber-400 shrink-0"})]},u.id)})]})]}),l.jsxs("div",{className:"relative shrink-0 z-50",ref:vt,children:[l.jsxs("button",{type:"button",id:"btn-catalog-grid",onClick:()=>{He(!Ie),F(!1)},className:`p-2 sm:px-3 sm:py-2 border rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${Ie||L!==((ne==null?void 0:ne.layoutGrid)||"2x2")?"bg-stone-900 text-white border-stone-900 shadow-xs":"bg-stone-50/90 border-stone-200/90 hover:bg-stone-100 text-stone-700 dark:text-stone-200"}`,title:"Cambiar cuadrícula (1, 2, 3 columnas)",children:[l.jsx(Hm,{className:"w-4 h-4"}),l.jsx("span",{className:"hidden md:inline text-xs font-semibold",children:"Cuadrícula"})]}),Ie&&l.jsxs("div",{className:"catalog-dropdown-menu absolute top-full right-0 mt-2 w-56 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-2xl py-1.5 z-[100] overflow-hidden",style:{position:"absolute",top:"100%",marginTop:"0.5rem",zIndex:999},children:[l.jsx("div",{className:"catalog-dropdown-header px-3.5 py-2 text-[11px] font-bold text-stone-600 dark:text-stone-300 uppercase tracking-wider border-b border-stone-200 dark:border-stone-700 bg-stone-50/80 dark:bg-stone-800/90",children:"Cuadrícula"}),Fs.map(u=>{const k=L===u.id;return l.jsxs("button",{type:"button",onClick:()=>{J(u.id),He(!1)},className:`catalog-dropdown-item w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer text-left ${k?"bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-white font-semibold":"text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800/60"}`,children:[l.jsx("span",{className:"w-5 h-5 flex items-center justify-center shrink-0",children:u.icon}),l.jsx("span",{className:"flex-1 truncate",children:u.label}),k&&l.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-stone-900 dark:bg-amber-400 shrink-0"})]},u.id)})]})]})]}),l.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none relative z-10",style:{position:"relative",zIndex:10},children:(e.categories||["TODOS"]).map(u=>{const k=o===u&&!w;return l.jsx("button",{type:"button",onClick:()=>{n(u),S(!1),H(!1)},className:`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${k?"cat-pill-active text-white shadow-xs border-transparent":"cat-pill-inactive bg-white text-stone-600 border-stone-200/80 hover:bg-stone-50"}`,style:k?T==="dark"?{backgroundColor:"#211F1E",color:"#D49B72",borderColor:"#D49B72"}:{backgroundColor:In}:T==="dark"?{backgroundColor:"#1C1A19",color:"#827B76",borderColor:"#302D2B"}:void 0,children:u},u)})})]})})]}),l.jsxs("main",{className:"max-w-7xl mx-auto px-4 sm:px-6 pt-3 sm:pt-4 pb-6 flex-1 w-full",children:[w&&l.jsxs("div",{className:"mb-4 flex items-center gap-3.5 bg-white dark:bg-stone-900 px-4 py-3 rounded-2xl border border-stone-200/80 dark:border-stone-800 shadow-xs",children:[l.jsx("button",{type:"button",onClick:()=>{S(!1),H(!1)},className:"w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-white shadow-md transition-all cursor-pointer shrink-0 border border-stone-300 dark:border-stone-600 hover:border-stone-400",title:"Regresar al Inicio","aria-label":"Regresar al Inicio",children:l.jsx(Bi,{className:"w-5 h-5 sm:w-6 sm:h-6"})}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("h2",{className:"text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100",children:"Productos favoritos"}),l.jsx(Po,{className:"fav-icon-heart fav-is-active w-5 h-5 shrink-0",fill:"#ef4444"})]})]}),!w&&Yn.length>0&&l.jsx("div",{className:"relative mb-3.5 sm:mb-4 overflow-hidden",children:l.jsx("div",{ref:Js,className:"flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 scrollbar-none",style:{scrollbarWidth:"none",msOverflowStyle:"none"},children:Yn.map(u=>l.jsxs("div",{onClick:()=>g(u),className:`bg-white rounded-2xl p-4 border border-stone-200/70 shadow-xs flex items-center gap-4 relative overflow-hidden cursor-pointer hover:border-stone-300 hover:shadow-md transition-all active:scale-[0.99] ${Yn.length===1?"w-full":"w-[85%] sm:w-[460px] md:w-[500px] shrink-0 snap-start"}`,title:"Ver detalle del servicio",children:[u.image&&l.jsx("img",{src:u.image,alt:u.title,className:"w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-contain border border-stone-100 bg-stone-50 shrink-0"}),l.jsxs("div",{className:"flex-1 min-w-0",children:[l.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[u.badge&&l.jsx("span",{className:"px-2 py-0.5 bg-amber-100 text-amber-900 rounded-md text-[10px] font-bold uppercase",children:u.badge.toLowerCase().includes("promo")||u.badge.toLowerCase().includes("novedad")?"Servicios":u.badge}),l.jsx("h3",{className:"font-bold text-sm sm:text-base text-stone-900 truncate",children:u.title&&(u.title.toLowerCase().includes("promoc")||u.title.toLowerCase().includes("novedad"))?"Servicios":u.title})]}),u.content&&l.jsx("p",{className:"text-xs text-stone-600 line-clamp-2 leading-relaxed",children:u.content})]})]},u.id))})}),yu.length===0?l.jsxs("div",{className:"text-center py-16 bg-white rounded-2xl border border-stone-200/70 p-8 shadow-xs max-w-lg mx-auto",children:[l.jsxs("div",{className:"w-12 h-12 mx-auto mb-3 rounded-full bg-stone-100 flex items-center justify-center",children:[Io.icon==="heart"&&l.jsx(Po,{className:"fav-icon-heart fav-is-empty w-6 h-6 text-stone-900 dark:text-white"}),Io.icon==="search"&&l.jsx($c,{className:"w-6 h-6 text-stone-400"}),Io.icon==="category"&&l.jsx(ey,{className:"w-6 h-6 text-stone-400"}),Io.icon==="filter"&&l.jsx(br,{className:"w-6 h-6 text-stone-400"}),Io.icon==="package"&&l.jsx(iy,{className:"w-6 h-6 text-stone-400"})]}),l.jsx("p",{className:"text-stone-600 text-sm font-medium",children:Io.message}),(r||w||o!=="TODOS")&&l.jsx("button",{type:"button",onClick:()=>{s(""),n("TODOS"),S(!1),H(!1)},className:"mt-4 px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors",children:"Regresar al Inicio"})]}):l.jsx("div",{className:`grid ${L==="1x1"?"grid-cols-1 gap-4 sm:gap-6 max-w-3xl mx-auto w-full":L==="3x3"?"grid-cols-3 gap-2 sm:gap-3 md:gap-5":"grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6"}`,children:yu.map(u=>{const k=p.includes(u.id),A=O[u.id]||0,N=$r>0&&A===$r;return l.jsxs("div",{id:`product-card-${u.id}`,onClick:()=>vu(u),className:"product-card bg-white dark:bg-stone-900 rounded-2xl border border-stone-200/80 dark:border-stone-800 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden group cursor-pointer",children:[l.jsxs("div",{className:"relative w-full aspect-card bg-transparent overflow-hidden shrink-0",children:[l.jsx("img",{src:u.images[0],alt:u.name,className:"absolute inset-0 w-full h-full object-contain bg-transparent group-hover:scale-103 transition-transform duration-300"}),l.jsxs("div",{className:"btn-views-card absolute top-2 left-2 sm:top-2.5 sm:left-2.5 px-2 py-1 bg-white/95 dark:bg-stone-900/95 backdrop-blur-sm text-stone-700 dark:text-stone-200 border border-stone-200/80 dark:border-stone-700/80 rounded-lg sm:rounded-xl text-[10px] sm:text-[11px] font-bold flex items-center gap-1.5 shadow-sm z-10 transition-colors",children:[N?l.jsx(Ri,{className:"flame-icon-solid w-3.5 h-3.5 text-orange-500 fill-orange-500 shrink-0",style:{color:"#f97316",fill:"#f97316",stroke:"#f97316"}}):l.jsx(gs,{className:"icon-eye-neutral w-3.5 h-3.5 text-stone-900 dark:text-white shrink-0"}),l.jsx("span",{className:"font-bold text-stone-700 dark:text-stone-200",children:A})]}),l.jsx("button",{type:"button",onClick:q=>bu(u.id,q),className:"btn-favorite-card absolute top-2 right-2 sm:top-2.5 sm:right-2.5 p-1.5 sm:p-2 bg-white/95 dark:bg-stone-900/95 backdrop-blur-sm rounded-lg sm:rounded-xl text-stone-900 dark:text-white border border-stone-200/80 dark:border-stone-700/80 transition-colors shadow-sm cursor-pointer z-10",title:"Guardar favorito",children:l.jsx(Po,{className:`fav-icon-heart ${k?"fav-is-active scale-110":"fav-is-empty"} w-3.5 h-3.5 sm:w-4 sm:h-4 text-stone-900 dark:text-white`})})]}),l.jsxs("div",{className:`${L==="3x3"?"p-2 sm:p-3 md:p-4":L==="2x2"?"p-2.5 sm:p-3.5 md:p-4":"p-4 sm:p-5"} flex-1 flex flex-col justify-between`,children:[l.jsxs("div",{children:[l.jsx("h3",{className:"font-bold text-stone-900 dark:text-stone-100 text-xs sm:text-base leading-snug line-clamp-1 mb-1",children:u.name}),u.category&&l.jsx("div",{className:"mb-1",children:l.jsx("span",{className:"text-[10px] sm:text-[11px] font-semibold text-stone-600 dark:text-stone-300 uppercase tracking-wider truncate block",children:u.category})}),L==="1x1"&&u.description&&l.jsx("p",{className:"text-xs text-stone-600 dark:text-stone-300 line-clamp-2 leading-relaxed mb-3",children:u.description})]}),l.jsxs("div",{className:"pt-2 sm:pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between gap-1 sm:gap-2",children:[l.jsxs("span",{className:"text-xs sm:text-base font-bold text-stone-900 dark:text-stone-100 truncate",children:["$",u.price," ",l.jsx("span",{className:"text-[10px] sm:text-xs font-medium text-stone-600 dark:text-stone-300",children:u.currency||"USD"})]}),l.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[l.jsx("button",{type:"button",onClick:q=>Su(u,q),className:"btn-share-card p-1 sm:p-1.5 bg-white/95 dark:bg-stone-900/95 text-stone-900 dark:text-white rounded-lg sm:rounded-xl border border-stone-200/80 dark:border-stone-700/80 transition-colors shadow-2xs cursor-pointer flex items-center justify-center",title:"Compartir por WhatsApp",children:l.jsx(Ll,{className:"icon-share-neutral w-3.5 h-3.5 sm:w-4 sm:h-4 text-stone-900 dark:text-white"})}),L==="1x1"&&l.jsx("span",{className:"px-2 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-semibold text-white rounded-lg sm:rounded-xl shadow-2xs",style:{backgroundColor:In},children:"Detalles"})]})]})]})]},u.id)})})]}),l.jsx("footer",{className:"catalog-footer w-full shrink-0 mt-auto border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 pt-6 pb-12 sm:pb-8 px-4 text-center text-xs font-medium text-stone-700 dark:text-stone-300",children:l.jsx("div",{className:"max-w-7xl mx-auto px-2 leading-relaxed break-words whitespace-normal",children:l.jsx("p",{className:"leading-relaxed break-words whitespace-normal",children:(ne==null?void 0:ne.footerText)||`© ${new Date().getFullYear()} ${e.name}. Catálogo Digital.`})})}),i&&(()=>{const u=O[i.id]??i.views??1,k=$r>0&&u===$r,A=p.includes(i.id);return i.images[b]||i.images[0],l.jsx("div",{id:"product-detail-modal-overlay",style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fadeIn",onClick:()=>c(null),children:l.jsxs("div",{id:"product-detail-modal-card",style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain bg-white dark:bg-stone-900 rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[92vh] border border-stone-200 dark:border-stone-800 animate-scaleUp text-stone-900 dark:text-stone-100",onClick:N=>N.stopPropagation(),children:[l.jsxs("div",{className:"flex items-center justify-between px-5 py-3 border-b border-stone-100 dark:border-stone-800",children:[l.jsx("button",{type:"button",id:"btn-close-product-detail",onClick:()=>c(null),className:"w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-white shadow-md transition-all cursor-pointer shrink-0 border border-stone-300 dark:border-stone-600 hover:border-stone-400",title:"Regresar / Cerrar","aria-label":"Regresar o cerrar modal",children:l.jsx(Bi,{className:"w-5 h-5 sm:w-6 sm:h-6"})}),l.jsx("span",{className:"text-xs font-bold text-stone-600 dark:text-stone-300 uppercase tracking-wider",children:"Detalles del producto"}),l.jsx("div",{className:"w-10"})]}),l.jsxs("div",{ref:h,style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain p-4 sm:p-6 overflow-y-auto space-y-5",children:[l.jsxs("div",{className:"space-y-3",children:[l.jsxs("div",{id:"modal-main-image-zoom-trigger",onClick:()=>{x(!0),M(1)},style:{position:"relative",width:"100%",aspectRatio:"16 / 10",minHeight:"220px"},className:"aspect-modal-img relative w-full aspect-16/10 bg-[#fafaf9] dark:bg-[#1c1917] rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 cursor-zoom-in group flex items-center justify-center select-none",title:"Hacer clic para ampliar imagen",children:[(i.images.length>0?i.images:[""]).map((N,q)=>{const Q=q===b;return l.jsx("img",{src:N,alt:i.name,className:"modal-product-slide-img w-full h-full object-contain bg-transparent group-hover:scale-103 pointer-events-none",style:{opacity:Q?1:0,visibility:Q?"visible":"hidden",zIndex:Q?2:1}},q)}),i.images.length>1&&l.jsxs(l.Fragment,{children:[l.jsx("button",{type:"button",onClick:N=>{N.stopPropagation(),m(q=>q===0?i.images.length-1:q-1)},className:"absolute left-2.5 top-1/2 -translate-y-1/2 p-2 bg-white/85 dark:bg-stone-900/85 backdrop-blur-sm rounded-full shadow-md text-stone-700 dark:text-stone-200 hover:bg-white dark:hover:bg-stone-900 transition-all cursor-pointer z-10","aria-label":"Imagen anterior",children:l.jsx(Om,{className:"w-4 h-4 sm:w-5 sm:h-5"})}),l.jsx("button",{type:"button",onClick:N=>{N.stopPropagation(),m(q=>q===i.images.length-1?0:q+1)},className:"absolute right-2.5 top-1/2 -translate-y-1/2 p-2 bg-white/85 dark:bg-stone-900/85 backdrop-blur-sm rounded-full shadow-md text-stone-700 dark:text-stone-200 hover:bg-white dark:hover:bg-stone-900 transition-all cursor-pointer z-10","aria-label":"Imagen siguiente",children:l.jsx(_m,{className:"w-4 h-4 sm:w-5 sm:h-5"})})]})]}),i.images.length>1&&l.jsxs("div",{className:"space-y-1.5",children:[l.jsx("div",{children:l.jsx("span",{className:"text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider",children:"Productos Similares"})}),l.jsx("div",{className:"flex gap-2.5 overflow-x-auto pb-1.5 scrollbar-thin",children:i.images.map((N,q)=>{const Q=b===q;return l.jsx("button",{type:"button",onClick:()=>m(q),className:`w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 transition-all p-1 bg-stone-50 dark:bg-stone-800/80 cursor-pointer flex items-center justify-center ${Q?"border-2 border-amber-600 dark:border-amber-500 ring-2 ring-amber-600/30 dark:ring-amber-500/30 scale-102":"border border-stone-200 dark:border-stone-700 opacity-70 hover:opacity-100 hover:border-stone-400"}`,children:l.jsx("img",{src:N,alt:`Muestra ${q+1}`,className:"w-full h-full object-contain bg-transparent"})},q)})})]})]}),l.jsxs("div",{className:"space-y-4",children:[l.jsx("h2",{className:"text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-stone-50 leading-tight text-center",children:i.name}),l.jsxs("div",{className:"space-y-2",children:[i.category&&l.jsx("div",{children:l.jsx("span",{className:"inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider bg-[#634832] dark:bg-[#7d5c41] text-white shadow-sm border border-[#4d3625]/20",children:i.category})}),i.tags&&i.tags.length>0&&l.jsx("div",{className:"flex flex-wrap items-center gap-1.5",children:i.tags.map((N,q)=>l.jsxs("span",{className:"inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60",children:["#",N.replace(/^#/,"")]},q))})]}),l.jsxs("div",{className:"flex items-center gap-2 sm:gap-3 py-2 border-y border-stone-100 dark:border-stone-800",children:[l.jsxs("div",{className:"flex-none flex items-center justify-center gap-1 sm:gap-1.5 h-10 px-2.5 sm:px-3 rounded-xl text-xs font-bold border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800/80 text-stone-700 dark:text-stone-300 transition-colors whitespace-nowrap",children:[k?l.jsx(Ri,{className:"flame-icon-solid w-4 h-4 text-orange-500 fill-orange-500 shrink-0",style:{color:"#f97316",fill:"#f97316",stroke:"#f97316"}}):l.jsx(gs,{className:"icon-eye-neutral w-4 h-4 text-stone-900 dark:text-white shrink-0"}),l.jsxs("span",{children:[u," ",u===1?"vista":"vistas"]})]}),l.jsxs("button",{type:"button",onClick:()=>bu(i.id),className:"flex-1 min-w-0 flex items-center justify-center gap-1 sm:gap-1.5 h-10 px-2 sm:px-3 rounded-xl text-xs font-semibold border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800/80 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 transition-all cursor-pointer",title:"Guardar producto en favoritos",children:[l.jsx(Po,{className:`fav-icon-heart ${A?"fav-is-active scale-110":"fav-is-empty"} w-4 h-4 shrink-0 text-stone-900 dark:text-white transition-transform`,fill:A?"#ef4444":"none"}),l.jsx("span",{className:"truncate",children:A?"Guardado":"Guardar"})]}),l.jsxs("button",{type:"button",onClick:()=>Su(i),className:"flex-1 min-w-0 flex items-center justify-center gap-1 sm:gap-1.5 h-10 px-2 sm:px-3 rounded-xl text-xs font-semibold bg-stone-50 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 transition-all cursor-pointer whitespace-nowrap",title:"Compartir enlace del producto",children:[l.jsx(Ll,{className:"icon-share-neutral w-4 h-4 text-stone-900 dark:text-white shrink-0"}),l.jsx("span",{className:"whitespace-nowrap",children:"Compartir"})]})]}),i.description&&l.jsx("p",{className:"text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed whitespace-pre-line",children:i.description}),(i.dimensions||i.material||i.moq&&i.moq>0)&&l.jsx("div",{className:"p-3 sm:p-3.5 bg-stone-50 dark:bg-stone-800/50 rounded-xl border border-stone-200/80 dark:border-stone-700/80 text-xs sm:text-sm text-stone-700 dark:text-stone-300",children:l.jsxs("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-1.5",children:[i.dimensions&&l.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[l.jsx("span",{className:"text-base select-none",children:"📐"}),l.jsx("span",{className:"text-stone-600 dark:text-stone-300 font-medium",children:"Medidas:"}),l.jsx("span",{className:"font-semibold text-stone-900 dark:text-stone-100",children:i.dimensions})]}),i.dimensions&&i.material&&l.jsx("span",{className:"text-stone-300 dark:text-stone-600 hidden sm:inline select-none",children:"|"}),i.material&&l.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[l.jsx("span",{className:"text-base select-none",children:"🪵"}),l.jsx("span",{className:"text-stone-600 dark:text-stone-300 font-medium",children:"Materiales:"}),l.jsx("span",{className:"font-semibold text-stone-900 dark:text-stone-100",children:i.material})]}),(i.dimensions||i.material)&&i.moq&&i.moq>0&&l.jsx("span",{className:"text-stone-300 dark:text-stone-600 hidden sm:inline select-none",children:"|"}),i.moq&&i.moq>0?l.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[l.jsx("span",{className:"text-base select-none",children:"📦"}),l.jsx("span",{className:"text-stone-600 dark:text-stone-300 font-medium",children:"Pedido Mínimo:"}),l.jsxs("span",{className:"font-semibold text-stone-900 dark:text-stone-100",children:[i.moq," unidades"]})]}):null]})}),l.jsx("div",{className:"p-4 rounded-2xl bg-amber-500/10 dark:bg-amber-400/10 border border-amber-500/20 dark:border-amber-400/20 flex items-center justify-between",children:l.jsxs("div",{children:[l.jsx("span",{className:"text-xs uppercase font-extrabold tracking-wider text-amber-800 dark:text-amber-400 block",children:"Precio FOB"}),l.jsxs("div",{className:"text-2xl sm:text-3xl font-black text-stone-900 dark:text-stone-50",children:["$",i.price," ",l.jsx("span",{className:"text-sm font-semibold text-stone-600 dark:text-stone-300",children:i.currency||"USD"})]})]})}),l.jsx("div",{children:l.jsxs("button",{type:"button",id:"btn-whatsapp-consult",onClick:()=>Q2(i),className:"w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl text-base font-bold shadow-lg shadow-emerald-600/25 transition-all cursor-pointer",children:[l.jsx(vs,{className:"w-5 h-5 fill-white"}),l.jsx("span",{children:"Consultar por WhatsApp"})]})}),(()=>{const N=Array.isArray(i.affiliateLinks)?i.affiliateLinks.filter(q=>q&&typeof q.url=="string"&&/^https?:\/\/.+/i.test(q.url.trim())):[];return N.length===0?null:l.jsxs("div",{className:"p-4 sm:p-5 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200/80 dark:border-stone-700/80 space-y-3 text-center",children:[l.jsxs("div",{children:[l.jsx("h3",{className:"text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100 leading-snug text-center",children:"¿Te gusta este diseño?"}),l.jsx("p",{className:"text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-0.5 text-center",children:"Puedes conseguirlo aquí"})]}),l.jsx("div",{className:"space-y-2",children:N.map((q,Q)=>{const ae=q.icon&&typeof q.icon=="string"?q.icon.trim():"";return l.jsxs("a",{href:q.url.trim(),target:"_blank",rel:"noopener noreferrer",className:"w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-100 border border-stone-200 dark:border-stone-700 rounded-xl text-xs sm:text-sm font-semibold shadow-2xs transition-all cursor-pointer",children:[ae?l.jsx("img",{src:ae,alt:"",className:"w-5 h-5 object-contain shrink-0"}):null,l.jsx("span",{children:"Ver diseño disponible"})]},Q)})}),l.jsx("p",{className:"text-[11px] text-stone-400 dark:text-stone-400 leading-snug text-center pt-0.5",children:"Enlaces de afiliado"})]})})(),xu.length>0&&l.jsxs("div",{className:"pt-4 border-t border-stone-200 dark:border-stone-800",children:[l.jsx("h3",{className:"text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-3",children:"Productos relacionados"}),l.jsx("div",{className:"grid grid-cols-3 gap-2.5 sm:gap-3",children:xu.map(N=>l.jsxs("div",{onClick:()=>vu(N),className:"group/rel flex flex-col bg-stone-50 dark:bg-stone-800/50 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl p-2 border border-stone-200/80 dark:border-stone-700/80 transition-all cursor-pointer hover:shadow-sm",children:[l.jsx("div",{className:"w-full aspect-square bg-transparent rounded-lg overflow-hidden mb-1.5 flex items-center justify-center p-1",children:l.jsx("img",{src:N.images[0],alt:N.name,className:"w-full h-full object-contain group-hover/rel:scale-105 transition-transform"})}),l.jsx("p",{className:"text-xs font-semibold text-stone-800 dark:text-stone-200 line-clamp-1 mb-0.5",children:N.name}),l.jsxs("p",{className:"text-[11px] font-bold text-amber-700 dark:text-amber-400",children:["$",N.price," ",l.jsx("span",{className:"text-[9px] font-medium text-stone-600 dark:text-stone-300",children:N.currency||"USD"})]})]},N.id))})]})]})]})]})})})(),f&&i&&(()=>{const u=i.images[b]||i.images[0];return l.jsxs("div",{id:"image-zoom-modal-overlay",className:"modal-overscroll-contain overscroll-contain fixed inset-0 z-[100] bg-stone-100/98 dark:bg-stone-950/98 text-stone-900 dark:text-stone-100 backdrop-blur-md flex flex-col justify-between p-3 sm:p-5 animate-fadeIn",style:{zIndex:100,overscrollBehavior:"contain"},onClick:()=>x(!1),children:[l.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-stone-200 dark:border-white/10",onClick:k=>k.stopPropagation(),children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("button",{type:"button",id:"btn-close-zoom",onClick:()=>x(!1),className:"w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-white shadow-md transition-all cursor-pointer shrink-0 border border-stone-300 dark:border-stone-600 hover:border-stone-400",title:"Cerrar zoom","aria-label":"Cerrar zoom",children:l.jsx(Bi,{className:"w-5 h-5 sm:w-6 sm:h-6"})}),l.jsx("span",{className:"text-xs text-stone-600 dark:text-stone-300 font-medium hidden sm:inline truncate max-w-xs ml-1",children:i.name})]}),l.jsxs("div",{className:"flex items-center gap-1.5 sm:gap-2",children:[l.jsx("button",{type:"button",onClick:()=>M(k=>Math.max(1,+(k-.5).toFixed(1))),disabled:y<=1,className:"p-1.5 sm:px-2.5 sm:py-1 bg-stone-200/80 hover:bg-stone-300 dark:bg-white/10 dark:hover:bg-white/20 disabled:opacity-40 text-stone-800 dark:text-white rounded-lg text-xs font-bold transition-colors cursor-pointer",title:"Reducir zoom",children:l.jsx(xy,{className:"w-4 h-4"})}),l.jsxs("span",{className:"text-xs font-mono font-semibold px-1 min-w-12 text-center text-stone-800 dark:text-white",children:[Math.round(y*100),"%"]}),l.jsx("button",{type:"button",onClick:()=>M(k=>Math.min(3,+(k+.5).toFixed(1))),disabled:y>=3,className:"p-1.5 sm:px-2.5 sm:py-1 bg-stone-200/80 hover:bg-stone-300 dark:bg-white/10 dark:hover:bg-white/20 disabled:opacity-40 text-stone-800 dark:text-white rounded-lg text-xs font-bold transition-colors cursor-pointer",title:"Aumentar zoom",children:l.jsx(R2,{className:"w-4 h-4"})}),y>1&&l.jsx("button",{type:"button",onClick:()=>M(1),className:"text-[11px] px-2 py-1 bg-stone-200/80 hover:bg-stone-300 dark:bg-white/10 dark:hover:bg-white/20 text-stone-700 dark:text-stone-300 rounded-lg transition-colors cursor-pointer",children:"100%"})]})]}),l.jsxs("div",{style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain flex-1 overflow-auto flex items-center justify-center p-2 sm:p-4 cursor-pointer relative",onClick:k=>{k.stopPropagation(),M(A=>A>1?1:2)},children:[l.jsx("img",{src:u,alt:i.name,className:"max-w-full max-h-[75vh] object-contain transition-transform duration-200 select-none drop-shadow-2xl",style:{transform:`scale(${y})`}}),i.images.length>1&&l.jsxs(l.Fragment,{children:[l.jsx("button",{type:"button",onClick:k=>{k.stopPropagation(),m(A=>A===0?i.images.length-1:A-1)},className:"absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-black/60 hover:bg-black/90 text-white rounded-full transition-all cursor-pointer backdrop-blur-md","aria-label":"Anterior imagen",children:l.jsx(Om,{className:"w-5 h-5 sm:w-6 sm:h-6"})}),l.jsx("button",{type:"button",onClick:k=>{k.stopPropagation(),m(A=>A===i.images.length-1?0:A+1)},className:"absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-black/60 hover:bg-black/90 text-white rounded-full transition-all cursor-pointer backdrop-blur-md","aria-label":"Siguiente imagen",children:l.jsx(_m,{className:"w-5 h-5 sm:w-6 sm:h-6"})})]})]}),i.images.length>1&&l.jsx("div",{className:"pt-2 border-t border-white/10 flex items-center justify-center gap-2 overflow-x-auto pb-1",onClick:k=>k.stopPropagation(),children:i.images.map((k,A)=>l.jsx("button",{type:"button",onClick:()=>m(A),className:`w-12 h-12 rounded-lg overflow-hidden shrink-0 transition-all p-1 bg-white/5 cursor-pointer ${b===A?"border-2 border-amber-500 ring-2 ring-amber-500/40 scale-105":"border border-white/20 opacity-60 hover:opacity-100"}`,children:l.jsx("img",{src:k,alt:"",className:"w-full h-full object-contain bg-transparent"})},A))})]})})(),R&&l.jsx("div",{id:"drawer-overlay",style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs animate-fadeIn",onClick:()=>z(!1),children:l.jsxs("div",{id:"drawer-panel",style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain w-80 max-w-full bg-white dark:bg-stone-900 h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto animate-slideInRight",onClick:u=>u.stopPropagation(),children:[l.jsxs("div",{children:[l.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-stone-100 dark:border-stone-800 mb-4",children:[l.jsxs("div",{className:"flex items-center gap-2.5",children:[D?l.jsx("img",{src:D,alt:"",className:"w-8 h-8 rounded-lg object-contain border border-stone-200"}):null,l.jsx("h3",{className:"font-bold text-stone-900 dark:text-stone-100 text-base truncate",children:e.name})]}),l.jsx("button",{type:"button",onClick:()=>z(!1),className:"p-1 text-stone-500 hover:text-stone-800 dark:text-stone-300 dark:hover:text-white rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer",children:l.jsx(st,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"space-y-1.5",children:[(e.menuOptions||[]).filter(u=>u.visible).map(u=>{const k=u.color&&u.color!=="neutral"?{color:u.color}:void 0;return l.jsxs("button",{type:"button",onClick:()=>{var A,N,q;if(z(!1),u.id==="all_products")H(!1),s(""),n("TODOS"),S(!1);else if(u.id==="favorites")H(!0),S(!0);else if(u.id==="share")Z2();else if(u.id==="whatsapp"){const Q=(A=e.contact)!=null&&A.phone?e.contact.phone.replace(/[^0-9]/g,""):"",ae=u.content!==void 0&&u.content!==""?u.content:((N=e.messages)==null?void 0:N.contactWhatsapp)||"Hola, me interesa ver más detalles de tu catálogo.",W=Ks(),Ue=ae.split("{nombre_catalogo}").join(e.name||"").split("{empresa}").join(((q=e.contact)==null?void 0:q.company)||e.name||"").split("{url}").join(W).trim();Go(Q?`https://wa.me/${Q}?text=${encodeURIComponent(Ue)}`:`https://wa.me/?text=${encodeURIComponent(Ue)}`)}else u.id==="company"?(H(!0),P("company")):u.id==="about"?(H(!0),P("about")):u.id==="how_it_works"&&(H(!0),P("how_it_works"))},className:"w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-stone-700 hover:text-stone-950 hover:bg-stone-50 rounded-xl transition-colors text-left cursor-pointer",children:[(u.id==="favorites"||u.iconName==="Heart")&&l.jsx(Po,{className:"fav-icon-heart fav-is-active w-4 h-4 text-stone-900 dark:text-white shrink-0",fill:"#ef4444"}),u.id!=="favorites"&&u.iconName==="Share2"&&l.jsx(Ll,{className:"icon-share-neutral w-4 h-4 text-stone-900 dark:text-white shrink-0"}),u.id!=="favorites"&&u.iconName==="ShoppingBag"&&l.jsx(b2,{className:"w-4 h-4 text-stone-900 dark:text-white shrink-0",style:k}),u.id!=="favorites"&&u.iconName==="Package"&&l.jsx(uu,{className:"w-4 h-4 text-stone-900 dark:text-white shrink-0",style:k}),u.id!=="favorites"&&u.iconName==="LayoutGrid"&&l.jsx(Hm,{className:"w-4 h-4 text-stone-900 dark:text-white shrink-0",style:k}),u.id!=="favorites"&&u.iconName==="Tag"&&l.jsx(mu,{className:"w-4 h-4 text-stone-900 dark:text-white shrink-0",style:k}),u.id!=="favorites"&&u.iconName==="Phone"&&l.jsx(vs,{className:"w-4 h-4 text-emerald-500 shrink-0",style:k}),u.id!=="favorites"&&u.iconName==="MessageCircle"&&l.jsx($g,{className:"w-4 h-4 text-emerald-500 shrink-0",style:k}),u.id!=="favorites"&&u.iconName==="Building"&&l.jsx(su,{className:"w-4 h-4 text-amber-500 shrink-0",style:k}),u.id!=="favorites"&&u.iconName==="Info"&&l.jsx(Kc,{className:"w-4 h-4 text-indigo-500 shrink-0",style:k}),u.id!=="favorites"&&u.iconName==="HelpCircle"&&l.jsx(Pc,{className:"w-4 h-4 text-violet-500 shrink-0",style:k}),u.id!=="favorites"&&u.iconName==="Sparkles"&&l.jsx(Ys,{className:"w-4 h-4 text-amber-500 shrink-0",style:k}),u.id!=="favorites"&&u.iconName==="Star"&&l.jsx(k2,{className:"w-4 h-4 text-amber-500 shrink-0",style:k}),u.id!=="favorites"&&u.iconName==="Globe"&&l.jsx(iu,{className:"w-4 h-4 text-sky-500 shrink-0",style:k}),u.id!=="favorites"&&u.iconName==="Mail"&&l.jsx(cu,{className:"w-4 h-4 text-indigo-500 shrink-0",style:k}),u.id!=="favorites"&&u.iconName==="MapPin"&&l.jsx(du,{className:"w-4 h-4 text-rose-500 shrink-0",style:k}),l.jsx("span",{children:u.label})]},u.id)}),a&&l.jsxs("button",{type:"button",onClick:()=>{z(!1),a()},className:"w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 rounded-xl transition-colors text-left border-t border-stone-100 mt-2 pt-3 cursor-pointer",children:[l.jsx(br,{className:"w-4 h-4 text-stone-600"}),l.jsx("span",{children:"Panel de Administración"})]}),l.jsxs("button",{type:"button",onClick:()=>{z(!1),ee(!0)},className:"w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-colors text-left cursor-pointer",children:[l.jsx(Fg,{className:"w-4 h-4"}),l.jsx("span",{children:"Salir del Catálogo"})]})]})]}),l.jsx("div",{className:"drawer-footer-company pt-4 border-t border-stone-200 dark:border-stone-800 text-xs font-semibold text-stone-700 dark:text-stone-300 text-center",children:((zu=e.contact)==null?void 0:zu.company)||e.name})]})}),V&&l.jsx("div",{id:"standalone-info-modal",style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn",onClick:()=>{P(null),H(!1)},children:l.jsx("div",{style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain bg-white rounded-2xl shadow-2xl max-w-lg w-full p-5 sm:p-6 border border-stone-100 max-h-[90vh] flex flex-col",onClick:u=>u.stopPropagation(),children:V==="how_it_works"?l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"flex items-center justify-between pb-3.5 border-b border-stone-100 shrink-0",children:[l.jsxs("div",{className:"flex items-center gap-3",children:[l.jsx("div",{className:"w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-200/50",children:l.jsx(Pc,{className:"w-5 h-5 text-amber-500"})}),l.jsxs("div",{children:[l.jsx("h3",{className:"font-bold text-stone-900 dark:text-stone-100 text-base sm:text-lg leading-tight",children:((Du=(e.menuOptions||[]).find(u=>u.id==="how_it_works"))==null?void 0:Du.label)||"¿Cómo funciona?"}),l.jsx("p",{className:"text-xs text-stone-600 dark:text-stone-300 font-medium mt-0.5",children:((Tu=(e.menuOptions||[]).find(u=>u.id==="how_it_works"))==null?void 0:Tu.content)||"¿Cómo usar este catálogo?"})]})]}),l.jsx("button",{type:"button",onClick:()=>{P(null),H(!1)},className:"p-1.5 text-stone-400 hover:text-stone-600 rounded-xl hover:bg-stone-100 transition-colors cursor-pointer","aria-label":"Cerrar",children:l.jsx(st,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"overflow-y-auto pt-3.5 pb-1 space-y-2.5 flex-1 pr-1",children:[l.jsx("p",{className:"text-xs text-stone-600 leading-relaxed mb-3",children:"Sigue estos sencillos pasos para sacarle el máximo provecho a nuestra plataforma de exhibición digital:"}),(((Ou=(e.menuOptions||[]).find(u=>u.id==="how_it_works"))==null?void 0:Ou.steps)||[{title:"Explora sin compromiso",desc:"Este es un catálogo 100% de exhibición."},{title:"Contacta si te gusta",desc:"¿Viste algo que te encantó? Puedes contactarnos y pedir más detalles."},{title:"Encuentra lo que buscas",desc:"Usa el buscador por nombre, categoría o material para ir directo al grano."},{title:"Guarda tus favoritos",desc:"Haz clic en el corazón ❤️ para marcar tus piezas preferidas y encontrarlas fácilmente después."},{title:"Comparte con quien quieras",desc:"¿Tienes un amigo al que le encantaría esto? Compártelo directamente por WhatsApp con un solo toque."}]).map((u,k)=>l.jsxs("div",{className:"flex items-start gap-3 p-3 bg-stone-50/80 rounded-xl border border-stone-200/60",children:[l.jsx("span",{className:"w-6 h-6 rounded-full bg-stone-900 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-2xs",children:k+1}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("h4",{className:"font-bold text-stone-900 text-xs sm:text-sm",children:u.title}),l.jsx("p",{className:"text-[11px] sm:text-xs text-stone-600 mt-0.5 leading-relaxed",children:u.desc})]})]},k))]})]}):l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-stone-100 mb-4 shrink-0",children:[l.jsxs("h3",{className:"font-bold text-stone-900 text-base",children:[V==="company"&&(((_u=(e.menuOptions||[]).find(u=>u.id==="company"))==null?void 0:_u.label)||"Información de la Empresa"),V==="about"&&(((Bu=(e.menuOptions||[]).find(u=>u.id==="about"))==null?void 0:Bu.label)||"Información del Catálogo")]}),l.jsx("button",{type:"button",onClick:()=>{P(null),H(!1)},className:"p-1 text-stone-400 hover:text-stone-600 rounded-lg cursor-pointer","aria-label":"Cerrar",children:l.jsx(st,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"overflow-y-auto flex-1",children:[V==="company"&&l.jsxs("div",{className:"space-y-3 text-xs text-stone-600",children:[((Ru=e.contact)==null?void 0:Ru.company)&&l.jsxs("p",{children:[l.jsx("strong",{className:"text-stone-800",children:"Empresa:"})," ",e.contact.company]}),((Hu=e.contact)==null?void 0:Hu.name)&&l.jsxs("p",{children:[l.jsx("strong",{className:"text-stone-800",children:"Contacto:"})," ",e.contact.name]}),((Uu=e.contact)==null?void 0:Uu.phone)&&l.jsxs("p",{children:[l.jsx("strong",{className:"text-stone-800",children:"Teléfono:"})," ",e.contact.phone]}),((Lu=e.contact)==null?void 0:Lu.email)&&l.jsxs("p",{children:[l.jsx("strong",{className:"text-stone-800",children:"Correo:"})," ",e.contact.email]}),((qu=e.contact)==null?void 0:qu.address)&&l.jsxs("p",{children:[l.jsx("strong",{className:"text-stone-800",children:"Ubicación:"})," ",e.contact.address]}),((Vu=e.contact)==null?void 0:Vu.website)&&l.jsxs("p",{children:[l.jsx("strong",{className:"text-stone-800",children:"Web:"})," ",e.contact.website]}),((Iu=(e.menuOptions||[]).find(u=>u.id==="company"))==null?void 0:Iu.content)&&l.jsx("p",{className:"pt-2 border-t border-stone-100 whitespace-pre-line",children:(Gu=(e.menuOptions||[]).find(u=>u.id==="company"))==null?void 0:Gu.content})]}),V==="about"&&l.jsx("div",{className:"text-xs text-stone-600 leading-relaxed whitespace-pre-line",children:e.description||((Yu=(e.menuOptions||[]).find(u=>u.id==="about"))==null?void 0:Yu.content)||"Catálogo de exhibición de productos de alta calidad."})]})]})})}),d&&l.jsx("div",{id:"promo-detail-modal",style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn",onClick:()=>g(null),children:l.jsxs("div",{style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain bg-white rounded-2xl shadow-2xl max-w-lg w-full p-5 sm:p-6 border border-stone-100 max-h-[90vh] flex flex-col animate-fadeIn",onClick:u=>u.stopPropagation(),children:[l.jsxs("div",{className:"flex items-start justify-between gap-3 pb-3 border-b border-stone-100 shrink-0",children:[l.jsx("div",{className:"flex items-center gap-2 flex-wrap",children:d.badge?l.jsx("span",{className:"px-2.5 py-1 bg-amber-100 text-amber-900 rounded-md text-xs font-bold uppercase tracking-wider",children:d.badge.toLowerCase().includes("promo")||d.badge.toLowerCase().includes("novedad")?"Servicios":d.badge}):l.jsx("span",{className:"px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200/60 rounded-md text-xs font-bold uppercase tracking-wider",children:"Servicios"})}),l.jsx("button",{type:"button",onClick:()=>g(null),className:"p-1.5 text-stone-400 hover:text-stone-600 rounded-xl hover:bg-stone-100 transition-colors cursor-pointer","aria-label":"Cerrar",children:l.jsx(st,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"overflow-y-auto py-4 flex-1 space-y-4 pr-1",children:[l.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-stone-900 leading-snug",children:d.title&&!d.title.toLowerCase().includes("promoc")&&!d.title.toLowerCase().includes("novedad")?d.title:"Servicios"}),d.image&&l.jsx("div",{className:"w-full rounded-2xl overflow-hidden bg-stone-50 border border-stone-200/60 flex items-center justify-center max-h-72",children:l.jsx("img",{src:d.image,alt:d.title,className:"w-full max-h-72 object-contain"})}),d.content&&l.jsx("div",{className:"text-sm text-stone-700 leading-relaxed whitespace-pre-line",children:d.content})]}),l.jsx("div",{className:"pt-3 border-t border-stone-100 flex justify-end shrink-0",children:l.jsx("button",{type:"button",onClick:()=>g(null),className:"w-full sm:w-auto px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors shadow-2xs",children:"Cerrar"})})]})}),l.jsx(Dy,{isOpen:Z,onCancel:()=>ee(!1),onConfirmExit:F2,primaryColor:In,fontFamily:Gn}),l.jsx("button",{type:"button",id:"btn-scroll-top",onClick:Qs,className:`fixed ${a?"bottom-16 right-4 sm:bottom-18 sm:right-5":"bottom-5 right-5 sm:bottom-6 sm:right-6"} z-40 w-10 h-10 sm:w-11 sm:h-11 bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-white rounded-full shadow-md border border-stone-300 dark:border-stone-600 hover:border-stone-400 backdrop-blur-sm transition-all duration-300 cursor-pointer flex items-center justify-center ${Fr?"opacity-100 translate-y-0 pointer-events-auto":"opacity-0 translate-y-4 pointer-events-none"}`,title:"Subir al inicio","aria-label":"Subir al inicio",children:l.jsx(hg,{className:"w-5 h-5 text-stone-800 dark:text-white"})})]})}function Oy({projects:e,activeProjectId:t,onSelectProject:a,onAddProject:o,onRenameProject:n,onDeleteProject:r,onReorderProject:s}){const[i,c]=j.useState(!1),[d,g]=j.useState(""),[b,m]=j.useState(!1),f=j.useRef(null),x=e.findIndex(B=>B.id===t),y=e[x]||e[0];j.useEffect(()=>{i&&(g((y==null?void 0:y.name)||""),setTimeout(()=>{var B,H;(B=f.current)==null||B.focus(),(H=f.current)==null||H.select()},50))},[i,y]);const M=()=>{g((y==null?void 0:y.name)||""),c(!0)},h=()=>{d.trim()&&y&&n(y.id,d.trim()),c(!1)},p=()=>{c(!1)},v=B=>{B.key==="Enter"?(B.preventDefault(),h()):B.key==="Escape"&&(B.preventDefault(),p())},w=()=>{o()},S=x<=0,R=x>=e.length-1,z=e.length>1;return l.jsxs("div",{className:"bg-white dark:bg-stone-900 rounded-2xl p-4 sm:p-5 border border-stone-200/80 dark:border-stone-800 shadow-sm transition-all mb-4",children:[l.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4",children:[l.jsxs("div",{className:"flex-1 min-w-0 space-y-2",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-wrap text-xs text-stone-500 dark:text-stone-400 font-medium",children:[l.jsxs("span",{className:"flex items-center gap-1 font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider",children:[l.jsx(oy,{className:"w-3.5 h-3.5"}),"Catálogo Activo:"]}),l.jsxs("span",{className:"px-2 py-0.5 bg-stone-100 dark:bg-stone-800 rounded-md font-semibold text-stone-700 dark:text-stone-300",children:[x+1," de ",e.length]}),x===0&&l.jsx("span",{className:"px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/60 rounded-md text-[10px] font-bold uppercase tracking-wider",children:"Predeterminado al abrir"})]}),i?l.jsxs("div",{className:"flex items-center gap-2 max-w-md",children:[l.jsx("input",{ref:f,type:"text",value:d,onChange:B=>g(B.target.value),onKeyDown:v,placeholder:"Nombre del catálogo...",className:"flex-1 px-3 py-2 text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100 bg-stone-50 dark:bg-stone-800 border border-amber-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400/40"}),l.jsx("button",{type:"button",onClick:h,className:"p-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl shadow-xs transition-colors cursor-pointer",title:"Guardar nombre","aria-label":"Guardar nombre",children:l.jsx(wo,{className:"w-4 h-4"})}),l.jsx("button",{type:"button",onClick:p,className:"p-2 bg-stone-200 dark:bg-stone-700 hover:bg-stone-300 dark:hover:bg-stone-600 text-stone-700 dark:text-stone-200 rounded-xl transition-colors cursor-pointer",title:"Cancelar","aria-label":"Cancelar",children:l.jsx(st,{className:"w-4 h-4"})})]}):l.jsxs("div",{className:"flex items-center gap-3 flex-wrap",children:[l.jsxs("div",{className:"relative min-w-[220px] max-w-xs sm:max-w-sm flex-1",children:[l.jsx("select",{value:t,onChange:B=>a(B.target.value),className:"w-full pl-3 pr-8 py-2 text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100 bg-stone-50 dark:bg-stone-800/80 border border-stone-300 dark:border-stone-700 rounded-xl focus:outline-none focus:border-amber-500 cursor-pointer appearance-none transition-colors",children:e.map((B,H)=>l.jsxs("option",{value:B.id,children:[H+1,". ",B.name||"Sin nombre"," ",H===0?"★ (Principal)":""]},B.id))}),l.jsx("div",{className:"absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400",children:l.jsx(Yt,{className:"w-4 h-4"})})]}),l.jsxs("button",{type:"button",onClick:M,className:"p-2 text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-100 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold",title:"Editar nombre del catálogo","aria-label":"Editar nombre del catálogo",children:[l.jsx(Gs,{className:"w-3.5 h-3.5"}),l.jsx("span",{className:"hidden sm:inline",children:"Renombrar"})]})]})]}),l.jsxs("div",{className:"flex items-center gap-2 self-start md:self-center flex-wrap shrink-0",children:[l.jsxs("button",{type:"button",disabled:S,onClick:()=>s(t,"up"),className:`p-2 rounded-xl border transition-colors flex items-center gap-1 text-xs font-semibold ${S?"opacity-40 cursor-not-allowed border-stone-200 dark:border-stone-800 text-stone-400":"border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"}`,title:S?"Ya es el primer catálogo (predeterminado)":"Mover hacia arriba (el primero se abre por defecto al iniciar)","aria-label":"Mover catálogo hacia arriba",children:[l.jsx(Pt,{className:"w-4 h-4"}),l.jsx("span",{className:"hidden sm:inline",children:"Subir"})]}),l.jsxs("button",{type:"button",disabled:R,onClick:()=>s(t,"down"),className:`p-2 rounded-xl border transition-colors flex items-center gap-1 text-xs font-semibold ${R?"opacity-40 cursor-not-allowed border-stone-200 dark:border-stone-800 text-stone-400":"border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"}`,title:R?"Ya es el último catálogo":"Mover hacia abajo","aria-label":"Mover catálogo hacia abajo",children:[l.jsx(Yt,{className:"w-4 h-4"}),l.jsx("span",{className:"hidden sm:inline",children:"Bajar"})]}),l.jsxs("button",{type:"button",disabled:!z,onClick:()=>m(!0),className:`p-2 rounded-xl border transition-colors flex items-center gap-1 text-xs font-semibold ${z?"border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer":"opacity-40 cursor-not-allowed border-stone-200 dark:border-stone-800 text-stone-400"}`,title:z?"Eliminar este catálogo":"No se puede eliminar el único catálogo existente","aria-label":"Eliminar catálogo",children:[l.jsx(da,{className:"w-4 h-4"}),l.jsx("span",{className:"hidden sm:inline",children:"Eliminar"})]}),l.jsxs("button",{type:"button",onClick:w,className:"px-3.5 py-2 bg-stone-900 hover:bg-stone-800 dark:bg-amber-600 dark:hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap active:scale-95",title:"Crear un nuevo catálogo independiente",children:[l.jsx(ao,{className:"w-4 h-4"}),l.jsx("span",{children:"Nuevo Catálogo"})]})]})]}),b&&l.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn",onClick:()=>m(!1),children:l.jsxs("div",{className:"bg-white dark:bg-stone-900 rounded-2xl shadow-2xl max-w-md w-full p-5 sm:p-6 border border-stone-200 dark:border-stone-800 space-y-4 animate-scaleUp",onClick:B=>B.stopPropagation(),children:[l.jsxs("div",{className:"flex items-center gap-3 text-red-600 dark:text-red-400",children:[l.jsx("div",{className:"p-2.5 bg-red-100 dark:bg-red-950/50 rounded-xl",children:l.jsx(z2,{className:"w-6 h-6"})}),l.jsxs("div",{children:[l.jsx("h3",{className:"text-base font-bold text-stone-900 dark:text-stone-100",children:"¿Eliminar catálogo?"}),l.jsx("p",{className:"text-xs text-stone-500 dark:text-stone-400",children:"Esta acción es irreversible"})]})]}),l.jsxs("p",{className:"text-sm text-stone-600 dark:text-stone-300 leading-relaxed",children:["¿Estás seguro de que deseas eliminar el catálogo"," ",l.jsxs("strong",{className:"text-stone-900 dark:text-stone-100",children:['"',y.name,'"']}),"? Se eliminarán todos sus productos, categorías, imágenes y configuraciones asociadas."]}),l.jsxs("div",{className:"flex items-center justify-end gap-3 pt-2",children:[l.jsx("button",{type:"button",onClick:()=>m(!1),className:"px-4 py-2 text-xs font-semibold text-stone-700 dark:text-stone-300 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 rounded-xl transition-colors cursor-pointer",children:"Cancelar"}),l.jsx("button",{type:"button",onClick:()=>{m(!1),r(y.id)},className:"px-4 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-xs transition-colors cursor-pointer",children:"Sí, eliminar catálogo"})]})]})})]})}async function _r(e,t=1e3,a=.8){return new Promise(o=>{const n=new FileReader;n.onload=r=>{var d;const s=(d=r.target)==null?void 0:d.result;if(!s){o("");return}if(e.type==="image/svg+xml"||e.name.toLowerCase().endsWith(".svg")||s.startsWith("data:image/svg+xml")){o(s);return}const c=new Image;c.onload=()=>{try{let g=c.width,b=c.height;(g>t||b>t)&&(g>b?(b=Math.round(b*t/g),g=t):(g=Math.round(g*t/b),b=t));const m=document.createElement("canvas");m.width=g,m.height=b;const f=m.getContext("2d");if(f)if(f.imageSmoothingEnabled=!0,f.imageSmoothingQuality="high",e.type==="image/png"||e.name.toLowerCase().endsWith(".png")){f.clearRect(0,0,g,b),f.drawImage(c,0,0,g,b);const y=m.toDataURL("image/png");if(y&&y.startsWith("data:image/")){o(y);return}}else{f.drawImage(c,0,0,g,b);const y=m.toDataURL("image/jpeg",a);if(y&&y.startsWith("data:image/")){o(y);return}}o(s)}catch{o(s)}},c.onerror=()=>o(s),c.src=s},n.onerror=()=>o(""),n.readAsDataURL(e)})}function St(e,t=40){if(!e||typeof window>"u")return;const a=()=>{if(!e)return;const o=document.querySelector("header.sticky"),r=(o?o.getBoundingClientRect().height:60)+12;e.style.scrollMarginTop=`${r}px`;const s=e.getBoundingClientRect(),i=window.scrollY||window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0,c=Math.max(0,i+s.top-r);window.scrollTo({top:c,behavior:"smooth"})};requestAnimationFrame(()=>{setTimeout(a,t),setTimeout(a,t+110)})}function _y({isOpen:e,title:t,message:a,confirmText:o="Aceptar",cancelText:n="Cancelar",isDestructive:r=!1,onConfirm:s,onCancel:i}){return e?l.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn",children:l.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-stone-100 transform transition-all animate-scaleUp",children:[l.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[l.jsx("div",{className:`p-3 rounded-xl ${r?"bg-red-50 text-red-600":"bg-amber-50 text-amber-600"}`,children:r?l.jsx(z2,{className:"w-6 h-6"}):l.jsx(my,{className:"w-6 h-6"})}),l.jsx("h3",{className:"text-lg font-bold text-stone-900 leading-tight",children:t})]}),l.jsx("p",{className:"text-stone-600 text-sm mb-6 whitespace-pre-line leading-relaxed",children:a}),l.jsxs("div",{className:"flex justify-end gap-3",children:[l.jsx("button",{type:"button",onClick:i,className:"px-4 py-2 text-sm font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-xl transition-colors cursor-pointer",children:n}),l.jsx("button",{type:"button",onClick:s,className:`px-4 py-2 text-sm font-medium text-white rounded-xl shadow-sm transition-colors cursor-pointer ${r?"bg-red-600 hover:bg-red-700":"bg-stone-900 hover:bg-stone-800"}`,children:o})]})]})}):null}function By({products:e,setProducts:t,categories:a,tags:o,primaryColor:n="#8c6d58",isOpen:r,onToggle:s}){const[i,c]=j.useState(!0),d=r!==void 0?!r:i,g=j.useRef(null),[b,m]=j.useState(""),[f,x]=j.useState("TODOS"),[y,M]=j.useState(!1),[h,p]=j.useState(null),[v,w]=j.useState(null),[S,R]=j.useState(""),[z,B]=j.useState(""),[H,V]=j.useState(""),[P,O]=j.useState("USD"),[X,Z]=j.useState(a[1]||"General"),[ee,T]=j.useState(""),[G,U]=j.useState(""),[C,_]=j.useState(""),[Y,F]=j.useState(""),[ue,L]=j.useState([]),[J,Ie]=j.useState([]),[He,vt]=j.useState([]),[Fr,Vo]=j.useState(!1),[_t,pa]=j.useState(null);j.useEffect(()=>{d?M(!1):St(g.current,30)},[d]),j.useEffect(()=>{y&&!d&&St(g.current,30)},[y,v,d]);const Xr=()=>{s?s():c(!i)},Jr=e.filter(D=>{const $=Ee=>Ee?Ee.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim():"",pe=$(b),Se=!pe||$(D.name).includes(pe)||$(D.category).includes(pe)||D.categories&&D.categories.some(Ee=>$(Ee).includes(pe))||$(D.sku).includes(pe)||$(D.material).includes(pe)||$(D.description).includes(pe)||D.tags&&D.tags.some(Ee=>$(Ee).includes(pe)),ce=f==="TODOS"||D.category===f;return Se&&ce}),ha=()=>{w(null),R(""),B(""),V(""),O("USD"),Z(a[1]||"General"),T(""),U(""),_(""),F(""),L([]),Ie([]),vt([]),Vo(!1),pa(null),M(!1)},Pr=D=>{w(D.id),R(D.name),B(D.sku),V(D.price),O(D.currency||"USD"),Z(D.category),T(D.description),U(D.dimensions||""),_(D.material||""),F(D.moq||""),L(D.images||[]),Ie(D.tags||[]);const $=Array.isArray(D.affiliateLinks)?D.affiliateLinks.map(pe=>({url:pe.url||"",icon:pe.icon||""})):[];vt($),Vo(!1),pa(null),M(!0),St(g.current,40)},ot=()=>{ha(),M(!0),St(g.current,40)},xt=async D=>{const $=D.target.files;if(!$)return;const pe=[];for(let Se=0;Se<$.length;Se++){const ce=await _r($[Se],800,.82);ce&&pe.push(ce)}L(Se=>[...Se,...pe]),D.target.value=""},Qs=D=>{L($=>$.filter((pe,Se)=>Se!==D))},Fs=()=>{vt(D=>[...D,{url:"",icon:""}]),pa(null)},Xs=D=>{vt($=>$.filter((pe,Se)=>Se!==D)),pa(null)},ne=(D,$,pe)=>{vt(Se=>Se.map((ce,Ee)=>Ee===D?{...ce,[$]:pe}:ce)),_t&&pa(null)},In=async(D,$)=>{var ce;const pe=(ce=$.target.files)==null?void 0:ce[0];if(!pe)return;const Se=await _r(pe,200,.9);Se&&ne(D,"icon",Se),$.target.value=""},Gn=D=>{var Se;if(D.preventDefault(),!S.trim())return;for(let ce=0;ce<He.length;ce++){const Ee=(He[ce].url||"").trim();if(!Ee||!/^https?:\/\/.+/i.test(Ee)){Vo(!0),pa(`El enlace #${ce+1} debe tener una URL válida que comience con http:// o https://`);return}}const $=He.map(ce=>({url:ce.url.trim(),...ce.icon&&ce.icon.trim()?{icon:ce.icon.trim()}:{}})).filter(ce=>ce.url.length>0),pe={id:v||`prod-${Date.now()}`,name:S.trim(),sku:z.trim()||`SKU-${Date.now().toString().slice(-4)}`,price:typeof H=="number"?H:0,currency:P,category:X,description:ee.trim(),dimensions:G.trim()||void 0,material:C.trim()||void 0,moq:typeof Y=="number"?Y:void 0,images:ue.length>0?ue:['data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23f5f5f4"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="20" fill="%23a8a29e">Sin Imagen</text></svg>'],tags:J,affiliateLinks:$.length>0?$:void 0,createdAt:v&&((Se=e.find(ce=>ce.id===v))==null?void 0:Se.createdAt)||Date.now()};t(v?ce=>ce.map(Ee=>Ee.id===v?pe:Ee):ce=>[pe,...ce]),ha()},Kr=()=>{h&&(t(D=>D.filter($=>$.id!==h)),p(null))};return l.jsxs("div",{ref:g,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:Xr,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-amber-50 border border-amber-200/60 rounded-xl text-amber-700 group-hover:bg-amber-100 transition-colors shrink-0",children:l.jsx(uu,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Productos"}),l.jsx("span",{className:"px-2 py-0.5 bg-amber-50 border border-amber-200/60 text-amber-800 rounded-full text-xs font-semibold",children:e.length})]}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Gestión de catálogo, precios, fotos y medidas"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:d?l.jsx(Yt,{className:"w-5 h-5"}):l.jsx(Pt,{className:"w-5 h-5"})})]}),!d&&l.jsx("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-5 animate-fadeIn",children:y?l.jsxs("form",{onSubmit:Gn,className:"bg-stone-50 p-4 sm:p-5 rounded-2xl border border-stone-200/80 space-y-4 animate-fadeIn",children:[l.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-stone-200",children:[l.jsx("h4",{className:"font-bold text-stone-900 text-sm",children:v?"Editar Producto":"Crear Nuevo Producto"}),l.jsx("button",{type:"button",onClick:ha,className:"p-1 text-stone-400 hover:text-stone-600 rounded-lg hover:bg-stone-200/60 cursor-pointer",children:l.jsx(st,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[l.jsxs("div",{className:"sm:col-span-2",children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Nombre del Producto *"}),l.jsx("input",{type:"text",required:!0,value:S,onChange:D=>R(D.target.value),placeholder:"Ej. Silla Acapulco Clásica",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"SKU / Código"}),l.jsx("input",{type:"text",value:z,onChange:D=>B(D.target.value),placeholder:"PROD-01",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Precio"}),l.jsx("input",{type:"number",step:"0.01",value:H,onChange:D=>V(D.target.value===""?"":parseFloat(D.target.value)),placeholder:"0.00",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Moneda"}),l.jsx("input",{type:"text",value:P,onChange:D=>O(D.target.value),placeholder:"USD",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Categoría"}),l.jsx("select",{value:X,onChange:D=>Z(D.target.value),className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none",children:a.filter(D=>D!=="TODOS").map(D=>l.jsx("option",{value:D,children:D},D))})]})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Descripción"}),l.jsx("textarea",{rows:3,value:ee,onChange:D=>T(D.target.value),placeholder:"Detalla el material, diseño, uso y características...",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Dimensiones"}),l.jsx("input",{type:"text",value:G,onChange:D=>U(D.target.value),placeholder:"Ej. 75 x 85 x 90 cm",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Material"}),l.jsx("input",{type:"text",value:C,onChange:D=>_(D.target.value),placeholder:"Ej. Madera de Roble",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Pedido Mínimo (MOQ)"}),l.jsx("input",{type:"number",value:Y,onChange:D=>F(D.target.value===""?"":parseInt(D.target.value,10)),placeholder:"Ej. 10",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Imágenes del Producto"}),l.jsxs("div",{className:"flex flex-wrap gap-2 mb-2",children:[ue.map((D,$)=>l.jsxs("div",{className:"relative group w-20 h-20 rounded-xl overflow-hidden border border-stone-200 bg-white",children:[l.jsx("img",{src:D,alt:"",className:"w-full h-full object-cover"}),l.jsx("button",{type:"button",onClick:()=>Qs($),className:"absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer",children:l.jsx(da,{className:"w-4 h-4"})})]},$)),l.jsxs("label",{className:"w-20 h-20 rounded-xl border-2 border-dashed border-stone-300 hover:border-stone-400 flex flex-col items-center justify-center cursor-pointer bg-white text-stone-400 hover:text-stone-600 transition-colors",children:[l.jsx(ao,{className:"w-5 h-5"}),l.jsx("span",{className:"text-[10px] font-semibold mt-1",children:"Añadir"}),l.jsx("input",{type:"file",multiple:!0,accept:"image/*",onChange:xt,className:"hidden"})]})]})]}),l.jsxs("div",{className:"bg-white rounded-xl border border-stone-200 overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:()=>Vo(D=>!D),className:"w-full flex items-center justify-between px-3.5 py-2.5 text-left hover:bg-stone-50 transition-colors cursor-pointer",children:[l.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[l.jsx(Ys,{className:"w-4 h-4 text-amber-600 shrink-0"}),l.jsx("span",{className:"text-xs font-semibold text-stone-800",children:"Enlaces de afiliados (opcional)"}),He.length>0&&l.jsx("span",{className:"px-2 py-0.5 bg-amber-50 border border-amber-200/60 text-amber-800 rounded-full text-[11px] font-semibold",children:He.length})]}),l.jsx("div",{className:"text-stone-400 shrink-0",children:Fr?l.jsx(Pt,{className:"w-4 h-4"}):l.jsx(Yt,{className:"w-4 h-4"})})]}),Fr&&l.jsxs("div",{className:"p-3.5 pt-3 border-t border-stone-100 space-y-3",children:[He.length>0&&l.jsx("div",{className:"space-y-2.5",children:He.map((D,$)=>{const pe=(D.url||"").trim(),Se=pe.length>0&&!/^https?:\/\/.+/i.test(pe);return l.jsxs("div",{className:"p-3 bg-stone-50 rounded-xl border border-stone-200/80 space-y-2",children:[l.jsxs("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-end gap-2.5",children:[l.jsxs("div",{className:"shrink-0",children:[l.jsx("label",{className:"block text-[11px] font-semibold text-stone-700 mb-1",children:"Ícono (imagen)"}),l.jsxs("div",{className:"flex items-center gap-2",children:[D.icon?l.jsxs("div",{className:"relative w-9 h-9 rounded-xl border border-stone-200 bg-white flex items-center justify-center p-1 shrink-0",children:[l.jsx("img",{src:D.icon,alt:"Ícono",className:"w-full h-full object-contain"}),l.jsx("button",{type:"button",onClick:()=>ne($,"icon",""),className:"absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xs cursor-pointer",title:"Quitar ícono",children:l.jsx(st,{className:"w-2.5 h-2.5"})})]}):null,l.jsxs("label",{className:"inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 rounded-xl text-xs font-semibold transition-colors cursor-pointer",children:[l.jsx(bs,{className:"w-3.5 h-3.5 text-stone-500"}),l.jsx("span",{children:D.icon?"Cambiar":"Subir ícono"}),l.jsx("input",{type:"file",accept:"image/jpeg,image/png,image/svg+xml,image/*",onChange:ce=>In($,ce),className:"hidden"})]})]})]}),l.jsxs("div",{className:"flex-1 min-w-0",children:[l.jsx("label",{className:"block text-[11px] font-semibold text-stone-700 mb-1",children:"URL del enlace *"}),l.jsx("input",{type:"url",required:!0,value:D.url,onChange:ce=>ne($,"url",ce.target.value),placeholder:"https://ejemplo.com/diseno",className:`w-full min-w-0 text-xs px-3 py-2 bg-white text-stone-900 border ${Se?"border-red-500":"border-stone-200"} rounded-xl focus:outline-none`})]}),l.jsxs("button",{type:"button",onClick:()=>Xs($),className:"shrink-0 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 border border-red-200 rounded-xl transition-colors cursor-pointer",title:"Eliminar enlace",children:[l.jsx(da,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Eliminar"})]})]}),Se&&l.jsx("p",{className:"text-[11px] text-red-600 font-medium",children:"La URL debe comenzar con http:// o https://"})]},$)})}),_t&&l.jsx("p",{className:"text-xs text-red-600 font-semibold",children:_t}),l.jsx("div",{children:l.jsxs("button",{type:"button",onClick:Fs,className:"inline-flex items-center gap-1.5 px-3.5 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer",children:[l.jsx(ao,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"+ Agregar enlace"})]})})]})]}),l.jsxs("div",{className:"flex flex-wrap justify-end gap-2 pt-3 border-t border-stone-200",children:[l.jsx("button",{type:"button",onClick:ha,className:"px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-200/60 rounded-xl transition-colors cursor-pointer",children:"Cancelar"}),l.jsx("button",{type:"submit",className:"px-5 py-2 text-xs font-semibold text-white bg-stone-900 hover:bg-stone-800 rounded-xl shadow-sm transition-colors cursor-pointer",children:"Guardar Producto"})]})]}):l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5",children:[l.jsxs("div",{className:"relative flex-1 min-w-0",children:[l.jsx($c,{className:"w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2"}),l.jsx("input",{type:"text",value:b,onChange:D=>m(D.target.value),placeholder:"Buscar por nombre, SKU o material...",className:"w-full min-w-0 text-xs pl-9 pr-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("select",{value:f,onChange:D=>x(D.target.value),className:"flex-1 sm:flex-initial min-w-0 text-xs px-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none",children:a.map(D=>l.jsx("option",{value:D,children:D},D))}),l.jsxs("button",{type:"button",onClick:ot,className:"shrink-0 px-3.5 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-stone-800 transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer",children:[l.jsx(ao,{className:"w-4 h-4 shrink-0"}),l.jsx("span",{children:"Nuevo Producto"})]})]})]}),l.jsx("div",{className:"divide-y divide-stone-100",children:Jr.map(D=>l.jsxs("div",{className:"py-3 flex items-center justify-between gap-2 sm:gap-3 hover:bg-stone-50/50 rounded-xl px-2 transition-colors",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"w-12 h-12 rounded-xl bg-stone-100 overflow-hidden border border-stone-200 shrink-0",children:l.jsx("img",{src:D.images[0],alt:D.name,className:"w-full h-full object-cover"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("h4",{className:"text-sm font-bold text-stone-900 leading-tight truncate",children:D.name}),l.jsxs("div",{className:"flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 text-xs text-stone-500",children:[l.jsxs("span",{className:"font-semibold text-stone-800",children:["$",D.price," ",D.currency]}),l.jsx("span",{children:"•"}),l.jsx("span",{className:"truncate",children:D.category}),D.sku&&l.jsxs("span",{className:"truncate",children:["• ",D.sku]})]})]})]}),l.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[l.jsx("button",{type:"button",onClick:()=>Pr(D),className:"p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer",title:"Editar producto",children:l.jsx(Gs,{className:"w-4 h-4"})}),l.jsx("button",{type:"button",onClick:()=>p(D.id),className:"p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer",title:"Eliminar producto",children:l.jsx(da,{className:"w-4 h-4"})})]})]},D.id))})]})}),l.jsx(_y,{isOpen:h!==null,title:"¿Eliminar este producto?",message:"Esta acción no se puede deshacer. El producto será eliminado del catálogo.",confirmText:"Eliminar",cancelText:"Cancelar",isDestructive:!0,onConfirm:Kr,onCancel:()=>p(null)})]})}function Ry({design:e,setDesign:t,catalogName:a="",onUpdateCatalogName:o,isOpen:n,onToggle:r}){const[s,i]=j.useState(!0),c=n!==void 0?!n:s,d=j.useRef(null);j.useEffect(()=>{c||St(d.current,30)},[c]);const g=()=>{r?r():i(!s)},b=(x,y)=>{t(M=>({...M,[x]:y}))},m=async x=>{var h;const y=(h=x.target.files)==null?void 0:h[0];if(!y)return;const M=await _r(y,400,.85);M&&b("logoImage",M),x.target.value=""},f=async x=>{var h;const y=(h=x.target.files)==null?void 0:h[0];if(!y)return;const M=await _r(y,1600,.85);M&&b("bannerImage",M),x.target.value=""};return l.jsxs("div",{ref:d,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:g,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-purple-50 border border-purple-100 rounded-xl text-purple-600 group-hover:bg-purple-100 transition-colors shrink-0",children:l.jsx(cy,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Diseño y Cabecera"}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Título, subtítulo, logo, banner, colores, tipografía y diseño de cuadrícula"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:c?l.jsx(Yt,{className:"w-5 h-5"}):l.jsx(Pt,{className:"w-5 h-5"})})]}),!c&&l.jsxs("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-5 animate-fadeIn",children:[l.jsxs("div",{className:"bg-stone-50/80 p-4 rounded-xl border border-stone-200/60",children:[l.jsxs("label",{htmlFor:"admin-project-name-input",className:"block text-xs font-bold text-stone-800 mb-2 flex items-center gap-1.5",children:[l.jsx(vg,{className:"w-3.5 h-3.5 text-amber-600 shrink-0"}),l.jsx("span",{children:"Título del Catálogo (Nombre)"})]}),l.jsxs("div",{className:"relative flex items-center",children:[l.jsx("input",{type:"text",id:"admin-project-name-input",value:a,onChange:x=>o&&o(x.target.value),placeholder:"Agregar nombre del catálogo...",className:"w-full min-w-0 text-sm sm:text-base font-bold px-3.5 py-2 pr-9 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400 transition-colors"}),a&&l.jsx("button",{type:"button",onClick:()=>o&&o(""),className:"absolute right-2.5 p-1 text-stone-400 hover:text-stone-600 rounded-lg hover:bg-stone-200/60 transition-colors cursor-pointer",title:"Eliminar título del catálogo","aria-label":"Eliminar título del catálogo",children:l.jsx(st,{className:"w-4 h-4"})})]})]}),l.jsxs("div",{className:"bg-stone-50/80 p-4 rounded-xl border border-stone-200/60",children:[l.jsxs("label",{htmlFor:"input-catalog-subtitle",className:"block text-xs font-bold text-stone-800 mb-2 flex items-center gap-1.5",children:[l.jsx(Lm,{className:"w-3.5 h-3.5 text-amber-600 shrink-0"}),l.jsx("span",{children:"Subtítulo del Catálogo"})]}),l.jsxs("div",{className:"relative flex items-center",children:[l.jsx("input",{type:"text",id:"input-catalog-subtitle",value:e.subtitle||"",onChange:x=>b("subtitle",x.target.value),placeholder:"Agregar subtítulo (ej. Diseño natural, regalos y corte láser)...",className:"w-full min-w-0 text-xs sm:text-sm font-medium px-3.5 py-2.5 pr-9 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400 transition-colors"}),e.subtitle&&l.jsx("button",{type:"button",onClick:()=>b("subtitle",""),className:"absolute right-2.5 p-1 text-stone-400 hover:text-stone-600 rounded-lg hover:bg-stone-200/60 transition-colors cursor-pointer",title:"Eliminar subtítulo del catálogo","aria-label":"Eliminar subtítulo del catálogo",children:l.jsx(st,{className:"w-4 h-4"})})]})]}),l.jsxs("div",{className:"bg-stone-50/80 p-4 rounded-xl border border-stone-200/60",children:[l.jsxs("label",{className:"block text-xs font-bold text-stone-800 mb-2 flex items-center gap-1.5",children:[l.jsx(bs,{className:"w-3.5 h-3.5 text-stone-500 shrink-0"}),l.jsx("span",{children:"Logo o Ícono de la Cabecera"})]}),e.logoImage&&e.logoImage.trim()!==""?l.jsxs("div",{className:"flex flex-wrap items-center gap-3 bg-white p-3 rounded-xl border border-stone-200",children:[l.jsx("div",{className:"w-14 h-14 rounded-xl bg-stone-100 flex items-center justify-center overflow-hidden border border-stone-200 shrink-0",children:l.jsx("img",{src:e.logoImage,alt:"Logo actual",className:"w-full h-full object-contain"})}),l.jsxs("div",{className:"flex-1 min-w-0",children:[l.jsx("p",{className:"text-xs font-semibold text-stone-800 truncate",children:"Logo cargado"}),l.jsx("p",{className:"text-[11px] text-stone-400",children:"Visible en la cabecera junto al título"})]}),l.jsxs("button",{type:"button",id:"btn-remove-logo",onClick:()=>b("logoImage",""),className:"px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-1 border border-red-200 cursor-pointer shrink-0",children:[l.jsx(da,{className:"w-3.5 h-3.5 shrink-0"})," Quitar Logo"]})]}):l.jsxs("label",{className:"flex items-center justify-center gap-2 border-2 border-dashed border-stone-300 hover:border-stone-400 rounded-xl p-4 cursor-pointer bg-white transition-colors text-center",children:[l.jsx(xs,{className:"w-4 h-4 text-stone-500 shrink-0"}),l.jsx("span",{className:"text-xs font-semibold text-stone-700",children:"Subir Logo o Ícono (PNG, SVG, JPG)"}),l.jsx("input",{type:"file",id:"file-input-logo",accept:"image/*,.svg",onChange:m,className:"hidden"})]}),l.jsx("p",{className:"text-[11px] text-stone-500 mt-2 leading-normal",children:"💡 Si está vacío, no se mostrará ninguna imagen rota ni margen en blanco."})]}),l.jsxs("div",{className:"bg-stone-50/80 p-4 rounded-xl border border-stone-200/60",children:[l.jsxs("label",{className:"block text-xs font-bold text-stone-800 mb-2 flex items-center gap-1.5",children:[l.jsx(Um,{className:"w-3.5 h-3.5 text-stone-500 shrink-0"}),l.jsx("span",{children:"Posición del Logo en la Cabecera"})]}),l.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[l.jsxs("button",{type:"button",id:"btn-logo-pos-left",onClick:()=>b("logoPosition","left"),className:`px-3 py-2.5 rounded-xl border text-xs font-semibold flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer ${!e.logoPosition||e.logoPosition==="left"?"bg-stone-900 text-white border-stone-900 shadow-xs":"bg-white hover:bg-stone-100 text-stone-700 border-stone-200"}`,title:"Alinear logo a la izquierda (por defecto)",children:[l.jsx(Lm,{className:"w-4 h-4 shrink-0"}),l.jsx("span",{children:"Izquierda"}),(!e.logoPosition||e.logoPosition==="left")&&l.jsx("span",{className:"hidden sm:inline text-[10px] text-amber-400 font-bold",children:"★"})]}),l.jsxs("button",{type:"button",id:"btn-logo-pos-center",onClick:()=>b("logoPosition","center"),className:`px-3 py-2.5 rounded-xl border text-xs font-semibold flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer ${e.logoPosition==="center"?"bg-stone-900 text-white border-stone-900 shadow-xs":"bg-white hover:bg-stone-100 text-stone-700 border-stone-200"}`,title:"Centrar logo y título en la cabecera",children:[l.jsx(hy,{className:"w-4 h-4 shrink-0"}),l.jsx("span",{children:"Centro"})]}),l.jsxs("button",{type:"button",id:"btn-logo-pos-right",onClick:()=>b("logoPosition","right"),className:`px-3 py-2.5 rounded-xl border text-xs font-semibold flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer ${e.logoPosition==="right"?"bg-stone-900 text-white border-stone-900 shadow-xs":"bg-white hover:bg-stone-100 text-stone-700 border-stone-200"}`,title:"Alinear logo a la derecha de la cabecera",children:[l.jsx(gy,{className:"w-4 h-4 shrink-0"}),l.jsx("span",{children:"Derecha"})]})]}),l.jsx("p",{className:"text-[11px] text-stone-500 mt-2 leading-normal",children:"💡 Define la alineación del logo y el título en la cabecera (Izquierda por defecto, Centro o Derecha)."})]}),l.jsxs("div",{className:"bg-stone-50/80 p-4 rounded-xl border border-stone-200/60",children:[l.jsxs("label",{className:"block text-xs font-bold text-stone-800 mb-2 flex items-center gap-1.5",children:[l.jsx(bs,{className:"w-3.5 h-3.5 text-stone-500 shrink-0"}),l.jsx("span",{children:"Banner de la Cabecera (Imagen o SVG)"})]}),e.bannerImage&&e.bannerImage.trim()!==""?l.jsxs("div",{className:"space-y-4 bg-white p-3.5 rounded-xl border border-stone-200",children:[l.jsxs("div",{className:"w-full h-32 sm:h-40 rounded-xl bg-stone-100 flex items-center justify-center overflow-hidden border border-stone-200 relative",children:[l.jsx("img",{src:e.bannerImage,alt:"Banner actual",className:"w-full h-full object-cover transition-all",style:{objectPosition:`50% ${e.bannerPositionY??50}%`,transform:`scale(${(e.bannerZoom??100)/100})`,transformOrigin:`50% ${e.bannerPositionY??50}%`}}),l.jsxs("div",{className:"absolute bottom-2 right-2 px-2 py-0.5 bg-black/60 backdrop-blur-sm text-white text-[10px] rounded font-medium",children:["Vista previa: ",e.bannerPositionY??50,"% Y • ",e.bannerZoom??100,"% Zoom"]})]}),l.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-1 border-b border-stone-100 pb-3",children:[l.jsxs("div",{className:"min-w-0",children:[l.jsx("p",{className:"text-xs font-semibold text-stone-800",children:"Banner cargado"}),l.jsx("p",{className:"text-[11px] text-stone-400",children:"Ajusta la posición vertical y zoom a continuación"})]}),l.jsxs("button",{type:"button",id:"btn-remove-banner",onClick:()=>b("bannerImage",""),className:"px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-1 border border-red-200 cursor-pointer shrink-0",children:[l.jsx(da,{className:"w-3.5 h-3.5 shrink-0"})," Quitar Banner"]})]}),l.jsxs("div",{className:"space-y-3.5 pt-1",children:[l.jsxs("div",{className:"space-y-2",children:[l.jsxs("div",{className:"flex items-center justify-between text-xs",children:[l.jsxs("span",{className:"font-semibold text-stone-800 flex items-center gap-1.5",children:[l.jsx(sy,{className:"w-3.5 h-3.5 text-amber-600 shrink-0"}),l.jsx("span",{children:"Posición Vertical (Subir / Bajar):"})]}),l.jsxs("span",{className:"px-2 py-0.5 bg-stone-100 rounded-md font-bold text-stone-700 text-[11px]",children:[e.bannerPositionY??50,"%",(e.bannerPositionY===50||e.bannerPositionY===void 0)&&" (Centro)",e.bannerPositionY===0&&" (Arriba)",e.bannerPositionY===100&&" (Abajo)"]})]}),l.jsx("input",{type:"range",min:"0",max:"100",step:"1",value:e.bannerPositionY??50,onChange:x=>b("bannerPositionY",parseInt(x.target.value,10)),className:"w-full accent-amber-600 h-2 bg-stone-200 rounded-lg cursor-pointer"}),l.jsxs("div",{className:"flex items-center gap-2 flex-wrap text-xs",children:[l.jsx("button",{type:"button",onClick:()=>b("bannerPositionY",0),className:`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer ${e.bannerPositionY===0?"bg-amber-600 text-white border-amber-600":"bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200"}`,children:"▲ Arriba (0%)"}),l.jsx("button",{type:"button",onClick:()=>b("bannerPositionY",50),className:`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer ${e.bannerPositionY===50||e.bannerPositionY===void 0?"bg-amber-600 text-white border-amber-600":"bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200"}`,children:"• Centro (50%)"}),l.jsx("button",{type:"button",onClick:()=>b("bannerPositionY",100),className:`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer ${e.bannerPositionY===100?"bg-amber-600 text-white border-amber-600":"bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200"}`,children:"▼ Abajo (100%)"})]})]}),l.jsxs("div",{className:"space-y-2 pt-1 border-t border-stone-100",children:[l.jsxs("div",{className:"flex items-center justify-between text-xs",children:[l.jsxs("span",{className:"font-semibold text-stone-800 flex items-center gap-1.5",children:[l.jsx(R2,{className:"w-3.5 h-3.5 text-amber-600 shrink-0"}),l.jsx("span",{children:"Zoom del Banner (Acercar / Alejar):"})]}),l.jsxs("span",{className:"px-2 py-0.5 bg-stone-100 rounded-md font-bold text-stone-700 text-[11px]",children:[e.bannerZoom??100,"%",(e.bannerZoom===100||e.bannerZoom===void 0)&&" (Normal)"]})]}),l.jsx("input",{type:"range",min:"100",max:"200",step:"5",value:e.bannerZoom??100,onChange:x=>b("bannerZoom",parseInt(x.target.value,10)),className:"w-full accent-amber-600 h-2 bg-stone-200 rounded-lg cursor-pointer"}),l.jsxs("div",{className:"flex items-center gap-2 flex-wrap text-xs",children:[l.jsx("button",{type:"button",onClick:()=>b("bannerZoom",100),className:`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer ${e.bannerZoom===100||e.bannerZoom===void 0?"bg-amber-600 text-white border-amber-600":"bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200"}`,children:"100% (1x)"}),l.jsx("button",{type:"button",onClick:()=>b("bannerZoom",125),className:`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer ${e.bannerZoom===125?"bg-amber-600 text-white border-amber-600":"bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200"}`,children:"125%"}),l.jsx("button",{type:"button",onClick:()=>b("bannerZoom",150),className:`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer ${e.bannerZoom===150?"bg-amber-600 text-white border-amber-600":"bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200"}`,children:"150%"}),l.jsxs("button",{type:"button",onClick:()=>{b("bannerPositionY",50),b("bannerZoom",100)},className:"px-2.5 py-1 rounded-lg border border-stone-200 bg-stone-100 hover:bg-stone-200 text-stone-700 text-[11px] font-medium transition-colors cursor-pointer flex items-center gap-1",title:"Restablecer posición y zoom predeterminados",children:[l.jsx(m2,{className:"w-3 h-3"}),l.jsx("span",{children:"Restablecer"})]})]})]})]})]}):l.jsxs("label",{className:"flex items-center justify-center gap-2 border-2 border-dashed border-stone-300 hover:border-stone-400 rounded-xl p-4 cursor-pointer bg-white transition-colors text-center",children:[l.jsx(xs,{className:"w-4 h-4 text-stone-500 shrink-0"}),l.jsx("span",{className:"text-xs font-semibold text-stone-700",children:"Subir Banner (PNG, SVG, JPG)"}),l.jsx("input",{type:"file",id:"file-input-banner",accept:"image/*,.svg",onChange:f,className:"hidden"})]}),l.jsx("p",{className:"text-[11px] text-stone-500 mt-2 leading-normal",children:"💡 Si está vacío, no se mostrará ninguna imagen rota ni margen residual en el catálogo o HTML exportado."})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:"Color Primario (Acento, botones y destacados)"}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("input",{type:"color",value:e.primaryColor,onChange:x=>b("primaryColor",x.target.value),className:"w-10 h-10 rounded-xl cursor-pointer border border-stone-200 shrink-0"}),l.jsx("input",{type:"text",value:e.primaryColor,onChange:x=>b("primaryColor",x.target.value),className:"flex-1 min-w-0 text-sm font-mono px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:"Color Secundario (Fondos o detalles)"}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("input",{type:"color",value:e.secondaryColor,onChange:x=>b("secondaryColor",x.target.value),className:"w-10 h-10 rounded-xl cursor-pointer border border-stone-200 shrink-0"}),l.jsx("input",{type:"text",value:e.secondaryColor,onChange:x=>b("secondaryColor",x.target.value),className:"flex-1 min-w-0 text-sm font-mono px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]})]})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx(by,{className:"w-3.5 h-3.5 text-stone-400 shrink-0"})," Estilo Tipográfico"]}),l.jsxs("select",{value:e.fontFamily,onChange:x=>b("fontFamily",x.target.value),className:"w-full min-w-0 text-sm px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-400/20",children:[l.jsx("option",{value:"serif",children:"Playfair / Elegante (Serif)"}),l.jsx("option",{value:"sans",children:"Moderno / Limpio (Sans-serif)"}),l.jsx("option",{value:"mono",children:"Técnico / Detallado (Mono)"})]})]}),l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx(Um,{className:"w-3.5 h-3.5 text-stone-400 shrink-0"})," Cuadrícula de Productos"]}),l.jsxs("select",{value:e.layoutGrid,onChange:x=>b("layoutGrid",x.target.value),className:"w-full min-w-0 text-sm px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-400/20",children:[l.jsx("option",{value:"2x2",children:"2 Columnas (Recomendado móviles y tablets)"}),l.jsx("option",{value:"1x1",children:"1 Columna (Tarjetas grandes destacadas)"}),l.jsx("option",{value:"3x3",children:"3 Columnas (Compacto escritorio)"})]})]})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Texto del Pie de Página (Footer)"}),l.jsx("input",{type:"text",value:e.footerText||"",onChange:x=>b("footerText",x.target.value),placeholder:"© 2026 Mi Empresa. Todos los derechos reservados.",className:"w-full min-w-0 text-sm px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-400/20"})]})]})]})}function Hy({categories:e,setCategories:t,products:a=[],setProducts:o,isOpen:n,onToggle:r}){const[s,i]=j.useState(!0),c=n!==void 0?!n:s,d=j.useRef(null),[g,b]=j.useState(""),[m,f]=j.useState(null),[x,y]=j.useState("");j.useEffect(()=>{c||St(d.current,30)},[c]);const M=()=>{r?r():i(!s)},h=S=>{S.preventDefault();const R=g.trim();!R||e.includes(R)||(t(z=>[...z,R]),b(""))},p=S=>{S!=="TODOS"&&t(R=>R.filter(z=>z!==S))},v=(S,R)=>{f(S),y(R)},w=S=>{const R=x.trim();if(!R)return;const z=e[S];t(B=>{const H=[...B];return H[S]=R,H}),o&&a.length>0&&o(B=>B.map(H=>H.category===z?{...H,category:R}:H)),f(null)};return l.jsxs("div",{ref:d,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:M,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-600 group-hover:bg-emerald-100 transition-colors shrink-0",children:l.jsx(mu,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Categorías"}),l.jsx("span",{className:"px-2 py-0.5 bg-emerald-50 border border-emerald-200/60 text-emerald-700 rounded-full text-xs font-semibold",children:e.length})]}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Organización y filtros principales de productos"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:c?l.jsx(Yt,{className:"w-5 h-5"}):l.jsx(Pt,{className:"w-5 h-5"})})]}),!c&&l.jsxs("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-4 animate-fadeIn",children:[l.jsxs("form",{onSubmit:h,className:"flex flex-col sm:flex-row gap-2",children:[l.jsx("input",{type:"text",value:g,onChange:S=>b(S.target.value),placeholder:"Nombre de la nueva categoría...",className:"flex-1 min-w-0 w-full text-sm px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-400/20"}),l.jsxs("button",{type:"submit",className:"shrink-0 px-4 py-2 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-stone-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer",children:[l.jsx(ao,{className:"w-4 h-4 shrink-0"}),l.jsx("span",{children:"Agregar"})]})]}),l.jsx("div",{className:"flex flex-wrap gap-2",children:e.map((S,R)=>l.jsx("div",{className:"flex items-center gap-1.5 px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-800 max-w-full",children:m===R?l.jsxs("div",{className:"flex items-center gap-1 max-w-full",children:[l.jsx("input",{type:"text",value:x,onChange:z=>y(z.target.value),className:"min-w-0 w-28 sm:w-36 px-2 py-0.5 text-xs bg-white text-stone-900 border border-stone-300 rounded focus:outline-none",autoFocus:!0}),l.jsx("button",{type:"button",onClick:()=>w(R),className:"text-emerald-600 hover:text-emerald-700 p-0.5 cursor-pointer shrink-0",children:l.jsx(wo,{className:"w-3.5 h-3.5"})}),l.jsx("button",{type:"button",onClick:()=>f(null),className:"text-stone-400 hover:text-stone-600 p-0.5 cursor-pointer shrink-0",children:l.jsx(st,{className:"w-3.5 h-3.5"})})]}):l.jsxs(l.Fragment,{children:[l.jsx("span",{className:"font-medium truncate",children:S}),S!=="TODOS"&&l.jsxs("div",{className:"flex items-center gap-0.5 ml-1 border-l border-stone-200 pl-1 shrink-0",children:[l.jsx("button",{type:"button",onClick:()=>v(R,S),className:"text-stone-400 hover:text-stone-700 p-0.5 transition-colors cursor-pointer",title:"Editar",children:l.jsx(Gs,{className:"w-3 h-3"})}),l.jsx("button",{type:"button",onClick:()=>p(S),className:"text-stone-400 hover:text-red-600 p-0.5 transition-colors cursor-pointer",title:"Eliminar",children:l.jsx(da,{className:"w-3 h-3"})})]})]})},R))})]})]})}function Uy({tags:e,setTags:t,isOpen:a,onToggle:o}){const[n,r]=j.useState(!0),s=a!==void 0?!a:n,i=j.useRef(null),[c,d]=j.useState("");j.useEffect(()=>{s||St(i.current,30)},[s]);const g=()=>{o?o():r(!n)},b=f=>{f.preventDefault();const x=c.trim();!x||e.includes(x)||(t(y=>[...y,x]),d(""))},m=f=>{t(x=>x.filter(y=>y!==f))};return l.jsxs("div",{ref:i,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:g,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-teal-50 border border-teal-100 rounded-xl text-teal-600 group-hover:bg-teal-100 transition-colors shrink-0",children:l.jsx(ay,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Etiquetas"}),l.jsx("span",{className:"px-2 py-0.5 bg-teal-50 border border-teal-200/60 text-teal-700 rounded-full text-xs font-semibold",children:e.length})]}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Palabras clave y distintivos de productos"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:s?l.jsx(Yt,{className:"w-5 h-5"}):l.jsx(Pt,{className:"w-5 h-5"})})]}),!s&&l.jsxs("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-4 animate-fadeIn",children:[l.jsxs("form",{onSubmit:b,className:"flex flex-col sm:flex-row gap-2",children:[l.jsx("input",{type:"text",value:c,onChange:f=>d(f.target.value),placeholder:"Nueva etiqueta (ej. Sostenible, Regalo)...",className:"flex-1 min-w-0 w-full text-sm px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-400/20"}),l.jsxs("button",{type:"submit",className:"shrink-0 px-4 py-2 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-stone-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer",children:[l.jsx(ao,{className:"w-4 h-4 shrink-0"}),l.jsx("span",{children:"Agregar"})]})]}),l.jsx("div",{className:"flex flex-wrap gap-2",children:e.map((f,x)=>l.jsxs("div",{className:"flex items-center gap-1 px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-xs font-medium max-w-full",children:[l.jsxs("span",{className:"truncate",children:["#",f]}),l.jsx("button",{type:"button",onClick:()=>m(f),className:"text-stone-400 hover:text-red-500 ml-1 transition-colors cursor-pointer shrink-0",children:l.jsx(da,{className:"w-3 h-3"})})]},x))})]})]})}function Ly({customBlocks:e,setCustomBlocks:t,isOpen:a,onToggle:o}){const[n,r]=j.useState(!0),s=a!==void 0?!a:n,i=j.useRef(null),c=j.useRef(null),[d,g]=j.useState(null),[b,m]=j.useState(""),[f,x]=j.useState(""),[y,M]=j.useState(""),[h,p]=j.useState("");j.useEffect(()=>{s||St(i.current,30)},[s]);const v=()=>{o?o():r(!n)},w=async H=>{var O;const V=(O=H.target.files)==null?void 0:O[0];if(!V)return;const P=await _r(V,800,.8);P&&p(P),H.target.value=""},S=H=>{g(H.id),m(H.title||""),x(H.content||""),M(H.badge||""),p(H.image||""),setTimeout(()=>{var V;(V=c.current)==null||V.scrollIntoView({behavior:"smooth",block:"nearest"})},40)},R=()=>{g(null),m(""),x(""),M(""),p("")},z=H=>{if(H.preventDefault(),!(!b.trim()&&!f.trim())){if(d)t(V=>V.map(P=>P.id===d?{...P,title:b.trim(),content:f.trim(),badge:y.trim()||void 0,image:h||void 0}:P)),g(null);else{const V={id:`block-${Date.now()}`,title:b.trim(),content:f.trim(),badge:y.trim()||void 0,image:h||void 0,createdAt:Date.now()};t(P=>[V,...P])}m(""),x(""),M(""),p("")}},B=H=>{d===H&&R(),t(V=>V.filter(P=>P.id!==H))};return l.jsxs("div",{ref:i,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:v,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 group-hover:bg-rose-100 transition-colors shrink-0",children:l.jsx(Ys,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Promociones"}),l.jsx("span",{className:"px-2 py-0.5 bg-rose-50 border border-rose-200/60 text-rose-700 rounded-full text-xs font-semibold",children:e.length})]}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Banners destacados y ofertas especiales"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:s?l.jsx(Yt,{className:"w-5 h-5"}):l.jsx(Pt,{className:"w-5 h-5"})})]}),!s&&l.jsxs("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-5 animate-fadeIn",children:[l.jsxs("form",{ref:c,onSubmit:z,className:`p-4 rounded-xl border space-y-3 transition-colors ${d?"bg-amber-50/60 border-amber-200":"bg-stone-50 border-stone-200/60"}`,children:[l.jsxs("div",{className:"flex items-center justify-between",children:[l.jsx("h4",{className:"text-xs font-bold text-stone-800 uppercase tracking-wider",children:d?"Editar Bloque / Servicio":"Nuevo Bloque Destacado"}),d&&l.jsx("button",{type:"button",onClick:R,className:"text-xs text-stone-500 hover:text-stone-700 font-medium cursor-pointer",children:"Cancelar edición"})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[l.jsx("input",{type:"text",value:b,onChange:H=>m(H.target.value),placeholder:"Título del bloque o anuncio...",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"}),l.jsx("input",{type:"text",value:y,onChange:H=>M(H.target.value),placeholder:"Distintivo / Badge (ej. Promo, Nuevo)...",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsx("textarea",{rows:2,value:f,onChange:H=>x(H.target.value),placeholder:"Texto o descripción del aviso...",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"}),l.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[l.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[l.jsxs("label",{className:"flex items-center gap-1.5 px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs font-medium text-stone-700 cursor-pointer hover:bg-stone-100",children:[l.jsx(bs,{className:"w-4 h-4 text-stone-500 shrink-0"}),l.jsx("span",{children:h?"Cambiar Imagen":"Subir Imagen"}),l.jsx("input",{type:"file",accept:"image/*",onChange:w,className:"hidden"})]}),h&&l.jsx("button",{type:"button",onClick:()=>p(""),className:"text-xs text-red-600 hover:underline cursor-pointer",children:"Quitar imagen"})]}),l.jsxs("div",{className:"flex items-center gap-2 w-full sm:w-auto",children:[d&&l.jsxs("button",{type:"button",onClick:R,className:"flex-1 sm:flex-initial px-4 py-2 border border-stone-300 bg-white text-stone-700 rounded-xl text-xs font-semibold hover:bg-stone-100 transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0",children:[l.jsx(st,{className:"w-4 h-4 shrink-0"}),l.jsx("span",{children:"Cancelar"})]}),l.jsx("button",{type:"submit",className:`flex-1 sm:flex-initial px-4 py-2 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0 ${d?"bg-amber-600 hover:bg-amber-700 shadow-xs":"bg-stone-900 hover:bg-stone-800"}`,children:d?l.jsxs(l.Fragment,{children:[l.jsx(wo,{className:"w-4 h-4 shrink-0"}),l.jsx("span",{children:"Guardar"})]}):l.jsxs(l.Fragment,{children:[l.jsx(ao,{className:"w-4 h-4 shrink-0"}),l.jsx("span",{children:"Agregar Bloque"})]})})]})]})]}),l.jsx("div",{className:"space-y-3",children:e.map(H=>l.jsxs("div",{className:`flex items-center justify-between gap-3 p-3.5 bg-white border rounded-xl shadow-xs transition-colors ${d===H.id?"border-amber-400 bg-amber-50/20 ring-1 ring-amber-300":"border-stone-200"}`,children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[H.image&&l.jsx("img",{src:H.image,alt:"",className:"w-12 h-12 rounded-lg object-cover border border-stone-200 shrink-0"}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[H.badge&&l.jsx("span",{className:"px-2 py-0.5 bg-amber-100 text-amber-800 rounded-md text-[10px] font-bold shrink-0",children:H.badge}),l.jsx("h4",{className:"text-sm font-bold text-stone-900 truncate",children:H.title})]}),H.content&&l.jsx("p",{className:"text-xs text-stone-500 line-clamp-1 mt-0.5",children:H.content})]})]}),l.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[l.jsx("button",{type:"button",onClick:()=>S(H),className:`p-1.5 rounded-lg transition-colors cursor-pointer ${d===H.id?"text-amber-700 bg-amber-100":"text-stone-400 hover:text-stone-700 hover:bg-stone-100"}`,title:"Editar tarjeta","aria-label":"Editar tarjeta",children:l.jsx(Gs,{className:"w-4 h-4"})}),l.jsx("button",{type:"button",onClick:()=>B(H.id),className:"text-stone-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition-colors shrink-0 cursor-pointer",title:"Eliminar tarjeta","aria-label":"Eliminar tarjeta",children:l.jsx(da,{className:"w-4 h-4"})})]})]},H.id))})]})]})}const qy=[{name:"Heart",label:"Corazón (Favoritos)"},{name:"Share2",label:"Compartir"},{name:"Phone",label:"Teléfono / WhatsApp"},{name:"MessageCircle",label:"Mensaje / Chat"},{name:"Building",label:"Empresa / Tienda"},{name:"Info",label:"Información"},{name:"HelpCircle",label:"Ayuda / ¿Cómo funciona?"},{name:"Star",label:"Estrella"},{name:"Sparkles",label:"Destellos"},{name:"ShoppingBag",label:"Bolsa de compra"},{name:"Package",label:"Producto / Caja"},{name:"Tag",label:"Etiqueta / Oferta"},{name:"Globe",label:"Web / Mundo"},{name:"Mail",label:"Correo"},{name:"MapPin",label:"Ubicación"},{name:"BookOpen",label:"Catálogo / Guía"},{name:"Award",label:"Calidad / Garantía"},{name:"Gift",label:"Regalo"}],Vy=[{value:"neutral",label:"Neutro (Negro/Blanco según modo)",previewBg:"#1c1917"},{value:"#ef4444",label:"Rojo",previewBg:"#ef4444"},{value:"#10b981",label:"Verde Esmeralda",previewBg:"#10b981"},{value:"#f59e0b",label:"Naranja / Ámbar",previewBg:"#f59e0b"},{value:"#6366f1",label:"Índigo",previewBg:"#6366f1"},{value:"#8b5cf6",label:"Violeta",previewBg:"#8b5cf6"},{value:"#3b82f6",label:"Azul",previewBg:"#3b82f6"},{value:"#ec4899",label:"Rosa",previewBg:"#ec4899"},{value:"#14b8a6",label:"Turquesa",previewBg:"#14b8a6"},{value:"#8c6d58",label:"Madera / Tierra",previewBg:"#8c6d58"}];function Iy(e,t,a=!1,o="w-4 h-4 shrink-0"){const n=!t||t==="neutral",r=n?void 0:t;if(e==="Heart")return l.jsx(Po,{className:`fav-icon-heart ${a?"fav-is-active":"fav-is-empty"} ${o} ${n?"text-stone-900 dark:text-white":""}`,style:r?{color:r,stroke:r,fill:a?"#ef4444":"none"}:{fill:a?"#ef4444":"none"},fill:a?"#ef4444":"none"});if(e==="Share2")return l.jsx(Ll,{className:`${n?"icon-share-neutral text-stone-900 dark:text-white":""} ${o}`,style:r?{color:r,stroke:r}:void 0});const s=r?{color:r,stroke:r}:void 0,i=n?"text-stone-900 dark:text-white":"";switch(e){case"Phone":return l.jsx(vs,{className:`${o} ${i||"text-emerald-500"}`,style:s});case"MessageCircle":return l.jsx($g,{className:`${o} ${i||"text-emerald-500"}`,style:s});case"Building":return l.jsx(su,{className:`${o} ${i||"text-amber-500"}`,style:s});case"Info":return l.jsx(Kc,{className:`${o} ${i||"text-indigo-500"}`,style:s});case"HelpCircle":return l.jsx(Pc,{className:`${o} ${i||"text-violet-500"}`,style:s});case"Star":return l.jsx(k2,{className:`${o} ${i||"text-amber-500"}`,style:s});case"Sparkles":return l.jsx(Ys,{className:`${o} ${i||"text-amber-500"}`,style:s});case"ShoppingBag":return l.jsx(b2,{className:`${o} ${i||"text-rose-500"}`,style:s});case"Package":return l.jsx(uu,{className:`${o} ${i||"text-amber-600"}`,style:s});case"Tag":return l.jsx(mu,{className:`${o} ${i||"text-emerald-600"}`,style:s});case"Globe":return l.jsx(iu,{className:`${o} ${i||"text-blue-500"}`,style:s});case"Mail":return l.jsx(cu,{className:`${o} ${i||"text-indigo-500"}`,style:s});case"MapPin":return l.jsx(du,{className:`${o} ${i||"text-red-500"}`,style:s});case"BookOpen":return l.jsx(vg,{className:`${o} ${i||"text-violet-500"}`,style:s});case"Award":return l.jsx(P1,{className:`${o} ${i||"text-amber-500"}`,style:s});case"Gift":return l.jsx(ty,{className:`${o} ${i||"text-pink-500"}`,style:s});default:return l.jsx(Kc,{className:`${o} ${i||"text-stone-500"}`,style:s})}}function Gy({menuOptions:e,setMenuOptions:t,contact:a,setContact:o,catalogDescription:n,onUpdateCatalogDescription:r,shareCatalogMessage:s,onUpdateShareCatalogMessage:i,contactWhatsappMessage:c,onUpdateContactWhatsappMessage:d,isOpen:g,onToggle:b}){const[m,f]=j.useState(!0),x=g!==void 0?!g:m,y=j.useRef(null),[M,h]=j.useState(null);j.useEffect(()=>{x?h(null):St(y.current,30)},[x]),j.useEffect(()=>{if(M&&!x){const O=document.getElementById(`admin-menu-opt-${M}`);St(O||y.current,35)}},[M,x]);const p=()=>{b?b():f(!m)},v=O=>O.color?O.color:O.id==="favorites"||O.iconName==="Heart"||O.id==="share"||O.iconName==="Share2"?"neutral":O.id==="whatsapp"||O.iconName==="Phone"?"#10b981":O.id==="company"||O.iconName==="Building"?"#f59e0b":O.id==="about"||O.iconName==="Info"?"#6366f1":O.id==="how_it_works"||O.iconName==="HelpCircle"?"#8b5cf6":"neutral",w=(O,X)=>{t(Z=>Z.map(ee=>ee.id===O?{...ee,...X}:ee))},S=O=>{t(X=>X.map(Z=>Z.id===O?{...Z,visible:!Z.visible}:Z))},R=(O,X)=>{t(Z=>{const ee=X==="up"?O-1:O+1;if(ee<0||ee>=Z.length)return Z;const T=[...Z],[G]=T.splice(O,1);return T.splice(ee,0,G),T})},z=(O,X)=>{o(Z=>({...Z,[O]:X}))},B=(O,X,Z,ee)=>{t(T=>T.map(G=>{var _;if(G.id!==O)return G;const C=(G.steps||((_=Nt.find(Y=>Y.id==="how_it_works"))==null?void 0:_.steps)||[]).map((Y,F)=>F===X?{...Y,[Z]:ee}:Y);return{...G,steps:C}}))},H=O=>{t(X=>X.map(Z=>{var T;if(Z.id!==O)return Z;const ee=Z.steps||((T=Nt.find(G=>G.id==="how_it_works"))==null?void 0:T.steps)||[];return{...Z,steps:[...ee,{title:"Nuevo paso",desc:"Descripción del paso."}]}}))},V=(O,X)=>{t(Z=>Z.map(ee=>{var G;if(ee.id!==O)return ee;const T=ee.steps||((G=Nt.find(U=>U.id==="how_it_works"))==null?void 0:G.steps)||[];return{...ee,steps:T.filter((U,C)=>C!==X)}}))},P=()=>{t(Nt),h(null)};return l.jsxs("div",{ref:y,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:p,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-violet-50 border border-violet-100 rounded-xl text-violet-600 group-hover:bg-violet-100 transition-colors shrink-0",children:l.jsx(fy,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Menú de Opciones"}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Orden, visibilidad, información de empresa, catálogo, mensajes y pasos"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:x?l.jsx(Yt,{className:"w-5 h-5"}):l.jsx(Pt,{className:"w-5 h-5"})})]}),!x&&l.jsxs("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-3 animate-fadeIn",children:[l.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pb-1",children:[l.jsx("p",{className:"text-xs text-stone-500",children:"Usa las flechas (↑↓) para ordenar, el ojo para mostrar/ocultar y el lápiz para editar cada opción:"}),l.jsxs("button",{type:"button",onClick:P,className:"inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors cursor-pointer shrink-0",title:"Restaurar valores por defecto del menú",children:[l.jsx(m2,{className:"w-3.5 h-3.5 shrink-0"}),l.jsx("span",{children:"Restaurar por defecto"})]})]}),e.map((O,X)=>{var G;const Z=M===O.id,ee=v(O),T=O.id==="how_it_works"?O.steps||((G=Nt.find(U=>U.id==="how_it_works"))==null?void 0:G.steps)||[]:[];return l.jsxs("div",{id:`admin-menu-opt-${O.id}`,className:"bg-stone-50 rounded-xl border border-stone-200/80 overflow-hidden transition-all",children:[l.jsxs("div",{className:"flex items-center justify-between p-2.5 sm:p-3 gap-2",children:[l.jsxs("div",{className:"flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2 bg-white rounded-lg shadow-2xs border border-stone-200/60 shrink-0 flex items-center justify-center",children:Iy(O.iconName,ee,O.id==="favorites")}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("h4",{className:"text-xs sm:text-sm font-bold text-stone-800 truncate",children:O.label}),l.jsxs("p",{className:"text-[10px] text-stone-400 truncate",children:[O.visible?"Visible":"Oculto"," · Ícono: ",O.iconName]})]})]}),l.jsxs("div",{className:"flex items-center gap-1 sm:gap-1.5 shrink-0",children:[l.jsx("button",{type:"button",onClick:()=>R(X,"up"),disabled:X===0,className:`p-1.5 sm:p-2 rounded-lg border text-xs transition-colors ${X===0?"bg-stone-100 text-stone-300 border-stone-200/50 cursor-not-allowed opacity-50":"bg-white text-stone-700 border-stone-200 hover:bg-stone-100 cursor-pointer"}`,title:"Subir opción","aria-label":"Subir opción",children:l.jsx(hg,{className:"w-3.5 h-3.5 shrink-0"})}),l.jsx("button",{type:"button",onClick:()=>R(X,"down"),disabled:X===e.length-1,className:`p-1.5 sm:p-2 rounded-lg border text-xs transition-colors ${X===e.length-1?"bg-stone-100 text-stone-300 border-stone-200/50 cursor-not-allowed opacity-50":"bg-white text-stone-700 border-stone-200 hover:bg-stone-100 cursor-pointer"}`,title:"Bajar opción","aria-label":"Bajar opción",children:l.jsx(F1,{className:"w-3.5 h-3.5 shrink-0"})}),l.jsx("button",{type:"button",onClick:()=>S(O.id),className:`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer ${O.visible?"bg-emerald-100 text-emerald-800 hover:bg-emerald-200":"bg-stone-200 text-stone-600 hover:bg-stone-300"}`,title:O.visible?"Visible en el menú (tocar para ocultar)":"Oculto en el menú (tocar para mostrar)","aria-label":O.visible?"Ocultar opción":"Mostrar opción",children:O.visible?l.jsxs(l.Fragment,{children:[l.jsx(gs,{className:"w-3.5 h-3.5 shrink-0"}),l.jsx("span",{className:"hidden md:inline",children:"Visible"})]}):l.jsxs(l.Fragment,{children:[l.jsx(W1,{className:"w-3.5 h-3.5 shrink-0"}),l.jsx("span",{className:"hidden md:inline",children:"Oculto"})]})}),l.jsxs("button",{type:"button",onClick:()=>h(Z?null:O.id),className:`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer border ${Z?"bg-stone-900 text-white border-stone-900":"bg-white text-stone-700 border-stone-200 hover:bg-stone-100"}`,title:Z?"Cerrar edición":"Editar opción","aria-label":Z?"Cerrar edición":"Editar opción",children:[l.jsx(dy,{className:"w-3.5 h-3.5 shrink-0"}),l.jsx("span",{className:"hidden sm:inline",children:Z?"Cerrar":"Editar"})]})]})]}),Z&&l.jsxs("div",{className:"p-4 bg-white border-t border-stone-200/70 space-y-4 animate-fadeIn",children:[l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-bold text-stone-700 mb-1",children:"Texto de la opción en el menú"}),l.jsx("input",{type:"text",value:O.label,onChange:U=>w(O.id,{label:U.target.value}),placeholder:"Nombre en el menú...",className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-bold text-stone-700 mb-1",children:"Ícono"}),l.jsx("select",{value:O.iconName,onChange:U=>w(O.id,{iconName:U.target.value}),className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400 cursor-pointer",children:qy.map(U=>l.jsx("option",{value:U.name,children:U.label},U.name))})]})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-bold text-stone-700 mb-1.5",children:"Color del ícono"}),l.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[Vy.map(U=>{const C=ee===U.value;return l.jsxs("button",{type:"button",onClick:()=>w(O.id,{color:U.value}),className:`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${C?"border-stone-900 bg-stone-900 text-white shadow-2xs":"border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"}`,children:[l.jsx("span",{className:"w-3 h-3 rounded-full border border-white/40 shrink-0",style:{background:U.value==="neutral"?"linear-gradient(135deg, #1c1917 50%, #ffffff 50%)":U.previewBg}}),l.jsx("span",{children:U.label})]},U.value)}),l.jsxs("label",{className:"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 cursor-pointer",children:[l.jsx("input",{type:"color",value:ee.startsWith("#")?ee:"#8c6d58",onChange:U=>w(O.id,{color:U.target.value}),className:"w-4 h-4 rounded cursor-pointer border-0 bg-transparent"}),l.jsx("span",{children:"Personalizado"})]})]}),(O.id==="favorites"||O.iconName==="Heart")&&l.jsx("p",{className:"text-[11px] text-stone-400 mt-1",children:'Nota: En modo "Neutro", el corazón usa contorno negro/blanco según el tema y relleno rojo (#ef4444) cuando hay favoritos marcados.'})]}),O.id==="company"&&l.jsxs("div",{className:"space-y-4 pt-3 border-t border-stone-100",children:[l.jsx("h5",{className:"text-xs font-bold text-stone-800 uppercase tracking-wider",children:"Datos de la Empresa y Contacto"}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx(su,{className:"w-3.5 h-3.5 text-stone-400 shrink-0"})," Empresa o Marca"]}),l.jsx("input",{type:"text",value:a.company,onChange:U=>z("company",U.target.value),className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400",placeholder:"Ej. Artesanías México"})]}),l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx(vy,{className:"w-3.5 h-3.5 text-stone-400 shrink-0"})," Nombre del Contacto"]}),l.jsx("input",{type:"text",value:a.name,onChange:U=>z("name",U.target.value),className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400",placeholder:"Ej. Juan Pérez"})]})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx(vs,{className:"w-3.5 h-3.5 text-emerald-600 shrink-0"})," Teléfono / WhatsApp"]}),l.jsx("input",{type:"text",value:a.phone,onChange:U=>z("phone",U.target.value),className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400",placeholder:"Ej. +52 55 1234 5678"}),l.jsx("p",{className:"text-[11px] text-stone-400 mt-1",children:"Se reutiliza automáticamente en Contactar por WhatsApp y al consultar productos."})]}),l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx(cu,{className:"w-3.5 h-3.5 text-stone-400 shrink-0"})," Correo Electrónico"]}),l.jsx("input",{type:"email",value:a.email,onChange:U=>z("email",U.target.value),className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400",placeholder:"contacto@miempresa.com"})]})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx(du,{className:"w-3.5 h-3.5 text-stone-400 shrink-0"})," Dirección"]}),l.jsx("input",{type:"text",value:a.address||"",onChange:U=>z("address",U.target.value),className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400",placeholder:"Ciudad, País"})]}),l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx(iu,{className:"w-3.5 h-3.5 text-stone-400 shrink-0"})," Sitio Web"]}),l.jsx("input",{type:"text",value:a.website||"",onChange:U=>z("website",U.target.value),className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400",placeholder:"www.miempresa.com"})]})]})]}),O.id==="about"&&l.jsx("div",{className:"space-y-3 pt-3 border-t border-stone-100",children:l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex flex-wrap items-center justify-between gap-1",children:[l.jsx("span",{children:"Descripción del Catálogo"}),l.jsx("span",{className:"text-[11px] text-stone-400 font-normal",children:"Soporta saltos de línea"})]}),l.jsx("textarea",{rows:4,value:n,onChange:U=>r(U.target.value),placeholder:"Escribe la historia, presentación o descripción general de tu catálogo...",className:"w-full min-w-0 text-xs p-3 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400"})]})}),O.id==="whatsapp"&&l.jsxs("div",{className:"space-y-2 pt-3 border-t border-stone-100",children:[l.jsx("label",{className:"block text-xs font-bold text-stone-700 mb-1",children:'Mensaje al tocar "Contactar por WhatsApp"'}),l.jsx("textarea",{rows:3,value:c,onChange:U=>{d(U.target.value)},placeholder:"Hola, me interesa ver más detalles de tu catálogo.",className:"w-full min-w-0 text-xs font-mono p-3 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400"}),l.jsxs("p",{className:"text-[11px] text-stone-400",children:["Variables opcionales: ","{nombre_catalogo}",", ","{empresa}",", ","{url}",'. Se enviará al número registrado en "Información de Empresa".']})]}),O.id==="share"&&l.jsxs("div",{className:"space-y-2 pt-3 border-t border-stone-100",children:[l.jsx("label",{className:"block text-xs font-bold text-stone-700 mb-1",children:"Mensaje al Compartir el Catálogo Completo"}),l.jsx("textarea",{rows:3,value:s,onChange:U=>i(U.target.value),placeholder:"¡Hola! Te invito a explorar nuestro catálogo digital interactivo {nombre_catalogo}: {url}",className:"w-full min-w-0 text-xs font-mono p-3 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400"}),l.jsxs("p",{className:"text-[11px] text-stone-400",children:["Variables disponibles: ","{nombre_catalogo}",", ","{url}"]})]}),O.id==="how_it_works"&&l.jsxs("div",{className:"space-y-2.5 pt-3 border-t border-stone-100",children:[l.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[l.jsx("label",{className:"block text-xs font-bold text-stone-700",children:'Pasos de "¿Cómo funciona?"'}),l.jsxs("button",{type:"button",onClick:()=>H(O.id),className:"inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg cursor-pointer transition-colors shrink-0",children:[l.jsx(ao,{className:"w-3.5 h-3.5 shrink-0"}),l.jsx("span",{children:"Añadir paso"})]})]}),l.jsx("div",{className:"space-y-2",children:T.map((U,C)=>l.jsxs("div",{className:"p-2.5 bg-stone-50 rounded-xl border border-stone-200/70 flex items-start gap-2.5",children:[l.jsx("span",{className:"w-5 h-5 rounded-full bg-stone-900 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-1",children:C+1}),l.jsxs("div",{className:"flex-1 min-w-0 space-y-1.5",children:[l.jsx("input",{type:"text",value:U.title,onChange:_=>B(O.id,C,"title",_.target.value),placeholder:"Título del paso...",className:"w-full min-w-0 text-xs font-bold px-2.5 py-1.5 bg-white border border-stone-200 rounded-lg focus:outline-none"}),l.jsx("textarea",{rows:2,value:U.desc,onChange:_=>B(O.id,C,"desc",_.target.value),placeholder:"Descripción del paso...",className:"w-full min-w-0 text-xs px-2.5 py-1.5 bg-white border border-stone-200 rounded-lg focus:outline-none"})]}),T.length>1&&l.jsx("button",{type:"button",onClick:()=>V(O.id,C),className:"p-1.5 text-stone-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors cursor-pointer shrink-0",title:"Eliminar paso",children:l.jsx(da,{className:"w-4 h-4"})})]},C))})]})]})]},O.id)})]})]})}function Yy({messages:e,setMessages:t,isOpen:a,onToggle:o}){const[n,r]=j.useState(!0),s=a!==void 0?!a:n,i=j.useRef(null);j.useEffect(()=>{s||St(i.current,30)},[s]);const c=()=>{o?o():r(!n)},d=(g,b)=>{t(m=>({...m,[g]:b}))};return l.jsxs("div",{ref:i,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:c,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-green-50 border border-green-100 rounded-xl text-green-600 group-hover:bg-green-100 transition-colors shrink-0",children:l.jsx(ry,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Mensajes de WhatsApp"}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Compartir producto y consultar producto por WhatsApp"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:s?l.jsx(Yt,{className:"w-5 h-5"}):l.jsx(Pt,{className:"w-5 h-5"})})]}),!s&&l.jsxs("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-4 animate-fadeIn",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Compartir Producto (Mensaje al compartir un producto individual):"}),l.jsx("textarea",{rows:4,value:e.shareProduct,onChange:g=>d("shareProduct",g.target.value),className:"w-full min-w-0 text-xs font-mono p-3 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none"}),l.jsxs("p",{className:"text-[11px] text-stone-400 mt-1",children:["Variables disponibles: ","{imagen}"," (foto), ","{nombre}",", ","{categoria}",", ","{url}"," (URL del catálogo), ","{precio}"]})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Consultar Producto por WhatsApp (Mensaje de consulta al vendedor):"}),l.jsx("textarea",{rows:3,value:e.consultProduct,onChange:g=>d("consultProduct",g.target.value),className:"w-full min-w-0 text-xs font-mono p-3 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none"}),l.jsxs("p",{className:"text-[11px] text-stone-400 mt-1",children:["Variables disponibles: ","{nombre}",", ","{categoria}",", ","{precio}",", ","{url}",'. Se envía automáticamente al número registrado en "Información de Empresa".']})]})]})]})}const Vm=[{version:"30.0",date:"2 de Octubre de 2026",title:"Versión Estable v30.0 - Servicios editables, título corregido, verificación FlexOffers",badge:"Estable",isCurrent:!0,highlights:['Sección de Promociones/Servicios con edición completa: Cada tarjeta de servicio en el panel de administración incluye un botón "Editar" que precarga los datos (título, descripción, distintivo e imagen) en el formulario, permitiendo guardar cambios directamente en la tarjeta o cancelar.',"Título encima del carrusel eliminado: El carrusel horizontal de tarjetas en el catálogo se muestra limpio y despejado, sin encabezados redundantes.",'Detalle de cada tarjeta adaptado a "Servicios": El modal y los distintivos de cada tarjeta muestran la denominación "Servicios" para reflejar adecuadamente servicios de grabado láser y artesanías.',"Meta etiqueta de verificación FlexOffers: Integrada en la etiqueta <head> de la vista interactiva y en el archivo HTML exportado (index.html).","Enlaces de afiliados optimizados para conversión: Tarjeta de enlaces con soporte para subir ícono de plataforma (Etsy, Amazon, etc.), textos limpios y nota de afiliados centrada.","Código SKU no visible en la descripción del producto: SKU preservado en la administración pero oculto en la vista detallada del cliente para una ficha más limpia.","Consolidación de todas las funciones estables previas: Contador global paralelo (Abacus), productos visibles inmediatamente, cuadrículas 1/2/3 columnas, llama de popularidad (🔥), menú hamburguesa, zoom de imágenes, navegación rápida, favoritos y respaldo/restauración JSON e importación HTML."]},{version:"29.0",date:"28 de Septiembre de 2026",title:"Versión Estable v29.0 - HTML offline corregido, contraste y diseño final",badge:"Estable",isCurrent:!1,highlights:["Auditoría completa 110/110 pruebas exitosas: Verificación integral de todas las funcionalidades del gestor, catálogo, vistas detalladas, filtros, respaldos y exportación.","HTML exportado 100% autónomo (sin dependencias externas) y funcional en modo avión: CSS embebido completo (src/standalone-css.ts) y recursos integrados para operar sin conexión a Internet.","Error de comillas escapadas corregido en src/exporter.ts: Doble escape seguro en los eventos onclick de los menús de ordenamiento y cuadrícula, garantizando la ejecución limpia de render() en el HTML exportado.","Contraste mejorado y pie de página sin recortes: Mayor legibilidad en modo claro y oscuro para el pie del menú lateral (nombre de empresa), pie de página completo sin cortes en todas las vistas (incluyendo Favoritos) y textos secundarios.",'Menú "Ordenar por" sin superposiciones: Posicionamiento, fondos sólidos y z-index superior para que el desplegable se muestre limpiamente sobre las categorías.',"Colores exactos de categorías en modo oscuro (#1C1A19, #827B76, #302D2B) y SKU visible en la vista detallada (manteniéndose oculto en la tarjeta principal)."]},{version:"27.0",date:"28 de Septiembre de 2026",title:"Versión Estable v27.0 - Reorganización del menú de opciones, título y subtítulo en Diseño y Cabecera, flecha de favoritos a la izquierda",badge:"Estable",isCurrent:!1,highlights:['Título y Subtítulo en "Diseño y Cabecera": El Título del Catálogo (nombre) y el Subtítulo están integrados al principio del apartado "Diseño y Cabecera" en orden jerárquico (1. Título, 2. Subtítulo, 3. Logo, 4. Banner, 5. Colores, 6. Tipografía, 7. Diseño de cuadrícula, 8. Pie de página).',"Flecha de Favoritos a la Izquierda: En la lista de Productos Favoritos, el botón de regreso es una flecha circular ubicada a la izquierda del título, con idéntico diseño, tamaño y estilo que la flecha de la vista detallada, regresando directamente a la pantalla principal del catálogo.","Menú de Opciones Reorganizado y Editable: Edición completa desde administración (textos, íconos, colores, visibilidad y flechas ↑↓ para cambiar el orden). Incluye Información de Empresa (sin duplicar teléfono), Información del Catálogo (solo descripción), Contactar por WhatsApp, Compartir Catálogo y ¿Cómo funciona?, mientras que Compartir Producto y Consultar Producto van en la sección de Mensajes de WhatsApp.",'Navegación Directa a Pantalla Principal y Acordeón Exclusivo: Al tocar la "X" o el botón físico "Atrás" del celular en las sub-vistas, regresa directamente a la vista principal del catálogo; el gestor de administración funciona con acordeón exclusivo (una sola sección abierta a la vez) y auto-scroll al inicio de la sección abierta.','Botón "Importar HTML" y Respaldo Completo 100% Offline: Permite restaurar el catálogo completo tanto desde archivos de respaldo JSON como desde cualquier archivo index.html exportado previamente (<script id="catalog-project-data">).','Consolidación Integral de Funciones Clave: Contador global con API Abacus, productos visibles inmediatamente, cuadrículas 1/2/3 columnas, producto más popular con llama (🔥), menú hamburguesa, imágenes uniformes, botón flotante para subir al inicio, mensajes contextuales, modal "¿Cómo funciona?", vista detallada completa con zoom, scroll bloqueado en modales y compartir producto con imagen adjunta y URL.']},{version:"26.0",date:"27 de Septiembre de 2026",title:"Versión Estable v26.0 - Respaldo completo, compartir WhatsApp corregido, menú de opciones editable",badge:"Estable",isCurrent:!1,highlights:["Respaldo y Restauración 100% Completa y Offline (JSON / HTML): El respaldo incluye y restaura automáticamente los 6 bloques de datos editables: Información de Empresa, Mensajes de WhatsApp, Información del Catálogo (nombre, subtítulo, descripción, logo, banner), Menú de Opciones (textos, íconos, colores, visibilidad, pasos), Productos con todas sus imágenes/precios/categorías/etiquetas/promociones, y Configuración de Diseño.",'Envío de Imagen como Adjunto Real por WhatsApp: Al compartir un producto ("Compartir") y al consultar por un producto ("Consultar por WhatsApp"), la foto principal se envía como archivo adjunto real (File JPEG/PNG vía Web Share API) sin rutas internas de Android (content://media/external/file/...).','Edición Completa de Mensajes de WhatsApp: Se agregó en el administrador la edición del mensaje al tocar "Contactar por WhatsApp" en el menú lateral, junto con los mensajes para compartir el catálogo completo, compartir producto individual y consultar al vendedor, con diseño limpio y uniforme.',"Menú de Opciones Editable y Cromático: Administración completa de textos, íconos, colores personalizados y visibilidad de cada opción del menú lateral; ícono de Favoritos con contorno neutro y relleno rojo activo, e ícono de Compartir neutro adaptable al modo claro/oscuro.",'Navegación de Sub-vistas y Vista de Favoritos Mejorada: Al salir de Productos Favoritos o modales informativos se regresa al Menú de Opciones; la vista de Favoritos muestra el subtítulo "Productos favoritos" sin promociones, y los estados vacíos cuentan con el botón "Regresar al Inicio".',"HTML Exportado 100% Autónomo y Blindado: Eliminado error de escape en expresiones regulares dentro del template literal de src/exporter.ts y apertura directa sin flash al compartir por WhatsApp."]},{version:"25.0",date:"25 de Septiembre de 2026",title:"Versión Estable v25.0 - Navegación corregida, imágenes en detalle, scroll bloqueado",badge:"Estable",isCurrent:!1,highlights:['Navegación con botón físico "Atrás" corregida (Android): Pila jerárquica de sub-vistas (zoom → detalle → favoritos/modales/búsqueda/filtros → pantalla principal → modal de confirmación de salida) sin salidas accidentales.','Imágenes visibles y fluidas en la vista detallada del HTML exportado: Contenedor con dimensiones blindadas (16:10), fondo sólido adaptable a modo claro/oscuro, precarga automática de miniaturas y transición suave fade de 200ms sin "flash" ni "rastros".','Scroll bloqueado en todos los modales: Bloqueo de overflow en html y body al abrir cualquier modal (vista detallada, zoom, menú lateral, promociones, "¿Cómo funciona?", salida) y overscroll-behavior: contain para evitar desplazamientos del fondo y pull-to-refresh.',"Vista detallada completa y zoom a pantalla completa: Nombre centrado, categoría, etiquetas, botones de vistas/favoritos/compartir, descripción, medidas y materiales en una línea, precio FOB, WhatsApp, productos relacionados ponderados y zoom interactivo adaptable al tema.","Funcionalidades base consolidadas: Administración reorganizada, contador global con API Abacus en paralelo, cuadrículas de 1, 2 y 3 columnas (2 por defecto), producto más popular con llama naranja sólida (🔥), menú hamburguesa (☰), botón flotante para subir al inicio, mensajes contextuales y exportación 100% autónoma a index.html."]},{version:"24.10",date:"25 de Septiembre de 2026",title:"5 Ajustes Clave en Vista de Cliente: Inicio Adaptable, Zoom Temático, Botón Atrás de Android y Llama Sólida Naranja",badge:"Estable",isCurrent:!1,highlights:['Ajuste 1 - Color del botón "Regresar al inicio" (⬆️): El botón flotante de subir al inicio ahora adapta dinámicamente su color al modo activo (fondo claro con ícono oscuro en modo claro; fondo oscuro con ícono claro en modo oscuro), con diseño circular, borde gris y sombra armónica idéntica al botón de regresar del detalle.',"Ajuste 2 - Fondo de la pantalla del zoom adaptable al modo: La pantalla de imagen ampliada adapta su fondo al tema activo (fondo crema/blanco piedra en modo claro, negro/gris oscuro profundo en modo oscuro) asegurando óptimo contraste de las fotos y botón de cerrar idéntico al de la vista detallada.",'Ajuste 3 - Navegación jerárquica con el botón físico "Atrás" de Android: Se corrigió la intercepción de popstate. Si el usuario está en el zoom de una imagen, cierra el zoom; si está en la vista detallada, vuelve al catálogo; si está en favoritos o promociones, regresa al catálogo principal; solo si está en la pantalla principal del catálogo pregunta si desea salir.','Ajustes 4 y 5 - Ícono de la llama (🔥) naranja y relleno sólido: La llama de popularidad ahora es de color naranja vivo (#f97316) con relleno sólido en todas las vistas (tarjeta principal del producto más visto, vista detallada del producto y menú de filtros "Más Vistos").',"Preservación integral: Todas las funcionalidades existentes se mantienen 100% operativas (contador global paralelo con Abacus, filtros, categorías, WhatsApp, imágenes y sistema de versiones)."]},{version:"24.9",date:"25 de Septiembre de 2026",title:"Corrección Definitiva del Zoom en Catálogo HTML Exportado",badge:"Estable",isCurrent:!1,highlights:["Diagnóstico y corrección de causa raíz en el exportador: En src/exporter.ts, el evento onclick de la imagen principal intentaba evaluar la variable local currentImgIndex que no residía en el ámbito global (window), generando un ReferenceError en el navegador al hacer clic en el catálogo exportado.","Sincronización global y paso numérico seguro: Se expuso window.currentImgIndex en el runtime autónomo, se interpoló el valor numérico literal en el atributo onclick (openImageZoomModal con índice numérico) y se añadió vinculación directa de eventos por JavaScript (#modal-main-image-zoom-trigger.onclick).","Blindaje de dimensiones y posicionamiento del modal de zoom: Se agregaron estilos en línea directos (`position: fixed; z-index: 99999; top: 0; left: 0; width: 100vw; height: 100vh; display: flex;`) garantizando que el modal de zoom se superponga de manera absoluta en cualquier navegador y dispositivo móvil.","Preservación integral: Todas las funcionalidades del catálogo continúan 100% operativas (flecha circular oscura con borde gris claro en detalle y zoom, modo claro/oscuro, filtros, WhatsApp y exportación offline)."]},{version:"24.8",date:"24 de Septiembre de 2026",title:"Restablecimiento de Flecha de Regresar Original y Corrección Integral de Zoom de Imágenes",badge:"Estable",isCurrent:!1,highlights:["Problema 1: Botón de regresar / cerrar restaurado con el ícono correcto de flecha hacia la izquierda (ArrowLeft) y tamaño completo (w-10 h-10 con ícono w-5 h-5 / w-6 h-6), fondo circular oscuro y borde gris claro elegante, garantizando idéntico diseño en la vista detallada y en el modal de zoom.","Problema 2: Zoom de imágenes corregido y blindado. Al tocar o hacer clic sobre la imagen se abre instantáneamente en pantalla completa con imagen nítida, centrada y sin deformaciones. Se eliminó la concatenación de URLs base64 en atributos onclick que causaba anomalías en el catálogo exportado.","Botón de cierre del zoom unificado: El botón de cerrar del zoom se ubica en la misma posición (arriba a la izquierda) y con el mismo diseño exacto (flecha circular oscura con borde gris claro) que el botón de regresar del detalle, cerrando el zoom y retornando limpiamente a la vista detallada.","Compatibilidad universal garantizada: Funcionamiento verificado en dispositivos móviles, tablets y computadoras, con soporte para teclado (Esc), controles táctiles y alternancia de zoom 1x / 2x / 3x.","Preservación integral: Todas las funcionalidades existentes se mantienen 100% operativas (modo claro/oscuro, filtros, categorías, promociones, WhatsApp, productos relacionados ponderados y exportación offline)."]},{version:"24.7",date:"24 de Septiembre de 2026",title:"Corrección Crítica de Exportación HTML: Eliminación de Error de Sintaxis y Blindaje 100% Offline",badge:"Estable",isCurrent:!1,highlights:["Corrección de causa raíz en exportación: Se corrigió el escape de comillas en el evento onclick de las promociones (openPromoDetail) dentro de src/exporter.ts, el cual generaba un SyntaxError en el script embebido impidiendo la ejecución de render() y provocando que el catálogo exportado saliera en blanco.","Blindaje autónomo y offline: Se añadieron salvaguardas en las funciones de red (fetchWithTimeout y fetchAllProductViewsParallel) protegiendo contra la ausencia de AbortController o falta de conexión a Internet, permitiendo que el catálogo cargue instantáneamente de forma 100% offline.","Navegación defensiva en sliders: Verificación segura de elementos hijos en el carrusel de promociones y botones flotantes para prevenir excepciones de ejecución.","Verificación completa: Comprobada la carga íntegra de productos, categorías, imágenes, tarjetas con nombre primero y categoría después, vista detallada con título centrado y estilos en modo claro/oscuro."]},{version:"24.6",date:"24 de Septiembre de 2026",title:"Alineación Centrada del Nombre en Detalle y Nombre Primero en Ficha Principal",badge:"Estable",isCurrent:!1,highlights:["Ajuste 1: Nombre del producto centrado (alineación centrada) en la vista detallada del producto, manteniendo su tamaño grande y destacado.","Ajuste 2: Reorganización en la ficha principal de producto (tarjeta del catálogo), mostrando primero el nombre destacado y después la categoría en tamaño más pequeño.","Preservación integral: Todas las funcionalidades previas intactas en modo claro y oscuro, tanto en la aplicación interactiva como en el catálogo exportado."]},{version:"24.5",date:"24 de Septiembre de 2026",title:"Ajustes en Vista Detallada: Nombre Primero, Categoría y Etiquetas, y Botones con Íconos Cromáticos",badge:"Estable",isCurrent:!1,highlights:["Ajuste 1: Bordes de los 3 botones (vistas, favoritos y compartir) restablecidos a tono neutro gris claro suave, preservando el color cromático exclusivamente en sus íconos (vistas: azul, favoritos: rojo, compartir: verde).","Ajuste 2: Jerarquía de información reorganizada con el nombre del producto en primer lugar destacado arriba, seguido de la categoría en badge sobrio y elegante, y las etiquetas situadas debajo.","Preservación integral: Todas las funcionalidades previas intactas en modo claro y oscuro, tanto en la aplicación interactiva como en el catálogo exportado."]},{version:"24.4",date:"24 de Septiembre de 2026",title:"Ajustes en Vista Detallada: Productos Similares, Categoría Elegante, Bordes Cromáticos y Botón Regresar con Borde",badge:"Estable",isCurrent:!1,highlights:['Ajuste 1: Se cambió el encabezado de las miniaturas a "Productos Similares".','Ajuste 2: Se eliminó el texto secundario "Fotos de muestra", dejando limpias las miniaturas interactivas.',"Ajuste 3: Color de la categoría actualizado a un tono marrón sobrio, refinado y elegante con texto blanco, en perfecta sintonía con el estilo artesanal del catálogo.","Ajuste 4: Bordes cromáticos suaves y sugerentes en los 3 botones: vistas con borde azul suave, favoritos con borde rojo suave y compartir con borde verde suave.",'Ajuste 5: Botón circular oscuro de "Regresar/Atrás" estilizado con un borde gris claro elegante tanto en la vista detallada como en el modal de zoom.',"Preservación integral: Todas las funcionalidades previas intactas en modo claro y oscuro, tanto en la aplicación interactiva como en el catálogo exportado."]},{version:"24.3",date:"24 de Septiembre de 2026",title:"Ajustes en Vista Detallada: Resaltado de Categoría, Bordes Naranja Sugerentes y Botón Compartir Completo",badge:"Estable",isCurrent:!1,highlights:["Ajuste 1: Categoría destacada como elemento principal con relleno de acento naranja vibrante, texto blanco en mayúsculas, tamaño superior al de las etiquetas y esquinas redondeadas.","Ajuste 2: Borde uniforme con color sugerente (naranja suave) aplicado a los 3 botones de acción (vistas, favoritos y compartir) para una armonía visual perfecta.",'Ajuste 3: Botón de vistas optimizado y compacto, garantizando espacio suficiente para que el botón "Compartir" se visualice de manera íntegra sin cortes ni truncamiento.',"Ajustes previos preservados: Limpieza de imagen sin carteles de zoom, etiquetas debajo de la categoría, medidas y materiales en una sola línea horizontal, y productos relacionados sin enunciados redundantes.","Preservación integral: Todas las funcionalidades previas intactas en modo claro y oscuro, tanto en la aplicación interactiva como en el catálogo exportado."]},{version:"24.2",date:"24 de Septiembre de 2026",title:"Restauración de Vista Detallada de Producto, Modo Zoom Pantalla Completa y Productos Relacionados",badge:"Estable",isCurrent:!1,highlights:["Encabezado: Botón de cierre accesible y estilizado.","Imagen principal con Zoom a Pantalla Completa: Imagen centrada de alta calidad adaptable a modo claro y oscuro. Al hacer clic se abre en pantalla completa con controles de zoom (+, -, 100%), navegación y tecla Esc.",'Lista de productos / Fotos de muestra: Fila de miniaturas con título "Lista de productos", resaltado de borde en la imagen seleccionada y alternancia instantánea. Oculta si solo hay una imagen.','Información del producto: Título destacado, badges de categoría y etiquetas (#...), contador de vistas (ojo o llama si es el más popular), botón "Guardar" (❤️) y botón "Compartir".',"Descripción y especificaciones: Texto íntegro sin truncar, medidas con ícono 📐, materiales con ícono 🪵 y cantidad mínima si aplica.","Precio FOB y WhatsApp: Bloque destacado con precio FOB y botón verde amplio para consulta por WhatsApp.","Cálculo ponderado de productos relacionados: Fórmula de relevancia con 70% de coincidencia de categoría y 30% de coincidencia de etiquetas. Filtra el producto activo, muestra solo los 3 de mayor puntuación, desempata por popularidad (vistas) y prescinde del precio.","Sincronización total: Idéntico funcionamiento y soporte de modo claro/oscuro en la aplicación y en el catálogo HTML exportado."]},{version:"24.1",date:"23 de Septiembre de 2026",title:"Transparencia de Imágenes PNG en Tarjetas de Producto y Adaptabilidad de Temas",badge:"Estable",isCurrent:!1,highlights:["Transparencia obligatoria en imágenes y contenedores: background: transparent !important, background-color: transparent !important, border: none !important y box-shadow: none !important en .aspect-card y en la etiqueta <img>.","Ajuste visual y mezcla: mix-blend-mode: normal !important y object-fit: contain !important para que las siluetas PNG floten limpiamente sobre el fondo sin recortes.","Compresión no destructiva para PNG: El procesamiento de carga de imágenes ahora preserva el canal alfa y formato transparente (image/png) en lugar de forzar JPEG con fondo negro.","Soporte completo para PNG transparente en Modo Claro y Oscuro: Eliminado el fondo gris residual y cualquier recuadro negro en modo oscuro.","Fondo de tarjeta adaptable: La tarjeta (.product-card) utiliza variables CSS (--card-bg) para responder al modo claro (blanco) y oscuro (oscuro) manteniendo intacta la transparencia del área de imagen.","Tamaño uniforme garantizado: Se preserva la relación de aspecto 4:3 y object-fit: contain !important, garantizando dimensiones idénticas en todas las tarjetas de la cuadrícula.","Sincronización total: Mismo comportamiento en la vista previa interactiva y en el archivo HTML exportado."]},{version:"24.0",date:"22 de Septiembre de 2026",title:"Modo Claro/Oscuro, Vista Detallada de Promociones, 2 Columnas por Defecto e Imágenes Completas",badge:"Estable",isCurrent:!1,highlights:["Vista por defecto en 2 columnas: Al abrir el catálogo (preview o exportado), inicia siempre en 2 columnas, permitiendo alternar a 1 o 3.","Promociones con vista detallada: Al hacer clic en cualquier promoción se abre un modal con título amplio, descripción completa, imagen nítida, badges y botón de cierre.","Imágenes completas sin alterar tamaño de tarjetas: Visualización íntegra (object-contain) dentro del contenedor uniforme con letterbox suave, manteniendo el tamaño idéntico de todas las tarjetas.","Botón de Modo Claro / Oscuro: Ubicado al lado del menú hamburguesa con ícono de Sol (☀️) en modo claro y Luna (🌙) en modo oscuro, con transición visual completa y persistencia en localStorage."]},{version:"23.0",date:"22 de Septiembre de 2026",title:"Versión Estable v23.0 - Ajustes de diseño y menú hamburguesa completados",badge:"Estable",isCurrent:!1,highlights:["Vista de administración reorganizada: apartados cerrados por defecto, nombres cortos, íconos suaves, exportación al final, banner y guía de 5 pasos.",'Contador global con API Abacus: namespace permanente "catalogo-madera-laser", IDs estables por producto, consultas paralelas y cola offline.',"Productos visibles inmediatamente sin bloqueos.","Cuadrículas funcionales en móvil y desktop (1, 2 y 3 columnas).","Visibilidad según cuadrícula: 1 columna (descripción, detalles, precio); 2 columnas (precio, sin detalles, sin descripción); 3 columnas (precio, sin detalles, sin descripción).",'Botón "Detalles": visible exclusivamente en 1 columna, oculto en 2 y 3 columnas.',"SKU oculto en tarjeta principal para una interfaz despejada.","Producto más popular con llama (🔥) integrado en el contador de vistas y coherente con el menú de filtros.","Menú hamburguesa (☰) clásico en el HTML exportado con panel lateral desplegable.","Imágenes uniformes en tarjetas: mismo tamaño, ancho y alto con object-cover sin deformación.","Botón flotante para subir al inicio con desplazamiento suave.",'Mensajes de error y estados vacíos específicos según contexto: favoritos ("No se encontraron productos seleccionados como favoritos"), búsqueda, categoría, filtros y catálogo vacío.','Modal "¿Cómo funciona?" del catálogo: ícono de interrogación naranja, subtítulo, introducción, 5 pasos numerados y botón Cerrar.','Archivo exportado descargado siempre con el nombre exacto "index.html".']},{version:"22.0",date:"22 de Septiembre de 2026",title:"Botón Flotante para Subir al Inicio, Integración de Llama en Contador y Máxima Estabilidad",badge:"Estable",isCurrent:!1,highlights:["Botón Flotante para Subir al Inicio: Botón con ícono de flecha superior (ArrowUp) en la esquina inferior derecha que aparece tras bajar 300px de scroll y sube la página automáticamente al inicio de forma suave y fluida tanto en móviles como en computadoras.","Llama del Producto Más Popular Integrada: El producto con mayor cantidad de visitas sustituye el ícono del ojo por una llama en la misma pastilla o badge del contador, manteniendo el ojo en todos los demás productos.","Sincronización Dinámica: Transición instantánea del ícono en tiempo real conforme cambian las visitas globales sin saltos visuales ni elementos duplicados.","Cuadrícula y Botón «Detalles» Adaptables: Visualización en 1, 2 o 3 columnas con botón «Detalles» siempre visible en 1 y 2 columnas y oculto en 3 columnas para preservar la estética compacta.","HTML Exportado 100% Autónomo: Todas las mejoras están completamente integradas en el fichero exportado con soporte para salida con confirmación desenfocada y contador global compartido."]},{version:"21.0",date:"21 de Septiembre de 2026",title:"Rediseño y Estabilidad de la Vista de Administración",badge:"Estable",isCurrent:!1,highlights:["Rediseño Estructural de la Administración: Todos los apartados aparecen colapsados por defecto con nombres concisos e íconos en tonalidades suaves para un panel despejado y ordenado.","Flujo Intuitivo de Configuración: Guía de uso en primer lugar (colapsable), seguida de Nombre del catálogo, Diseño y Cabecera, Descripción del catálogo, Empresa y Contacto, Promociones, Categorías, Etiquetas, Productos, Menú, Mensajes, Historial de versiones y Exportación.","Soporte Completo de Banner en Cabecera: Campo de subida y eliminación de imagen/SVG con previsualización panorámica. Si no se define o se quita, no deja espacio vacío, margen residual ni imagen rota en el HTML exportado.","Limpieza y Depuración de la Barra Superior: Se removieron botones redundantes de exportación y restauración, y el botón «Ver Catálogo» fue ajustado para garantizar la visibilidad íntegra del título y la versión en todo tipo de pantallas."]},{version:"20.0",date:"21 de Septiembre de 2026",title:"Optimización Paralela del Contador, Modal de Confirmación con Blur, Subtítulo y Logo Editables",badge:"Estable",isCurrent:!1,highlights:["Optimización de Velocidad en el Contador Global: Consultas a la API de Abacus en paralelo sin bloqueos secuenciales con grupo de concurrencia activa (hasta 6 peticiones simultáneas) y sin pausas innecesarias, logrando que los últimos productos se actualicen a la misma alta velocidad que los primeros.",'Modal Personalizado de Confirmación de Salida: Diálogo centrado con tipografía de la app, fondo desenfocado (blur) y oscurecido que inmoviliza la web, con los textos exactos solicitados: "¡Estás saliendo del Catálogo!", "¿Estás seguro de que deseas salir?" y botones "Cancelar" y "Salir". Funciona tanto en la vista web como en el HTML exportado.',"Edición y Ocultamiento Inteligente de Subtítulo y Logo: Se agregaron campos para editar el subtítulo y el logo/ícono del catálogo. Si están vacíos, no se dibuja ningún espacio en blanco, margen residual ni ícono roto.",'Guía Explicativa Completa: Se agregó el 5to punto a la guía del gestor: "5. Cuando ya esté todo listo, Exportar el HTML. Es un fichero compacto con toda la información necesaria para poder usarlo a gusto de cada cual."']},{version:"19.5",date:"20 de Septiembre de 2026",title:"Resiliencia del Contador Global con Reintentos Exponenciales, Cola Offline y Restauración de Pantallas",badge:"Estable",highlights:["Sistema de Reintentos con Backoff Exponencial: Implementación de reintentos automáticos a intervalos de 1s, 2s y 4s ante fallos de conexión o límite de tasa (HTTP 429), con timeout de 5 segundos.","Cola de Visitas Pendientes en LocalStorage: Si la API de conteo experimenta retrasos, los incrementos de visitas se almacenan en una cola local persistente y se sincronizan en segundo plano."]},{version:"19.4",date:"15 de Septiembre de 2026",title:"Contador Global de Visitas en Tiempo Real por Producto con API Abacus y Namespace Permanente",badge:"Estable",highlights:["Contador de visitas centralizado y compartido entre dispositivos y navegadores.",'Namespace permanente "catalogo-madera-laser" con IDs estables por producto.',"Carga no bloqueante en segundo plano."]}];function Zy({isOpen:e,onToggle:t}={}){var i;const[a,o]=j.useState(!0),n=e!==void 0?!e:a,r=j.useRef(null);j.useEffect(()=>{n||St(r.current,30)},[n]);const s=()=>{t?t():o(!a)};return l.jsxs("div",{ref:r,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:s,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-stone-100 rounded-xl text-stone-700 group-hover:bg-stone-200 transition-colors shrink-0",children:l.jsx(uy,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Historial de Versiones"}),l.jsxs("span",{className:"px-2 py-0.5 bg-amber-100 text-amber-900 rounded-md text-[11px] font-bold",children:["v",((i=Vm[0])==null?void 0:i.version)||"21.0"," Actual"]})]}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Registro de mejoras continuas, arquitectura y estabilidad"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:n?l.jsx(Yt,{className:"w-5 h-5"}):l.jsx(Pt,{className:"w-5 h-5"})})]}),!n&&l.jsx("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-4 animate-fadeIn",children:Vm.map(c=>l.jsxs("div",{className:`p-4 rounded-xl border ${c.isCurrent?"bg-amber-50/40 border-amber-200":"bg-stone-50 border-stone-200/70"}`,children:[l.jsxs("div",{className:"flex items-center justify-between mb-2",children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsxs("span",{className:"font-bold text-sm text-stone-900",children:["Versión ",c.version]}),c.isCurrent&&l.jsx("span",{className:"px-2 py-0.5 bg-amber-500 text-white rounded-full text-[10px] font-bold",children:"ACTUAL"})]}),l.jsx("span",{className:"text-[11px] text-stone-500",children:c.date})]}),l.jsx("h4",{className:"text-xs font-semibold text-stone-800 mb-2",children:c.title}),l.jsx("ul",{className:"space-y-1.5",children:c.highlights.map((d,g)=>l.jsxs("li",{className:"text-xs text-stone-600 flex items-start gap-2",children:[l.jsx(K1,{className:"w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5"}),l.jsx("span",{children:d})]},g))})]},c.version))})]})}const Qy=`/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-scroll-snap-strictness:proximity;--tw-space-y-reverse:0;--tw-divide-y-reverse:0;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-duration:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-serif:ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-red-50:oklch(97.1% .013 17.38);--color-red-200:oklch(88.5% .062 18.334);--color-red-500:oklch(63.7% .237 25.331);--color-red-600:oklch(57.7% .245 27.325);--color-red-700:oklch(50.5% .213 27.518);--color-red-950:oklch(25.8% .092 26.042);--color-orange-500:oklch(70.5% .213 47.604);--color-amber-50:oklch(98.7% .022 95.277);--color-amber-100:oklch(96.2% .059 95.617);--color-amber-200:oklch(92.4% .12 95.746);--color-amber-300:oklch(87.9% .169 91.605);--color-amber-400:oklch(82.8% .189 84.429);--color-amber-500:oklch(76.9% .188 70.08);--color-amber-600:oklch(66.6% .179 58.318);--color-amber-700:oklch(55.5% .163 48.998);--color-amber-800:oklch(47.3% .137 46.201);--color-amber-900:oklch(41.4% .112 45.904);--color-amber-950:oklch(27.9% .077 45.635);--color-green-50:oklch(98.2% .018 155.826);--color-green-100:oklch(96.2% .044 156.743);--color-green-600:oklch(62.7% .194 149.214);--color-emerald-50:oklch(97.9% .021 166.113);--color-emerald-100:oklch(95% .052 163.051);--color-emerald-200:oklch(90.5% .093 164.15);--color-emerald-500:oklch(69.6% .17 162.48);--color-emerald-600:oklch(59.6% .145 163.225);--color-emerald-700:oklch(50.8% .118 165.612);--color-emerald-800:oklch(43.2% .095 166.913);--color-teal-50:oklch(98.4% .014 180.72);--color-teal-100:oklch(95.3% .051 180.801);--color-teal-200:oklch(91% .096 180.426);--color-teal-600:oklch(60% .118 184.704);--color-teal-700:oklch(51.1% .096 186.391);--color-sky-500:oklch(68.5% .169 237.323);--color-blue-50:oklch(97% .014 254.604);--color-blue-100:oklch(93.2% .032 255.585);--color-blue-500:oklch(62.3% .214 259.815);--color-blue-600:oklch(54.6% .245 262.881);--color-indigo-50:oklch(96.2% .018 272.314);--color-indigo-100:oklch(93% .034 272.788);--color-indigo-500:oklch(58.5% .233 277.117);--color-indigo-600:oklch(51.1% .262 276.966);--color-violet-50:oklch(96.9% .016 293.756);--color-violet-100:oklch(94.3% .029 294.588);--color-violet-500:oklch(60.6% .25 292.717);--color-violet-600:oklch(54.1% .281 293.009);--color-purple-50:oklch(97.7% .014 308.299);--color-purple-100:oklch(94.6% .033 307.174);--color-purple-500:oklch(62.7% .265 303.9);--color-purple-600:oklch(55.8% .288 302.321);--color-pink-500:oklch(65.6% .241 354.308);--color-rose-50:oklch(96.9% .015 12.422);--color-rose-100:oklch(94.1% .03 12.58);--color-rose-200:oklch(89.2% .058 10.001);--color-rose-500:oklch(64.5% .246 16.439);--color-rose-600:oklch(58.6% .253 17.585);--color-rose-700:oklch(51.4% .222 16.935);--color-stone-50:oklch(98.5% .001 106.423);--color-stone-100:oklch(97% .001 106.424);--color-stone-200:oklch(92.3% .003 48.717);--color-stone-300:oklch(86.9% .005 56.366);--color-stone-400:oklch(70.9% .01 56.259);--color-stone-500:oklch(55.3% .013 58.071);--color-stone-600:oklch(44.4% .011 73.639);--color-stone-700:oklch(37.4% .01 67.558);--color-stone-800:oklch(26.8% .007 34.298);--color-stone-900:oklch(21.6% .006 56.043);--color-stone-950:oklch(14.7% .004 49.25);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-xs:20rem;--container-sm:24rem;--container-md:28rem;--container-lg:32rem;--container-2xl:42rem;--container-3xl:48rem;--container-6xl:72rem;--container-7xl:80rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height: 1.5 ;--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height: 1.2 ;--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-extrabold:800;--font-weight-black:900;--tracking-tight:-.025em;--tracking-wider:.05em;--leading-tight:1.25;--leading-snug:1.375;--leading-normal:1.5;--leading-relaxed:1.625;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--drop-shadow-2xl:0 25px 25px #00000026;--animate-pulse:pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;--blur-xs:4px;--blur-sm:8px;--blur-md:12px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.invisible{visibility:hidden}.visible{visibility:visible}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.sticky{position:sticky}.inset-0{top:0;right:0;bottom:0;left:0}.top-0{top:0}.top-1{top:var(--spacing)}.top-1\\/2{top:50%}.top-2{top:calc(var(--spacing) * 2)}.top-full{top:100%}.right-0{right:0}.right-2{right:calc(var(--spacing) * 2)}.right-2\\.5{right:calc(var(--spacing) * 2.5)}.right-3{right:calc(var(--spacing) * 3)}.right-4{right:calc(var(--spacing) * 4)}.right-5{right:calc(var(--spacing) * 5)}.bottom-4{bottom:calc(var(--spacing) * 4)}.bottom-5{bottom:calc(var(--spacing) * 5)}.bottom-16{bottom:calc(var(--spacing) * 16)}.left-2{left:calc(var(--spacing) * 2)}.left-2\\.5{left:calc(var(--spacing) * 2.5)}.left-3{left:calc(var(--spacing) * 3)}.left-3\\.5{left:calc(var(--spacing) * 3.5)}.z-10{z-index:10}.z-40{z-index:40}.z-50{z-index:50}.z-\\[100\\]{z-index:100}.z-\\[9999\\]{z-index:9999}.z-\\[99999\\]{z-index:99999}.container{width:100%}@media (min-width:40rem){.container{max-width:40rem}}@media (min-width:48rem){.container{max-width:48rem}}@media (min-width:64rem){.container{max-width:64rem}}@media (min-width:80rem){.container{max-width:80rem}}@media (min-width:96rem){.container{max-width:96rem}}.mx-auto{margin-inline:auto}.mt-0{margin-top:0}.mt-0\\.5{margin-top:calc(var(--spacing) * .5)}.mt-1{margin-top:var(--spacing)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-auto{margin-top:auto}.mb-0{margin-bottom:0}.mb-0\\.5{margin-bottom:calc(var(--spacing) * .5)}.mb-1{margin-bottom:var(--spacing)}.mb-1\\.5{margin-bottom:calc(var(--spacing) * 1.5)}.mb-2{margin-bottom:calc(var(--spacing) * 2)}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.mb-3\\.5{margin-bottom:calc(var(--spacing) * 3.5)}.mb-4{margin-bottom:calc(var(--spacing) * 4)}.mb-6{margin-bottom:calc(var(--spacing) * 6)}.ml-1{margin-left:var(--spacing)}.line-clamp-1{-webkit-line-clamp:1;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.line-clamp-2{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-flex{display:inline-flex}.table{display:table}.aspect-16\\/10{aspect-ratio:16/10}.aspect-square{aspect-ratio:1}.h-1{height:var(--spacing)}.h-1\\.5{height:calc(var(--spacing) * 1.5)}.h-3{height:calc(var(--spacing) * 3)}.h-3\\.5{height:calc(var(--spacing) * 3.5)}.h-4{height:calc(var(--spacing) * 4)}.h-5{height:calc(var(--spacing) * 5)}.h-6{height:calc(var(--spacing) * 6)}.h-7{height:calc(var(--spacing) * 7)}.h-8{height:calc(var(--spacing) * 8)}.h-10{height:calc(var(--spacing) * 10)}.h-11{height:calc(var(--spacing) * 11)}.h-12{height:calc(var(--spacing) * 12)}.h-14{height:calc(var(--spacing) * 14)}.h-20{height:calc(var(--spacing) * 20)}.h-28{height:calc(var(--spacing) * 28)}.h-full{height:100%}.max-h-72{max-height:calc(var(--spacing) * 72)}.max-h-\\[75vh\\]{max-height:75vh}.max-h-\\[90vh\\]{max-height:90vh}.max-h-\\[92vh\\]{max-height:92vh}.min-h-screen{min-height:100vh}.w-1{width:var(--spacing)}.w-1\\.5{width:calc(var(--spacing) * 1.5)}.w-3{width:calc(var(--spacing) * 3)}.w-3\\.5{width:calc(var(--spacing) * 3.5)}.w-4{width:calc(var(--spacing) * 4)}.w-5{width:calc(var(--spacing) * 5)}.w-6{width:calc(var(--spacing) * 6)}.w-7{width:calc(var(--spacing) * 7)}.w-8{width:calc(var(--spacing) * 8)}.w-10{width:calc(var(--spacing) * 10)}.w-11{width:calc(var(--spacing) * 11)}.w-12{width:calc(var(--spacing) * 12)}.w-14{width:calc(var(--spacing) * 14)}.w-20{width:calc(var(--spacing) * 20)}.w-28{width:calc(var(--spacing) * 28)}.w-56{width:calc(var(--spacing) * 56)}.w-64{width:calc(var(--spacing) * 64)}.w-80{width:calc(var(--spacing) * 80)}.w-\\[85\\%\\]{width:85%}.w-full{width:100%}.max-w-2xl{max-width:var(--container-2xl)}.max-w-3xl{max-width:var(--container-3xl)}.max-w-6xl{max-width:var(--container-6xl)}.max-w-7xl{max-width:var(--container-7xl)}.max-w-full{max-width:100%}.max-w-lg{max-width:var(--container-lg)}.max-w-md{max-width:var(--container-md)}.max-w-sm{max-width:var(--container-sm)}.max-w-xs{max-width:var(--container-xs)}.min-w-0{min-width:0}.min-w-12{min-width:calc(var(--spacing) * 12)}.flex-1{flex:1}.flex-none{flex:none}.shrink-0{flex-shrink:0}.border-collapse{border-collapse:collapse}.-translate-y-1{--tw-translate-y:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.translate-y-0{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.translate-y-4{--tw-translate-y:calc(var(--spacing) * 4);translate:var(--tw-translate-x) var(--tw-translate-y)}.scale-100{--tw-scale-x:100%;--tw-scale-y:100%;--tw-scale-z:100%;scale:var(--tw-scale-x) var(--tw-scale-y)}.scale-102{--tw-scale-x:102%;--tw-scale-y:102%;--tw-scale-z:102%;scale:var(--tw-scale-x) var(--tw-scale-y)}.scale-105{--tw-scale-x:105%;--tw-scale-y:105%;--tw-scale-z:105%;scale:var(--tw-scale-x) var(--tw-scale-y)}.scale-110{--tw-scale-x:110%;--tw-scale-y:110%;--tw-scale-z:110%;scale:var(--tw-scale-x) var(--tw-scale-y)}.transform{transform:var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)}.animate-pulse{animation:var(--animate-pulse)}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.cursor-zoom-in{cursor:zoom-in}.resize{resize:both}.snap-x{scroll-snap-type:x var(--tw-scroll-snap-strictness)}.snap-mandatory{--tw-scroll-snap-strictness:mandatory}.snap-start{scroll-snap-align:start}.scrollbar-none{scrollbar-width:none}.scrollbar-thin{scrollbar-width:thin}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-0{gap:0}.gap-0\\.5{gap:calc(var(--spacing) * .5)}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-2\\.5{gap:calc(var(--spacing) * 2.5)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-3\\.5{gap:calc(var(--spacing) * 3.5)}.gap-4{gap:calc(var(--spacing) * 4)}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 1.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 1.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-3>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 3) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 3) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 5) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-2{column-gap:calc(var(--spacing) * 2)}.gap-x-3{column-gap:calc(var(--spacing) * 3)}.gap-y-0{row-gap:0}.gap-y-0\\.5{row-gap:calc(var(--spacing) * .5)}.gap-y-1{row-gap:var(--spacing)}.gap-y-1\\.5{row-gap:calc(var(--spacing) * 1.5)}:where(.divide-y>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px * var(--tw-divide-y-reverse));border-bottom-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)))}:where(.divide-stone-100>:not(:last-child)){border-color:var(--color-stone-100)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.scroll-smooth{scroll-behavior:smooth}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-y{border-block-style:var(--tw-border-style);border-block-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-\\[\\#4d3625\\]\\/20{border-color:#4d362533}.border-amber-200{border-color:var(--color-amber-200)}.border-amber-200\\/50{border-color:#fee68580}@supports (color:color-mix(in lab,red,red)){.border-amber-200\\/50{border-color:color-mix(in oklab,var(--color-amber-200) 50%,transparent)}}.border-amber-200\\/60{border-color:#fee68599}@supports (color:color-mix(in lab,red,red)){.border-amber-200\\/60{border-color:color-mix(in oklab,var(--color-amber-200) 60%,transparent)}}.border-amber-200\\/70{border-color:#fee685b3}@supports (color:color-mix(in lab,red,red)){.border-amber-200\\/70{border-color:color-mix(in oklab,var(--color-amber-200) 70%,transparent)}}.border-amber-200\\/80{border-color:#fee685cc}@supports (color:color-mix(in lab,red,red)){.border-amber-200\\/80{border-color:color-mix(in oklab,var(--color-amber-200) 80%,transparent)}}.border-amber-500{border-color:var(--color-amber-500)}.border-amber-500\\/20{border-color:#f99c0033}@supports (color:color-mix(in lab,red,red)){.border-amber-500\\/20{border-color:color-mix(in oklab,var(--color-amber-500) 20%,transparent)}}.border-amber-600{border-color:var(--color-amber-600)}.border-blue-100{border-color:var(--color-blue-100)}.border-emerald-100{border-color:var(--color-emerald-100)}.border-emerald-200{border-color:var(--color-emerald-200)}.border-emerald-200\\/60{border-color:#a4f4cf99}@supports (color:color-mix(in lab,red,red)){.border-emerald-200\\/60{border-color:color-mix(in oklab,var(--color-emerald-200) 60%,transparent)}}.border-green-100{border-color:var(--color-green-100)}.border-indigo-100{border-color:var(--color-indigo-100)}.border-purple-100{border-color:var(--color-purple-100)}.border-red-200{border-color:var(--color-red-200)}.border-rose-100{border-color:var(--color-rose-100)}.border-rose-200{border-color:var(--color-rose-200)}.border-rose-200\\/60{border-color:#ffccd399}@supports (color:color-mix(in lab,red,red)){.border-rose-200\\/60{border-color:color-mix(in oklab,var(--color-rose-200) 60%,transparent)}}.border-stone-100{border-color:var(--color-stone-100)}.border-stone-200{border-color:var(--color-stone-200)}.border-stone-200\\/50{border-color:#e7e5e480}@supports (color:color-mix(in lab,red,red)){.border-stone-200\\/50{border-color:color-mix(in oklab,var(--color-stone-200) 50%,transparent)}}.border-stone-200\\/60{border-color:#e7e5e499}@supports (color:color-mix(in lab,red,red)){.border-stone-200\\/60{border-color:color-mix(in oklab,var(--color-stone-200) 60%,transparent)}}.border-stone-200\\/70{border-color:#e7e5e4b3}@supports (color:color-mix(in lab,red,red)){.border-stone-200\\/70{border-color:color-mix(in oklab,var(--color-stone-200) 70%,transparent)}}.border-stone-200\\/80{border-color:#e7e5e4cc}@supports (color:color-mix(in lab,red,red)){.border-stone-200\\/80{border-color:color-mix(in oklab,var(--color-stone-200) 80%,transparent)}}.border-stone-200\\/90{border-color:#e7e5e4e6}@supports (color:color-mix(in lab,red,red)){.border-stone-200\\/90{border-color:color-mix(in oklab,var(--color-stone-200) 90%,transparent)}}.border-stone-300{border-color:var(--color-stone-300)}.border-stone-700{border-color:var(--color-stone-700)}.border-stone-900{border-color:var(--color-stone-900)}.border-teal-100{border-color:var(--color-teal-100)}.border-teal-200{border-color:var(--color-teal-200)}.border-teal-200\\/60{border-color:#96f7e499}@supports (color:color-mix(in lab,red,red)){.border-teal-200\\/60{border-color:color-mix(in oklab,var(--color-teal-200) 60%,transparent)}}.border-transparent{border-color:#0000}.border-violet-100{border-color:var(--color-violet-100)}.border-white{border-color:var(--color-white)}.border-white\\/10{border-color:#ffffff1a}@supports (color:color-mix(in lab,red,red)){.border-white\\/10{border-color:color-mix(in oklab,var(--color-white) 10%,transparent)}}.border-white\\/20{border-color:#fff3}@supports (color:color-mix(in lab,red,red)){.border-white\\/20{border-color:color-mix(in oklab,var(--color-white) 20%,transparent)}}.border-white\\/40{border-color:#fff6}@supports (color:color-mix(in lab,red,red)){.border-white\\/40{border-color:color-mix(in oklab,var(--color-white) 40%,transparent)}}.border-white\\/85{border-color:#ffffffd9}@supports (color:color-mix(in lab,red,red)){.border-white\\/85{border-color:color-mix(in oklab,var(--color-white) 85%,transparent)}}.bg-\\[\\#634832\\]{background-color:#634832}.bg-\\[\\#fafaf9\\]{background-color:#fafaf9}.bg-amber-50{background-color:var(--color-amber-50)}.bg-amber-50\\/40{background-color:#fffbeb66}@supports (color:color-mix(in lab,red,red)){.bg-amber-50\\/40{background-color:color-mix(in oklab,var(--color-amber-50) 40%,transparent)}}.bg-amber-50\\/80{background-color:#fffbebcc}@supports (color:color-mix(in lab,red,red)){.bg-amber-50\\/80{background-color:color-mix(in oklab,var(--color-amber-50) 80%,transparent)}}.bg-amber-50\\/90{background-color:#fffbebe6}@supports (color:color-mix(in lab,red,red)){.bg-amber-50\\/90{background-color:color-mix(in oklab,var(--color-amber-50) 90%,transparent)}}.bg-amber-100{background-color:var(--color-amber-100)}.bg-amber-500{background-color:var(--color-amber-500)}.bg-amber-500\\/10{background-color:#f99c001a}@supports (color:color-mix(in lab,red,red)){.bg-amber-500\\/10{background-color:color-mix(in oklab,var(--color-amber-500) 10%,transparent)}}.bg-amber-600{background-color:var(--color-amber-600)}.bg-black{background-color:var(--color-black)}.bg-black\\/35{background-color:#00000059}@supports (color:color-mix(in lab,red,red)){.bg-black\\/35{background-color:color-mix(in oklab,var(--color-black) 35%,transparent)}}.bg-black\\/50{background-color:#00000080}@supports (color:color-mix(in lab,red,red)){.bg-black\\/50{background-color:color-mix(in oklab,var(--color-black) 50%,transparent)}}.bg-black\\/60{background-color:#0009}@supports (color:color-mix(in lab,red,red)){.bg-black\\/60{background-color:color-mix(in oklab,var(--color-black) 60%,transparent)}}.bg-blue-50{background-color:var(--color-blue-50)}.bg-emerald-50{background-color:var(--color-emerald-50)}.bg-emerald-100{background-color:var(--color-emerald-100)}.bg-emerald-600{background-color:var(--color-emerald-600)}.bg-green-50{background-color:var(--color-green-50)}.bg-indigo-50{background-color:var(--color-indigo-50)}.bg-purple-50{background-color:var(--color-purple-50)}.bg-red-50{background-color:var(--color-red-50)}.bg-red-600{background-color:var(--color-red-600)}.bg-rose-50{background-color:var(--color-rose-50)}.bg-stone-50{background-color:var(--color-stone-50)}.bg-stone-50\\/50{background-color:#fafaf980}@supports (color:color-mix(in lab,red,red)){.bg-stone-50\\/50{background-color:color-mix(in oklab,var(--color-stone-50) 50%,transparent)}}.bg-stone-50\\/80{background-color:#fafaf9cc}@supports (color:color-mix(in lab,red,red)){.bg-stone-50\\/80{background-color:color-mix(in oklab,var(--color-stone-50) 80%,transparent)}}.bg-stone-50\\/90{background-color:#fafaf9e6}@supports (color:color-mix(in lab,red,red)){.bg-stone-50\\/90{background-color:color-mix(in oklab,var(--color-stone-50) 90%,transparent)}}.bg-stone-100{background-color:var(--color-stone-100)}.bg-stone-100\\/70{background-color:#f5f5f4b3}@supports (color:color-mix(in lab,red,red)){.bg-stone-100\\/70{background-color:color-mix(in oklab,var(--color-stone-100) 70%,transparent)}}.bg-stone-100\\/80{background-color:#f5f5f4cc}@supports (color:color-mix(in lab,red,red)){.bg-stone-100\\/80{background-color:color-mix(in oklab,var(--color-stone-100) 80%,transparent)}}.bg-stone-100\\/98{background-color:#f5f5f4fa}@supports (color:color-mix(in lab,red,red)){.bg-stone-100\\/98{background-color:color-mix(in oklab,var(--color-stone-100) 98%,transparent)}}.bg-stone-200{background-color:var(--color-stone-200)}.bg-stone-200\\/70{background-color:#e7e5e4b3}@supports (color:color-mix(in lab,red,red)){.bg-stone-200\\/70{background-color:color-mix(in oklab,var(--color-stone-200) 70%,transparent)}}.bg-stone-200\\/80{background-color:#e7e5e4cc}@supports (color:color-mix(in lab,red,red)){.bg-stone-200\\/80{background-color:color-mix(in oklab,var(--color-stone-200) 80%,transparent)}}.bg-stone-900{background-color:var(--color-stone-900)}.bg-stone-900\\/90{background-color:#1c1917e6}@supports (color:color-mix(in lab,red,red)){.bg-stone-900\\/90{background-color:color-mix(in oklab,var(--color-stone-900) 90%,transparent)}}.bg-stone-950{background-color:var(--color-stone-950)}.bg-teal-50{background-color:var(--color-teal-50)}.bg-transparent{background-color:#0000}.bg-violet-50{background-color:var(--color-violet-50)}.bg-white{background-color:var(--color-white)}.bg-white\\/5{background-color:#ffffff0d}@supports (color:color-mix(in lab,red,red)){.bg-white\\/5{background-color:color-mix(in oklab,var(--color-white) 5%,transparent)}}.bg-white\\/85{background-color:#ffffffd9}@supports (color:color-mix(in lab,red,red)){.bg-white\\/85{background-color:color-mix(in oklab,var(--color-white) 85%,transparent)}}.bg-white\\/90{background-color:#ffffffe6}@supports (color:color-mix(in lab,red,red)){.bg-white\\/90{background-color:color-mix(in oklab,var(--color-white) 90%,transparent)}}.bg-white\\/95{background-color:#fffffff2}@supports (color:color-mix(in lab,red,red)){.bg-white\\/95{background-color:color-mix(in oklab,var(--color-white) 95%,transparent)}}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.from-black{--tw-gradient-from:var(--color-black);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-black\\/60{--tw-gradient-from:#0009}@supports (color:color-mix(in lab,red,red)){.from-black\\/60{--tw-gradient-from:color-mix(in oklab, var(--color-black) 60%, transparent)}}.from-black\\/60{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.via-black{--tw-gradient-via:var(--color-black);--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-black\\/30{--tw-gradient-via:#0000004d}@supports (color:color-mix(in lab,red,red)){.via-black\\/30{--tw-gradient-via:color-mix(in oklab, var(--color-black) 30%, transparent)}}.via-black\\/30{--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-black{--tw-gradient-to:var(--color-black);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-black\\/15{--tw-gradient-to:#00000026}@supports (color:color-mix(in lab,red,red)){.to-black\\/15{--tw-gradient-to:color-mix(in oklab, var(--color-black) 15%, transparent)}}.to-black\\/15{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.fill-amber-300{fill:var(--color-amber-300)}.fill-amber-300\\/20{fill:#ffd23633}@supports (color:color-mix(in lab,red,red)){.fill-amber-300\\/20{fill:color-mix(in oklab,var(--color-amber-300) 20%,transparent)}}.fill-orange-500{fill:var(--color-orange-500)}.fill-white{fill:var(--color-white)}.object-contain{object-fit:contain}.object-cover{object-fit:cover}.p-0{padding:0}.p-0\\.5{padding:calc(var(--spacing) * .5)}.p-1{padding:var(--spacing)}.p-1\\.5{padding:calc(var(--spacing) * 1.5)}.p-2{padding:calc(var(--spacing) * 2)}.p-2\\.5{padding:calc(var(--spacing) * 2.5)}.p-3{padding:calc(var(--spacing) * 3)}.p-3\\.5{padding:calc(var(--spacing) * 3.5)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.p-8{padding:calc(var(--spacing) * 8)}.px-1{padding-inline:var(--spacing)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-3\\.5{padding-inline:calc(var(--spacing) * 3.5)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.px-6{padding-inline:calc(var(--spacing) * 6)}.py-0{padding-block:0}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-3\\.5{padding-block:calc(var(--spacing) * 3.5)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-5{padding-block:calc(var(--spacing) * 5)}.py-6{padding-block:calc(var(--spacing) * 6)}.py-16{padding-block:calc(var(--spacing) * 16)}.pt-1{padding-top:var(--spacing)}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-3\\.5{padding-top:calc(var(--spacing) * 3.5)}.pt-4{padding-top:calc(var(--spacing) * 4)}.pt-6{padding-top:calc(var(--spacing) * 6)}.pr-1{padding-right:var(--spacing)}.pr-3{padding-right:calc(var(--spacing) * 3)}.pr-4{padding-right:calc(var(--spacing) * 4)}.pr-9{padding-right:calc(var(--spacing) * 9)}.pb-1{padding-bottom:var(--spacing)}.pb-1\\.5{padding-bottom:calc(var(--spacing) * 1.5)}.pb-3{padding-bottom:calc(var(--spacing) * 3)}.pb-3\\.5{padding-bottom:calc(var(--spacing) * 3.5)}.pb-4{padding-bottom:calc(var(--spacing) * 4)}.pb-6{padding-bottom:calc(var(--spacing) * 6)}.pb-12{padding-bottom:calc(var(--spacing) * 12)}.pb-16{padding-bottom:calc(var(--spacing) * 16)}.pl-1{padding-left:var(--spacing)}.pl-4{padding-left:calc(var(--spacing) * 4)}.pl-9{padding-left:calc(var(--spacing) * 9)}.pl-10{padding-left:calc(var(--spacing) * 10)}.text-center{text-align:center}.text-left{text-align:left}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.font-serif{font-family:var(--font-serif)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[9px\\]{font-size:9px}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.leading-normal{--tw-leading:var(--leading-normal);line-height:var(--leading-normal)}.leading-relaxed{--tw-leading:var(--leading-relaxed);line-height:var(--leading-relaxed)}.leading-snug{--tw-leading:var(--leading-snug);line-height:var(--leading-snug)}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-tight{--tw-tracking:var(--tracking-tight);letter-spacing:var(--tracking-tight)}.tracking-wider{--tw-tracking:var(--tracking-wider);letter-spacing:var(--tracking-wider)}.break-words{overflow-wrap:break-word}.whitespace-normal{white-space:normal}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-line{white-space:pre-line}.text-amber-300{color:var(--color-amber-300)}.text-amber-400{color:var(--color-amber-400)}.text-amber-500{color:var(--color-amber-500)}.text-amber-600{color:var(--color-amber-600)}.text-amber-700{color:var(--color-amber-700)}.text-amber-800{color:var(--color-amber-800)}.text-amber-900{color:var(--color-amber-900)}.text-amber-900\\/90{color:#7b3306e6}@supports (color:color-mix(in lab,red,red)){.text-amber-900\\/90{color:color-mix(in oklab,var(--color-amber-900) 90%,transparent)}}.text-amber-950{color:var(--color-amber-950)}.text-blue-500{color:var(--color-blue-500)}.text-blue-600{color:var(--color-blue-600)}.text-emerald-500{color:var(--color-emerald-500)}.text-emerald-600{color:var(--color-emerald-600)}.text-emerald-700{color:var(--color-emerald-700)}.text-emerald-800{color:var(--color-emerald-800)}.text-green-600{color:var(--color-green-600)}.text-indigo-500{color:var(--color-indigo-500)}.text-indigo-600{color:var(--color-indigo-600)}.text-orange-500{color:var(--color-orange-500)}.text-pink-500{color:var(--color-pink-500)}.text-purple-500{color:var(--color-purple-500)}.text-purple-600{color:var(--color-purple-600)}.text-red-500{color:var(--color-red-500)}.text-red-600{color:var(--color-red-600)}.text-red-700{color:var(--color-red-700)}.text-rose-500{color:var(--color-rose-500)}.text-rose-600{color:var(--color-rose-600)}.text-rose-700{color:var(--color-rose-700)}.text-sky-500{color:var(--color-sky-500)}.text-stone-100{color:var(--color-stone-100)}.text-stone-100\\/95{color:#f5f5f4f2}@supports (color:color-mix(in lab,red,red)){.text-stone-100\\/95{color:color-mix(in oklab,var(--color-stone-100) 95%,transparent)}}.text-stone-300{color:var(--color-stone-300)}.text-stone-400{color:var(--color-stone-400)}.text-stone-500{color:var(--color-stone-500)}.text-stone-600{color:var(--color-stone-600)}.text-stone-700{color:var(--color-stone-700)}.text-stone-800{color:var(--color-stone-800)}.text-stone-900{color:var(--color-stone-900)}.text-teal-600{color:var(--color-teal-600)}.text-teal-700{color:var(--color-teal-700)}.text-violet-500{color:var(--color-violet-500)}.text-violet-600{color:var(--color-violet-600)}.text-white{color:var(--color-white)}.uppercase{text-transform:uppercase}.underline{text-decoration-line:underline}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-0{opacity:0}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-70{opacity:.7}.opacity-100{opacity:1}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xs{--tw-shadow:0 1px var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-md{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a), 0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-xl{--tw-shadow:0 20px 25px -5px var(--tw-shadow-color,#0000001a), 0 8px 10px -6px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-xs{--tw-shadow:0 1px 2px 0 var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-emerald-600{--tw-shadow-color:oklch(59.6% .145 163.225)}@supports (color:color-mix(in lab,red,red)){.shadow-emerald-600{--tw-shadow-color:color-mix(in oklab, var(--color-emerald-600) var(--tw-shadow-alpha), transparent)}}.shadow-emerald-600\\/25{--tw-shadow-color:#00976740}@supports (color:color-mix(in lab,red,red)){.shadow-emerald-600\\/25{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-emerald-600) 25%, transparent) var(--tw-shadow-alpha), transparent)}}.ring-amber-500{--tw-ring-color:var(--color-amber-500)}.ring-amber-500\\/40{--tw-ring-color:#f99c0066}@supports (color:color-mix(in lab,red,red)){.ring-amber-500\\/40{--tw-ring-color:color-mix(in oklab, var(--color-amber-500) 40%, transparent)}}.ring-amber-600{--tw-ring-color:var(--color-amber-600)}.ring-amber-600\\/30{--tw-ring-color:#dd74004d}@supports (color:color-mix(in lab,red,red)){.ring-amber-600\\/30{--tw-ring-color:color-mix(in oklab, var(--color-amber-600) 30%, transparent)}}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.blur-sm{--tw-blur:blur(var(--blur-sm));filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.brightness-70{--tw-brightness:brightness(70%);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.brightness-90{--tw-brightness:brightness(90%);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.drop-shadow-2xl{--tw-drop-shadow-size:drop-shadow(0 25px 25px var(--tw-drop-shadow-color,#00000026));--tw-drop-shadow:drop-shadow(var(--drop-shadow-2xl));filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.drop-shadow-\\[0_1px_3px_rgba\\(0\\,0\\,0\\,0\\.85\\)\\]{--tw-drop-shadow-size:drop-shadow(0 1px 3px var(--tw-drop-shadow-color,#000000d9));--tw-drop-shadow:var(--tw-drop-shadow-size);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.drop-shadow-\\[0_2px_4px_rgba\\(0\\,0\\,0\\,0\\.85\\)\\]{--tw-drop-shadow-size:drop-shadow(0 2px 4px var(--tw-drop-shadow-color,#000000d9));--tw-drop-shadow:var(--tw-drop-shadow-size);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.filter{filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.backdrop-blur-\\[2px\\]{--tw-backdrop-blur:blur(2px);-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-md{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-sm{--tw-backdrop-blur:blur(var(--blur-sm));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-xs{--tw-backdrop-blur:blur(var(--blur-xs));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-filter{-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.select-none{-webkit-user-select:none;user-select:none}@media (hover:hover){.group-hover\\:scale-103:is(:where(.group):hover *){--tw-scale-x:103%;--tw-scale-y:103%;--tw-scale-z:103%;scale:var(--tw-scale-x) var(--tw-scale-y)}.group-hover\\:bg-amber-100:is(:where(.group):hover *){background-color:var(--color-amber-100)}.group-hover\\:bg-blue-100:is(:where(.group):hover *){background-color:var(--color-blue-100)}.group-hover\\:bg-emerald-100:is(:where(.group):hover *){background-color:var(--color-emerald-100)}.group-hover\\:bg-green-100:is(:where(.group):hover *){background-color:var(--color-green-100)}.group-hover\\:bg-indigo-100:is(:where(.group):hover *){background-color:var(--color-indigo-100)}.group-hover\\:bg-purple-100:is(:where(.group):hover *){background-color:var(--color-purple-100)}.group-hover\\:bg-rose-100:is(:where(.group):hover *){background-color:var(--color-rose-100)}.group-hover\\:bg-stone-200:is(:where(.group):hover *){background-color:var(--color-stone-200)}.group-hover\\:bg-teal-100:is(:where(.group):hover *){background-color:var(--color-teal-100)}.group-hover\\:bg-violet-100:is(:where(.group):hover *){background-color:var(--color-violet-100)}.group-hover\\:text-stone-600:is(:where(.group):hover *){color:var(--color-stone-600)}.group-hover\\:opacity-100:is(:where(.group):hover *){opacity:1}.group-hover\\/rel\\:scale-105:is(:where(.group\\/rel):hover *){--tw-scale-x:105%;--tw-scale-y:105%;--tw-scale-z:105%;scale:var(--tw-scale-x) var(--tw-scale-y)}}.selection\\:bg-amber-200 ::selection{background-color:var(--color-amber-200)}.selection\\:bg-amber-200::selection{background-color:var(--color-amber-200)}@media (hover:hover){.hover\\:scale-105:hover{--tw-scale-x:105%;--tw-scale-y:105%;--tw-scale-z:105%;scale:var(--tw-scale-x) var(--tw-scale-y)}.hover\\:border-amber-500:hover{border-color:var(--color-amber-500)}.hover\\:border-stone-300:hover{border-color:var(--color-stone-300)}.hover\\:border-stone-400:hover{border-color:var(--color-stone-400)}.hover\\:bg-amber-50\\/20:hover{background-color:#fffbeb33}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-amber-50\\/20:hover{background-color:color-mix(in oklab,var(--color-amber-50) 20%,transparent)}}.hover\\:bg-amber-700:hover{background-color:var(--color-amber-700)}.hover\\:bg-black\\/90:hover{background-color:#000000e6}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-black\\/90:hover{background-color:color-mix(in oklab,var(--color-black) 90%,transparent)}}.hover\\:bg-emerald-200:hover{background-color:var(--color-emerald-200)}.hover\\:bg-emerald-700:hover{background-color:var(--color-emerald-700)}.hover\\:bg-red-50:hover{background-color:var(--color-red-50)}.hover\\:bg-red-700:hover{background-color:var(--color-red-700)}.hover\\:bg-stone-50:hover{background-color:var(--color-stone-50)}.hover\\:bg-stone-50\\/50:hover{background-color:#fafaf980}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-stone-50\\/50:hover{background-color:color-mix(in oklab,var(--color-stone-50) 50%,transparent)}}.hover\\:bg-stone-100:hover{background-color:var(--color-stone-100)}.hover\\:bg-stone-200:hover{background-color:var(--color-stone-200)}.hover\\:bg-stone-200\\/60:hover{background-color:#e7e5e499}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-stone-200\\/60:hover{background-color:color-mix(in oklab,var(--color-stone-200) 60%,transparent)}}.hover\\:bg-stone-300:hover{background-color:var(--color-stone-300)}.hover\\:bg-stone-800:hover{background-color:var(--color-stone-800)}.hover\\:bg-stone-900:hover{background-color:var(--color-stone-900)}.hover\\:bg-white:hover{background-color:var(--color-white)}.hover\\:text-emerald-700:hover{color:var(--color-emerald-700)}.hover\\:text-red-500:hover{color:var(--color-red-500)}.hover\\:text-red-600:hover{color:var(--color-red-600)}.hover\\:text-red-700:hover{color:var(--color-red-700)}.hover\\:text-stone-600:hover{color:var(--color-stone-600)}.hover\\:text-stone-700:hover{color:var(--color-stone-700)}.hover\\:text-stone-800:hover{color:var(--color-stone-800)}.hover\\:text-stone-900:hover{color:var(--color-stone-900)}.hover\\:text-stone-950:hover{color:var(--color-stone-950)}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-100:hover{opacity:1}.hover\\:shadow-md:hover{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a), 0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-sm:hover{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus\\:border-amber-500:focus{border-color:var(--color-amber-500)}.focus\\:border-stone-400:focus{border-color:var(--color-stone-400)}.focus\\:ring-2:focus{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus\\:ring-amber-500\\/20:focus{--tw-ring-color:#f99c0033}@supports (color:color-mix(in lab,red,red)){.focus\\:ring-amber-500\\/20:focus{--tw-ring-color:color-mix(in oklab, var(--color-amber-500) 20%, transparent)}}.focus\\:ring-stone-400\\/20:focus{--tw-ring-color:#a6a09b33}@supports (color:color-mix(in lab,red,red)){.focus\\:ring-stone-400\\/20:focus{--tw-ring-color:color-mix(in oklab, var(--color-stone-400) 20%, transparent)}}.focus\\:outline-none:focus{--tw-outline-style:none;outline-style:none}.active\\:scale-95:active{--tw-scale-x:95%;--tw-scale-y:95%;--tw-scale-z:95%;scale:var(--tw-scale-x) var(--tw-scale-y)}.active\\:scale-98:active{--tw-scale-x:98%;--tw-scale-y:98%;--tw-scale-z:98%;scale:var(--tw-scale-x) var(--tw-scale-y)}.active\\:scale-\\[0\\.99\\]:active{scale:.99}.active\\:bg-emerald-800:active{background-color:var(--color-emerald-800)}.disabled\\:opacity-40:disabled{opacity:.4}@media (min-width:40rem){.sm\\:top-2\\.5{top:calc(var(--spacing) * 2.5)}.sm\\:right-2\\.5{right:calc(var(--spacing) * 2.5)}.sm\\:right-5{right:calc(var(--spacing) * 5)}.sm\\:right-6{right:calc(var(--spacing) * 6)}.sm\\:right-auto{right:auto}.sm\\:bottom-6{bottom:calc(var(--spacing) * 6)}.sm\\:bottom-18{bottom:calc(var(--spacing) * 18)}.sm\\:left-0{left:0}.sm\\:left-2\\.5{left:calc(var(--spacing) * 2.5)}.sm\\:left-6{left:calc(var(--spacing) * 6)}.sm\\:col-span-2{grid-column:span 2/span 2}.sm\\:mb-4{margin-bottom:calc(var(--spacing) * 4)}.sm\\:flex{display:flex}.sm\\:inline{display:inline}.sm\\:h-4{height:calc(var(--spacing) * 4)}.sm\\:h-5{height:calc(var(--spacing) * 5)}.sm\\:h-6{height:calc(var(--spacing) * 6)}.sm\\:h-11{height:calc(var(--spacing) * 11)}.sm\\:h-14{height:calc(var(--spacing) * 14)}.sm\\:h-16{height:calc(var(--spacing) * 16)}.sm\\:h-24{height:calc(var(--spacing) * 24)}.sm\\:h-36{height:calc(var(--spacing) * 36)}.sm\\:w-4{width:calc(var(--spacing) * 4)}.sm\\:w-5{width:calc(var(--spacing) * 5)}.sm\\:w-6{width:calc(var(--spacing) * 6)}.sm\\:w-11{width:calc(var(--spacing) * 11)}.sm\\:w-14{width:calc(var(--spacing) * 14)}.sm\\:w-16{width:calc(var(--spacing) * 16)}.sm\\:w-24{width:calc(var(--spacing) * 24)}.sm\\:w-36{width:calc(var(--spacing) * 36)}.sm\\:w-\\[460px\\]{width:460px}.sm\\:w-auto{width:auto}.sm\\:flex-initial{flex:0 auto}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.sm\\:gap-2{gap:calc(var(--spacing) * 2)}.sm\\:gap-3{gap:calc(var(--spacing) * 3)}.sm\\:gap-4{gap:calc(var(--spacing) * 4)}.sm\\:gap-6{gap:calc(var(--spacing) * 6)}.sm\\:rounded-xl{border-radius:var(--radius-xl)}.sm\\:p-1\\.5{padding:calc(var(--spacing) * 1.5)}.sm\\:p-2{padding:calc(var(--spacing) * 2)}.sm\\:p-3{padding:calc(var(--spacing) * 3)}.sm\\:p-3\\.5{padding:calc(var(--spacing) * 3.5)}.sm\\:p-4{padding:calc(var(--spacing) * 4)}.sm\\:p-5{padding:calc(var(--spacing) * 5)}.sm\\:p-6{padding:calc(var(--spacing) * 6)}.sm\\:px-2{padding-inline:calc(var(--spacing) * 2)}.sm\\:px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.sm\\:px-3{padding-inline:calc(var(--spacing) * 3)}.sm\\:px-6{padding-inline:calc(var(--spacing) * 6)}.sm\\:py-1{padding-block:var(--spacing)}.sm\\:py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.sm\\:py-2{padding-block:calc(var(--spacing) * 2)}.sm\\:py-3{padding-block:calc(var(--spacing) * 3)}.sm\\:py-7{padding-block:calc(var(--spacing) * 7)}.sm\\:pt-3{padding-top:calc(var(--spacing) * 3)}.sm\\:pt-4{padding-top:calc(var(--spacing) * 4)}.sm\\:pb-0{padding-bottom:0}.sm\\:pb-8{padding-bottom:calc(var(--spacing) * 8)}.sm\\:text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.sm\\:text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.sm\\:text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.sm\\:text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.sm\\:text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.sm\\:text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.sm\\:text-\\[11px\\]{font-size:11px}.sm\\:whitespace-normal{white-space:normal}}@media (min-width:48rem){.md\\:inline{display:inline}.md\\:w-\\[500px\\]{width:500px}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-5{grid-template-columns:repeat(5,minmax(0,1fr))}.md\\:gap-5{gap:calc(var(--spacing) * 5)}.md\\:gap-6{gap:calc(var(--spacing) * 6)}.md\\:p-4{padding:calc(var(--spacing) * 4)}}@media (min-width:64rem){.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (min-width:80rem){.xl\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}.dark\\:border-amber-400\\/20:where(.dark,.dark *){border-color:#fcbb0033}@supports (color:color-mix(in lab,red,red)){.dark\\:border-amber-400\\/20:where(.dark,.dark *){border-color:color-mix(in oklab,var(--color-amber-400) 20%,transparent)}}.dark\\:border-amber-500:where(.dark,.dark *){border-color:var(--color-amber-500)}.dark\\:border-amber-800\\/60:where(.dark,.dark *){border-color:#953d0099}@supports (color:color-mix(in lab,red,red)){.dark\\:border-amber-800\\/60:where(.dark,.dark *){border-color:color-mix(in oklab,var(--color-amber-800) 60%,transparent)}}.dark\\:border-stone-600:where(.dark,.dark *){border-color:var(--color-stone-600)}.dark\\:border-stone-700:where(.dark,.dark *){border-color:var(--color-stone-700)}.dark\\:border-stone-700\\/60:where(.dark,.dark *){border-color:#44403b99}@supports (color:color-mix(in lab,red,red)){.dark\\:border-stone-700\\/60:where(.dark,.dark *){border-color:color-mix(in oklab,var(--color-stone-700) 60%,transparent)}}.dark\\:border-stone-700\\/80:where(.dark,.dark *){border-color:#44403bcc}@supports (color:color-mix(in lab,red,red)){.dark\\:border-stone-700\\/80:where(.dark,.dark *){border-color:color-mix(in oklab,var(--color-stone-700) 80%,transparent)}}.dark\\:border-stone-800:where(.dark,.dark *){border-color:var(--color-stone-800)}.dark\\:border-white\\/10:where(.dark,.dark *){border-color:#ffffff1a}@supports (color:color-mix(in lab,red,red)){.dark\\:border-white\\/10:where(.dark,.dark *){border-color:color-mix(in oklab,var(--color-white) 10%,transparent)}}.dark\\:border-white\\/20:where(.dark,.dark *){border-color:#fff3}@supports (color:color-mix(in lab,red,red)){.dark\\:border-white\\/20:where(.dark,.dark *){border-color:color-mix(in oklab,var(--color-white) 20%,transparent)}}.dark\\:bg-\\[\\#1c1917\\]:where(.dark,.dark *){background-color:#1c1917}.dark\\:bg-\\[\\#7d5c41\\]:where(.dark,.dark *){background-color:#7d5c41}.dark\\:bg-amber-400:where(.dark,.dark *){background-color:var(--color-amber-400)}.dark\\:bg-amber-400\\/10:where(.dark,.dark *){background-color:#fcbb001a}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-amber-400\\/10:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-amber-400) 10%,transparent)}}.dark\\:bg-amber-950\\/40:where(.dark,.dark *){background-color:#46190166}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-amber-950\\/40:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-amber-950) 40%,transparent)}}.dark\\:bg-stone-100:where(.dark,.dark *){background-color:var(--color-stone-100)}.dark\\:bg-stone-800:where(.dark,.dark *){background-color:var(--color-stone-800)}.dark\\:bg-stone-800\\/50:where(.dark,.dark *){background-color:#29252480}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-800\\/50:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-800) 50%,transparent)}}.dark\\:bg-stone-800\\/80:where(.dark,.dark *){background-color:#292524cc}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-800\\/80:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-800) 80%,transparent)}}.dark\\:bg-stone-800\\/90:where(.dark,.dark *){background-color:#292524e6}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-800\\/90:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-800) 90%,transparent)}}.dark\\:bg-stone-900:where(.dark,.dark *){background-color:var(--color-stone-900)}.dark\\:bg-stone-900\\/80:where(.dark,.dark *){background-color:#1c1917cc}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-900\\/80:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-900) 80%,transparent)}}.dark\\:bg-stone-900\\/85:where(.dark,.dark *){background-color:#1c1917d9}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-900\\/85:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-900) 85%,transparent)}}.dark\\:bg-stone-900\\/90:where(.dark,.dark *){background-color:#1c1917e6}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-900\\/90:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-900) 90%,transparent)}}.dark\\:bg-stone-900\\/95:where(.dark,.dark *){background-color:#1c1917f2}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-900\\/95:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-900) 95%,transparent)}}.dark\\:bg-stone-950\\/98:where(.dark,.dark *){background-color:#0c0a09fa}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-950\\/98:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-950) 98%,transparent)}}.dark\\:bg-white\\/5:where(.dark,.dark *){background-color:#ffffff0d}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-white\\/5:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-white) 5%,transparent)}}.dark\\:bg-white\\/10:where(.dark,.dark *){background-color:#ffffff1a}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-white\\/10:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-white) 10%,transparent)}}.dark\\:text-amber-300:where(.dark,.dark *){color:var(--color-amber-300)}.dark\\:text-amber-400:where(.dark,.dark *){color:var(--color-amber-400)}.dark\\:text-stone-50:where(.dark,.dark *){color:var(--color-stone-50)}.dark\\:text-stone-100:where(.dark,.dark *){color:var(--color-stone-100)}.dark\\:text-stone-200:where(.dark,.dark *){color:var(--color-stone-200)}.dark\\:text-stone-300:where(.dark,.dark *){color:var(--color-stone-300)}.dark\\:text-stone-400:where(.dark,.dark *){color:var(--color-stone-400)}.dark\\:text-stone-600:where(.dark,.dark *){color:var(--color-stone-600)}.dark\\:text-stone-900:where(.dark,.dark *){color:var(--color-stone-900)}.dark\\:text-white:where(.dark,.dark *){color:var(--color-white)}.dark\\:ring-amber-500\\/30:where(.dark,.dark *){--tw-ring-color:#f99c004d}@supports (color:color-mix(in lab,red,red)){.dark\\:ring-amber-500\\/30:where(.dark,.dark *){--tw-ring-color:color-mix(in oklab, var(--color-amber-500) 30%, transparent)}}@media (hover:hover){.dark\\:hover\\:bg-red-950\\/30:where(.dark,.dark *):hover{background-color:#4608094d}@supports (color:color-mix(in lab,red,red)){.dark\\:hover\\:bg-red-950\\/30:where(.dark,.dark *):hover{background-color:color-mix(in oklab,var(--color-red-950) 30%,transparent)}}.dark\\:hover\\:bg-stone-700:where(.dark,.dark *):hover{background-color:var(--color-stone-700)}.dark\\:hover\\:bg-stone-800:where(.dark,.dark *):hover{background-color:var(--color-stone-800)}.dark\\:hover\\:bg-stone-800\\/60:where(.dark,.dark *):hover{background-color:#29252499}@supports (color:color-mix(in lab,red,red)){.dark\\:hover\\:bg-stone-800\\/60:where(.dark,.dark *):hover{background-color:color-mix(in oklab,var(--color-stone-800) 60%,transparent)}}.dark\\:hover\\:bg-stone-900:where(.dark,.dark *):hover{background-color:var(--color-stone-900)}.dark\\:hover\\:bg-white:where(.dark,.dark *):hover{background-color:var(--color-white)}.dark\\:hover\\:bg-white\\/20:where(.dark,.dark *):hover{background-color:#fff3}@supports (color:color-mix(in lab,red,red)){.dark\\:hover\\:bg-white\\/20:where(.dark,.dark *):hover{background-color:color-mix(in oklab,var(--color-white) 20%,transparent)}}.dark\\:hover\\:text-white:where(.dark,.dark *):hover{color:var(--color-white)}}}:root{--card-bg:#fff;--card-text:#1c1917;--card-border:#e7e5e4cc}html.dark,body.dark,.dark{--card-bg:#1c1917;--card-text:#fafaf9;--card-border:#383431}.aspect-card{aspect-ratio:4/3;width:100%;position:relative;overflow:hidden;box-shadow:none!important;background:0 0!important;border:none!important}.aspect-card img{width:100%;position:absolute;top:0;left:0;object-fit:contain!important;mix-blend-mode:normal!important;height:100%!important;box-shadow:none!important;background:0 0!important;border:none!important}#modal-main-image-zoom-trigger,.aspect-modal-img,.aspect-16\\/10{min-height:220px;aspect-ratio:16/10!important;width:100%!important;box-shadow:none!important;background:#fafaf9!important;border:1px solid #e7e5e4!important;position:relative!important;overflow:hidden!important}.dark #modal-main-image-zoom-trigger,html.dark #modal-main-image-zoom-trigger,.dark .aspect-modal-img,html.dark .aspect-modal-img,.dark .aspect-16\\/10,html.dark .aspect-16\\/10{background:#1c1917!important;border:1px solid #292524!important}#modal-main-image-zoom-trigger img,.aspect-modal-img img,.aspect-16\\/10 img{object-fit:contain!important;mix-blend-mode:normal!important;box-shadow:none!important;background:0 0!important;border:none!important}.modal-product-slide-img{will-change:opacity;backface-visibility:hidden;object-fit:contain!important;width:100%!important;max-width:100%!important;height:100%!important;max-height:100%!important;transition:opacity .2s ease-in-out,visibility .2s ease-in-out,transform .3s!important;position:absolute!important;top:0!important;right:0!important;bottom:0!important;left:0!important}.product-card,.btn-share-card,.btn-favorite-card,.btn-views-card,button{-webkit-tap-highlight-color:transparent!important}.product-card{background-color:var(--card-bg)!important}.product-card .aspect-card,.product-card .aspect-card img,.product-card img,.dark .product-card .aspect-card,.dark .product-card .aspect-card img,.dark .product-card img,.dark .aspect-card,.dark .aspect-card img,.dark .aspect-16\\/10 img{box-shadow:none!important;mix-blend-mode:normal!important;background:0 0!important;border:none!important}@supports not (aspect-ratio:4 / 3){.aspect-card{height:0;padding-bottom:75%}}@supports not (aspect-ratio:16 / 10){.aspect-16\\/10{height:0;padding-bottom:62.5%}}html.dark,body.dark,.dark{color-scheme:dark}.dark body,html.dark body,.dark .catalog-page-bg,html.dark .catalog-page-bg,.dark .admin-page-bg,html.dark .admin-page-bg{color:#f5f5f4!important;background-color:#0c0a09!important}.dark .bg-white,.dark .bg-white\\/95,.dark .bg-white\\/90,.dark .bg-white\\/85{background-color:#1c1917!important}.dark .bg-stone-50,.dark .bg-stone-50\\/40,.dark .bg-stone-50\\/50,.dark .bg-stone-50\\/60,.dark .bg-stone-50\\/70,.dark .bg-stone-50\\/80,.dark .bg-stone-50\\/90,.dark .bg-stone-100,.dark .bg-stone-100\\/50,.dark .bg-stone-100\\/60,.dark .bg-stone-100\\/70,.dark .bg-stone-100\\/80,.dark .bg-stone-100\\/90{background-color:#292524!important}.dark .catalog-page-bg.admin-page-bg,html.dark .catalog-page-bg.admin-page-bg{color:#f5f5f4!important;background-color:#0c0a09!important}.dark .bg-stone-200{background-color:#44403c!important}.dark .hover\\:bg-stone-50\\/50:hover,.dark .hover\\:bg-stone-100:hover,.dark .hover\\:bg-stone-200:hover,.dark .hover\\:bg-stone-200\\/60:hover{background-color:#292524!important}.dark .divide-stone-100>:not([hidden])~:not([hidden]),.dark .divide-stone-200>:not([hidden])~:not([hidden]){border-color:#292524!important}.dark .admin-page-bg input:not([type=color]),.dark .admin-page-bg textarea,.dark .admin-page-bg select{color:#fafaf9!important;background-color:#292524!important;border-color:#44403c!important}.dark .admin-page-bg form.bg-stone-50 input:not([type=color]),.dark .admin-page-bg form.bg-stone-50 textarea,.dark .admin-page-bg form.bg-stone-50 select,.dark .admin-page-bg .bg-stone-50 input:not([type=color]),.dark .admin-page-bg .bg-stone-50 textarea,.dark .admin-page-bg .bg-stone-50 select,.dark .admin-page-bg .bg-stone-50\\/80 input:not([type=color]),.dark .admin-page-bg .bg-stone-50\\/80 textarea,.dark .admin-page-bg .bg-stone-50\\/80 select{color:#fafaf9!important;background-color:#1c1917!important;border-color:#44403c!important}.dark .admin-page-bg input::placeholder,.dark .admin-page-bg textarea::placeholder{color:#78716c!important}.dark .admin-page-bg button.bg-stone-900{color:#fafaf9!important;background-color:#292524!important;border:1px solid #57534e!important}.dark .admin-page-bg button.bg-stone-900:hover{background-color:#383431!important}.dark .admin-page-bg .bg-amber-50,.dark .admin-page-bg .bg-amber-50\\/40,.dark .admin-page-bg .bg-amber-50\\/80,.dark .admin-page-bg .bg-amber-50\\/90,.dark .admin-page-bg .bg-amber-100{color:#fcd34d!important;background-color:#78350f47!important;border-color:#b4530973!important}.dark .admin-page-bg .text-amber-950,.dark .admin-page-bg .text-amber-900,.dark .admin-page-bg .text-amber-900\\/90,.dark .admin-page-bg .text-amber-800,.dark .admin-page-bg .text-amber-700{color:#fcd34d!important}.dark .admin-page-bg .bg-purple-50,.dark .admin-page-bg .bg-indigo-50,.dark .admin-page-bg .bg-blue-50,.dark .admin-page-bg .bg-rose-50,.dark .admin-page-bg .bg-emerald-50,.dark .admin-page-bg .bg-teal-50,.dark .admin-page-bg .bg-violet-50,.dark .admin-page-bg .bg-green-50{background-color:#292524!important;border-color:#383431!important}.dark .text-stone-900{color:#fafaf9!important}.dark .text-stone-800,.dark .text-stone-700{color:#e7e5e4!important}.dark .text-stone-600,.dark .text-stone-500{color:#d6d3d1!important}.dark .text-stone-400{color:#a8a29e!important}.drawer-footer-company{color:#373330!important;font-weight:600!important}.dark .drawer-footer-company,html.dark .drawer-footer-company{color:#e7e5e4!important}.catalog-page-bg,#catalog-app{min-height:100dvh}.catalog-footer{width:100%!important;padding-top:1.5rem!important;padding-bottom:calc(3rem + env(safe-area-inset-bottom,0px))!important;color:#44403c!important;background-color:#fff!important;border-top:1px solid #e7e5e4!important;flex-shrink:0!important;line-height:1.6!important;overflow:visible!important}@media (min-width:640px){.catalog-footer{padding-bottom:calc(2rem + env(safe-area-inset-bottom,0px))!important}}.dark .catalog-footer,html.dark .catalog-footer{color:#d6d3d1!important;background-color:#1c1917!important;border-top-color:#292524!important}.catalog-dropdown-menu{z-index:999!important;background-color:#fff!important;border:1px solid #d6d3d1!important;margin-top:.5rem!important;position:absolute!important;top:100%!important;overflow:hidden!important;box-shadow:0 20px 25px -5px #0000002e,0 8px 10px -6px #0000001f!important}.dark .catalog-dropdown-menu,html.dark .catalog-dropdown-menu{background-color:#1c1917!important;border:1px solid #44403c!important;box-shadow:0 20px 30px -5px #000c,0 10px 15px -5px #000000a6!important}.catalog-dropdown-header{color:#44403c!important;background-color:#f5f5f4!important;border-bottom:1px solid #e7e5e4!important}.dark .catalog-dropdown-header,html.dark .catalog-dropdown-header{color:#e7e5e4!important;background-color:#292524!important;border-bottom:1px solid #44403c!important}.catalog-dropdown-item{color:#292524!important}.catalog-dropdown-item:hover{background-color:#f5f5f4!important}.dark .catalog-dropdown-item,html.dark .catalog-dropdown-item{color:#e7e5e4!important}.dark .catalog-dropdown-item:hover,html.dark .catalog-dropdown-item:hover{background-color:#292524!important}.dark .border-stone-100,.dark .border-stone-200,.dark .border-stone-300,.dark .border-stone-200\\/50,.dark .border-stone-200\\/60,.dark .border-stone-200\\/70,.dark .border-stone-200\\/80,.dark .border-stone-200\\/90{border-color:#383431!important}.dark .aspect-card{background:0 0!important}.dark header.sticky{background-color:#1c1917f5!important;border-color:#292524!important}.dark .cat-pill-inactive,html.dark .cat-pill-inactive{color:#827b76!important;background-color:#1c1a19!important;border:1px solid #302d2b!important}.dark .cat-pill-active,html.dark .cat-pill-active{color:#d49b72!important;background-color:#211f1e!important;border:1px solid #d49b72!important}#btn-scroll-to-top,#btn-scroll-top,#btn-close-product-detail,#btn-close-zoom,.btn-views-card,.btn-share-card,.btn-favorite-card{color:#1c1917!important;background-color:#fff!important;border:1px solid #d6d3d1!important;box-shadow:0 2px 6px #00000014!important}#btn-scroll-to-top:hover,#btn-scroll-top:hover,#btn-close-product-detail:hover,#btn-close-zoom:hover,.btn-favorite-card:hover,.btn-share-card:hover{background-color:#f5f5f4!important;border-color:#a8a29e!important}#btn-scroll-to-top svg,#btn-scroll-top svg,#btn-close-product-detail svg,#btn-close-zoom svg{color:#1c1917!important;stroke:#1c1917!important}.dark #btn-scroll-to-top,.dark #btn-scroll-top,.dark #btn-close-product-detail,.dark #btn-close-zoom,.dark .btn-views-card,.dark .btn-share-card,.dark .btn-favorite-card,html.dark #btn-scroll-to-top,html.dark #btn-scroll-top,html.dark #btn-close-product-detail,html.dark #btn-close-zoom,html.dark .btn-views-card,html.dark .btn-share-card,html.dark .btn-favorite-card,.dark button[onclick*=favClick].btn-favorite-card{color:#fff!important;background-color:#1c1917!important;border:1px solid #44403c!important;box-shadow:0 2px 8px #0006!important}.dark #btn-scroll-to-top:hover,.dark #btn-scroll-top:hover,.dark #btn-close-product-detail:hover,.dark #btn-close-zoom:hover,.dark .btn-favorite-card:hover,.dark .btn-share-card:hover,html.dark #btn-scroll-to-top:hover,html.dark #btn-scroll-top:hover,html.dark #btn-close-product-detail:hover,html.dark #btn-close-zoom:hover,html.dark .btn-favorite-card:hover,html.dark .btn-share-card:hover,.dark button[onclick*=favClick].btn-favorite-card:hover{background-color:#292524!important;border-color:#57534e!important}.dark #btn-scroll-to-top svg,.dark #btn-scroll-top svg,.dark #btn-close-product-detail svg,.dark #btn-close-zoom svg,html.dark #btn-scroll-to-top svg,html.dark #btn-scroll-top svg,html.dark #btn-close-product-detail svg,html.dark #btn-close-zoom svg{color:#fff!important;stroke:#fff!important}#standalone-image-zoom-modal,#image-zoom-modal-overlay{color:#1c1917!important;background-color:#f5f5f4fa!important}.dark #standalone-image-zoom-modal,.dark #image-zoom-modal-overlay,html.dark #standalone-image-zoom-modal,html.dark #image-zoom-modal-overlay{color:#f5f5f4!important;background-color:#0c0a09fa!important}.flame-icon-solid,svg.flame-icon-solid,.flame-icon-solid path,svg.flame-icon-solid path{color:#f97316!important;fill:#f97316!important;stroke:#f97316!important}.icon-eye-neutral,.icon-eye-neutral path,.icon-eye-neutral circle,.btn-views-card svg:not(.flame-icon-solid),.btn-views-card svg:not(.flame-icon-solid) path,.btn-views-card svg:not(.flame-icon-solid) circle{color:#1c1917!important;stroke:#1c1917!important;fill:none!important}.dark .icon-eye-neutral,.dark .icon-eye-neutral path,.dark .icon-eye-neutral circle,html.dark .icon-eye-neutral,html.dark .icon-eye-neutral path,html.dark .icon-eye-neutral circle,.dark .btn-views-card svg:not(.flame-icon-solid),.dark .btn-views-card svg:not(.flame-icon-solid) path,.dark .btn-views-card svg:not(.flame-icon-solid) circle,html.dark .btn-views-card svg:not(.flame-icon-solid),html.dark .btn-views-card svg:not(.flame-icon-solid) path,html.dark .btn-views-card svg:not(.flame-icon-solid) circle{color:#fff!important;stroke:#fff!important;fill:none!important}.btn-views-card span{color:#1c1917!important}.dark .btn-views-card span,html.dark .btn-views-card span{color:#f5f5f4!important}.fav-icon-heart,.fav-icon-heart path,.btn-favorite-card svg,.btn-favorite-card svg path,button[onclick*=favClick].btn-favorite-card svg,button[onclick*=favClick].btn-favorite-card svg path{color:#1c1917!important;stroke:#1c1917!important}.dark .fav-icon-heart,.dark .fav-icon-heart path,html.dark .fav-icon-heart,html.dark .fav-icon-heart path,.dark .btn-favorite-card svg,.dark .btn-favorite-card svg path,html.dark .btn-favorite-card svg,html.dark .btn-favorite-card svg path,.dark button[onclick*=favClick].btn-favorite-card svg,.dark button[onclick*=favClick].btn-favorite-card svg path,html.dark button[onclick*=favClick].btn-favorite-card svg,html.dark button[onclick*=favClick].btn-favorite-card svg path{color:#fff!important;stroke:#fff!important}.fav-icon-heart.fav-is-empty,.fav-icon-heart.fav-is-empty path,.dark .fav-icon-heart.fav-is-empty,.dark .fav-icon-heart.fav-is-empty path,html.dark .fav-icon-heart.fav-is-empty,html.dark .fav-icon-heart.fav-is-empty path{fill:none!important}.fav-icon-heart.fav-is-active,.fav-icon-heart.fav-is-active path,.dark .fav-icon-heart.fav-is-active,.dark .fav-icon-heart.fav-is-active path,html.dark .fav-icon-heart.fav-is-active,html.dark .fav-icon-heart.fav-is-active path{fill:#ef4444!important}.icon-share-neutral,.icon-share-neutral circle,.icon-share-neutral line,.icon-share-neutral path,.btn-share-card svg,.btn-share-card svg circle,.btn-share-card svg line,.btn-share-card svg path,button[onclick*=shareProductClick].btn-share-card svg{color:#1c1917!important;stroke:#1c1917!important;fill:none!important}.dark .icon-share-neutral,.dark .icon-share-neutral circle,.dark .icon-share-neutral line,.dark .icon-share-neutral path,html.dark .icon-share-neutral,html.dark .icon-share-neutral circle,html.dark .icon-share-neutral line,html.dark .icon-share-neutral path,.dark .btn-share-card svg,.dark .btn-share-card svg circle,.dark .btn-share-card svg line,.dark .btn-share-card svg path,html.dark .btn-share-card svg,html.dark .btn-share-card svg circle,html.dark .btn-share-card svg line,html.dark .btn-share-card svg path,.dark button[onclick*=shareProductClick].btn-share-card svg,html.dark button[onclick*=shareProductClick].btn-share-card svg{color:#fff!important;stroke:#fff!important;fill:none!important}.dark #standalone-product-modal button[onclick*=favClick],.dark #product-detail-modal button[onclick*=toggleFavorite]{color:#f5f5f4!important;background-color:#292524!important;border-color:#44403c!important}.dark #standalone-product-modal button[onclick*=favClick]:hover,.dark #product-detail-modal button[onclick*=toggleFavorite]:hover{background-color:#383431!important}.dark #btn-theme-toggle,.dark #btn-header-menu{color:#f5f5f4!important;background-color:#292524e6!important;border:1px solid #44403c!important}.dark #btn-theme-toggle:hover,.dark #btn-header-menu:hover{background-color:#44403c!important}.dark input#search-input{color:#f5f5f4!important;background-color:#1c1917!important;border-color:#383431!important}.dark input#search-input::placeholder{color:#78716c!important}html.modal-scroll-locked,body.modal-scroll-locked{overscroll-behavior:none!important;overscroll-behavior-y:none!important;overflow:hidden!important}#standalone-product-modal,#standalone-modal-body,#standalone-image-zoom-modal,#zoom-img-container,#drawer-overlay,#drawer-panel,#promo-detail-modal,#standalone-info-modal,#exit-confirm-modal-overlay,#product-detail-modal-overlay,#product-detail-modal-card,#image-zoom-modal-overlay,.modal-overscroll-contain,#product-detail-modal-overlay .overflow-y-auto,#promo-detail-modal .overflow-y-auto,#standalone-info-modal .overflow-y-auto,#drawer-panel .overflow-y-auto{-webkit-overflow-scrolling:touch;overscroll-behavior:contain!important;overscroll-behavior-y:contain!important}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-scroll-snap-strictness{syntax:"*";inherits:false;initial-value:proximity}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-divide-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@keyframes pulse{50%{opacity:.5}}

/* Explicit unlayered overrides for standalone & WebView compatibility */

@custom-variant dark (&:where(.dark, .dark *));

:root {
  --card-bg: #ffffff;
  --card-text: #1c1917;
  --card-border: rgba(231, 229, 228, 0.8);
}

html.dark,
body.dark,
.dark {
  --card-bg: #1c1917;
  --card-text: #fafaf9;
  --card-border: #383431;
}

/* Card thumbnail image container - uniform size across 1, 2 and 3 columns */
.aspect-card {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: transparent !important;
  background-color: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

.aspect-card img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100% !important;
  object-fit: contain !important;
  background: transparent !important;
  background-color: transparent !important;
  mix-blend-mode: normal !important;
  border: none !important;
  box-shadow: none !important;
}

/* Modal product image container - solid background adapted to light/dark mode */
#modal-main-image-zoom-trigger,
.aspect-modal-img,
.aspect-16\\/10 {
  position: relative !important;
  width: 100% !important;
  aspect-ratio: 16 / 10 !important;
  min-height: 220px;
  overflow: hidden !important;
  background: #fafaf9 !important;
  background-color: #fafaf9 !important;
  border: 1px solid #e7e5e4 !important;
  box-shadow: none !important;
}

.dark #modal-main-image-zoom-trigger,
html.dark #modal-main-image-zoom-trigger,
.dark .aspect-modal-img,
html.dark .aspect-modal-img,
.dark .aspect-16\\/10,
html.dark .aspect-16\\/10 {
  background: #1c1917 !important;
  background-color: #1c1917 !important;
  border: 1px solid #292524 !important;
}

#modal-main-image-zoom-trigger img,
.aspect-modal-img img,
.aspect-16\\/10 img {
  object-fit: contain !important;
  background: transparent !important;
  background-color: transparent !important;
  mix-blend-mode: normal !important;
  border: none !important;
  box-shadow: none !important;
}

.modal-product-slide-img {
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  width: 100% !important;
  height: 100% !important;
  max-width: 100% !important;
  max-height: 100% !important;
  object-fit: contain !important;
  transition: opacity 200ms ease-in-out, visibility 200ms ease-in-out, transform 300ms ease !important;
  will-change: opacity;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

/* Product card uses theme variable and eliminates tap flash */
.product-card,
.btn-share-card,
.btn-favorite-card,
.btn-views-card,
button {
  -webkit-tap-highlight-color: transparent !important;
}
.product-card {
  background-color: var(--card-bg) !important;
}

/* Specific transparency rules for product cards in all themes */
.product-card .aspect-card,
.product-card .aspect-card img,
.product-card img,
.dark .product-card .aspect-card,
.dark .product-card .aspect-card img,
.dark .product-card img,
.dark .aspect-card,
.dark .aspect-card img,
.dark .aspect-16\\/10 img {
  background: transparent !important;
  background-color: transparent !important;
  border: none !important;
  box-shadow: none !important;
  mix-blend-mode: normal !important;
}

@supports not (aspect-ratio: 4 / 3) {
  .aspect-card {
    height: 0;
    padding-bottom: 75%;
  }
}

@supports not (aspect-ratio: 16 / 10) {
  .aspect-16\\/10 {
    height: 0;
    padding-bottom: 62.5%;
  }
}

/* Modo Oscuro Global */
html.dark,
body.dark,
.dark {
  color-scheme: dark;
}

.dark body,
html.dark body,
.dark .catalog-page-bg,
html.dark .catalog-page-bg,
.dark .admin-page-bg,
html.dark .admin-page-bg {
  background-color: #0c0a09 !important;
  color: #f5f5f4 !important;
}

.dark .bg-white,
.dark .bg-white\\/95,
.dark .bg-white\\/90,
.dark .bg-white\\/85 {
  background-color: #1c1917 !important;
}

.dark .bg-stone-50,
.dark .bg-stone-50\\/40,
.dark .bg-stone-50\\/50,
.dark .bg-stone-50\\/60,
.dark .bg-stone-50\\/70,
.dark .bg-stone-50\\/80,
.dark .bg-stone-50\\/90 {
  background-color: #292524 !important;
}

.dark .bg-stone-100,
.dark .bg-stone-100\\/50,
.dark .bg-stone-100\\/60,
.dark .bg-stone-100\\/70,
.dark .bg-stone-100\\/80,
.dark .bg-stone-100\\/90 {
  background-color: #292524 !important;
}

.dark .catalog-page-bg.admin-page-bg,
html.dark .catalog-page-bg.admin-page-bg {
  background-color: #0c0a09 !important;
  color: #f5f5f4 !important;
}

.dark .bg-stone-200 {
  background-color: #44403c !important;
}

.dark .hover\\:bg-stone-50\\/50:hover,
.dark .hover\\:bg-stone-100:hover,
.dark .hover\\:bg-stone-200:hover,
.dark .hover\\:bg-stone-200\\/60:hover {
  background-color: #292524 !important;
}

.dark .divide-stone-100 > :not([hidden]) ~ :not([hidden]),
.dark .divide-stone-200 > :not([hidden]) ~ :not([hidden]) {
  border-color: #292524 !important;
}

.dark .admin-page-bg input:not([type="color"]),
.dark .admin-page-bg textarea,
.dark .admin-page-bg select {
  background-color: #292524 !important;
  color: #fafaf9 !important;
  border-color: #44403c !important;
}

.dark .admin-page-bg form.bg-stone-50 input:not([type="color"]),
.dark .admin-page-bg form.bg-stone-50 textarea,
.dark .admin-page-bg form.bg-stone-50 select,
.dark .admin-page-bg .bg-stone-50 input:not([type="color"]),
.dark .admin-page-bg .bg-stone-50 textarea,
.dark .admin-page-bg .bg-stone-50 select,
.dark .admin-page-bg .bg-stone-50\\/80 input:not([type="color"]),
.dark .admin-page-bg .bg-stone-50\\/80 textarea,
.dark .admin-page-bg .bg-stone-50\\/80 select {
  background-color: #1c1917 !important;
  color: #fafaf9 !important;
  border-color: #44403c !important;
}

.dark .admin-page-bg input::placeholder,
.dark .admin-page-bg textarea::placeholder {
  color: #78716c !important;
}

.dark .admin-page-bg button.bg-stone-900 {
  background-color: #292524 !important;
  color: #fafaf9 !important;
  border: 1px solid #57534e !important;
}

.dark .admin-page-bg button.bg-stone-900:hover {
  background-color: #383431 !important;
}

.dark .admin-page-bg .bg-amber-50,
.dark .admin-page-bg .bg-amber-50\\/40,
.dark .admin-page-bg .bg-amber-50\\/80,
.dark .admin-page-bg .bg-amber-50\\/90,
.dark .admin-page-bg .bg-amber-100 {
  background-color: rgba(120, 53, 15, 0.28) !important;
  border-color: rgba(180, 83, 9, 0.45) !important;
  color: #fcd34d !important;
}

.dark .admin-page-bg .text-amber-950,
.dark .admin-page-bg .text-amber-900,
.dark .admin-page-bg .text-amber-900\\/90,
.dark .admin-page-bg .text-amber-800,
.dark .admin-page-bg .text-amber-700 {
  color: #fcd34d !important;
}

.dark .admin-page-bg .bg-purple-50,
.dark .admin-page-bg .bg-indigo-50,
.dark .admin-page-bg .bg-blue-50,
.dark .admin-page-bg .bg-rose-50,
.dark .admin-page-bg .bg-emerald-50,
.dark .admin-page-bg .bg-teal-50,
.dark .admin-page-bg .bg-violet-50,
.dark .admin-page-bg .bg-green-50 {
  background-color: #292524 !important;
  border-color: #383431 !important;
}

.dark .text-stone-900 {
  color: #fafaf9 !important;
}

.dark .text-stone-800,
.dark .text-stone-700 {
  color: #e7e5e4 !important;
}

.dark .text-stone-600,
.dark .text-stone-500 {
  color: #d6d3d1 !important;
}

.dark .text-stone-400 {
  color: #a8a29e !important;
}

/* Contraste mejorado en el pie del menú lateral (Drawer) */
.drawer-footer-company {
  color: #373330 !important;
  font-weight: 600 !important;
}
.dark .drawer-footer-company,
html.dark .drawer-footer-company {
  color: #e7e5e4 !important;
}

/* Pie de página completo sin recortes en ninguna vista (incluyendo Favoritos y móviles) */
.catalog-page-bg,
#catalog-app {
  min-height: 100vh;
  min-height: 100dvh;
}

.catalog-footer {
  width: 100% !important;
  flex-shrink: 0 !important;
  padding-top: 1.5rem !important;
  padding-bottom: calc(3rem + env(safe-area-inset-bottom, 0px)) !important;
  color: #44403c !important;
  background-color: #ffffff !important;
  border-top: 1px solid #e7e5e4 !important;
  line-height: 1.6 !important;
  overflow: visible !important;
}
@media (min-width: 640px) {
  .catalog-footer {
    padding-bottom: calc(2rem + env(safe-area-inset-bottom, 0px)) !important;
  }
}
.dark .catalog-footer,
html.dark .catalog-footer {
  color: #d6d3d1 !important;
  background-color: #1c1917 !important;
  border-top-color: #292524 !important;
}

/* Menú desplegable de Ordenar y Cuadrícula: fondo 100% opaco y z-index superior a las categorías */
.catalog-dropdown-menu {
  position: absolute !important;
  top: 100% !important;
  margin-top: 0.5rem !important;
  z-index: 999 !important;
  background-color: #ffffff !important;
  border: 1px solid #d6d3d1 !important;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.18), 0 8px 10px -6px rgba(0, 0, 0, 0.12) !important;
  overflow: hidden !important;
}
.dark .catalog-dropdown-menu,
html.dark .catalog-dropdown-menu {
  background-color: #1c1917 !important;
  border: 1px solid #44403c !important;
  box-shadow: 0 20px 30px -5px rgba(0, 0, 0, 0.8), 0 10px 15px -5px rgba(0, 0, 0, 0.65) !important;
}

.catalog-dropdown-header {
  background-color: #f5f5f4 !important;
  color: #44403c !important;
  border-bottom: 1px solid #e7e5e4 !important;
}
.dark .catalog-dropdown-header,
html.dark .catalog-dropdown-header {
  background-color: #292524 !important;
  color: #e7e5e4 !important;
  border-bottom: 1px solid #44403c !important;
}

.catalog-dropdown-item {
  color: #292524 !important;
}
.catalog-dropdown-item:hover {
  background-color: #f5f5f4 !important;
}
.dark .catalog-dropdown-item,
html.dark .catalog-dropdown-item {
  color: #e7e5e4 !important;
}
.dark .catalog-dropdown-item:hover,
html.dark .catalog-dropdown-item:hover {
  background-color: #292524 !important;
}

.dark .border-stone-100,
.dark .border-stone-200,
.dark .border-stone-300,
.dark .border-stone-200\\/50,
.dark .border-stone-200\\/60,
.dark .border-stone-200\\/70,
.dark .border-stone-200\\/80,
.dark .border-stone-200\\/90 {
  border-color: #383431 !important;
}

.dark .aspect-card {
  background: transparent !important;
  background-color: transparent !important;
}

.dark header.sticky {
  background-color: rgba(28, 25, 23, 0.96) !important;
  border-color: #292524 !important;
}

/* Colores exactos de categorías en modo oscuro */
.dark .cat-pill-inactive,
html.dark .cat-pill-inactive {
  background-color: #1C1A19 !important;
  color: #827B76 !important;
  border: 1px solid #302D2B !important;
  border-color: #302D2B !important;
}

.dark .cat-pill-active,
html.dark .cat-pill-active {
  background-color: #211F1E !important;
  color: #D49B72 !important;
  border: 1px solid #D49B72 !important;
  border-color: #D49B72 !important;
}

/* 1. BOTÓN DE SUBIR ARRIBA (⬆️), REGRESAR/CERRAR Y BOTONES DE TARJETA (VISTAS, FAVORITOS, COMPARTIR) ADAPTABLES AL TEMA */
#btn-scroll-to-top,
#btn-scroll-top,
#btn-close-product-detail,
#btn-close-zoom,
.btn-views-card,
.btn-share-card,
.btn-favorite-card {
  background-color: #ffffff !important;
  color: #1c1917 !important;
  border: 1px solid #d6d3d1 !important;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08) !important;
}
#btn-scroll-to-top:hover,
#btn-scroll-top:hover,
#btn-close-product-detail:hover,
#btn-close-zoom:hover,
.btn-favorite-card:hover,
.btn-share-card:hover {
  background-color: #f5f5f4 !important;
  border-color: #a8a29e !important;
}
#btn-scroll-to-top svg,
#btn-scroll-top svg,
#btn-close-product-detail svg,
#btn-close-zoom svg {
  color: #1c1917 !important;
  stroke: #1c1917 !important;
}

.dark #btn-scroll-to-top,
.dark #btn-scroll-top,
.dark #btn-close-product-detail,
.dark #btn-close-zoom,
.dark .btn-views-card,
.dark .btn-share-card,
.dark .btn-favorite-card,
html.dark #btn-scroll-to-top,
html.dark #btn-scroll-top,
html.dark #btn-close-product-detail,
html.dark #btn-close-zoom,
html.dark .btn-views-card,
html.dark .btn-share-card,
html.dark .btn-favorite-card,
.dark button[onclick*="favClick"].btn-favorite-card {
  background-color: #1c1917 !important;
  color: #ffffff !important;
  border: 1px solid #44403c !important;
  border-color: #44403c !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4) !important;
}
.dark #btn-scroll-to-top:hover,
.dark #btn-scroll-top:hover,
.dark #btn-close-product-detail:hover,
.dark #btn-close-zoom:hover,
.dark .btn-favorite-card:hover,
.dark .btn-share-card:hover,
html.dark #btn-scroll-to-top:hover,
html.dark #btn-scroll-top:hover,
html.dark #btn-close-product-detail:hover,
html.dark #btn-close-zoom:hover,
html.dark .btn-favorite-card:hover,
html.dark .btn-share-card:hover,
.dark button[onclick*="favClick"].btn-favorite-card:hover {
  background-color: #292524 !important;
  border-color: #57534e !important;
}
.dark #btn-scroll-to-top svg,
.dark #btn-scroll-top svg,
.dark #btn-close-product-detail svg,
.dark #btn-close-zoom svg,
html.dark #btn-scroll-to-top svg,
html.dark #btn-scroll-top svg,
html.dark #btn-close-product-detail svg,
html.dark #btn-close-zoom svg {
  color: #ffffff !important;
  stroke: #ffffff !important;
}

/* MODAL DE ZOOM ADAPTABLE AL TEMA */
#standalone-image-zoom-modal,
#image-zoom-modal-overlay {
  background-color: rgba(245, 245, 244, 0.98) !important;
  color: #1c1917 !important;
}
.dark #standalone-image-zoom-modal,
.dark #image-zoom-modal-overlay,
html.dark #standalone-image-zoom-modal,
html.dark #image-zoom-modal-overlay {
  background-color: rgba(12, 10, 9, 0.98) !important;
  color: #f5f5f4 !important;
}

/* ÍCONO DE LLAMA NARANJA Y RELLENO (SÓLIDO) EN TODAS LAS VISTAS */
.flame-icon-solid,
svg.flame-icon-solid,
.flame-icon-solid path,
svg.flame-icon-solid path {
  color: #f97316 !important;
  fill: #f97316 !important;
  stroke: #f97316 !important;
}

/* 1. ÍCONO DE VISTAS (OJO): NEGRO EN MODO CLARO, BLANCO EN MODO OSCURO */
.icon-eye-neutral,
.icon-eye-neutral path,
.icon-eye-neutral circle,
.btn-views-card svg:not(.flame-icon-solid),
.btn-views-card svg:not(.flame-icon-solid) path,
.btn-views-card svg:not(.flame-icon-solid) circle {
  color: #1c1917 !important;
  stroke: #1c1917 !important;
  fill: none !important;
}
.dark .icon-eye-neutral,
.dark .icon-eye-neutral path,
.dark .icon-eye-neutral circle,
html.dark .icon-eye-neutral,
html.dark .icon-eye-neutral path,
html.dark .icon-eye-neutral circle,
.dark .btn-views-card svg:not(.flame-icon-solid),
.dark .btn-views-card svg:not(.flame-icon-solid) path,
.dark .btn-views-card svg:not(.flame-icon-solid) circle,
html.dark .btn-views-card svg:not(.flame-icon-solid),
html.dark .btn-views-card svg:not(.flame-icon-solid) path,
html.dark .btn-views-card svg:not(.flame-icon-solid) circle {
  color: #ffffff !important;
  stroke: #ffffff !important;
  fill: none !important;
}
.btn-views-card span {
  color: #1c1917 !important;
}
.dark .btn-views-card span,
html.dark .btn-views-card span {
  color: #f5f5f4 !important;
}

/* 3. ÍCONO DE FAVORITOS (CORAZÓN): CONTORNO NEUTRO (NEGRO CLARO / BLANCO OSCURO), RELLENO ROJO SOLO SI ES FAVORITO */
.fav-icon-heart,
.fav-icon-heart path,
.btn-favorite-card svg,
.btn-favorite-card svg path,
button[onclick*="favClick"].btn-favorite-card svg,
button[onclick*="favClick"].btn-favorite-card svg path {
  color: #1c1917 !important;
  stroke: #1c1917 !important;
}
.dark .fav-icon-heart,
.dark .fav-icon-heart path,
html.dark .fav-icon-heart,
html.dark .fav-icon-heart path,
.dark .btn-favorite-card svg,
.dark .btn-favorite-card svg path,
html.dark .btn-favorite-card svg,
html.dark .btn-favorite-card svg path,
.dark button[onclick*="favClick"].btn-favorite-card svg,
.dark button[onclick*="favClick"].btn-favorite-card svg path,
html.dark button[onclick*="favClick"].btn-favorite-card svg,
html.dark button[onclick*="favClick"].btn-favorite-card svg path {
  color: #ffffff !important;
  stroke: #ffffff !important;
}
.fav-icon-heart.fav-is-empty,
.fav-icon-heart.fav-is-empty path,
.dark .fav-icon-heart.fav-is-empty,
.dark .fav-icon-heart.fav-is-empty path,
html.dark .fav-icon-heart.fav-is-empty,
html.dark .fav-icon-heart.fav-is-empty path {
  fill: none !important;
}
.fav-icon-heart.fav-is-active,
.fav-icon-heart.fav-is-active path,
.dark .fav-icon-heart.fav-is-active,
.dark .fav-icon-heart.fav-is-active path,
html.dark .fav-icon-heart.fav-is-active,
html.dark .fav-icon-heart.fav-is-active path {
  fill: #ef4444 !important;
}

/* 4. ÍCONO DE COMPARTIR: NEGRO EN MODO CLARO, BLANCO EN MODO OSCURO */
.icon-share-neutral,
.icon-share-neutral circle,
.icon-share-neutral line,
.icon-share-neutral path,
.btn-share-card svg,
.btn-share-card svg circle,
.btn-share-card svg line,
.btn-share-card svg path,
button[onclick*="shareProductClick"].btn-share-card svg {
  color: #1c1917 !important;
  stroke: #1c1917 !important;
  fill: none !important;
}
.dark .icon-share-neutral,
.dark .icon-share-neutral circle,
.dark .icon-share-neutral line,
.dark .icon-share-neutral path,
html.dark .icon-share-neutral,
html.dark .icon-share-neutral circle,
html.dark .icon-share-neutral line,
html.dark .icon-share-neutral path,
.dark .btn-share-card svg,
.dark .btn-share-card svg circle,
.dark .btn-share-card svg line,
.dark .btn-share-card svg path,
html.dark .btn-share-card svg,
html.dark .btn-share-card svg circle,
html.dark .btn-share-card svg line,
html.dark .btn-share-card svg path,
.dark button[onclick*="shareProductClick"].btn-share-card svg,
html.dark button[onclick*="shareProductClick"].btn-share-card svg {
  color: #ffffff !important;
  stroke: #ffffff !important;
  fill: none !important;
}

/* Botón Favorito en Modal de Producto en Modo Oscuro */
.dark #standalone-product-modal button[onclick*="favClick"],
.dark #product-detail-modal button[onclick*="toggleFavorite"] {
  background-color: #292524 !important;
  border-color: #44403c !important;
  color: #f5f5f4 !important;
}
.dark #standalone-product-modal button[onclick*="favClick"]:hover,
.dark #product-detail-modal button[onclick*="toggleFavorite"]:hover {
  background-color: #383431 !important;
}

/* Otros botones de interfaz en Modo Oscuro */
.dark #btn-theme-toggle,
.dark #btn-header-menu {
  background-color: rgba(41, 37, 36, 0.9) !important;
  border: 1px solid #44403c !important;
  color: #f5f5f4 !important;
}
.dark #btn-theme-toggle:hover,
.dark #btn-header-menu:hover {
  background-color: #44403c !important;
}
.dark input#search-input {
  background-color: #1c1917 !important;
  border-color: #383431 !important;
  color: #f5f5f4 !important;
}
.dark input#search-input::placeholder {
  color: #78716c !important;
}

/* BLOQUEO DE SCROLL DEL FONDO Y OVERSCROLL-BEHAVIOR EN TODOS LOS MODALES */
html.modal-scroll-locked,
body.modal-scroll-locked {
  overflow: hidden !important;
  overscroll-behavior: none !important;
  overscroll-behavior-y: none !important;
}

#standalone-product-modal,
#standalone-modal-body,
#standalone-image-zoom-modal,
#zoom-img-container,
#drawer-overlay,
#drawer-panel,
#promo-detail-modal,
#standalone-info-modal,
#exit-confirm-modal-overlay,
#product-detail-modal-overlay,
#product-detail-modal-card,
#image-zoom-modal-overlay,
.modal-overscroll-contain,
#product-detail-modal-overlay .overflow-y-auto,
#promo-detail-modal .overflow-y-auto,
#standalone-info-modal .overflow-y-auto,
#drawer-panel .overflow-y-auto {
  overscroll-behavior: contain !important;
  overscroll-behavior-y: contain !important;
  -webkit-overflow-scrolling: touch;
}

`;function Fy(e,t=[]){const a=e.design||{primaryColor:"#8c6d58",fontFamily:"serif"},o=JSON.stringify({project:e,customBlocks:t}).replace(/<\/script>/gi,"<\\/script>");a.primaryColor;const n=a.fontFamily||"serif",r=n==="serif"?"font-serif":n==="mono"?"font-mono":"font-sans";return`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="fo-verify" content="a6374b0a-b4b5-480c-9127-f396cff2fa82" />
  <title>${Xy(e.name)}</title>
  <script>
    (function() {
      try {
        var t = localStorage.getItem('cat_theme_${e.id}') || localStorage.getItem('cat_theme');
        if (t === 'dark') {
          document.documentElement.classList.add('dark');
        }
      } catch(e) {}
    })();
  <\/script>
  <style>
    ${Qy}
    .font-serif { font-family: "Playfair Display", Georgia, serif; }
    .font-sans { font-family: system-ui, -apple-system, sans-serif; }
    .font-mono { font-family: ui-monospace, monospace; }
  </style>
</head>
<body class="catalog-page-bg bg-stone-100 text-stone-900 ${r} min-h-screen flex flex-col antialiased selection:bg-amber-200">
  <div id="catalog-app" class="flex-1 flex flex-col min-h-screen"></div>

  <!-- Botón flotante para subir al inicio (Adaptable al tema) -->
  <button
    type="button"
    id="btn-scroll-to-top"
    onclick="window.scrollTo({ top: 0, behavior: 'smooth' })"
    class="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-10 h-10 sm:w-11 sm:h-11 bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-white rounded-full shadow-md border border-stone-300 dark:border-stone-600 hover:border-stone-400 backdrop-blur-sm transition-all duration-300 cursor-pointer flex items-center justify-center opacity-0 translate-y-4 pointer-events-none"
    title="Subir al inicio"
    aria-label="Subir al inicio"
  >
    <svg class="w-5 h-5 text-stone-800 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 19V5M5 12l7-7 7 7"/>
    </svg>
  </button>

  <!-- EMBEDDED DATA -->
  <script id="catalog-project-data" type="application/json">
    ${o}
  <\/script>

  <!-- STANDALONE RUNTIME -->
  <script>
    (function() {
      var rawData = document.getElementById('catalog-project-data').textContent;
      var dataObj = JSON.parse(rawData);
      var project = dataObj.project;
      var customBlocks = dataObj.customBlocks || [];
      var products = project.products || [];
      var categories = project.categories || ['TODOS'];
      var design = project.design || {};
      var primaryColor = design.primaryColor || '#8c6d58';
      var subtitle = (design.subtitle || '').trim();
      var logoImage = (design.logoImage || '').trim();
      var logoPosition = design.logoPosition || 'left';

      // BUG 1: Normalizador de texto para ignorar acentos y mayúsculas en la búsqueda
      function normalizeSearchText(str) {
        if (!str) return '';
        return String(str)
          .toLowerCase()
          .normalize('NFD')
          .replace(/[̀-ͯ]/g, '')
          .trim();
      }

      var currentCategory = 'TODOS';
      var searchQuery = '';
      var currentSort = 'default';
      var isSortMenuOpen = false;
      // AJUSTE 1: Vista por defecto SIEMPRE en 2 columnas al abrir
      var currentGrid = '2x2';
      var isGridMenuOpen = false;
      var showOnlyFavorites = false;
      var favorites = JSON.parse(localStorage.getItem('cat_favs_' + project.id) || '[]');
      var productViews = {};
      var selectedProduct = null;
      var currentImgIndex = 0;
      window.currentImgIndex = 0;
      var isMenuOpen = false;
      var openedFromMenu = false;
      var isExitModalOpen = false;

      // AJUSTE 4: Gestión de Modo Claro / Oscuro con persistencia en localStorage
      var currentTheme = localStorage.getItem('cat_theme_' + project.id) || localStorage.getItem('cat_theme') || 'light';
      if (currentTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }

      window.toggleTheme = function() {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        localStorage.setItem('cat_theme_' + project.id, currentTheme);
        localStorage.setItem('cat_theme', currentTheme);
        if (currentTheme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        render();
        if (document.getElementById('drawer-overlay')) {
          window.openMainMenu();
        }
      };

      var defaultMenuOpts = [
        { id: 'favorites', label: 'Productos Favoritos', iconName: 'Heart', color: 'neutral', visible: true },
        { id: 'share', label: 'Compartir catálogo', iconName: 'Share2', color: 'neutral', visible: true },
        { id: 'whatsapp', label: 'Contactar por WhatsApp', iconName: 'Phone', color: '#10b981', visible: true, content: 'Hola, me interesa ver más detalles de tu catálogo.' },
        { id: 'company', label: 'Información de la empresa', iconName: 'Building', color: '#f59e0b', visible: true },
        { id: 'about', label: 'Información del Catálogo', iconName: 'Info', color: '#6366f1', visible: true },
        { id: 'how_it_works', label: '¿Cómo funciona?', iconName: 'HelpCircle', color: '#8b5cf6', visible: true }
      ];

      var menuOpts = (project.menuOptions && project.menuOptions.length > 0)
        ? project.menuOptions.filter(function(o) { return o.visible !== false; }).map(function(o) {
            var def = defaultMenuOpts.find(function(d) { return d.id === o.id; }) || {};
            var itemContent = (o.content !== undefined && o.content !== '') ? o.content : def.content;
            if (o.id === 'whatsapp' && project.messages && project.messages.contactWhatsapp) {
              itemContent = project.messages.contactWhatsapp;
            }
            return {
              id: o.id || def.id,
              label: o.label || def.label || '',
              iconName: o.iconName || def.iconName || 'Info',
              color: o.color || def.color || ((o.id === 'favorites' || o.id === 'share') ? 'neutral' : ''),
              visible: o.visible !== false,
              content: itemContent,
              steps: o.steps
            };
          })
        : defaultMenuOpts.map(function(d) {
            if (d.id === 'whatsapp' && project.messages && project.messages.contactWhatsapp) {
              return {
                id: d.id,
                label: d.label,
                iconName: d.iconName,
                color: d.color,
                visible: d.visible,
                content: project.messages.contactWhatsapp,
                steps: d.steps
              };
            }
            return d;
          });

      var gridOptionsData = [
        {
          id: '1x1',
          label: '1 Columna (Grande)',
          icon: '<svg class="w-4 h-4 text-stone-600 dark:text-stone-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/></svg>'
        },
        {
          id: '2x2',
          label: '2 Columnas (Estándar)',
          icon: '<svg class="w-4 h-4 text-stone-600 dark:text-stone-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="18" rx="1.5"/><rect x="13" y="3" width="8" height="18" rx="1.5"/></svg>'
        },
        {
          id: '3x3',
          label: '3 Columnas (Compacto)',
          icon: '<svg class="w-4 h-4 text-stone-600 dark:text-stone-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="5" height="18" rx="1"/><rect x="9.5" y="3" width="5" height="18" rx="1"/><rect x="16" y="3" width="5" height="18" rx="1"/></svg>'
        }
      ];

      var sortOptionsData = [
        {
          id: 'default',
          label: 'Orden por defecto (Más recientes)',
          icon: '<svg class="w-4 h-4 text-stone-600 dark:text-stone-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
        },
        {
          id: 'az',
          label: 'De la A a la Z',
          icon: '<svg class="w-4 h-4 text-indigo-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M20 8h-5"/><path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10"/><path d="M15 14h5l-5 6h5"/></svg>'
        },
        {
          id: 'za',
          label: 'De la Z a la A',
          icon: '<svg class="w-4 h-4 text-purple-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/><path d="M15 4h5l-5 6h5"/><path d="M20 18h-5"/><path d="M15 20v-3.5a2.5 2.5 0 0 1 5 0V20"/></svg>'
        },
        {
          id: 'price_asc',
          label: 'Precio: de Menor a Mayor',
          icon: '<svg class="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 18V6"/><path d="m4 10 4-4 4 4"/><path d="M17 9a2 2 0 0 0-2-2h-1a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-2a2 2 0 0 1-2-2"/><path d="M16 5v14"/></svg>'
        },
        {
          id: 'price_desc',
          label: 'Precio: de Mayor a Menor',
          icon: '<svg class="w-4 h-4 text-amber-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6v12"/><path d="m4 14 4 4 4-4"/><path d="M17 9a2 2 0 0 0-2-2h-1a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-2a2 2 0 0 1-2-2"/><path d="M16 5v14"/></svg>'
        },
        {
          id: 'popular',
          label: 'Más Vistos (Popularidad)',
          icon: '<svg class="flame-icon-solid w-4 h-4 text-orange-500 fill-orange-500 shrink-0" style="color: #f97316; fill: #f97316;" fill="#f97316" stroke="#f97316" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>'
        }
      ];

      var GLOBAL_COUNTER_NAMESPACE = '${L2(e.name)}';
      var ABACUS_BASE_URL = 'https://abacus.jasoncameron.dev';
      var MAX_CONCURRENCY = 6;
      var REQUEST_TIMEOUT_MS = 5000;

      function cleanKey(id) {
        return (id || 'general').replace(/[^a-zA-Z0-9_-]/g, '_').toLowerCase();
      }

      // Parallel Abacus Views Fetching (TAREA 1: Concurrency 6, no pauses, 5s timeout, backoff)
      function fetchWithTimeout(url, timeoutMs) {
        if (typeof fetch === 'undefined') return Promise.reject(new Error('Fetch not available'));
        if (typeof AbortController !== 'undefined') {
          var controller = new AbortController();
          var timer = setTimeout(function() {
            try { controller.abort(); } catch(e) {}
          }, timeoutMs || REQUEST_TIMEOUT_MS);
          return fetch(url, { credentials: 'omit', signal: controller.signal })
            .finally(function() { clearTimeout(timer); });
        }
        return fetch(url, { credentials: 'omit' });
      }

      function fetchWithBackoff(url, retries) {
        retries = retries || 2;
        var attempt = 0;
        var delay = 1000;
        function tryFetch() {
          return fetchWithTimeout(url, 5000).catch(function(err) {
            if (attempt < retries) {
              attempt++;
              return new Promise(function(resolve) { setTimeout(resolve, delay); })
                .then(function() {
                  delay *= 2;
                  return tryFetch();
                });
            }
            throw err;
          });
        }
        return tryFetch();
      }

      // BUG 3: El contador se queda SIEMPRE con el valor MÁS ALTO alcanzado y nunca retrocede
      function getMaxProductViews(id) {
        var cleanId = cleanKey(id);
        var key = 'cat_max_views_' + encodeURIComponent(GLOBAL_COUNTER_NAMESPACE) + '_' + cleanId;
        var stored = 0;
        try {
          stored = parseInt(localStorage.getItem(key), 10) || 0;
        } catch(e) {}
        var p = products.find(function(item) { return item.id === id; });
        var pInitial = (p && (p.views || p.viewsCount)) || 0;
        var mem = productViews[id] || 0;
        return Math.max(stored, mem, pInitial);
      }

      function recordMaxProductViews(id, count) {
        var cleanId = cleanKey(id);
        var key = 'cat_max_views_' + encodeURIComponent(GLOBAL_COUNTER_NAMESPACE) + '_' + cleanId;
        var currentHighest = getMaxProductViews(id);
        var highest = Math.max(currentHighest, count || 0);
        try {
          localStorage.setItem(key, String(highest));
        } catch(e) {}
        productViews[id] = highest;
        return highest;
      }

      function fetchAllProductViewsParallel() {
        var ids = products.map(function(p) { return p.id; });
        var index = 0;

        function worker() {
          if (index >= ids.length) return Promise.resolve();
          var id = ids[index++];
          var key = cleanKey(id);
          var url = ABACUS_BASE_URL + '/get/' + encodeURIComponent(GLOBAL_COUNTER_NAMESPACE) + '/' + encodeURIComponent(key);

          return fetchWithBackoff(url, 2)
            .then(function(res) {
              if (res.ok) return res.json();
              return null;
            })
            .then(function(data) {
              if (data && typeof data.value === 'number') {
                var highest = recordMaxProductViews(id, data.value);
                updateViewsDOM(id, highest);
              }
            })
            .catch(function() {})
            .then(worker);
        }

        var pool = [];
        var limit = Math.min(MAX_CONCURRENCY, ids.length);
        for (var i = 0; i < limit; i++) {
          pool.push(worker());
        }
        return Promise.all(pool).then(function() {
          updateFlameBadges();
        });
      }

      var eyeSvg = '<svg class="icon-eye-neutral w-3.5 h-3.5 text-stone-900 dark:text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>';
      var eyeSvgDetail = '<svg class="icon-eye-neutral w-4 h-4 text-stone-900 dark:text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
      var flameSvg = '<svg class="flame-icon-solid w-3.5 h-3.5 text-orange-500 fill-orange-500 shrink-0" style="color: #f97316; fill: #f97316;" fill="#f97316" stroke="#f97316" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>';
      var flameSvgDetail = '<svg class="flame-icon-solid w-4 h-4 text-orange-500 fill-orange-500 shrink-0" style="color: #f97316; fill: #f97316;" fill="#f97316" stroke="#f97316" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>';

      function updateFlameBadges() {
        var maxViews = 0;
        products.forEach(function(item) {
          var v = getMaxProductViews(item.id);
          if (v > maxViews) maxViews = v;
        });

        products.forEach(function(item) {
          var v = getMaxProductViews(item.id);
          var isTop = maxViews > 0 && v === maxViews;

          var iconEl = document.getElementById('view-icon-' + item.id);
          if (iconEl) {
            iconEl.innerHTML = isTop ? flameSvg : eyeSvg;
          }
        });
      }

      function incrementViews(productId) {
        var key = cleanKey(productId);
        var currentHighest = getMaxProductViews(productId);
        var expectedNew = currentHighest + 1;
        var curVal = recordMaxProductViews(productId, expectedNew);
        updateViewsDOM(productId, curVal);

        var url = ABACUS_BASE_URL + '/hit/' + encodeURIComponent(GLOBAL_COUNTER_NAMESPACE) + '/' + encodeURIComponent(key);
        fetchWithBackoff(url, 1)
          .then(function(res) { return res.ok ? res.json() : null; })
          .then(function(data) {
            if (data && typeof data.value === 'number') {
              var finalVal = recordMaxProductViews(productId, data.value);
              updateViewsDOM(productId, finalVal);
            }
          })
          .catch(function() {});
      }

      function updateViewsDOM(id, count) {
        var el = document.getElementById('view-badge-' + id);
        if (el) el.textContent = count;
        var modalEl = document.getElementById('modal-view-count');
        if (modalEl && selectedProduct && selectedProduct.id === id) {
          modalEl.textContent = count + ' vistas';
        }
        updateFlameBadges();
      }

      function saveFavorites() {
        try {
          localStorage.setItem('cat_favs_' + project.id, JSON.stringify(favorites));
        } catch(e) {}
      }

      function updateModalFavDOM(id) {
        var modalEl = document.getElementById('standalone-product-modal');
        if (!modalEl || !selectedProduct || String(selectedProduct.id) !== String(id)) return;
        var isFavNow = favorites.indexOf(id) >= 0;
        var heartSvg = modalEl.querySelector('#modal-fav-heart-svg');
        var heartPath = modalEl.querySelector('#modal-fav-heart-path');
        var favLabel = modalEl.querySelector('#modal-fav-btn-label');
        if (heartSvg) {
          heartSvg.setAttribute('class', 'fav-icon-heart ' + (isFavNow ? 'fav-is-active scale-110' : 'fav-is-empty') + ' w-4 h-4 text-stone-900 dark:text-white shrink-0 transition-transform');
          heartSvg.setAttribute('fill', isFavNow ? '#ef4444' : 'none');
          heartSvg.style.setProperty('fill', isFavNow ? '#ef4444' : 'none', 'important');
        }
        if (heartPath) {
          heartPath.setAttribute('fill', isFavNow ? '#ef4444' : 'none');
          heartPath.style.setProperty('fill', isFavNow ? '#ef4444' : 'none', 'important');
        }
        if (favLabel) {
          favLabel.textContent = isFavNow ? 'Guardado' : 'Guardar';
        }
      }

      function toggleFav(id, e) {
        if (e) e.stopPropagation();
        var idx = favorites.indexOf(id);
        if (idx >= 0) favorites.splice(idx, 1);
        else favorites.push(id);
        saveFavorites();
        render();
        updateModalFavDOM(id);
      }

      // Pila de navegación (stack) y gestión robusta del historial para el botón físico "Atrás" de Android
      var navStack = [];
      var historyGuardCount = 0;
      var historySeq = 0;
      var isExitingApp = false;

      function pushHistoryEntry(tag) {
        if (isExitingApp) return;
        try {
          historySeq++;
          history.pushState({ catalogNav: tag || 'guard', seq: historySeq }, '');
          historyGuardCount++;
        } catch(e) {}
      }

      function ensureHistoryGuard(minDepth) {
        if (isExitingApp) return;
        var target = Math.max(minDepth || 6, navStack.length + 4);
        while (historyGuardCount < target) {
          pushHistoryEntry('guard');
        }
      }

      function removeNavView(viewId) {
        for (var i = navStack.length - 1; i >= 0; i--) {
          if (navStack[i] === viewId) {
            navStack.splice(i, 1);
          }
        }
      }

      function pushNavView(viewId) {
        var alreadyInStack = navStack.indexOf(viewId) >= 0;
        removeNavView(viewId);
        navStack.push(viewId);
        ensureHistoryGuard(navStack.length + 4);
        if (!alreadyInStack) {
          pushHistoryEntry(viewId);
        }
      }

      // Armar entradas de historial en cada gesto del usuario (requerido por Chrome Android para no saltar estados en popstate)
      ['touchstart', 'pointerdown', 'mousedown', 'click', 'touchend', 'pointerup', 'keydown', 'scroll'].forEach(function(evtName) {
        window.addEventListener(evtName, function() {
          if (!isExitingApp) {
            ensureHistoryGuard(6);
          }
        }, { capture: true, passive: true });
      });

      function hasAnyOpenModal() {
        return !!(
          selectedProduct ||
          document.getElementById('standalone-product-modal') ||
          document.getElementById('standalone-image-zoom-modal') ||
          document.getElementById('drawer-overlay') ||
          document.getElementById('promo-detail-modal') ||
          document.getElementById('standalone-info-modal') ||
          document.getElementById('exit-confirm-modal-overlay') ||
          document.getElementById('standalone-exit-modal')
        );
      }

      function syncBodyScrollLock() {
        var locked = hasAnyOpenModal();
        if (locked) {
          document.documentElement.style.overflow = 'hidden';
          document.documentElement.style.overscrollBehavior = 'none';
          document.body.style.overflow = 'hidden';
          document.body.style.overscrollBehavior = 'none';
          document.documentElement.classList.add('modal-scroll-locked');
          document.body.classList.add('modal-scroll-locked');
        } else {
          document.documentElement.style.overflow = '';
          document.documentElement.style.overscrollBehavior = '';
          document.body.style.overflow = '';
          document.body.style.overscrollBehavior = '';
          document.documentElement.classList.remove('modal-scroll-locked');
          document.body.classList.remove('modal-scroll-locked');
        }
      }

      window.closeExitModal = function() {
        var existing = document.getElementById('exit-confirm-modal-overlay');
        if (existing) existing.remove();
        removeNavView('exit');
        ensureHistoryGuard(6);
        syncBodyScrollLock();
      };

      // Modal de confirmación de salida adaptable al tema
      window.openExitModal = function() {
        var existing = document.getElementById('exit-confirm-modal-overlay');
        if (existing) existing.remove();

        pushNavView('exit');

        var div = document.createElement('div');
        div.id = 'exit-confirm-modal-overlay';
        div.className = 'modal-overscroll-contain overscroll-contain fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md transition-all duration-300 select-none animate-fadeIn';
        div.style.overscrollBehavior = 'contain';
        div.onclick = function() { window.closeExitModal(); };

        div.innerHTML = [
          '<div id="exit-confirm-modal-card" style="overscroll-behavior: contain;" class="modal-overscroll-contain overscroll-contain bg-white dark:bg-stone-900 rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center border border-stone-200/80 dark:border-stone-800 transform transition-all scale-100" onclick="event.stopPropagation()">',
            '<div class="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center text-white shadow-md" style="background-color: ' + primaryColor + '">',
              '<svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>',
            '</div>',
            '<h3 class="text-xl font-bold text-stone-900 dark:text-stone-100 mb-2 leading-snug">¡Estás saliendo del Catálogo!</h3>',
            '<p class="text-stone-600 dark:text-stone-400 text-sm mb-6 leading-relaxed">¿Estás seguro que deseas salir?</p>',
            '<div class="flex items-center justify-center gap-3">',
              '<button type="button" id="btn-exit-cancel" onclick="closeExitModal()" class="flex-1 px-4 py-2.5 text-sm font-semibold text-stone-700 dark:text-stone-300 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 rounded-xl transition-all cursor-pointer active:scale-95">Cancelar</button>',
              '<button type="button" id="btn-exit-confirm" onclick="window.confirmExit()" class="flex-1 px-4 py-2.5 text-sm font-semibold text-white rounded-xl shadow-md transition-all cursor-pointer active:scale-95" style="background-color: ' + primaryColor + '">Salir</button>',
            '</div>',
          '</div>'
        ].join('');

        document.body.appendChild(div);
        syncBodyScrollLock();
      };

      // BUG 4: Botón Salir intenta cerrar la pestaña y si se bloquea redirige SIEMPRE a Google
      window.confirmExit = function() {
        isExitingApp = true;
        var overlay = document.getElementById('exit-confirm-modal-overlay');
        if (overlay) overlay.remove();
        syncBodyScrollLock();

        // 1. Si estamos en APK Android, invocar bridge nativo para cerrar app
        try {
          if (window.AndroidBridge && typeof window.AndroidBridge.closeApp === 'function') {
            window.AndroidBridge.closeApp();
            return;
          }
          if (window.AndroidBridge && typeof window.AndroidBridge.exitApp === 'function') {
            window.AndroidBridge.exitApp();
            return;
          }
        } catch(e) {}

        // 2. Intentar cerrar la pestaña con window.close()
        try {
          window.close();
        } catch (e) {}

        // 3. Redirigir SIEMPRE a Google (https://www.google.com) si el navegador bloquea window.close()
        try {
          window.location.replace('https://www.google.com');
        } catch(e) {
          window.location.href = 'https://www.google.com';
        }

        setTimeout(function() {
          try {
            window.location.href = 'https://www.google.com';
          } catch(e) {}
        }, 50);
      };

      // Manejo jerárquico estricto del botón físico "Atrás" de Android / Navegación móvil con prevención de recarga
      var lastBackActionTime = 0;

      window.handleAndroidBackButton = function(e) {
        if (e && typeof e.preventDefault === 'function') {
          try { e.preventDefault(); } catch(err) {}
        }
        if (e && typeof e.stopPropagation === 'function') {
          try { e.stopPropagation(); } catch(err) {}
        }

        var now = Date.now();
        if (now - lastBackActionTime < 250) {
          return;
        }
        lastBackActionTime = now;

        // 1. Si el usuario está en el ZOOM de una imagen:
        // CERRAR el zoom y volver a la VISTA DETALLADA del producto (SIN preguntar)
        var zoomModal = document.getElementById('standalone-image-zoom-modal');
        if (zoomModal) {
          window.closeImageZoomModal();
          return;
        }

        // 2. Si el usuario está en la VISTA DETALLADA de un producto:
        // CERRAR la vista detallada y volver a la PANTALLA PRINCIPAL del catálogo (SIN preguntar)
        var prodModal = document.getElementById('standalone-product-modal');
        if (prodModal || selectedProduct) {
          window.closeProductDetailModal();
          return;
        }

        // 3. Si el usuario está en la LISTA DE FAVORITOS:
        // CERRAR la lista y volver a la PANTALLA PRINCIPAL del catálogo
        if (showOnlyFavorites) {
          showOnlyFavorites = false;
          openedFromMenu = false;
          removeNavView('favorites');
          render();
          return;
        }

        // 4. Si el usuario está en CUALQUIER OTRA SUB-VISTA (modal, menú, etc.):
        // CERRAR la sub-vista y volver a la PANTALLA PRINCIPAL del catálogo
        // 4.1. Si el modal de confirmación de salida ya está abierto, cerrarlo y permanecer en el catálogo
        var exitOverlay = document.getElementById('exit-confirm-modal-overlay') || document.getElementById('standalone-exit-modal');
        if (exitOverlay) {
          window.closeExitModal();
          return;
        }

        // 4.2. Modal de promoción
        var promoModal = document.getElementById('promo-detail-modal');
        if (promoModal) {
          window.closePromoDetailModal();
          return;
        }

        // 4.3. Modal de información (company, about, how_it_works)
        var infoModal = document.getElementById('standalone-info-modal');
        if (infoModal) {
          window.closeInfoModal();
          return;
        }

        // 4.4. Menú hamburguesa lateral
        var drawer = document.getElementById('drawer-overlay');
        if (drawer) {
          window.closeMainMenu();
          return;
        }

        // 4.5. Menú desplegable de ordenamiento o cuadrícula
        if (isSortMenuOpen || isGridMenuOpen) {
          isSortMenuOpen = false;
          isGridMenuOpen = false;
          removeNavView('dropdown');
          render();
          return;
        }

        // 4.6. Desapilar cualquier sub-vista en navStack
        while (navStack.length > 0) {
          var lastView = navStack.pop();
          if (lastView === 'search' && searchQuery) {
            searchQuery = '';
            var sInput = document.getElementById('search-input');
            if (sInput) sInput.value = '';
            render();
            return;
          }
          if (lastView === 'category' && currentCategory !== 'TODOS') {
            currentCategory = 'TODOS';
            render();
            return;
          }
          if (lastView === 'sort' && currentSort !== 'default') {
            currentSort = 'default';
            render();
            return;
          }
        }

        // 4.7. Búsqueda activa fuera de la pila
        if (searchQuery) {
          searchQuery = '';
          var sInp = document.getElementById('search-input');
          if (sInp) sInp.value = '';
          render();
          return;
        }

        // 4.8. Categoría filtrada fuera de la pila
        if (currentCategory !== 'TODOS') {
          currentCategory = 'TODOS';
          render();
          return;
        }

        // 4.9. Orden no por defecto fuera de la pila
        if (currentSort !== 'default') {
          currentSort = 'default';
          render();
          return;
        }

        // 5. Si el usuario está en la PANTALLA PRINCIPAL (sin sub-vistas abiertas):
        // MOSTRAR el CARTEL DE CONFIRMACIÓN "¿Estás seguro que deseas salir?"
        if (typeof window.openExitModal === 'function') {
          window.openExitModal();
        }
      };

      // Gestión e inicialización del listener de botón físico "Atrás" desde el inicio (DOMContentLoaded, load, pageshow e inmediato)
      function armHistoryState() {
        if (isExitingApp) return;
        try {
          if (!history.state || !history.state.catalogNav) {
            history.replaceState({ catalogNav: 'base', seq: 0 }, '');
            history.pushState({ catalogNav: 'main', seq: 1 }, '');
            historyGuardCount = 2;
          }
        } catch(e) {}
      }

      function setupBackListener() {
        armHistoryState();

        if (window.__catalogBackListenerActive) return;
        window.__catalogBackListenerActive = true;

        var popstateHandler = function(event) {
          if (event && typeof event.preventDefault === 'function') {
            try { event.preventDefault(); } catch(err) {}
          }
          if (isExitingApp) return;

          // Re-empujar inmediatamente para evitar que el navegador recargue o abandone el catálogo
          try {
            history.pushState({ catalogNav: 'guard', seq: Date.now() }, '');
          } catch(e) {}

          if (typeof window.handleAndroidBackButton === 'function') {
            window.handleAndroidBackButton(event);
          }
        };

        // Único listener para evitar doble ejecución que causaba saltos de vista
        window.addEventListener('popstate', popstateHandler, false);
      }

      // 1. Registro inmediato
      setupBackListener();

      // 2. Registro en DOMContentLoaded para garantizar escucha activa antes de cualquier interacción
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
          setupBackListener();
        });
      } else {
        setupBackListener();
      }

      // 3. Registro en load y pageshow (retorno de navegación o caché)
      window.addEventListener('load', function() {
        setupBackListener();
      });
      window.addEventListener('pageshow', function() {
        setupBackListener();
      });

      function render() {
        var app = document.getElementById('catalog-app');
        var term = normalizeSearchText(searchQuery);
        var filtered = products.filter(function(p) {
          var matchSearch = !term ||
            normalizeSearchText(p.name).indexOf(term) >= 0 ||
            normalizeSearchText(p.category).indexOf(term) >= 0 ||
            (p.categories && p.categories.some(function(c) { return normalizeSearchText(c).indexOf(term) >= 0; })) ||
            normalizeSearchText(p.sku).indexOf(term) >= 0 ||
            normalizeSearchText(p.description).indexOf(term) >= 0 ||
            normalizeSearchText(p.material).indexOf(term) >= 0 ||
            (p.tags && p.tags.some(function(t) { return normalizeSearchText(t).indexOf(term) >= 0; }));
          var matchCat = currentCategory === 'TODOS' || p.category === currentCategory;
          var matchFav = !showOnlyFavorites || favorites.indexOf(p.id) >= 0;
          return matchSearch && matchCat && matchFav;
        });

        if (currentSort === 'az') {
          filtered.sort(function(a, b) {
            return (a.name || '').localeCompare(b.name || '', 'es', { sensitivity: 'base' });
          });
        } else if (currentSort === 'za') {
          filtered.sort(function(a, b) {
            return (b.name || '').localeCompare(a.name || '', 'es', { sensitivity: 'base' });
          });
        } else if (currentSort === 'price_asc') {
          filtered.sort(function(a, b) {
            return (Number(a.price) || 0) - (Number(b.price) || 0);
          });
        } else if (currentSort === 'price_desc') {
          filtered.sort(function(a, b) {
            return (Number(b.price) || 0) - (Number(a.price) || 0);
          });
        } else if (currentSort === 'popular') {
          filtered.sort(function(a, b) {
            var countA = getMaxProductViews(a.id);
            var countB = getMaxProductViews(b.id);
            return countB - countA;
          });
        }

        // Banner y Logo HTML
        var bannerImage = design.bannerImage ? design.bannerImage.trim() : '';
        var hasLogo = !!logoImage;

        var bannerBgHtml = '';
        var bannerPaddingClass = 'py-3.5 px-4 sm:px-6';
        if (bannerImage) {
          if (hasLogo) {
            bannerPaddingClass = 'py-5 sm:py-7 px-4 sm:px-6';
            var imgFilterClass = 'blur-sm brightness-70 scale-105';
            var overlayClass = 'bg-black/35 backdrop-blur-[2px]';
            bannerBgHtml = '<img src="' + bannerImage + '" alt="" class="absolute inset-0 w-full h-full object-cover transition-all ' + imgFilterClass + '" />' +
              '<div class="absolute inset-0 ' + overlayClass + '"></div>';
          } else {
            // MEJORA 2: Banner MÁS GRANDE y DETALLADO cuando no hay logo
            bannerPaddingClass = 'min-h-[160px] sm:min-h-[210px] md:min-h-[250px] py-10 sm:py-14 md:py-16 px-4 sm:px-8 flex flex-col justify-center';
            var dirOverlay = logoPosition === 'center'
              ? 'bg-gradient-to-t from-black/80 via-black/45 to-black/30 dark:from-stone-950/85 dark:via-black/60 dark:to-black/40'
              : (logoPosition === 'right'
                  ? 'bg-gradient-to-l from-black/80 via-black/50 to-black/20 dark:from-stone-950/85 dark:via-black/60 dark:to-stone-950/30'
                  : 'bg-gradient-to-r from-black/80 via-black/50 to-black/20 dark:from-stone-950/85 dark:via-black/60 dark:to-stone-950/30');
            bannerBgHtml = '<img src="' + bannerImage + '" alt="" class="absolute inset-0 w-full h-full object-cover transition-all brightness-95 contrast-[1.03]" />' +
              '<div class="absolute inset-0 ' + dirOverlay + '"></div>';
          }
        }

        var logoHtml = '';
        if (logoImage) {
          var logoContainerClass = bannerImage
            ? 'w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden shrink-0 flex items-center justify-center bg-white/95 border-2 border-white/85 shadow-lg'
            : 'w-11 h-11 rounded-xl overflow-hidden bg-stone-100 border border-stone-200/90 shrink-0 shadow-2xs flex items-center justify-center';
          logoHtml = '<div class="' + logoContainerClass + '"><img src="' + logoImage + '" class="w-full h-full object-contain p-0.5" alt="" /></div>';
        }

        var titleClass = (bannerImage && !hasLogo)
          ? 'text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight truncate leading-tight text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.95)]'
          : (bannerImage
              ? 'text-lg sm:text-2xl font-bold tracking-tight truncate leading-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]'
              : 'text-lg sm:text-2xl font-bold tracking-tight truncate leading-tight text-stone-900 dark:text-stone-100');

        var titleHtml = (project.name && project.name.trim())
          ? '<h1 class="' + titleClass + '">' + escapeHtml(project.name) + '</h1>'
          : '';

        var subtitleClass = (bannerImage && !hasLogo)
          ? 'text-sm sm:text-base md:text-lg font-medium leading-normal mt-1 sm:mt-1.5 text-stone-100/95 drop-shadow-[0_2px_5px_rgba(0,0,0,0.9)]'
          : (bannerImage
              ? 'text-xs sm:text-sm truncate leading-normal mt-0.5 text-stone-100/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]'
              : 'text-xs sm:text-sm truncate leading-normal mt-0.5 text-stone-600 dark:text-stone-300 font-medium');

        var subtitleHtml = (subtitle && subtitle.trim())
          ? '<p class="' + subtitleClass + '">' + escapeHtml(subtitle) + '</p>'
          : '';

        var foregroundOuterClass = '';
        var brandContainerClass = '';
        var titleContainerClass = '';
        var actionsContainerClass = '';

        if (logoPosition === 'center') {
          foregroundOuterClass = 'max-w-7xl mx-auto w-full relative z-10 relative flex items-center justify-center min-h-[56px]';
          brandContainerClass = 'flex flex-col sm:flex-row items-center justify-center text-center gap-2 sm:gap-3.5 max-w-full px-16 sm:px-24 mx-auto min-w-0';
          titleContainerClass = 'min-w-0 text-center';
          actionsContainerClass = 'flex items-center gap-1.5 sm:gap-2 shrink-0 absolute right-0 top-1/2 -translate-y-1/2 z-20';
        } else if (logoPosition === 'right') {
          foregroundOuterClass = 'max-w-7xl mx-auto w-full relative z-10 flex items-center justify-between gap-4 flex-row-reverse';
          brandContainerClass = 'flex items-center gap-3.5 text-right justify-end flex-row-reverse min-w-0';
          titleContainerClass = 'min-w-0 text-right';
          actionsContainerClass = 'flex items-center gap-1.5 sm:gap-2 shrink-0';
        } else {
          // 'left'
          foregroundOuterClass = 'max-w-7xl mx-auto w-full relative z-10 flex items-center justify-between gap-4';
          brandContainerClass = 'flex items-center gap-3.5 text-left justify-start min-w-0';
          titleContainerClass = 'min-w-0 text-left';
          actionsContainerClass = 'flex items-center gap-1.5 sm:gap-2 shrink-0';
        }

        // AJUSTE 3 y 5: Promociones invisibles si están vacías o si estamos en la vista de Productos Favoritos
        var validPromos = (customBlocks || []).filter(function(b) {
          return (b.title && b.title.trim()) || (b.content && b.content.trim()) || (b.image && b.image.trim());
        });
        var promosHtml = '';
        if (!showOnlyFavorites && validPromos.length > 0) {
          var promoCardsHtml = validPromos.map(function(promo) {
            var imgHtml = (promo.image && promo.image.trim())
              ? '<img src="' + promo.image + '" alt="" class="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-contain border border-stone-100 bg-stone-50 shrink-0" />'
              : '';
            var badgeText = promo.badge && promo.badge.trim()
              ? (promo.badge.toLowerCase().indexOf('promo') !== -1 || promo.badge.toLowerCase().indexOf('novedad') !== -1 ? 'Servicios' : promo.badge)
              : '';
            var badgeHtml = badgeText
              ? '<span class="px-2 py-0.5 bg-amber-100 text-amber-900 rounded-md text-[10px] font-bold uppercase">' + escapeHtml(badgeText) + '</span>'
              : '';
            var cardTitle = promo.title && (promo.title.toLowerCase().indexOf('promoc') !== -1 || promo.title.toLowerCase().indexOf('novedad') !== -1)
              ? 'Servicios'
              : (promo.title || '');
            var titleHtml = cardTitle && cardTitle.trim()
              ? '<h3 class="font-bold text-sm sm:text-base text-stone-900 truncate">' + escapeHtml(cardTitle) + '</h3>'
              : '';
            var contentHtml = (promo.content && promo.content.trim())
              ? '<p class="text-xs text-stone-600 line-clamp-2 leading-relaxed">' + escapeHtml(promo.content) + '</p>'
              : '';

            var cardWidthClass = validPromos.length === 1
              ? 'w-full'
              : 'w-[85%] sm:w-[460px] md:w-[500px] shrink-0 snap-start';

            return '<div onclick="openPromoDetail(\\'' + promo.id + '\\')" class="bg-white rounded-2xl p-4 border border-stone-200/70 shadow-xs flex items-center gap-4 relative overflow-hidden cursor-pointer hover:border-stone-300 hover:shadow-md transition-all active:scale-[0.99] ' + cardWidthClass + '" title="Ver detalle del servicio">' +
              imgHtml +
              '<div class="flex-1 min-w-0">' +
                (badgeHtml || titleHtml ? '<div class="flex items-center gap-2 mb-1">' + badgeHtml + titleHtml + '</div>' : '') +
                contentHtml +
              '</div>' +
            '</div>';
          }).join('');

          promosHtml = '<div class="relative mb-3.5 sm:mb-4 overflow-hidden">' +
            '<div id="promos-slider" class="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 scrollbar-none" style="scrollbar-width: none; -ms-overflow-style: none;">' +
              promoCardsHtml +
            '</div>' +
          '</div>';
        }

        var footerRaw = design.footerText !== undefined && design.footerText !== '' ? design.footerText : ('© ' + new Date().getFullYear() + ' ' + project.name + '. Catálogo Digital.');
        var footerHtml = (footerRaw && footerRaw.trim())
          ? '<footer class="catalog-footer w-full shrink-0 mt-auto border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 pt-6 pb-12 sm:pb-8 px-4 text-center text-xs font-medium text-stone-700 dark:text-stone-300"><div class="max-w-7xl mx-auto px-2 leading-relaxed break-words whitespace-normal"><p class="leading-relaxed break-words whitespace-normal">' + escapeHtml(footerRaw.trim()) + '</p></div></footer>'
          : '';

        var btnActionBgClass = bannerImage
          ? 'bg-white/85 dark:bg-stone-900/80 hover:bg-white dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 shadow-sm border border-stone-200/50 dark:border-stone-700/60'
          : 'text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800';

        var html = [
          '<header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs">',
            '<div class="relative overflow-hidden transition-all ' + bannerPaddingClass + '">',
              bannerBgHtml,
              '<div class="' + foregroundOuterClass + '">',
                '<div class="' + brandContainerClass + '">',
                  logoHtml,
                  '<div class="' + titleContainerClass + '">',
                    titleHtml,
                    subtitleHtml,
                  '</div>',
                '</div>',
                '<div class="' + actionsContainerClass + '">',
                  '<!-- AJUSTE 4: Botón Modo Claro / Oscuro (Sol / Luna) al lado del menú hamburguesa -->',
                  '<button type="button" id="btn-theme-toggle" onclick="toggleTheme()" class="p-2 rounded-xl transition-colors cursor-pointer ' + btnActionBgClass + '" title="' + (currentTheme === 'dark' ? 'Modo oscuro activado (clic para cambiar a claro)' : 'Modo claro activado (clic para cambiar a oscuro)') + '" aria-label="' + (currentTheme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro') + '">',
                    (currentTheme === 'dark'
                      ? '<svg class="w-6 h-6 text-amber-300 fill-amber-300/20" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
                      : '<svg class="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
                    ),
                  '</button>',
                  '<button type="button" id="btn-header-menu" onclick="openMainMenu(event)" class="p-2 rounded-xl transition-colors cursor-pointer ' + btnActionBgClass + '" aria-label="Abrir Menú">',
                    '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
                  '</button>',
                '</div>',
              '</div>',
            '</div>',

            '<div class="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3 ' + (bannerImage ? 'border-t border-stone-200/70 bg-white/95' : 'pt-1 pb-3') + '">',
              '<div class="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">',
                '<div class="flex items-center gap-2 flex-1 relative z-50" style="position: relative; z-index: 60;">',
                  '<!-- 1. [ Buscador ] -->',
                  '<div class="relative flex-1 min-w-0">',
                    '<input type="text" id="search-input" value="' + escapeHtml(searchQuery) + '" placeholder="Buscar..." class="w-full text-xs sm:text-sm pl-4 pr-4 py-2 bg-stone-50 border border-stone-200/90 rounded-xl focus:outline-none text-stone-900 dark:text-stone-100" />',
                  '</div>',

                  '<!-- 2. [ Filtros ] -->',
                  '<div class="relative shrink-0 z-50" id="sort-dropdown-container" style="position: relative; z-index: 70;">',
                    '<button type="button" onclick="toggleSortMenu(event)" id="btn-catalog-sort" class="p-2 sm:px-3 sm:py-2 border rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ' + (isSortMenuOpen || currentSort !== 'default' ? 'bg-stone-900 text-white border-stone-900 shadow-xs' : 'bg-stone-50/90 border-stone-200/90 hover:bg-stone-100 text-stone-700 dark:text-stone-200') + '" title="Ordenar catálogo">',
                      '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="m21 8-4-4-4 4"/><path d="M17 4v16"/></svg>',
                      '<span class="hidden md:inline text-xs font-semibold">Ordenar</span>',
                    '</button>',
                    (isSortMenuOpen ? (
                      '<div class="catalog-dropdown-menu absolute top-full right-0 sm:left-0 sm:right-auto mt-2 w-64 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-2xl py-1.5 z-[100] overflow-hidden" style="position: absolute; top: 100%; margin-top: 0.5rem; z-index: 999;" onclick="event.stopPropagation()">' +
                        '<div class="catalog-dropdown-header px-3.5 py-2 text-[11px] font-bold text-stone-600 dark:text-stone-300 uppercase tracking-wider border-b border-stone-200 dark:border-stone-700 bg-stone-50/80 dark:bg-stone-800/90">' +
                          'Ordenar por' +
                        '</div>' +
                        sortOptionsData.map(function(opt) {
                          var isSelected = currentSort === opt.id;
                          return '<button type="button" onclick="setCatalogSort(\\'' + opt.id + '\\', event)" class="catalog-dropdown-item w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer text-left ' + (isSelected ? 'bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-white font-semibold' : 'text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800/60') + '">' +
                            '<span class="w-5 h-5 flex items-center justify-center shrink-0">' + opt.icon + '</span>' +
                            '<span class="flex-1 truncate">' + escapeHtml(opt.label) + '</span>' +
                            (isSelected ? '<span class="w-1.5 h-1.5 rounded-full bg-stone-900 dark:bg-amber-400 shrink-0"></span>' : '') +
                          '</button>';
                        }).join('') +
                      '</div>'
                    ) : '') +
                  '</div>',

                  '<!-- 3. [ Cuadrículas ] -->',
                  '<div class="relative shrink-0 z-50" id="grid-dropdown-container" style="position: relative; z-index: 70;">',
                    '<button type="button" onclick="toggleGridMenu(event)" id="btn-catalog-grid" class="p-2 sm:px-3 sm:py-2 border rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ' + (isGridMenuOpen || currentGrid !== (design.layoutGrid || '2x2') ? 'bg-stone-900 text-white border-stone-900 shadow-xs' : 'bg-stone-50/90 border-stone-200/90 hover:bg-stone-100 text-stone-700 dark:text-stone-200') + '" title="Cambiar cuadrícula (1, 2, 3 columnas)">',
                      '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>',
                      '<span class="hidden md:inline text-xs font-semibold">Cuadrícula</span>',
                    '</button>',
                    (isGridMenuOpen ? (
                      '<div class="catalog-dropdown-menu absolute top-full right-0 mt-2 w-56 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-2xl py-1.5 z-[100] overflow-hidden" style="position: absolute; top: 100%; margin-top: 0.5rem; z-index: 999;" onclick="event.stopPropagation()">' +
                        '<div class="catalog-dropdown-header px-3.5 py-2 text-[11px] font-bold text-stone-600 dark:text-stone-300 uppercase tracking-wider border-b border-stone-200 dark:border-stone-700 bg-stone-50/80 dark:bg-stone-800/90">' +
                          'Cuadrícula' +
                        '</div>' +
                        gridOptionsData.map(function(opt) {
                          var isSelected = currentGrid === opt.id;
                          return '<button type="button" onclick="setCatalogGrid(\\'' + opt.id + '\\', event)" class="catalog-dropdown-item w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer text-left ' + (isSelected ? 'bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-white font-semibold' : 'text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800/60') + '">' +
                            '<span class="w-5 h-5 flex items-center justify-center shrink-0">' + opt.icon + '</span>' +
                            '<span class="flex-1 truncate">' + escapeHtml(opt.label) + '</span>' +
                            (isSelected ? '<span class="w-1.5 h-1.5 rounded-full bg-stone-900 dark:bg-amber-400 shrink-0"></span>' : '') +
                          '</button>';
                        }).join('') +
                      '</div>'
                    ) : '') +
                  '</div>',
                '</div>',
                categories.length > 0 ? (
                  '<div class="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none relative z-10" style="position: relative; z-index: 10;">' +
                    categories.map(function(cat) {
                      var isAct = currentCategory === cat && !showOnlyFavorites;
                      var pillStyle = isAct
                        ? (currentTheme === 'dark' ? 'background-color:#211F1E;color:#D49B72;border-color:#D49B72;' : 'background-color:' + primaryColor + ';')
                        : (currentTheme === 'dark' ? 'background-color:#1C1A19;color:#827B76;border-color:#302D2B;' : '');
                      return '<button type="button" onclick="selectCat(\\'' + escapeHtml(cat) + '\\')" class="px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ' + (isAct ? 'cat-pill-active text-white shadow-xs border-transparent' : 'cat-pill-inactive bg-white text-stone-600 border-stone-200/80 hover:bg-stone-50') + '" style="' + pillStyle + '">' + escapeHtml(cat) + '</button>';
                    }).join('') +
                  '</div>'
                ) : '',
              '</div>',
            '</div>',
          '</header>',

          '<main class="max-w-7xl mx-auto px-4 sm:px-6 pt-3 sm:pt-4 pb-6 flex-1 w-full">',
            (showOnlyFavorites ? (
              '<div class="mb-4 flex items-center gap-3.5 bg-white dark:bg-stone-900 px-4 py-3 rounded-2xl border border-stone-200/80 dark:border-stone-800 shadow-xs">' +
                '<button type="button" onclick="exitFavoritesSubView()" class="w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-white shadow-md transition-all cursor-pointer shrink-0 border border-stone-300 dark:border-stone-600 hover:border-stone-400" title="Regresar al Inicio" aria-label="Regresar al Inicio">' +
                  '<svg class="w-5 h-5 sm:w-6 sm:h-6 text-stone-800 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>' +
                '</button>' +
                '<div class="flex items-center gap-2">' +
                  '<h2 class="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100">Productos favoritos</h2>' +
                  '<svg class="fav-icon-heart fav-is-active w-5 h-5 shrink-0 text-stone-900 dark:text-white" fill="#ef4444" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>' +
                '</div>' +
              '</div>'
            ) : ''),
            promosHtml,
            (filtered.length === 0 ? (function() {
              var emptyMsg = '';
              var emptyIconSvg = '';

              if (products.length === 0) {
                emptyMsg = 'El catálogo está vacío';
                emptyIconSvg = '<svg class="w-6 h-6 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 9.4 7.55 4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/></svg>';
              } else if (showOnlyFavorites) {
                emptyMsg = 'No se encontraron productos seleccionados como favoritos';
                emptyIconSvg = '<svg class="fav-icon-heart fav-is-empty w-6 h-6 text-stone-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';
              } else {
                var hasSearch = searchQuery && searchQuery.trim().length > 0;
                var hasCat = currentCategory !== 'TODOS';

                if (hasSearch && hasCat) {
                  emptyMsg = 'No hay productos que coincidan con los filtros aplicados';
                  emptyIconSvg = '<svg class="w-6 h-6 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>';
                } else if (hasSearch) {
                  emptyMsg = 'No se encontraron productos para tu búsqueda';
                  emptyIconSvg = '<svg class="w-6 h-6 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
                } else if (hasCat) {
                  emptyMsg = 'No hay productos en esta categoría';
                  emptyIconSvg = '<svg class="w-6 h-6 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/></svg>';
                } else {
                  emptyMsg = 'No hay productos que coincidan con los filtros aplicados';
                  emptyIconSvg = '<svg class="w-6 h-6 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>';
                }
              }

              var hasFiltersToReset = (searchQuery && searchQuery.trim().length > 0) || showOnlyFavorites || currentCategory !== 'TODOS';
              var resetBtn = hasFiltersToReset
                ? '<button type="button" onclick="resetAllCatalogFilters()" class="mt-4 px-4 py-2 bg-stone-900 dark:bg-stone-100 hover:bg-stone-800 dark:hover:bg-white text-white dark:text-stone-900 rounded-xl text-xs font-semibold cursor-pointer transition-colors">Regresar al Inicio</button>'
                : '';

              return '<div class="text-center py-16 bg-white rounded-2xl border border-stone-200/70 p-8 shadow-xs max-w-lg mx-auto">' +
                '<div class="w-12 h-12 mx-auto mb-3 rounded-full bg-stone-100 flex items-center justify-center">' +
                  emptyIconSvg +
                '</div>' +
                '<p class="text-stone-600 text-sm font-medium">' + escapeHtml(emptyMsg) + '</p>' +
                resetBtn +
              '</div>';
            })() : (
              '<div class="grid ' + (currentGrid === '1x1' ? 'grid-cols-1 gap-4 sm:gap-6 max-w-3xl mx-auto w-full' : currentGrid === '3x3' ? 'grid-cols-3 gap-2 sm:gap-3 md:gap-5' : 'grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6') + '">'
            )),
              (function() {
                var maxViews = 0;
                products.forEach(function(item) {
                  var v = getMaxProductViews(item.id);
                  if (v > maxViews) maxViews = v;
                });

                return filtered.map(function(p) {
                  var isFav = favorites.indexOf(p.id) >= 0;
                  var views = getMaxProductViews(p.id);
                  var isTop = maxViews > 0 && views === maxViews;
                  var catHtml = (p.category && p.category.trim())
                    ? '<div class="mb-1"><span class="text-[10px] sm:text-[11px] font-semibold text-stone-600 dark:text-stone-300 uppercase tracking-wider truncate block">' + escapeHtml(p.category) + '</span></div>'
                    : '';
                  var descHtml = (currentGrid === '1x1' && p.description && p.description.trim())
                    ? '<p class="text-xs text-stone-600 dark:text-stone-300 line-clamp-2 leading-relaxed mb-3">' + escapeHtml(p.description) + '</p>'
                    : '';
                  var imgThumb = (p.images && p.images[0] && p.images[0].trim())
                    ? '<img src="' + p.images[0] + '" class="absolute inset-0 w-full h-full object-contain group-hover:scale-103 transition-transform duration-300" alt="" />'
                    : '<div class="absolute inset-0 w-full h-full flex items-center justify-center text-stone-300"><svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg></div>';
                  var cardPaddingClass = currentGrid === '3x3' ? 'p-2 sm:p-3 md:p-4' : currentGrid === '2x2' ? 'p-2.5 sm:p-3.5 md:p-4' : 'p-4 sm:p-5';

                  return [
                    '<div class="product-card bg-white dark:bg-stone-900 rounded-2xl border border-stone-200/80 dark:border-stone-800 shadow-xs hover:shadow-md transition-all flex flex-col overflow-hidden group cursor-pointer" onclick="openProductDetail(\\'' + p.id + '\\')">',
                      '<div class="relative w-full aspect-card bg-transparent overflow-hidden shrink-0">',
                        imgThumb,
                        '<div class="btn-views-card absolute top-2 left-2 sm:top-2.5 sm:left-2.5 px-2 py-1 bg-white/95 dark:bg-stone-900/95 backdrop-blur-sm text-stone-700 dark:text-stone-200 border border-stone-200/80 dark:border-stone-700/80 rounded-lg sm:rounded-xl text-[10px] sm:text-[11px] font-bold flex items-center gap-1.5 shadow-sm z-10 transition-colors">',
                          '<span id="view-icon-' + p.id + '">' + (isTop ? flameSvg : eyeSvg) + '</span>',
                          '<span id="view-badge-' + p.id + '" class="font-bold text-stone-700 dark:text-stone-200">' + views + '</span>',
                        '</div>',
                        '<button type="button" ontouchstart="event.stopPropagation()" onpointerdown="event.stopPropagation()" onmousedown="event.stopPropagation()" onclick="favClick(\\'' + p.id + '\\', event)" class="btn-favorite-card absolute top-2 right-2 sm:top-2.5 sm:right-2.5 p-1.5 sm:p-2 bg-white/95 dark:bg-stone-900/95 backdrop-blur-sm rounded-lg sm:rounded-xl text-stone-900 dark:text-white border border-stone-200/80 dark:border-stone-700/80 transition-colors shadow-sm cursor-pointer z-10" title="Guardar favorito">',
                          '<svg class="fav-icon-heart ' + (isFav ? 'fav-is-active scale-110' : 'fav-is-empty') + ' w-4 h-4 text-stone-900 dark:text-white" fill="' + (isFav ? '#ef4444' : 'none') + '" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>',
                        '</button>',
                      '</div>',
                      '<div class="' + cardPaddingClass + ' flex-1 flex flex-col justify-between">',
                        '<div>',
                          '<!-- AJUSTE 2: NOMBRE del producto primero -->',
                          '<h3 class="font-bold text-stone-900 dark:text-stone-100 text-xs sm:text-base leading-snug line-clamp-1 mb-1">' + escapeHtml(p.name) + '</h3>',
                          '<!-- AJUSTE 2: CATEGORÍA después -->',
                          catHtml,
                          descHtml,
                        '</div>',
                        '<div class="pt-2 sm:pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between gap-1 sm:gap-2">',
                          '<span class="text-xs sm:text-base font-bold text-stone-900 dark:text-stone-100 truncate">$' + p.price + ' <span class="text-[10px] sm:text-xs font-medium text-stone-600 dark:text-stone-300">' + (p.currency || 'USD') + '</span></span>',
                          '<div class="flex items-center gap-1 shrink-0">',
                            '<button type="button" ontouchstart="event.stopPropagation()" onpointerdown="event.stopPropagation()" onmousedown="event.stopPropagation()" onclick="shareProductClick(\\'' + p.id + '\\', event)" class="btn-share-card p-1.5 bg-white/95 dark:bg-stone-900/95 text-stone-900 dark:text-white rounded-lg sm:rounded-xl border border-stone-200/80 dark:border-stone-700/80 transition-colors shadow-2xs cursor-pointer flex items-center justify-center" title="Compartir por WhatsApp">',
                              '<svg class="icon-share-neutral w-3.5 h-3.5 sm:w-4 sm:h-4 text-stone-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>',
                            '</button>',
                            (currentGrid === '1x1' ? '<span class="px-2 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-semibold text-white rounded-lg sm:rounded-xl shadow-2xs" style="background-color: ' + primaryColor + '">Detalles</span>' : ''),
                          '</div>',
                        '</div>',
                      '</div>',
                    '</div>'
                  ].join('');
                }).join('');
              })(),
            (filtered.length === 0 ? '' : '</div>'),
          '</main>',

          footerHtml
        ].join('');

        app.innerHTML = html;

        // Attach header event listeners
        var searchInput = document.getElementById('search-input');
        if (searchInput) {
          searchInput.addEventListener('input', function(e) {
            searchQuery = e.target.value;
            if (searchQuery && searchQuery.trim().length > 0) {
              pushNavView('search');
            } else {
              removeNavView('search');
            }
            render();
            var newEl = document.getElementById('search-input');
            if (newEl) {
              newEl.focus();
              newEl.setSelectionRange(newEl.value.length, newEl.value.length);
            }
          });
        }

        var btnFavs = document.getElementById('btn-toggle-favs');
        if (btnFavs) {
          btnFavs.addEventListener('click', function() {
            showOnlyFavorites = !showOnlyFavorites;
            if (showOnlyFavorites) {
              pushNavView('favorites');
            } else {
              removeNavView('favorites');
            }
            render();
          });
        }

        var btnShare = document.getElementById('btn-share-catalog');
        if (btnShare) {
          btnShare.addEventListener('click', function() {
            var msg = '¡Hola! Te comparto nuestro catálogo ' + project.name + ': ' + window.location.href;
            window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
          });
        }

        // Auto-reproducción de promociones horizontales cada 5 segundos
        if (window._promoInterval) {
          clearInterval(window._promoInterval);
        }
        var promoSlider = document.getElementById('promos-slider');
        if (promoSlider && promoSlider.children && promoSlider.children.length > 1) {
          window._promoInterval = setInterval(function() {
            var slider = document.getElementById('promos-slider');
            if (!slider) return;
            var maxScroll = slider.scrollWidth - slider.clientWidth;
            var step = slider.clientWidth * 0.85;
            if (slider.scrollLeft >= maxScroll - 15) {
              slider.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
              slider.scrollTo({ left: slider.scrollLeft + step, behavior: 'smooth' });
            }
          }, 5000);
        }
      }

      window.toggleSortMenu = function(e) {
        if (e) e.stopPropagation();
        isSortMenuOpen = !isSortMenuOpen;
        isGridMenuOpen = false;
        if (isSortMenuOpen) {
          pushNavView('dropdown');
        } else {
          removeNavView('dropdown');
        }
        render();
      };

      window.setCatalogSort = function(sortKey, e) {
        if (e) e.stopPropagation();
        currentSort = sortKey;
        isSortMenuOpen = false;
        removeNavView('dropdown');
        if (sortKey !== 'default') {
          pushNavView('sort');
        } else {
          removeNavView('sort');
        }
        render();
      };

      window.toggleGridMenu = function(e) {
        if (e) e.stopPropagation();
        isGridMenuOpen = !isGridMenuOpen;
        isSortMenuOpen = false;
        if (isGridMenuOpen) {
          pushNavView('dropdown');
        } else {
          removeNavView('dropdown');
        }
        render();
      };

      window.setCatalogGrid = function(gridKey, e) {
        if (e) e.stopPropagation();
        currentGrid = gridKey;
        isGridMenuOpen = false;
        removeNavView('dropdown');
        render();
      };

      document.addEventListener('click', function(e) {
        var needsRender = false;
        if (isSortMenuOpen) {
          var sortContainer = document.getElementById('sort-dropdown-container');
          if (sortContainer && !sortContainer.contains(e.target)) {
            isSortMenuOpen = false;
            needsRender = true;
          }
        }
        if (isGridMenuOpen) {
          var gridContainer = document.getElementById('grid-dropdown-container');
          if (gridContainer && !gridContainer.contains(e.target)) {
            isGridMenuOpen = false;
            needsRender = true;
          }
        }
        if (needsRender) {
          if (!isSortMenuOpen && !isGridMenuOpen) {
            removeNavView('dropdown');
          }
          render();
        }
      });

      function getMenuIconSvg(opt) {
        var iconName = (opt && opt.iconName) || 'Info';
        var optId = (opt && opt.id) || '';
        var customColor = (opt && opt.color && opt.color !== 'neutral') ? opt.color : '';
        var neutralStroke = currentTheme === 'dark' ? '#ffffff' : '#1c1917';
        var effectiveStroke = customColor || neutralStroke;

        if (iconName === 'Heart' || optId === 'favorites') {
          var heartFill = '#ef4444';
          var heartClasses = customColor
            ? 'w-4 h-4 shrink-0'
            : 'fav-icon-heart fav-is-active w-4 h-4 text-stone-900 dark:text-white shrink-0';
          return '<svg class="' + heartClasses + '" style="color: ' + effectiveStroke + '; stroke: ' + effectiveStroke + '; fill: ' + heartFill + ';" fill="' + heartFill + '" stroke="' + effectiveStroke + '" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path style="stroke: ' + effectiveStroke + '; fill: ' + heartFill + ';" fill="' + heartFill + '" stroke="' + effectiveStroke + '" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';
        }
        if (iconName === 'Share2' || optId === 'share') {
          var shareClasses = customColor ? 'w-4 h-4 shrink-0' : 'icon-share-neutral w-4 h-4 text-stone-900 dark:text-white shrink-0';
          return '<svg class="' + shareClasses + '" style="color: ' + effectiveStroke + '; stroke: ' + effectiveStroke + '; fill: none;" fill="none" stroke="' + effectiveStroke + '" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>';
        }

        var iconColorStyle = customColor ? ('style="color: ' + customColor + '; stroke: ' + customColor + ';"') : '';
        if (iconName === 'Phone') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-emerald-500') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
        }
        if (iconName === 'MessageCircle') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-emerald-500') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';
        }
        if (iconName === 'Building') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-amber-500') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>';
        }
        if (iconName === 'Info') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-indigo-500') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>';
        }
        if (iconName === 'HelpCircle') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-violet-500') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>';
        }
        if (iconName === 'Star') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-amber-500') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
        }
        if (iconName === 'Sparkles') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-amber-500') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>';
        }
        if (iconName === 'ShoppingBag') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-rose-500') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
        }
        if (iconName === 'Package') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-amber-600') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>';
        }
        if (iconName === 'Tag') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-emerald-600') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>';
        }
        if (iconName === 'Globe') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-blue-500') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>';
        }
        if (iconName === 'Mail') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-indigo-500') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>';
        }
        if (iconName === 'MapPin') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-red-500') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>';
        }
        if (iconName === 'BookOpen') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-violet-500') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>';
        }
        if (iconName === 'Award') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-amber-500') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>';
        }
        if (iconName === 'Gift') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-pink-500') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>';
        }
        if (iconName === 'LayoutGrid') {
          return '<svg class="w-4 h-4 ' + (customColor ? '' : 'text-stone-900 dark:text-white') + ' shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>';
        }
        return '<svg class="w-4 h-4 text-stone-500 shrink-0" ' + iconColorStyle + ' fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>';
      }

      window.openMainMenu = function(e) {
        if (e) e.stopPropagation();
        var existing = document.getElementById('drawer-overlay');
        if (existing) existing.remove();

        pushNavView('menu');

        var logoSmall = logoImage
          ? '<img src="' + logoImage + '" alt="" class="w-8 h-8 rounded-lg object-contain border border-stone-200" />'
          : '';

        var optionsHtml = menuOpts.map(function(opt) {
          var iconSvg = getMenuIconSvg(opt);
          return '<button type="button" onclick="handleMenuOptionClick(\\'' + opt.id + '\\')" class="w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:text-stone-950 dark:hover:text-white hover:bg-stone-50 dark:hover:bg-stone-800 rounded-xl transition-colors text-left cursor-pointer">' +
            iconSvg +
            '<span>' + escapeHtml(opt.label) + '</span>' +
          '</button>';
        }).join('');

        var div = document.createElement('div');
        div.id = 'drawer-overlay';
        div.className = 'modal-overscroll-contain overscroll-contain fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs animate-fadeIn';
        div.style.overscrollBehavior = 'contain';
        div.onclick = function() { window.closeMainMenu(); };

        div.innerHTML = [
          '<div id="drawer-panel" style="overscroll-behavior: contain;" class="modal-overscroll-contain overscroll-contain w-80 max-w-full bg-white dark:bg-stone-900 h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto animate-slideInRight" onclick="event.stopPropagation()">',
            '<div>',
              '<div class="flex items-center justify-between pb-4 border-b border-stone-100 dark:border-stone-800 mb-4">',
                '<div class="flex items-center gap-2.5">',
                  logoSmall,
                  '<h3 class="font-bold text-stone-900 dark:text-stone-100 text-base truncate">' + escapeHtml(project.name) + '</h3>',
                '</div>',
                '<button type="button" onclick="closeMainMenu()" class="p-1 text-stone-500 hover:text-stone-800 dark:text-stone-300 dark:hover:text-white rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer">',
                  '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
                '</button>',
              '</div>',

              '<div class="space-y-1.5">',
                optionsHtml,
                '<button type="button" onclick="closeMainMenu();openExitModal()" class="w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-colors text-left cursor-pointer">',
                  '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>',
                  '<span>Salir del Catálogo</span>',
                '</button>',
              '</div>',
            '</div>',

            '<div class="drawer-footer-company pt-4 border-t border-stone-200 dark:border-stone-800 text-xs font-semibold text-stone-700 dark:text-stone-300 text-center">' +
              escapeHtml((project.contact && project.contact.company) || project.name) +
            '</div>',
          '</div>'
        ].join('');

        document.body.appendChild(div);
        syncBodyScrollLock();
      };

      window.closeMainMenu = function() {
        var overlay = document.getElementById('drawer-overlay');
        if (overlay) overlay.remove();
        openedFromMenu = false;
        removeNavView('menu');
        ensureHistoryGuard(6);
        syncBodyScrollLock();
      };

      window.exitFavoritesSubView = function() {
        showOnlyFavorites = false;
        openedFromMenu = false;
        removeNavView('favorites');
        removeNavView('menu');
        render();
      };

      window.handleMenuOptionClick = function(id) {
        var overlay = document.getElementById('drawer-overlay');
        if (overlay) overlay.remove();
        openedFromMenu = false;
        removeNavView('menu');
        syncBodyScrollLock();

        if (id === 'all_products') {
          openedFromMenu = false;
          removeNavView('menu');
          window.resetAllCatalogFilters();
        } else if (id === 'favorites') {
          showOnlyFavorites = true;
          currentCategory = 'TODOS';
          removeNavView('category');
          pushNavView('favorites');
          render();
        } else if (id === 'share') {
          openedFromMenu = false;
          removeNavView('menu');
          shareCatalog();
        } else if (id === 'whatsapp') {
          openedFromMenu = false;
          removeNavView('menu');
          var phone = (project.contact && project.contact.phone) ? project.contact.phone.replace(/[^0-9]/g, '') : '';
          var opt = menuOpts.find(function(o) { return o.id === 'whatsapp'; });
          var rawMsg = (opt && opt.content) || (project.messages && project.messages.contactWhatsapp) || 'Hola, me interesa ver más detalles de tu catálogo.';
          var catalogUrl = getPublicCatalogUrl();
          var msg = String(rawMsg)
            .split('{nombre_catalogo}').join(project.name || '')
            .split('{empresa}').join((project.contact && project.contact.company) || project.name || '')
            .split('{url}').join(catalogUrl)
            .trim();
          var waUrl = phone ? ('https://wa.me/' + phone + '?text=' + encodeURIComponent(msg)) : ('https://wa.me/?text=' + encodeURIComponent(msg));
          openWhatsAppSmooth(waUrl);
        } else if (id === 'company') {
          openInfoModal('company');
        } else if (id === 'about') {
          openInfoModal('about');
        } else if (id === 'how_it_works') {
          openInfoModal('how_it_works');
        }
      };

      window.closePromoDetailModal = function() {
        var existing = document.getElementById('promo-detail-modal');
        if (existing) existing.remove();
        removeNavView('promo');
        ensureHistoryGuard(6);
        syncBodyScrollLock();
      };

      // AJUSTE 2: Vista Detallada de la Promoción en Modal
      window.openPromoDetail = function(promoId) {
        var existing = document.getElementById('promo-detail-modal');
        if (existing) existing.remove();

        var promo = null;
        for (var i = 0; i < customBlocks.length; i++) {
          if (customBlocks[i].id === promoId) {
            promo = customBlocks[i];
            break;
          }
        }
        if (!promo) return;

        pushNavView('promo');

        var div = document.createElement('div');
        div.id = 'promo-detail-modal';
        div.className = 'modal-overscroll-contain overscroll-contain fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn';
        div.style.overscrollBehavior = 'contain';
        div.onclick = function() { window.closePromoDetailModal(); };

        var badgeText = promo.badge && promo.badge.trim()
          ? (promo.badge.toLowerCase().indexOf('promo') !== -1 || promo.badge.toLowerCase().indexOf('novedad') !== -1 ? 'Servicios' : promo.badge)
          : 'Servicios';
        var badgeHtml = '<span class="px-2.5 py-1 bg-amber-100 text-amber-900 rounded-md text-xs font-bold uppercase tracking-wider">' + escapeHtml(badgeText) + '</span>';

        var promoTitle = promo.title && promo.title.trim()
          ? (promo.title.toLowerCase().indexOf('promoc') !== -1 || promo.title.toLowerCase().indexOf('novedad') !== -1 ? 'Servicios' : promo.title)
          : 'Servicios';

        var imgHtml = promo.image && promo.image.trim()
          ? '<div class="w-full rounded-2xl overflow-hidden bg-stone-50 border border-stone-200/60 flex items-center justify-center max-h-72 mb-4"><img src="' + promo.image + '" alt="' + escapeHtml(promoTitle) + '" class="w-full max-h-72 object-contain" /></div>'
          : '';

        var contentHtml = promo.content && promo.content.trim()
          ? '<div class="text-sm text-stone-700 leading-relaxed whitespace-pre-line">' + escapeHtml(promo.content) + '</div>'
          : '';

        div.innerHTML = [
          '<div style="overscroll-behavior: contain;" class="modal-overscroll-contain overscroll-contain bg-white rounded-2xl shadow-2xl max-w-lg w-full p-5 sm:p-6 border border-stone-100 max-h-[90vh] flex flex-col animate-fadeIn" onclick="event.stopPropagation()">',
            '<div class="flex items-start justify-between gap-3 pb-3 border-b border-stone-100 shrink-0">',
              '<div class="flex items-center gap-2 flex-wrap">' + badgeHtml + '</div>',
              '<button type="button" onclick="closePromoDetailModal()" class="p-1.5 text-stone-400 hover:text-stone-600 rounded-xl hover:bg-stone-100 transition-colors cursor-pointer" aria-label="Cerrar">',
                '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
              '</button>',
            '</div>',
            '<div style="overscroll-behavior: contain;" class="modal-overscroll-contain overscroll-contain overflow-y-auto py-4 flex-1 space-y-4 pr-1">',
              '<h2 class="text-xl sm:text-2xl font-bold text-stone-900 leading-snug">' + escapeHtml(promoTitle) + '</h2>',
              imgHtml,
              contentHtml,
            '</div>',
            '<div class="pt-3 border-t border-stone-100 flex justify-end shrink-0">',
              '<button type="button" onclick="closePromoDetailModal()" class="w-full sm:w-auto px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors shadow-2xs">Cerrar</button>',
            '</div>',
          '</div>'
        ].join('');

        document.body.appendChild(div);
        syncBodyScrollLock();
      };

      window.closeInfoModal = function() {
        var existing = document.getElementById('standalone-info-modal');
        if (existing) existing.remove();
        openedFromMenu = false;
        removeNavView('info');
        removeNavView('menu');
        ensureHistoryGuard(6);
        syncBodyScrollLock();
      };

      window.openInfoModal = function(type) {
        var existing = document.getElementById('standalone-info-modal');
        if (existing) existing.remove();

        pushNavView('info');

        var optItem = menuOpts.find(function(o) { return o.id === type; });

        var div = document.createElement('div');
        div.id = 'standalone-info-modal';
        div.className = 'modal-overscroll-contain overscroll-contain fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn';
        div.style.overscrollBehavior = 'contain';
        div.onclick = function() { window.closeInfoModal(); };

        if (type === 'how_it_works') {
          var defaultSteps = [
            {
              title: 'Explora sin compromiso',
              desc: 'Este es un catálogo 100% de exhibición.'
            },
            {
              title: 'Contacta si te gusta',
              desc: '¿Viste algo que te encantó? Puedes contactarnos y pedir más detalles.'
            },
            {
              title: 'Encuentra lo que buscas',
              desc: 'Usa el buscador por nombre, categoría o material para ir directo al grano.'
            },
            {
              title: 'Guarda tus favoritos',
              desc: 'Haz clic en el corazón ❤️ para marcar tus piezas preferidas y encontrarlas fácilmente después.'
            },
            {
              title: 'Comparte con quien quieras',
              desc: '¿Tienes un amigo al que le encantaría esto? Compártelo directamente por WhatsApp con un solo toque.'
            }
          ];

          var rawSteps = (optItem && optItem.steps && Array.isArray(optItem.steps) && optItem.steps.length > 0)
            ? optItem.steps
            : defaultSteps;

          var stepsHtml = rawSteps.map(function(s, idx) {
            return '<div class="flex items-start gap-3 p-3 bg-stone-50/80 rounded-xl border border-stone-200/60">' +
              '<span class="w-6 h-6 rounded-full bg-stone-900 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">' + (idx + 1) + '</span>' +
              '<div class="min-w-0 flex-1">' +
                '<h4 class="font-bold text-stone-900 text-xs sm:text-sm">' + escapeHtml(s.title) + '</h4>' +
                '<p class="text-[11px] sm:text-xs text-stone-600 mt-0.5 leading-relaxed">' + escapeHtml(s.desc) + '</p>' +
              '</div>' +
            '</div>';
          }).join('');

          var howTitle = (optItem && optItem.label) ? optItem.label : '¿Cómo funciona?';
          var howSub = (optItem && optItem.content) ? optItem.content : '¿Cómo usar este catálogo?';

          div.innerHTML = [
            '<div style="overscroll-behavior: contain;" class="modal-overscroll-contain overscroll-contain bg-white rounded-2xl shadow-2xl max-w-lg w-full p-5 sm:p-6 border border-stone-100 max-h-[90vh] flex flex-col" onclick="event.stopPropagation()">',
              '<div class="flex items-center justify-between pb-3.5 border-b border-stone-100 shrink-0">',
                '<div class="flex items-center gap-3">',
                  '<div class="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-200/50">',
                    '<svg class="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
                  '</div>',
                  '<div>',
                    '<h3 class="font-bold text-stone-900 dark:text-stone-100 text-base sm:text-lg leading-tight">' + escapeHtml(howTitle) + '</h3>',
                    '<p class="text-xs text-stone-600 dark:text-stone-300 font-medium mt-0.5">' + escapeHtml(howSub) + '</p>',
                  '</div>',
                '</div>',
                '<button type="button" onclick="closeInfoModal()" class="p-1.5 text-stone-400 hover:text-stone-600 rounded-xl hover:bg-stone-100 transition-colors cursor-pointer" aria-label="Cerrar">',
                  '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
                '</button>',
              '</div>',
              '<div style="overscroll-behavior: contain;" class="modal-overscroll-contain overscroll-contain overflow-y-auto pt-3.5 pb-1 space-y-2.5 flex-1 pr-1">',
                '<p class="text-xs text-stone-600 leading-relaxed mb-3">Sigue estos sencillos pasos para sacarle el máximo provecho a nuestra plataforma de exhibición digital:</p>',
                stepsHtml,
              '</div>',
            '</div>'
          ].join('');

          document.body.appendChild(div);
          syncBodyScrollLock();
          return;
        }

        var title = '';
        var content = '';

        if (type === 'company') {
          title = (optItem && optItem.label) ? optItem.label : 'Información de la Empresa';
          var lines = [];
          if (project.contact && project.contact.company) lines.push('<p><strong class="text-stone-800">Empresa:</strong> ' + escapeHtml(project.contact.company) + '</p>');
          if (project.contact && project.contact.name) lines.push('<p><strong class="text-stone-800">Contacto:</strong> ' + escapeHtml(project.contact.name) + '</p>');
          if (project.contact && project.contact.phone) lines.push('<p><strong class="text-stone-800">Teléfono:</strong> ' + escapeHtml(project.contact.phone) + '</p>');
          if (project.contact && project.contact.email) lines.push('<p><strong class="text-stone-800">Correo:</strong> ' + escapeHtml(project.contact.email) + '</p>');
          if (project.contact && project.contact.address) lines.push('<p><strong class="text-stone-800">Ubicación:</strong> ' + escapeHtml(project.contact.address) + '</p>');
          if (project.contact && project.contact.website) lines.push('<p><strong class="text-stone-800">Web:</strong> ' + escapeHtml(project.contact.website) + '</p>');
          content = '<div class="space-y-3 text-xs text-stone-600">' + (lines.length > 0 ? lines.join('') : '<p>Sin información de contacto registrada.</p>') + '</div>';
        } else if (type === 'about') {
          title = (optItem && optItem.label) ? optItem.label : 'Información del Catálogo';
          content = '<div class="text-xs text-stone-600 leading-relaxed whitespace-pre-line">' + escapeHtml(project.description || 'Catálogo de exhibición de productos de alta calidad.') + '</div>';
        }

        div.innerHTML = [
          '<div style="overscroll-behavior: contain;" class="modal-overscroll-contain overscroll-contain bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-stone-100 flex flex-col" onclick="event.stopPropagation()">',
            '<div class="flex items-center justify-between pb-3 border-b border-stone-100 mb-4 shrink-0">',
              '<h3 class="font-bold text-stone-900 text-base">' + escapeHtml(title) + '</h3>',
              '<button type="button" onclick="closeInfoModal()" class="p-1 text-stone-400 hover:text-stone-600 rounded-lg cursor-pointer" aria-label="Cerrar">',
                '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
              '</button>',
            '</div>',
            '<div style="overscroll-behavior: contain;" class="modal-overscroll-contain overscroll-contain overflow-y-auto flex-1">' + content + '</div>',
          '</div>'
        ].join('');

        document.body.appendChild(div);
        syncBodyScrollLock();
      };

      function openWhatsAppSmooth(waUrl) {
        var isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
        var isStandaloneTop = false;
        try {
          isStandaloneTop = (window.self === window.top);
        } catch(e) {
          isStandaloneTop = false;
        }
        if (isMobile && isStandaloneTop) {
          window.location.href = waUrl;
        } else {
          var a = document.createElement('a');
          a.href = waUrl;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.style.display = 'none';
          document.body.appendChild(a);
          a.click();
          setTimeout(function() {
            if (a.parentNode) a.parentNode.removeChild(a);
          }, 100);
        }
      }

      function getPublicCatalogUrl() {
        var href = (window.location && window.location.href) ? String(window.location.href).split('#')[0] : '';
        var lower = href.toLowerCase();
        if (lower.indexOf('http://') === 0 || lower.indexOf('https://') === 0) {
          return href;
        }
        if (project.contact && project.contact.website && String(project.contact.website).trim().length > 0) {
          var web = String(project.contact.website).trim();
          var lowerWeb = web.toLowerCase();
          if (lowerWeb.indexOf('http://') !== 0 && lowerWeb.indexOf('https://') !== 0) {
            return 'https://' + web;
          }
          return web;
        }
        return '';
      }

      function makeSafeFileName(name, ext) {
        var raw = String(name || 'producto').toLowerCase();
        var allowed = 'abcdefghijklmnopqrstuvwxyz0123456789-_';
        var out = '';
        var lastWasDash = false;
        for (var i = 0; i < raw.length; i++) {
          var ch = raw.charAt(i);
          if (ch === 'á') ch = 'a';
          else if (ch === 'é') ch = 'e';
          else if (ch === 'í') ch = 'i';
          else if (ch === 'ó') ch = 'o';
          else if (ch === 'ú' || ch === 'ü') ch = 'u';
          else if (ch === 'ñ') ch = 'n';

          if (allowed.indexOf(ch) >= 0) {
            out += ch;
            lastWasDash = false;
          } else if (!lastWasDash && out.length > 0) {
            out += '-';
            lastWasDash = true;
          }
        }
        if (out.charAt(out.length - 1) === '-') {
          out = out.substring(0, out.length - 1);
        }
        if (!out) out = 'producto';
        return out + (ext || '.jpg');
      }

      var productFileCache = {};

      function dataUrlToFileSync(dataUrl, productName) {
        if (!dataUrl || typeof dataUrl !== 'string') return null;
        if (dataUrl.indexOf('data:image/') !== 0) return null;
        var commaIdx = dataUrl.indexOf(',');
        if (commaIdx === -1) return null;
        var header = dataUrl.substring(0, commaIdx).toLowerCase();
        var body = dataUrl.substring(commaIdx + 1);
        if (header.indexOf(';base64') === -1) return null;

        var mime = 'image/jpeg';
        var ext = '.jpg';
        if (header.indexOf('data:image/png') === 0) {
          mime = 'image/png';
          ext = '.png';
        } else if (header.indexOf('data:image/jpeg') === 0 || header.indexOf('data:image/jpg') === 0) {
          mime = 'image/jpeg';
          ext = '.jpg';
        } else {
          return null;
        }

        try {
          var bstr = atob(body);
          var n = bstr.length;
          var u8arr = new Uint8Array(n);
          for (var i = 0; i < n; i++) {
            u8arr[i] = bstr.charCodeAt(i);
          }
          var fname = makeSafeFileName(productName, ext);
          return new File([u8arr], fname, { type: mime, lastModified: Date.now() });
        } catch (e) {
          return null;
        }
      }

      function imageElementToJpegFileSync(imgEl, productName) {
        if (!imgEl || !imgEl.complete || !imgEl.naturalWidth || !imgEl.naturalHeight) return null;
        try {
          var w = imgEl.naturalWidth || 800;
          var h = imgEl.naturalHeight || 600;
          var maxDim = 1200;
          if (w > maxDim || h > maxDim) {
            if (w > h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext('2d');
          if (!ctx) return null;
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(imgEl, 0, 0, w, h);
          var jpegDataUrl = canvas.toDataURL('image/jpeg', 0.92);
          return dataUrlToFileSync(jpegDataUrl, productName);
        } catch (e) {
          return null;
        }
      }

      function getProductImageFileSync(p) {
        if (!p) return null;
        if (productFileCache[p.id]) return productFileCache[p.id];
        var imgs = getProductImagesList(p);
        if (!imgs || imgs.length === 0) return null;
        var primarySrc = imgs[0];

        var directFile = dataUrlToFileSync(primarySrc, p.name);
        if (directFile) {
          productFileCache[p.id] = directFile;
          return directFile;
        }

        var cachedImg = preloadedImagesCache[primarySrc];
        if (cachedImg && cachedImg.complete && cachedImg.naturalWidth > 0) {
          var fromCache = imageElementToJpegFileSync(cachedImg, p.name);
          if (fromCache) {
            productFileCache[p.id] = fromCache;
            return fromCache;
          }
        }

        if (typeof document !== 'undefined' && document.querySelectorAll) {
          var domImgs = document.querySelectorAll('img');
          for (var i = 0; i < domImgs.length; i++) {
            var el = domImgs[i];
            if ((el.getAttribute('src') === primarySrc || el.src === primarySrc) && el.complete && el.naturalWidth > 0) {
              var fromDom = imageElementToJpegFileSync(el, p.name);
              if (fromDom) {
                productFileCache[p.id] = fromDom;
                return fromDom;
              }
            }
          }
        }

        return null;
      }

      function getProductImageFileAsync(p) {
        var syncFile = getProductImageFileSync(p);
        if (syncFile) return Promise.resolve(syncFile);

        var imgs = getProductImagesList(p);
        if (!imgs || imgs.length === 0) return Promise.resolve(null);
        var primarySrc = imgs[0];

        return new Promise(function(resolve) {
          var img = new Image();
          if (primarySrc.indexOf('data:') !== 0) {
            img.crossOrigin = 'anonymous';
          }
          img.onload = function() {
            preloadedImagesCache[primarySrc] = img;
            var file = imageElementToJpegFileSync(img, p.name);
            if (file) {
              productFileCache[p.id] = file;
              resolve(file);
              return;
            }
            resolve(null);
          };
          img.onerror = function() {
            if (typeof fetch !== 'undefined') {
              fetch(primarySrc)
                .then(function(r) { return r.blob(); })
                .then(function(blob) {
                  var ext = blob.type === 'image/png' ? '.png' : '.jpg';
                  var mime = blob.type === 'image/png' ? 'image/png' : 'image/jpeg';
                  var f = new File([blob], makeSafeFileName(p.name, ext), { type: mime, lastModified: Date.now() });
                  productFileCache[p.id] = f;
                  resolve(f);
                })
                .catch(function() { resolve(null); });
            } else {
              resolve(null);
            }
          };
          img.src = primarySrc;
        });
      }

      function buildProductTextMessage(templateStr, p, isConsult) {
        var catalogUrl = getPublicCatalogUrl();
        var priceStr = isConsult
          ? ('Precio: $' + p.price + ' ' + (p.currency || 'USD'))
          : ('$' + p.price + ' ' + (p.currency || 'USD'));

        var lines = String(templateStr || '').split('\\n');
        var processedLines = [];
        for (var i = 0; i < lines.length; i++) {
          var line = lines[i];
          if (line.indexOf('{imagen}') >= 0) {
            continue;
          }
          if (line.indexOf('{url}') >= 0 && !catalogUrl) {
            continue;
          }
          var replaced = line
            .split('{nombre}').join(p.name || '')
            .split('{categoria}').join(p.category || '')
            .split('{precio}').join(priceStr)
            .split('{descripcion}').join(p.description || '')
            .split('{url}').join(catalogUrl);

          if (replaced.indexOf('content://') >= 0 || replaced.indexOf('file://') >= 0) {
            continue;
          }
          processedLines.push(replaced);
        }

        var finalLines = [];
        var blankCount = 0;
        for (var j = 0; j < processedLines.length; j++) {
          if (processedLines[j].trim() === '') {
            blankCount++;
            if (blankCount <= 1) {
              finalLines.push('');
            }
          } else {
            blankCount = 0;
            finalLines.push(processedLines[j]);
          }
        }
        return finalLines.join('\\n').trim();
      }

      function shareOrConsultProductWithImage(p, msgText, fallbackWaUrl) {
        var syncFile = getProductImageFileSync(p);

        if (syncFile && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
          var canShareFiles = true;
          if (typeof navigator.canShare === 'function') {
            try {
              canShareFiles = navigator.canShare({ files: [syncFile] });
            } catch (e) {
              canShareFiles = true;
            }
          }
          if (canShareFiles) {
            navigator.share({
              files: [syncFile],
              title: p.name || 'Producto',
              text: msgText
            }).catch(function(err) {
              if (err && err.name === 'AbortError') return;
              navigator.share({ files: [syncFile], text: msgText }).catch(function(err2) {
                if (err2 && err2.name === 'AbortError') return;
                openWhatsAppSmooth(fallbackWaUrl);
              });
            });
            return;
          }
        }

        var imgs = getProductImagesList(p);
        if (imgs.length > 0 && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
          getProductImageFileAsync(p).then(function(asyncFile) {
            if (asyncFile) {
              var canShareAsync = true;
              if (typeof navigator.canShare === 'function') {
                try {
                  canShareAsync = navigator.canShare({ files: [asyncFile] });
                } catch (e) {
                  canShareAsync = true;
                }
              }
              if (canShareAsync) {
                return navigator.share({
                  files: [asyncFile],
                  title: p.name || 'Producto',
                  text: msgText
                }).catch(function(err) {
                  if (err && err.name === 'AbortError') return;
                  return navigator.share({ files: [asyncFile], text: msgText });
                });
              }
            }
            openWhatsAppSmooth(fallbackWaUrl);
          }).catch(function(err) {
            if (err && err.name === 'AbortError') return;
            openWhatsAppSmooth(fallbackWaUrl);
          });
          return;
        }

        openWhatsAppSmooth(fallbackWaUrl);
      }

      window.shareCatalog = function() {
        var catalogUrl = getPublicCatalogUrl();
        var template = (project.messages && project.messages.shareCatalog) || '¡Hola! Te invito a explorar nuestro catálogo digital interactivo *{nombre_catalogo}*:\\n\\n🌐 *Ver Catálogo:* {url}';
        var lines = String(template).split('\\n');
        var out = [];
        for (var i = 0; i < lines.length; i++) {
          if (lines[i].indexOf('{url}') >= 0 && !catalogUrl) continue;
          var line = lines[i]
            .split('{nombre_catalogo}').join(project.name || '')
            .split('{url}').join(catalogUrl);
          if (line.indexOf('content://') >= 0 || line.indexOf('file://') >= 0) continue;
          out.push(line);
        }
        var msg = out.join('\\n').trim();
        openWhatsAppSmooth('https://wa.me/?text=' + encodeURIComponent(msg));
      };

      window.shareProductClick = function(id, e) {
        if (e) {
          e.stopPropagation();
          if (e.preventDefault) e.preventDefault();
        }
        var p = products.find(function(item) { return item.id === id; });
        if (!p) return;

        var rawTemplate = (project.messages && project.messages.shareProduct) || '';
        var isLegacy = !rawTemplate ||
          rawTemplate.indexOf('Te comparto {nombre}') >= 0;

        var template = isLegacy
          ? '¡Hola! Mira este producto de nuestro catálogo:\\n\\n📦 *Producto:* {nombre}\\n🏷️ *Categoría:* {categoria}\\n\\n🌐 *Catálogo:* {url}'
          : rawTemplate;

        var msg = buildProductTextMessage(template, p, false);
        var fallbackWaUrl = 'https://wa.me/?text=' + encodeURIComponent(msg);
        shareOrConsultProductWithImage(p, msg, fallbackWaUrl);
      };

      window.selectCat = function(c) {
        currentCategory = c;
        showOnlyFavorites = false;
        openedFromMenu = false;
        removeNavView('favorites');
        removeNavView('menu');
        if (c && c !== 'TODOS') {
          pushNavView('category');
        } else {
          removeNavView('category');
        }
        render();
      };

      window.resetAllCatalogFilters = function() {
        searchQuery = '';
        currentCategory = 'TODOS';
        showOnlyFavorites = false;
        openedFromMenu = false;
        currentSort = 'default';
        removeNavView('search');
        removeNavView('category');
        removeNavView('favorites');
        removeNavView('menu');
        removeNavView('sort');
        ensureHistoryGuard(6);
        var inp = document.getElementById('search-input');
        if (inp) inp.value = '';
        render();
      };

      window.favClick = function(id, e) {
        toggleFav(id, e);
      };

      window.closeProductDetailModal = function() {
        selectedProduct = null;
        var zoomEl = document.getElementById('standalone-image-zoom-modal');
        if (zoomEl) zoomEl.remove();
        var prodEl = document.getElementById('standalone-product-modal');
        if (prodEl) prodEl.remove();
        removeNavView('zoom');
        removeNavView('detail');
        ensureHistoryGuard(6);
        syncBodyScrollLock();
      };

      var preloadedImagesCache = {};
      function getProductImagesList(p) {
        if (!p) return [];
        if (p.images && Array.isArray(p.images) && p.images.length > 0) {
          var valid = p.images.filter(function(u) { return u && typeof u === 'string' && u.trim().length > 0; });
          if (valid.length > 0) return valid;
        }
        var single = p.image || p.imageUrl || p.imagen || '';
        if (single && typeof single === 'string' && single.trim().length > 0) {
          return [single.trim()];
        }
        return [];
      }

      function preloadProductImages(imgs) {
        if (!imgs || !Array.isArray(imgs)) return;
        imgs.forEach(function(src) {
          if (src && !preloadedImagesCache[src]) {
            var preloadImg = new Image();
            preloadImg.decoding = 'async';
            preloadImg.src = src;
            preloadedImagesCache[src] = preloadImg;
          }
        });
      }

      window.openProductDetail = function(id) {
        var p = products.find(function(item) { return item.id === id; });
        if (!p) return;
        var isDifferentProduct = !selectedProduct || selectedProduct.id !== p.id;
        selectedProduct = p;
        currentImgIndex = 0;
        window.currentImgIndex = 0;
        var pImgs = getProductImagesList(p);
        if (pImgs.length > 0) {
          preloadProductImages(pImgs);
        }
        pushNavView('detail');
        incrementViews(p.id);
        renderProductModal(!isDifferentProduct);
      };

      window.setModalImgIndex = function(idx) {
        var pImgs = getProductImagesList(selectedProduct);
        if (!selectedProduct || !pImgs.length) return;
        var total = pImgs.length;
        var normalizedIdx = ((idx % total) + total) % total;
        currentImgIndex = normalizedIdx;
        window.currentImgIndex = normalizedIdx;

        var modalEl = document.getElementById('standalone-product-modal');
        if (!modalEl) {
          renderProductModal();
          return;
        }

        // Update stacked slide images via opacity & visibility (smooth 200ms fade, no DOM removal or src swap)
        var slides = modalEl.querySelectorAll('.modal-product-slide-img');
        if (slides && slides.length > 0) {
          slides.forEach(function(slideEl) {
            var sIdx = Number(slideEl.getAttribute('data-slide-idx'));
            var isCur = sIdx === normalizedIdx;
            slideEl.style.opacity = isCur ? '1' : '0';
            slideEl.style.visibility = isCur ? 'visible' : 'hidden';
            slideEl.style.zIndex = isCur ? '2' : '1';
          });
        }

        // Update thumbnails active styling in-place
        var thumbs = modalEl.querySelectorAll('.modal-thumb-btn');
        if (thumbs && thumbs.length > 0) {
          thumbs.forEach(function(btn) {
            var tIdx = Number(btn.getAttribute('data-thumb-idx'));
            var isSel = tIdx === normalizedIdx;
            btn.className = 'modal-thumb-btn w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 transition-all p-1 bg-stone-50 dark:bg-stone-800/80 cursor-pointer flex items-center justify-center ' +
              (isSel
                ? 'border-2 border-amber-600 dark:border-amber-500 ring-2 ring-amber-600/30 dark:ring-amber-500/30 scale-102'
                : 'border border-stone-200 dark:border-stone-700 opacity-70 hover:opacity-100 hover:border-stone-400');
          });
        }
      };

      window.prevModalImg = function() {
        var pImgs = getProductImagesList(selectedProduct);
        if (!selectedProduct || !pImgs.length) return;
        var nextIdx = currentImgIndex === 0 ? pImgs.length - 1 : currentImgIndex - 1;
        window.setModalImgIndex(nextIdx);
      };

      window.nextModalImg = function() {
        var pImgs = getProductImagesList(selectedProduct);
        if (!selectedProduct || !pImgs.length) return;
        var nextIdx = currentImgIndex === pImgs.length - 1 ? 0 : currentImgIndex + 1;
        window.setModalImgIndex(nextIdx);
      };

      var arrowLeftSvg = '<svg class="w-5 h-5 sm:w-6 sm:h-6 text-stone-800 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>';
      var chevronLeftSvg = '<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 19l-7-7 7-7"/></svg>';
      var chevronRightSvg = '<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
      var chevronLeftSvgDark = '<svg class="w-4 h-4 sm:w-5 sm:h-5 text-stone-700 dark:text-stone-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 19l-7-7 7-7"/></svg>';
      var chevronRightSvgDark = '<svg class="w-4 h-4 sm:w-5 sm:h-5 text-stone-700 dark:text-stone-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
      var zoomInSvg = '<svg class="w-4 h-4 text-stone-800 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>';
      var zoomOutSvg = '<svg class="w-4 h-4 text-stone-800 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>';

      window.closeImageZoomModal = function() {
        var existing = document.getElementById('standalone-image-zoom-modal');
        if (existing) existing.remove();
        removeNavView('zoom');
        ensureHistoryGuard(6);
        syncBodyScrollLock();
      };

      window.openImageZoomModal = function(optIdx) {
        var existing = document.getElementById('standalone-image-zoom-modal');
        if (existing) existing.remove();
        if (!selectedProduct) return;

        pushNavView('zoom');

        var p = selectedProduct;
        var imgs = getProductImagesList(p);
        var curIdx = (typeof optIdx === 'number' && !isNaN(optIdx)) ? optIdx : (typeof currentImgIndex === 'number' ? currentImgIndex : (window.currentImgIndex || 0));
        if (curIdx < 0 || curIdx >= imgs.length) curIdx = 0;
        var zoomLevel = 1;

        // AJUSTE 2: Fondo del zoom adaptable al modo activo (claro u oscuro)
        var zoomOverlay = document.createElement('div');
        zoomOverlay.id = 'standalone-image-zoom-modal';
        zoomOverlay.className = 'modal-overscroll-contain overscroll-contain fixed inset-0 z-[99999] bg-stone-100/98 dark:bg-stone-950/98 backdrop-blur-md flex flex-col justify-between p-3 sm:p-5 animate-fadeIn text-stone-900 dark:text-stone-100';
        zoomOverlay.style.zIndex = '99999';
        zoomOverlay.style.position = 'fixed';
        zoomOverlay.style.top = '0';
        zoomOverlay.style.left = '0';
        zoomOverlay.style.right = '0';
        zoomOverlay.style.bottom = '0';
        zoomOverlay.style.width = '100vw';
        zoomOverlay.style.height = '100vh';
        zoomOverlay.style.overscrollBehavior = 'contain';
        zoomOverlay.onclick = function() { window.closeImageZoomModal(); };

        function refreshZoomDOM() {
          var activeSrc = imgs[curIdx] || '';
          var imgEl = zoomOverlay.querySelector('#zoom-active-img');
          if (imgEl) {
            imgEl.src = activeSrc;
            imgEl.style.transform = 'scale(' + zoomLevel + ')';
            imgEl.style.cursor = zoomLevel > 1 ? 'zoom-out' : 'zoom-in';
          }
          var textEl = zoomOverlay.querySelector('#zoom-scale-text');
          if (textEl) textEl.innerText = Math.round(zoomLevel * 100) + '%';

          var thumbs = zoomOverlay.querySelectorAll('.zoom-thumb-btn');
          thumbs.forEach(function(btn, i) {
            if (i === curIdx) {
              btn.className = 'zoom-thumb-btn w-12 h-12 rounded-lg overflow-hidden shrink-0 transition-all p-1 bg-stone-200/70 dark:bg-white/10 cursor-pointer border-2 border-amber-500 ring-2 ring-amber-500/40 scale-105';
            } else {
              btn.className = 'zoom-thumb-btn w-12 h-12 rounded-lg overflow-hidden shrink-0 transition-all p-1 bg-stone-100 dark:bg-white/5 cursor-pointer border border-stone-300 dark:border-white/20 opacity-70 hover:opacity-100';
            }
          });
        }

        var navArrowsHtml = imgs.length > 1 ? [
          '<button type="button" id="btn-zoom-prev" class="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-white/90 dark:bg-stone-900/90 hover:bg-white dark:hover:bg-stone-900 text-stone-800 dark:text-white rounded-full shadow-md border border-stone-200 dark:border-stone-700 transition-all cursor-pointer backdrop-blur-md z-10 flex items-center justify-center" aria-label="Anterior">' + chevronLeftSvgDark + '</button>',
          '<button type="button" id="btn-zoom-next" class="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-white/90 dark:bg-stone-900/90 hover:bg-white dark:hover:bg-stone-900 text-stone-800 dark:text-white rounded-full shadow-md border border-stone-200 dark:border-stone-700 transition-all cursor-pointer backdrop-blur-md z-10 flex items-center justify-center" aria-label="Siguiente">' + chevronRightSvgDark + '</button>'
        ].join('') : '';

        var thumbsHtml = '';
        if (imgs.length > 1) {
          var thumbBtns = imgs.map(function(im, i) {
            var isSel = i === curIdx;
            return '<button type="button" data-idx="' + i + '" class="zoom-thumb-btn w-12 h-12 rounded-lg overflow-hidden shrink-0 transition-all p-1 bg-stone-100 dark:bg-white/5 cursor-pointer ' +
              (isSel ? 'border-2 border-amber-500 ring-2 ring-amber-500/40 scale-105' : 'border border-stone-300 dark:border-white/20 opacity-70 hover:opacity-100') + '">' +
              '<img src="' + im + '" class="w-full h-full object-contain bg-transparent" />' +
            '</button>';
          });
          thumbsHtml = '<div class="pt-2 border-t border-stone-200 dark:border-white/10 flex items-center justify-center gap-2 overflow-x-auto pb-1" onclick="event.stopPropagation()">' + thumbBtns.join('') + '</div>';
        }

        zoomOverlay.innerHTML = [
          '<div class="flex items-center justify-between text-stone-900 dark:text-stone-100 pb-3 border-b border-stone-200 dark:border-white/10 px-1 sm:px-2" onclick="event.stopPropagation()">',
            '<div class="flex items-center gap-2">',
              '<button type="button" id="btn-close-zoom" class="w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-white shadow-md transition-all cursor-pointer shrink-0 border border-stone-300 dark:border-stone-600 hover:border-stone-400" title="Cerrar zoom" aria-label="Cerrar zoom">' +
                arrowLeftSvg +
              '</button>',
              '<span class="text-xs text-stone-600 dark:text-stone-300 font-medium hidden sm:inline truncate max-w-xs ml-1">' + escapeHtml(p.name) + '</span>',
            '</div>',
            '<div class="flex items-center gap-1.5 sm:gap-2">',
              '<button type="button" id="btn-zoom-out" class="p-1.5 sm:px-2.5 sm:py-1 bg-stone-200/80 hover:bg-stone-300 dark:bg-white/10 dark:hover:bg-white/20 text-stone-800 dark:text-white rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center justify-center" title="Reducir zoom">' + zoomOutSvg + '</button>',
              '<span id="zoom-scale-text" class="text-xs font-mono font-semibold px-1 min-w-12 text-center text-stone-800 dark:text-white">100%</span>',
              '<button type="button" id="btn-zoom-in" class="p-1.5 sm:px-2.5 sm:py-1 bg-stone-200/80 hover:bg-stone-300 dark:bg-white/10 dark:hover:bg-white/20 text-stone-800 dark:text-white rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center justify-center" title="Aumentar zoom">' + zoomInSvg + '</button>',
              '<button type="button" id="btn-zoom-reset" class="text-[11px] px-2 py-1 bg-stone-200/80 hover:bg-stone-300 dark:bg-white/10 dark:hover:bg-white/20 text-stone-700 dark:text-stone-300 rounded-lg transition-colors cursor-pointer">100%</button>',
            '</div>',
          '</div>',
          '<div id="zoom-img-container" style="overscroll-behavior: contain;" class="modal-overscroll-contain overscroll-contain flex-1 overflow-auto flex items-center justify-center p-2 sm:p-4 cursor-zoom-in relative select-none" onclick="event.stopPropagation()">',
            '<img id="zoom-active-img" src="' + (imgs[curIdx] || '') + '" alt="' + escapeHtml(p.name) + '" class="max-w-full max-h-[75vh] object-contain transition-transform duration-200 select-none drop-shadow-2xl cursor-zoom-in pointer-events-auto" style="transform: scale(1)" />',
            navArrowsHtml,
          '</div>',
          thumbsHtml
        ].join('');

        document.body.appendChild(zoomOverlay);
        syncBodyScrollLock();

        // Bind events
        var btnClose = zoomOverlay.querySelector('#btn-close-zoom');
        if (btnClose) {
          btnClose.onclick = function(e) {
            if (e) e.stopPropagation();
            window.closeImageZoomModal();
          };
        }

        var btnZoomIn = zoomOverlay.querySelector('#btn-zoom-in');
        if (btnZoomIn) btnZoomIn.onclick = function(e) {
          e.stopPropagation();
          zoomLevel = Math.min(3, +(zoomLevel + 0.5).toFixed(1));
          refreshZoomDOM();
        };

        var btnZoomOut = zoomOverlay.querySelector('#btn-zoom-out');
        if (btnZoomOut) btnZoomOut.onclick = function(e) {
          e.stopPropagation();
          zoomLevel = Math.max(1, +(zoomLevel - 0.5).toFixed(1));
          refreshZoomDOM();
        };

        var btnZoomReset = zoomOverlay.querySelector('#btn-zoom-reset');
        if (btnZoomReset) btnZoomReset.onclick = function(e) {
          e.stopPropagation();
          zoomLevel = 1;
          refreshZoomDOM();
        };

        var imgContainer = zoomOverlay.querySelector('#zoom-img-container');
        if (imgContainer) {
          imgContainer.onclick = function(e) {
            e.stopPropagation();
            zoomLevel = zoomLevel > 1 ? 1 : 2;
            refreshZoomDOM();
          };
        }

        var btnPrev = zoomOverlay.querySelector('#btn-zoom-prev');
        if (btnPrev) btnPrev.onclick = function(e) {
          e.stopPropagation();
          curIdx = curIdx === 0 ? imgs.length - 1 : curIdx - 1;
          window.setModalImgIndex(curIdx);
          refreshZoomDOM();
        };

        var btnNext = zoomOverlay.querySelector('#btn-zoom-next');
        if (btnNext) btnNext.onclick = function(e) {
          e.stopPropagation();
          curIdx = curIdx === imgs.length - 1 ? 0 : curIdx + 1;
          window.setModalImgIndex(curIdx);
          refreshZoomDOM();
        };

        var thumbBtnsEls = zoomOverlay.querySelectorAll('.zoom-thumb-btn');
        thumbBtnsEls.forEach(function(btn) {
          btn.onclick = function(e) {
            e.stopPropagation();
            var targetIdx = Number(btn.getAttribute('data-idx'));
            if (!isNaN(targetIdx)) {
              curIdx = targetIdx;
              window.setModalImgIndex(targetIdx);
              refreshZoomDOM();
            }
          };
        });
      };

      function renderProductModal(preserveScroll) {
        var existing = document.getElementById('standalone-product-modal');
        if (!selectedProduct) {
          if (existing) existing.remove();
          syncBodyScrollLock();
          return;
        }
        var existingBody = existing ? existing.querySelector('#standalone-modal-body') : null;
        var prevScrollTop = existingBody ? existingBody.scrollTop : 0;

        var p = selectedProduct;
        var resolvedImgs = getProductImagesList(p);
        var productImgs = resolvedImgs.length > 0 ? resolvedImgs : [''];
        preloadProductImages(productImgs);
        var views = getMaxProductViews(p.id);
        var isFav = favorites.indexOf(p.id) >= 0;

        // Top viewed calculation
        var maxViews = 0;
        products.forEach(function(item) {
          var v = getMaxProductViews(item.id);
          if (v > maxViews) maxViews = v;
        });
        var isTopViewed = maxViews > 0 && views === maxViews;

        // 1. Encabezado con botón circular oscuro a la izquierda con borde gris claro y flecha hacia la izquierda
        var catHeaderHtml = [
          '<button type="button" id="btn-close-product-detail" onclick="closeProductDetailModal()" class="w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-white shadow-md transition-all cursor-pointer shrink-0 border border-stone-300 dark:border-stone-600 hover:border-stone-400" title="Regresar / Cerrar" aria-label="Regresar o cerrar modal">' +
            arrowLeftSvg +
          '</button>',
          '<span class="text-xs font-bold text-stone-600 dark:text-stone-300 uppercase tracking-wider">Detalles del producto</span>',
          '<div class="w-10"></div>'
        ].join('');

        // 2. Imagen Principal (Capas apiladas con opacidad y visibilidad para transición fade suave de 200ms sin flash)
        var slidesHtml = productImgs.map(function(imgSrc, idx) {
          var isCurrent = idx === currentImgIndex;
          return '<img data-slide-idx="' + idx + '" src="' + imgSrc + '" alt="' + escapeHtml(p.name) + '" class="modal-product-slide-img w-full h-full object-contain bg-transparent group-hover:scale-103 pointer-events-none" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: contain; opacity: ' + (isCurrent ? '1' : '0') + '; visibility: ' + (isCurrent ? 'visible' : 'hidden') + '; z-index: ' + (isCurrent ? '2' : '1') + ';" />';
        }).join('');

        var navArrowsHtml = (resolvedImgs.length > 1) ? [
          '<button type="button" onclick="event.stopPropagation();prevModalImg()" class="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 bg-white/85 dark:bg-stone-900/85 backdrop-blur-sm rounded-full shadow-md text-stone-700 dark:text-stone-200 hover:bg-white dark:hover:bg-stone-900 transition-all cursor-pointer z-10 flex items-center justify-center" aria-label="Imagen anterior">' + chevronLeftSvgDark + '</button>',
          '<button type="button" onclick="event.stopPropagation();nextModalImg()" class="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 bg-white/85 dark:bg-stone-900/85 backdrop-blur-sm rounded-full shadow-md text-stone-700 dark:text-stone-200 hover:bg-white dark:hover:bg-stone-900 transition-all cursor-pointer z-10 flex items-center justify-center" aria-label="Imagen siguiente">' + chevronRightSvgDark + '</button>'
        ].join('') : '';

        // 3. Fila de miniaturas / Productos Similares (si hay más de una imagen)
        var thumbsRowHtml = '';
        if (resolvedImgs.length > 1) {
          var thumbsHtmlArr = resolvedImgs.map(function(img, idx) {
            var isSel = idx === currentImgIndex;
            return [
              '<button type="button" data-thumb-idx="' + idx + '" onclick="setModalImgIndex(' + idx + ')" class="modal-thumb-btn w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 transition-all p-1 bg-stone-50 dark:bg-stone-800/80 cursor-pointer flex items-center justify-center ' +
                (isSel ? 'border-2 border-amber-600 dark:border-amber-500 ring-2 ring-amber-600/30 dark:ring-amber-500/30 scale-102' : 'border border-stone-200 dark:border-stone-700 opacity-70 hover:opacity-100 hover:border-stone-400') + '">',
                '<img src="' + img + '" alt="Muestra ' + (idx + 1) + '" class="w-full h-full object-contain bg-transparent" />',
              '</button>'
            ].join('');
          });

          thumbsRowHtml = [
            '<div class="space-y-1.5">',
              '<div>',
                '<span class="text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">Productos Similares</span>',
              '</div>',
              '<div class="flex gap-2.5 overflow-x-auto pb-1.5 scrollbar-thin">',
                thumbsHtmlArr.join(''),
              '</div>',
            '</div>'
          ].join('');
        }

        // AJUSTE 3: Categoría con tono marrón oscuro/sobrio elegante y texto blanco
        var badgesHtmlArr = [];
        if (p.category && p.category.trim()) {
          badgesHtmlArr.push('<div><span class="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider bg-[#634832] dark:bg-[#7d5c41] text-white shadow-sm border border-[#4d3625]/20">' + escapeHtml(p.category) + '</span></div>');
        }
        if (p.tags && Array.isArray(p.tags)) {
          var tagBadges = [];
          p.tags.forEach(function(tag) {
            if (tag && tag.trim()) {
              var cleanTag = tag.trim().replace(/^#/, '');
              tagBadges.push('<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60">#' + escapeHtml(cleanTag) + '</span>');
            }
          });
          if (tagBadges.length > 0) {
            badgesHtmlArr.push('<div class="flex flex-wrap items-center gap-1.5">' + tagBadges.join('') + '</div>');
          }
        }
        var badgesHtml = badgesHtmlArr.length > 0 ? '<div class="space-y-2">' + badgesHtmlArr.join('') + '</div>' : '';

        // AJUSTE 1: Íconos sobrios y elegantes (Vistas NEUTRO o LLAMA NARANJA, Favoritos CONTORNO NEUTRO + RELLENO ROJO si está guardado, Compartir NEUTRO)
        var modalHeartSvg = '<svg id="modal-fav-heart-svg" class="fav-icon-heart ' + (isFav ? 'fav-is-active scale-110' : 'fav-is-empty') + ' w-4 h-4 text-stone-900 dark:text-white shrink-0 transition-transform" style="fill: ' + (isFav ? '#ef4444' : 'none') + ';" fill="' + (isFav ? '#ef4444' : 'none') + '" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path id="modal-fav-heart-path" fill="' + (isFav ? '#ef4444' : 'none') + '" style="fill: ' + (isFav ? '#ef4444' : 'none') + ';" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>';
        var modalShareSvg = '<svg class="icon-share-neutral w-4 h-4 text-stone-900 dark:text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>';

        var actionsBarHtml = [
          '<div class="flex items-center gap-2 sm:gap-3 py-2 border-y border-stone-100 dark:border-stone-800">',
            (isTopViewed
              ? '<div class="flex-none flex items-center justify-center gap-1 sm:gap-1.5 h-10 px-2.5 sm:px-3 rounded-xl text-xs font-bold border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800/80 text-stone-700 dark:text-stone-300 whitespace-nowrap">' + flameSvgDetail + ' <span>' + views + ' ' + (views === 1 ? 'vista' : 'vistas') + '</span></div>'
              : '<div class="flex-none flex items-center justify-center gap-1 sm:gap-1.5 h-10 px-2.5 sm:px-3 rounded-xl text-xs font-semibold border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800/80 text-stone-700 dark:text-stone-300 whitespace-nowrap">' + eyeSvgDetail + ' <span>' + views + ' ' + (views === 1 ? 'vista' : 'vistas') + '</span></div>'),
            '<button type="button" id="btn-modal-favorite" onclick="favClick(\\'' + p.id + '\\', event)" class="flex-1 min-w-0 flex items-center justify-center gap-1 sm:gap-1.5 h-10 px-2 sm:px-3 rounded-xl text-xs font-semibold border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800/80 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 transition-all cursor-pointer">',
              modalHeartSvg + ' <span id="modal-fav-btn-label" class="truncate">' + (isFav ? 'Guardado' : 'Guardar') + '</span>',
            '</button>',
            '<button type="button" onclick="shareProductClick(\\'' + p.id + '\\', event)" class="flex-1 min-w-0 flex items-center justify-center gap-1 sm:gap-1.5 h-10 px-2 sm:px-3 rounded-xl text-xs font-semibold bg-stone-50 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 transition-all cursor-pointer whitespace-nowrap" title="Compartir producto">',
              modalShareSvg + ' <span class="whitespace-nowrap">Compartir</span>',
            '</button>',
          '</div>'
        ].join('');

        var descHtml = (p.description && p.description.trim())
          ? '<p class="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed whitespace-pre-line">' + escapeHtml(p.description) + '</p>'
          : '';

        // AJUSTE 5: Medidas (📐), Materiales (🪵) y Pedido Mínimo (📦) en UNA SOLA LÍNEA HORIZONTAL
        var specItems = [];
        if (p.dimensions && p.dimensions.trim()) {
          specItems.push([
            '<span class="inline-flex items-center gap-1.5">',
              '<span class="text-base select-none">📐</span>',
              '<span class="text-stone-600 dark:text-stone-300 font-medium">Medidas:</span>',
              '<span class="font-semibold text-stone-900 dark:text-stone-100">' + escapeHtml(p.dimensions) + '</span>',
            '</span>'
          ].join(''));
        }
        if (p.dimensions && p.dimensions.trim() && p.material && p.material.trim()) {
          specItems.push('<span class="text-stone-300 dark:text-stone-600 hidden sm:inline select-none">|</span>');
        }
        if (p.material && p.material.trim()) {
          specItems.push([
            '<span class="inline-flex items-center gap-1.5">',
              '<span class="text-base select-none">🪵</span>',
              '<span class="text-stone-600 dark:text-stone-300 font-medium">Materiales:</span>',
              '<span class="font-semibold text-stone-900 dark:text-stone-100">' + escapeHtml(p.material) + '</span>',
            '</span>'
          ].join(''));
        }
        if ((p.dimensions || p.material) && p.moq && Number(p.moq) > 0) {
          specItems.push('<span class="text-stone-300 dark:text-stone-600 hidden sm:inline select-none">|</span>');
        }
        if (p.moq && Number(p.moq) > 0) {
          specItems.push([
            '<span class="inline-flex items-center gap-1.5">',
              '<span class="text-base select-none">📦</span>',
              '<span class="text-stone-600 dark:text-stone-300 font-medium">Pedido Mínimo:</span>',
              '<span class="font-semibold text-stone-900 dark:text-stone-100">' + p.moq + ' unidades</span>',
            '</span>'
          ].join(''));
        }
        var specsBoxHtml = specItems.length > 0
          ? '<div class="p-3 sm:p-3.5 bg-stone-50 dark:bg-stone-800/50 rounded-xl border border-stone-200/80 dark:border-stone-700/80 text-xs sm:text-sm text-stone-700 dark:text-stone-300"><div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">' + specItems.join('') + '</div></div>'
          : '';

        // SECCIÓN DE ENLACES DE AFILIADOS POR PRODUCTO (Solo si el producto tiene al menos un enlace válido)
        var validAffiliateLinks = [];
        if (p.affiliateLinks && Array.isArray(p.affiliateLinks)) {
          p.affiliateLinks.forEach(function(item) {
            if (item && typeof item.url === 'string') {
              var u = item.url.trim();
              if (u.toLowerCase().indexOf('http://') === 0 || u.toLowerCase().indexOf('https://') === 0) {
                var ico = (item.icon && typeof item.icon === 'string') ? item.icon.trim() : '';
                validAffiliateLinks.push({ url: u, icon: ico });
              }
            }
          });
        }

        var affiliateSectionHtml = '';
        if (validAffiliateLinks.length > 0) {
          var affButtonsHtml = validAffiliateLinks.map(function(affItem) {
            var iconHtml = affItem.icon
              ? '<img src="' + escapeHtml(affItem.icon) + '" alt="" class="w-5 h-5 object-contain shrink-0" />'
              : '';
            return [
              '<a href="' + escapeHtml(affItem.url) + '" target="_blank" rel="noopener noreferrer" class="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-100 border border-stone-200 dark:border-stone-700 rounded-xl text-xs sm:text-sm font-semibold shadow-2xs transition-all cursor-pointer">',
                iconHtml,
                '<span>Ver diseño disponible</span>',
              '</a>'
            ].join('');
          }).join('');

          affiliateSectionHtml = [
            '<div class="p-4 sm:p-5 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200/80 dark:border-stone-700/80 space-y-3 text-center">',
              '<div>',
                '<h3 class="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100 leading-snug text-center">¿Te gusta este diseño?</h3>',
                '<p class="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-0.5 text-center">Puedes conseguirlo aquí</p>',
              '</div>',
              '<div class="space-y-2">',
                affButtonsHtml,
              '</div>',
              '<p class="text-[11px] text-stone-400 dark:text-stone-400 leading-snug text-center pt-0.5">Enlaces de afiliado</p>',
            '</div>'
          ].join('');
        }

        // 5. Productos Relacionados calculados por fórmula ponderada:
        // Puntuación = (0.7 * coincidencia_categoría) + (0.3 * coincidencia_etiquetas)
        // Desempate por popularidad (más vistas primero)
        var normCatA = (p.category || '').trim().toLowerCase();
        var tagsA = (p.tags && Array.isArray(p.tags)) ? p.tags.map(function(t) {
          return String(t).trim().toLowerCase().replace(/^#+/, '');
        }).filter(Boolean) : [];

        var scoredCandidates = products.filter(function(cand) {
          return cand.id !== p.id;
        }).map(function(cand) {
          var normCatB = (cand.category || '').trim().toLowerCase();
          var categoryMatch = (normCatA && normCatB && normCatA === normCatB) ? 1 : 0;

          var tagsB = (cand.tags && Array.isArray(cand.tags)) ? cand.tags.map(function(t) {
            return String(t).trim().toLowerCase().replace(/^#+/, '');
          }).filter(Boolean) : [];

          var tagMatch = 0;
          if (tagsA.length > 0) {
            var commonCount = tagsA.filter(function(t) {
              return tagsB.indexOf(t) >= 0;
            }).length;
            tagMatch = commonCount / tagsA.length;
          }

          var score = 0.7 * categoryMatch + 0.3 * tagMatch;
          var candViews = getMaxProductViews(cand.id);

          return {
            product: cand,
            score: score,
            views: candViews
          };
        }).filter(function(item) {
          return item.score > 0;
        });

        scoredCandidates.sort(function(a, b) {
          if (Math.abs(b.score - a.score) > 0.0001) {
            return b.score - a.score;
          }
          return b.views - a.views;
        });

        var related = scoredCandidates.slice(0, 3).map(function(item) {
          return item.product;
        });

        // AJUSTE 6: sin el enunciado de '3 sugerencias'
        var relatedHtml = '';
        if (related.length > 0) {
          var relCardsHtml = related.map(function(rel) {
            var relImg = (rel.images && rel.images[0]) || '';
            return [
              '<div onclick="openProductDetail(\\'' + rel.id + '\\')" class="group/rel flex flex-col bg-stone-50 dark:bg-stone-800/50 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl p-2 border border-stone-200/80 dark:border-stone-700/80 transition-all cursor-pointer hover:shadow-sm">',
                '<div class="w-full aspect-square bg-transparent rounded-lg overflow-hidden mb-1.5 flex items-center justify-center p-1">',
                  '<img src="' + relImg + '" alt="' + escapeHtml(rel.name) + '" class="w-full h-full object-contain group-hover/rel:scale-105 transition-transform" />',
                '</div>',
                '<p class="text-xs font-semibold text-stone-800 dark:text-stone-200 line-clamp-1 mb-0.5">' + escapeHtml(rel.name) + '</p>',
                '<p class="text-[11px] font-bold text-amber-700 dark:text-amber-400">$' + rel.price + ' <span class="text-[9px] font-medium text-stone-600 dark:text-stone-300">' + (rel.currency || 'USD') + '</span></p>',
              '</div>'
            ].join('');
          }).join('');

          relatedHtml = [
            '<div class="pt-4 border-t border-stone-200 dark:border-stone-800">',
              '<h3 class="text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-3">Productos relacionados</h3>',
              '<div class="grid grid-cols-3 gap-2.5 sm:gap-3">',
                relCardsHtml,
              '</div>',
            '</div>'
          ].join('');
        }

        var isNewModal = !existing;
        var div = existing || document.createElement('div');
        div.id = 'standalone-product-modal';
        div.className = 'modal-overscroll-contain overscroll-contain fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm' + (isNewModal ? ' animate-fadeIn' : '');
        div.style.overscrollBehavior = 'contain';
        div.onclick = function() { window.closeProductDetailModal(); };

        div.innerHTML = [
          '<div style="overscroll-behavior: contain;" class="modal-overscroll-contain overscroll-contain bg-white dark:bg-stone-900 rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[92vh] border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-stone-100' + (isNewModal ? ' animate-scaleUp' : '') + '" onclick="event.stopPropagation()">',
            '<!-- 1. ENCABEZADO: Botón cerrar arriba a la izquierda con flecha circular oscura -->',
            '<div class="flex items-center justify-between px-5 py-3 border-b border-stone-100 dark:border-stone-800">',
              catHeaderHtml,
            '</div>',

            '<!-- Scrollable body -->',
            '<div id="standalone-modal-body" style="overscroll-behavior: contain;" class="modal-overscroll-contain overscroll-contain p-4 sm:p-6 overflow-y-auto space-y-5">',
              '<!-- 2. IMAGEN PRINCIPAL DEL PRODUCTO (Fondo sólido adaptable al modo claro/oscuro y transición fade de 200ms) -->',
              '<div class="space-y-3">',
                '<div id="modal-main-image-zoom-trigger" onclick="openImageZoomModal(currentImgIndex)" style="position: relative; width: 100%; aspect-ratio: 16 / 10; min-height: 220px;" class="aspect-modal-img relative w-full aspect-16/10 bg-[#fafaf9] dark:bg-[#1c1917] rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 cursor-zoom-in group flex items-center justify-center select-none" title="Hacer clic para ampliar imagen">',
                  slidesHtml,
                  navArrowsHtml,
                '</div>',
                thumbsRowHtml,
              '</div>',

              '<!-- 4. INFORMACIÓN DEL PRODUCTO -->',
              '<div class="space-y-4">',
                '<!-- AJUSTE 1: 1. Nombre del producto PRIMERO y CENTRADO -->',
                '<h2 class="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-stone-50 leading-tight text-center">' + escapeHtml(p.name) + '</h2>',

                '<!-- AJUSTE 2: 2. Categoría y 3. Etiquetas -->',
                badgesHtml,

                actionsBarHtml,

                descHtml,
                specsBoxHtml,

                '<!-- Precio FOB destacado -->',
                '<div class="p-4 rounded-2xl bg-amber-500/10 dark:bg-amber-400/10 border border-amber-500/20 dark:border-amber-400/20 flex items-center justify-between">',
                  '<div>',
                    '<span class="text-xs uppercase font-extrabold tracking-wider text-amber-800 dark:text-amber-400 block">Precio FOB</span>',
                    '<div class="text-2xl sm:text-3xl font-black text-stone-900 dark:text-stone-50">$' + p.price + ' <span class="text-sm font-semibold text-stone-600 dark:text-stone-300">' + (p.currency || 'USD') + '</span></div>',
                  '</div>',
                '</div>',

                '<!-- Botón Consultar por WhatsApp -->',
                '<div>',
                  '<button type="button" id="btn-whatsapp-consult" onclick="whatsappProductConsult(\\'' + p.id + '\\', event)" class="w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl text-base font-bold shadow-lg shadow-emerald-600/25 transition-all cursor-pointer">',
                    '<span>💬 Consultar por WhatsApp</span>',
                  '</button>',
                '</div>',

                '<!-- SECCIÓN DE ENLACES DE AFILIADOS -->',
                affiliateSectionHtml,

                '<!-- 5. PRODUCTOS RELACIONADOS -->',
                relatedHtml,
              '</div>',
            '</div>',
          '</div>'
        ].join('');

        if (isNewModal) {
          document.body.appendChild(div);
        }
        var newBody = div.querySelector('#standalone-modal-body');
        if (newBody) {
          if (preserveScroll && prevScrollTop > 0) {
            newBody.scrollTop = prevScrollTop;
          } else {
            newBody.scrollTop = 0;
            requestAnimationFrame(function() {
              if (newBody) newBody.scrollTop = 0;
            });
            setTimeout(function() {
              if (newBody) newBody.scrollTop = 0;
            }, 30);
          }
        }
        syncBodyScrollLock();

        // Bind direct click to zoom image
        var mainImgTrigger = div.querySelector('#modal-main-image-zoom-trigger');
        if (mainImgTrigger) {
          mainImgTrigger.onclick = function(e) {
            e.stopPropagation();
            window.openImageZoomModal(currentImgIndex);
          };
        }
      }
      window.renderProductModal = renderProductModal;

      window.whatsappProductConsult = function(id, e) {
        if (e) {
          e.stopPropagation();
          if (e.preventDefault) e.preventDefault();
        }
        var p = products.find(function(item) { return item.id === id; });
        if (!p) return;
        var rawTemplate = (project.messages && project.messages.consultProduct) || '';
        var defaultConsultTemplate = 'Hola, estoy interesado en consultar sobre el siguiente producto de su catálogo:\\n\\n*Producto:* {nombre}\\n*Categoría:* {categoria}\\n{precio}\\n\\n🌐 *Catálogo:* {url}\\n\\n¿Podría brindarme más detalles?';
        var template = rawTemplate || defaultConsultTemplate;
        var msg = buildProductTextMessage(template, p, true);
        var phone = project.contact && project.contact.phone ? project.contact.phone.replace(/[^0-9]/g, '') : '';
        var fallbackWaUrl = phone ? 'https://wa.me/' + phone + '?text=' + encodeURIComponent(msg) : 'https://wa.me/?text=' + encodeURIComponent(msg);
        shareOrConsultProductWithImage(p, msg, fallbackWaUrl);
      };

      function escapeHtml(str) {
        if (!str) return '';
        return String(str)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#039;');
      }

      // Initial Render & Immediate Parallel Views Sync
      try {
        products.forEach(function(p) {
          recordMaxProductViews(p.id, p.views || p.viewsCount || 0);
        });
      } catch(e) {}
      render();
      try {
        products.forEach(function(p) {
          var list = getProductImagesList(p);
          if (list.length > 0) {
            preloadProductImages([list[0]]);
          }
        });
      } catch(e) {}
      try {
        if (window.location.hash && window.location.hash.indexOf('#producto=') === 0) {
          var hashProdId = decodeURIComponent(window.location.hash.replace('#producto=', ''));
          if (hashProdId) {
            window.openProductDetail(hashProdId);
          }
        }
      } catch(e) {}
      try {
        fetchAllProductViewsParallel();
        setInterval(fetchAllProductViewsParallel, 12000);
      } catch(e) {}

      // Scroll to top button visibility handler
      function handleScrollTopButton() {
        var btn = document.getElementById('btn-scroll-to-top');
        if (!btn || !btn.classList) return;
        if (window.scrollY > 300) {
          btn.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
          btn.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto');
        } else {
          btn.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
          btn.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
        }
      }
      window.addEventListener('scroll', handleScrollTopButton, { passive: true });
      handleScrollTopButton();

      // Keyboard Esc handler to close zoom, product modal or sub-views hierarchically
      window.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' || e.keyCode === 27) {
          if (typeof window.handleAndroidBackButton === 'function') {
            window.handleAndroidBackButton();
          }
        }
      });

      // Asegurar listener del botón físico y estado de guardia al final del script principal
      try {
        setupBackListener();
      } catch(e) {}
    })();
  <\/script>
</body>
</html>`}function Xy(e){return e?e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function Im(e,t,a="text/html;charset=utf-8"){try{const o=new Blob([t],{type:a}),n=URL.createObjectURL(o),r=document.createElement("a");r.href=n,r.download=e,document.body.appendChild(r),r.click(),setTimeout(()=>{document.body.removeChild(r),URL.revokeObjectURL(n)},200)}catch(o){console.error("Error downloading file:",o)}}function Jy({project:e,customBlocks:t,onOpenImport:a,onImportText:o,isOpen:n,onToggle:r}){var P,O;const[s,i]=j.useState(!0),c=n!==void 0?!n:s,d=j.useRef(null),[g,b]=j.useState(!1),[m,f]=j.useState(!1),[x,y]=j.useState(!1),[M,h]=j.useState(null),[p,v]=j.useState(null),w=j.useRef(null);j.useEffect(()=>{c||St(d.current,30)},[c]);const S=()=>{r?r():i(!s)},R=()=>{const X=Fy(e,t),Z=Wc(e.name);Im(`index-${Z}.html`,X,"text/html;charset=utf-8"),b(!0),setTimeout(()=>b(!1),3e3)},z=()=>{const X=_1(e,t),Z=Wc(e.name);Im(`backup-${Z}.json`,X,"application/json;charset=utf-8"),f(!0),setTimeout(()=>f(!1),3e3)},B=()=>{h(null),w.current&&(w.current.value="",w.current.click())},H=X=>{var T;const Z=(T=X.target.files)==null?void 0:T[0];if(!Z)return;h(null);const ee=new FileReader;ee.onload=G=>{var C;const U=(C=G.target)==null?void 0:C.result;try{const _=B1(U||"");v({fileName:Z.name,extractedJson:_.extractedJson,project:_.project,customBlocks:_.customBlocks})}catch(_){h(_.message||"El archivo HTML no contiene datos válidos del catálogo")}},ee.onerror=()=>{h("El archivo HTML no contiene datos válidos del catálogo")},ee.readAsText(Z,"UTF-8"),X.target.value=""},V=()=>{!p||!o||(o(p.extractedJson),v(null),h(null),y(!0),setTimeout(()=>y(!1),3500))};return l.jsxs("div",{ref:d,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:S,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-amber-50 border border-amber-200/60 rounded-xl text-amber-700 group-hover:bg-amber-100 transition-colors shrink-0",children:l.jsx(Bm,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Exportación"}),l.jsx("span",{className:"px-2 py-0.5 bg-amber-50 border border-amber-200/60 text-amber-800 rounded-full text-xs font-semibold",children:"HTML Autónomo"})]}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Descarga del catálogo web autónomo y copias de seguridad"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:c?l.jsx(Yt,{className:"w-5 h-5"}):l.jsx(Pt,{className:"w-5 h-5"})})]}),!c&&l.jsxs("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-4 animate-fadeIn",children:[l.jsxs("div",{className:"p-4 bg-stone-50/80 rounded-xl border border-stone-200/70",children:[l.jsx("h4",{className:"text-xs font-bold text-stone-800 uppercase tracking-wider mb-1",children:"Catálogo Web Independiente"}),l.jsx("p",{className:"text-xs text-stone-600 leading-relaxed",children:"Genera un archivo .html único, ligero y 100% autónomo con todos tus productos, imágenes y el contador de vistas sincronizado en tiempo real vía API. No requiere servidores ni bases de datos."})]}),l.jsxs("div",{className:"flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1",children:[l.jsxs("button",{type:"button",id:"btn-export-html",onClick:R,className:"flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer transform active:scale-98",children:[g?l.jsx(wo,{className:"w-4 h-4 text-white"}):l.jsx(Bm,{className:"w-4 h-4"}),l.jsx("span",{children:g?"¡Catálogo Exportado!":"Exportar Catálogo HTML"})]}),l.jsxs("button",{type:"button",id:"btn-export-json",onClick:z,className:"flex items-center justify-center gap-2 px-4 py-3 bg-stone-100 hover:bg-stone-200 border border-stone-200 text-stone-800 rounded-xl text-xs font-bold transition-colors cursor-pointer",children:[m?l.jsx(wo,{className:"w-4 h-4 text-emerald-600"}):l.jsx(_g,{className:"w-4 h-4 text-stone-600"}),l.jsx("span",{children:m?"¡JSON Guardado!":"Copia de Seguridad JSON"})]}),a&&l.jsxs("button",{type:"button",id:"btn-restore-json",onClick:a,className:"flex items-center justify-center gap-2 px-4 py-3 bg-stone-100 hover:bg-stone-200 border border-stone-200 text-stone-700 rounded-xl text-xs font-bold transition-colors cursor-pointer",title:"Restaurar copia de seguridad JSON",children:[l.jsx(xs,{className:"w-4 h-4 text-stone-600"}),l.jsx("span",{children:"Restaurar Copia JSON"})]}),l.jsxs("button",{type:"button",id:"btn-import-html",onClick:B,className:"flex items-center justify-center gap-2 px-4 py-3 bg-stone-100 hover:bg-stone-200 border border-stone-200 text-stone-700 rounded-xl text-xs font-bold transition-colors cursor-pointer",title:"Importar catálogo desde un archivo HTML exportado previamente",children:[x?l.jsx(wo,{className:"w-4 h-4 text-emerald-600"}):l.jsx(Rm,{className:"w-4 h-4 text-stone-600"}),l.jsx("span",{children:x?"¡HTML Restaurado!":"Importar HTML"})]}),l.jsx("input",{ref:w,type:"file",id:"input-import-html-file",accept:".html,.htm,text/html",onChange:H,className:"hidden"})]}),M&&l.jsxs("div",{id:"html-import-error-banner",className:"p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-center justify-between gap-2 text-xs text-red-700 animate-fadeIn",children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx(Sg,{className:"w-4 h-4 shrink-0 text-red-600"}),l.jsx("span",{className:"font-semibold",children:M})]}),l.jsx("button",{type:"button",onClick:()=>h(null),className:"p-1 text-red-500 hover:text-red-700 rounded-lg cursor-pointer",children:l.jsx(st,{className:"w-4 h-4"})})]}),x&&l.jsxs("div",{id:"html-import-success-banner",className:"p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-xs text-emerald-800 font-semibold animate-fadeIn",children:[l.jsx(wo,{className:"w-4 h-4 shrink-0 text-emerald-600"}),l.jsx("span",{children:"¡Catálogo restaurado correctamente desde el archivo HTML! Todos los productos, categorías, etiquetas, promociones y ajustes se han cargado."})]})]}),p&&l.jsx("div",{id:"modal-confirm-html-restore",className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn",children:l.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-stone-200 flex flex-col space-y-4",children:[l.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-stone-100",children:[l.jsxs("div",{className:"flex items-center gap-2.5",children:[l.jsx("div",{className:"p-2 bg-amber-50 border border-amber-200/70 rounded-xl text-amber-700",children:l.jsx(Rm,{className:"w-5 h-5"})}),l.jsx("h3",{className:"text-base font-bold text-stone-900",children:"Confirmar restauración desde HTML"})]}),l.jsx("button",{type:"button",onClick:()=>v(null),className:"p-1 rounded-lg text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors cursor-pointer",children:l.jsx(st,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"space-y-3 text-xs text-stone-600 leading-relaxed",children:[l.jsxs("p",{children:["¿Estás seguro de que deseas restaurar el catálogo desde el archivo"," ",l.jsx("strong",{className:"text-stone-900",children:p.fileName}),"?"]}),l.jsxs("div",{className:"p-3.5 bg-stone-50 rounded-xl border border-stone-200/80 space-y-1.5",children:[l.jsxs("div",{className:"flex justify-between",children:[l.jsx("span",{className:"text-stone-500",children:"Nombre del catálogo:"}),l.jsx("span",{className:"font-bold text-stone-900",children:p.project.name||"Sin nombre"})]}),l.jsxs("div",{className:"flex justify-between",children:[l.jsx("span",{className:"text-stone-500",children:"Productos incluidos:"}),l.jsx("span",{className:"font-bold text-stone-900",children:((P=p.project.products)==null?void 0:P.length)||0})]}),l.jsxs("div",{className:"flex justify-between",children:[l.jsx("span",{className:"text-stone-500",children:"Categorías:"}),l.jsx("span",{className:"font-bold text-stone-900",children:Math.max(0,(p.project.categories||[]).filter(X=>X!=="TODOS").length)})]}),l.jsxs("div",{className:"flex justify-between",children:[l.jsx("span",{className:"text-stone-500",children:"Promociones / Bloques:"}),l.jsx("span",{className:"font-bold text-stone-900",children:((O=p.customBlocks)==null?void 0:O.length)||0})]})]}),l.jsx("p",{className:"text-[11px] text-amber-800 bg-amber-50/90 border border-amber-200/70 rounded-xl p-2.5",children:"Al confirmar, los datos actuales del gestor se reemplazarán por los datos extraídos del archivo HTML."})]}),l.jsxs("div",{className:"flex justify-end gap-2 pt-3 border-t border-stone-100",children:[l.jsx("button",{type:"button",id:"btn-cancel-html-restore",onClick:()=>v(null),className:"px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer",children:"Cancelar"}),l.jsx("button",{type:"button",id:"btn-confirm-html-restore",onClick:V,className:"px-4 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-xl shadow-sm transition-colors cursor-pointer",children:"Confirmar y Restaurar"})]})]})})]})}function Py({isOpen:e,onClose:t,onImportText:a}){const[o,n]=j.useState(""),[r,s]=j.useState(null);if(!e)return null;const i=d=>{var m;const g=(m=d.target.files)==null?void 0:m[0];if(!g)return;s(null);const b=new FileReader;b.onload=f=>{var y;const x=(y=f.target)==null?void 0:y.result;x&&n(x)},b.onerror=()=>s("Error al leer el archivo seleccionado."),b.readAsText(g)},c=()=>{if(!o.trim()){s("Por favor pega el contenido JSON o sube un archivo.");return}try{lu(o),a(o),n(""),s(null),t()}catch(d){s(d.message||"El texto no es un respaldo JSON válido. Revisa el formato e inténtalo nuevamente.")}};return l.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn",children:l.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 border border-stone-100 flex flex-col max-h-[90vh]",children:[l.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-stone-100",children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx(_g,{className:"w-5 h-5 text-amber-600"}),l.jsx("h3",{className:"text-lg font-bold text-stone-900",children:"Restaurar Catálogo desde JSON"})]}),l.jsx("button",{onClick:t,className:"p-1 rounded-lg text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors",children:l.jsx(st,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"mt-4 space-y-4 flex-1 overflow-y-auto",children:[l.jsx("p",{className:"text-xs text-stone-500 leading-relaxed",children:"Carga tu archivo de respaldo JSON (100% offline) para recuperar automáticamente la información de empresa, mensajes de WhatsApp, datos del catálogo, menú de opciones, productos con sus imágenes, categorías, etiquetas, promociones y diseño."}),l.jsx("div",{children:l.jsxs("label",{className:"flex flex-col items-center justify-center border-2 border-dashed border-stone-300 hover:border-amber-500 rounded-xl p-4 cursor-pointer transition-colors bg-stone-50/50 hover:bg-amber-50/20",children:[l.jsx(xs,{className:"w-6 h-6 text-stone-400 mb-1"}),l.jsx("span",{className:"text-xs font-semibold text-stone-700",children:"Seleccionar archivo .json"}),l.jsx("span",{className:"text-[11px] text-stone-400",children:"o arrástralo aquí"}),l.jsx("input",{type:"file",accept:".json,.html",onChange:i,className:"hidden"})]})}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-medium text-stone-700 mb-1",children:"O pega el texto JSON directamente:"}),l.jsx("textarea",{rows:6,value:o,onChange:d=>{n(d.target.value),s(null)},placeholder:'{"version": "26.0", "project": { ... }}',className:"w-full text-xs font-mono p-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"})]}),r&&l.jsxs("div",{className:"p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2 text-xs text-red-600",children:[l.jsx(Sg,{className:"w-4 h-4 shrink-0 mt-0.5"}),l.jsx("span",{children:r})]})]}),l.jsxs("div",{className:"flex justify-end gap-2 pt-4 border-t border-stone-100 mt-4",children:[l.jsx("button",{type:"button",onClick:t,className:"px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-100 rounded-xl transition-colors",children:"Cancelar"}),l.jsx("button",{type:"button",onClick:c,className:"px-4 py-2 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-xl shadow-sm transition-colors cursor-pointer",children:"Restaurar Catálogo"})]})]})})}function xl(e){var g,b,m,f,x;const t=new Map(Nt.map(y=>[y.id,y])),a=e.menuOptions&&e.menuOptions.length>0?e.menuOptions.map(y=>{const M=t.get(y.id);return{...M,...y,label:y.label!==void 0?y.label:(M==null?void 0:M.label)||"",iconName:y.iconName||(M==null?void 0:M.iconName)||"Info",visible:y.visible!==void 0?y.visible:(M==null?void 0:M.visible)??!0,color:y.color||(M==null?void 0:M.color)||(y.id==="favorites"||y.id==="share"?"neutral":void 0),steps:y.steps&&y.steps.length>0?y.steps:M==null?void 0:M.steps}}):Nt,o=a.find(y=>y.id==="whatsapp"),n=((g=e.messages)==null?void 0:g.contactWhatsapp)!==void 0?e.messages.contactWhatsapp:(o==null?void 0:o.content)!==void 0?o.content:De.contactWhatsapp||"Hola, me interesa ver más detalles de tu catálogo.",r=a.map(y=>y.id==="whatsapp"?{...y,content:n}:y),s=(b=e.messages)==null?void 0:b.shareProduct,i=s===void 0||s.includes("Te comparto *{nombre}* ({precio}) del catálogo *{nombre_catalogo}*"),c={shareCatalog:((m=e.messages)==null?void 0:m.shareCatalog)!==void 0?e.messages.shareCatalog:De.shareCatalog,shareProduct:i?De.shareProduct:s,consultProduct:((f=e.messages)==null?void 0:f.consultProduct)!==void 0?e.messages.consultProduct:De.consultProduct,contactWhatsapp:n},d=((x=e.design)==null?void 0:x.subtitle)!==void 0?e.design.subtitle:e.subtitle!==void 0?e.subtitle:"";return{...e,name:e.name||"Deja tu Huella",subtitle:d,products:Array.isArray(e.products)?e.products:[],categories:Array.isArray(e.categories)&&e.categories.length>0?e.categories:["TODOS"],tags:Array.isArray(e.tags)?e.tags:[],customBlocks:Array.isArray(e.customBlocks)?e.customBlocks:[],design:{...Za[0].design,...e.design,subtitle:d},contact:{...Za[0].contact,...e.contact},menuOptions:r,messages:c}}function Ky(){var T,G,U;const[e,t]=j.useState(Za),[a,o]=j.useState(Za[0].id),[n,r]=j.useState("preview"),[s,i]=j.useState(null),[c,d]=j.useState(!1),[g,b]=j.useState(!1),m=C=>{i(_=>_===C?null:C)};j.useEffect(()=>{async function C(){try{const _=await T1(),Y=await O1();if(_&&_.length>0){const F=_.map(xl);Y&&Y.length>0&&(!F[0].customBlocks||F[0].customBlocks.length===0)&&(F[0].customBlocks=Y),t(F),o(F[0].id)}else{const F=Za.map(xl);Y&&Y.length>0&&(F[0].customBlocks=Y),t(F),o(F[0].id)}}catch(_){console.warn("Init error:",_)}finally{b(!0)}}C()},[]),j.useEffect(()=>{g&&D1(e)},[e,g]),j.useEffect(()=>{!g||!a||z1(a)},[a,g]);const f=e.find(C=>C.id===a)||e[0]||Za[0],x=f.customBlocks||[],y=C=>{t(_=>_.map(Y=>Y.id===f.id?C(Y):Y))},M=C=>{y(_=>({..._,customBlocks:typeof C=="function"?C(_.customBlocks||[]):C}))},h=C=>{o(C)},p=C=>{var L,J,Ie,He;const _=e.length+1,Y=(C==null?void 0:C.trim())||`Catálogo ${_}`,F=`proj-${Date.now()}`,ue=xl({id:F,name:Y,subtitle:"Catálogo de exhibición",description:"",createdAt:Date.now(),products:[],categories:["TODOS"],tags:[],contact:{name:((L=f.contact)==null?void 0:L.name)||"",email:((J=f.contact)==null?void 0:J.email)||"",phone:((Ie=f.contact)==null?void 0:Ie.phone)||"",company:((He=f.contact)==null?void 0:He.company)||"",address:"",website:""},design:{...f.design,subtitle:"Catálogo de exhibición"},favorites:[],menuOptions:Nt,messages:De,customBlocks:[]});t(vt=>[...vt,ue]),o(F)},v=(C,_)=>{_.trim()&&t(Y=>Y.map(F=>F.id===C?{...F,name:_.trim()}:F))},w=C=>{if(e.length<=1)return;const _=e.findIndex(ue=>ue.id===C),Y=e.filter(ue=>ue.id!==C),F=Y[Math.max(0,_-1)]||Y[0];t(Y),o(F.id)},S=(C,_)=>{t(Y=>{const F=Y.findIndex(Ie=>Ie.id===C);if(F===-1)return Y;const ue=_==="up"?F-1:F+1;if(ue<0||ue>=Y.length)return Y;const L=[...Y],J=L[F];return L[F]=L[ue],L[ue]=J,L})},R=C=>{y(_=>({..._,products:typeof C=="function"?C(_.products):C}))},z=C=>{y(_=>({..._,categories:typeof C=="function"?C(_.categories||["TODOS"]):C}))},B=C=>{y(_=>({..._,tags:typeof C=="function"?C(_.tags||[]):C}))},H=C=>{y(_=>{const Y=typeof C=="function"?C(_.design):C;return{..._,subtitle:Y.subtitle!==void 0?Y.subtitle:_.subtitle,design:Y}})},V=C=>{y(_=>({..._,contact:typeof C=="function"?C(_.contact):C}))},P=C=>{y(_=>({..._,description:C}))},O=C=>{y(_=>{var L,J,Ie,He;const Y=typeof C=="function"?C(_.menuOptions||[]):C,F=Y.find(vt=>vt.id==="whatsapp"),ue={shareCatalog:((L=_.messages)==null?void 0:L.shareCatalog)||De.shareCatalog,shareProduct:((J=_.messages)==null?void 0:J.shareProduct)||De.shareProduct,consultProduct:((Ie=_.messages)==null?void 0:Ie.consultProduct)||De.consultProduct,contactWhatsapp:F&&F.content!==void 0?F.content:((He=_.messages)==null?void 0:He.contactWhatsapp)||De.contactWhatsapp};return{..._,menuOptions:Y,messages:ue}})},X=C=>{y(_=>{const Y=_.messages||De,F=typeof C=="function"?C(Y):C,ue=(_.menuOptions||Nt).map(L=>L.id==="whatsapp"&&F.contactWhatsapp!==void 0?{...L,content:F.contactWhatsapp}:L);return{..._,messages:F,menuOptions:ue}})};j.useEffect(()=>{if(typeof window>"u")return;localStorage.getItem("cat_theme")==="dark"?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark")},[n]);const Z=C=>{try{const{project:_,customBlocks:Y}=lu(C),F=Array.isArray(Y)?Y:Array.isArray(_.customBlocks)?_.customBlocks:[],ue=xl({..._,id:f.id,customBlocks:F});t(L=>L.map(J=>J.id===f.id?ue:J)),d(!1),i(null)}catch(_){alert(_.message||"Error al importar archivo JSON")}};if(n==="preview")return l.jsxs("div",{className:"relative min-h-screen",children:[l.jsx(Ty,{project:f,customBlocks:x,onOpenAdmin:()=>r("admin")}),l.jsx("div",{className:"fixed bottom-4 right-4 z-40",children:l.jsxs("button",{type:"button",id:"floating-btn-admin",onClick:()=>r("admin"),className:"flex items-center gap-2 px-4 py-2.5 bg-stone-900/90 hover:bg-stone-900 text-white rounded-full text-xs font-bold shadow-xl backdrop-blur-sm transition-all hover:scale-105 cursor-pointer border border-stone-700",children:[l.jsx(br,{className:"w-4 h-4 text-amber-400"}),l.jsx("span",{children:"Panel de Gestión"})]})})]});const ee=typeof window<"u"&&(document.documentElement.classList.contains("dark")||localStorage.getItem("cat_theme")==="dark");return l.jsxs("div",{className:`catalog-page-bg admin-page-bg min-h-screen transition-colors duration-200 pb-16 font-sans ${ee?"dark bg-stone-950 text-stone-100":"bg-stone-100/80 text-stone-900"}`,children:[l.jsx("header",{className:"sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/90 shadow-2xs",children:l.jsxs("div",{className:"max-w-6xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4",children:[l.jsxs("div",{className:"flex items-center gap-2 sm:gap-3 min-w-0",children:[l.jsx("div",{className:"p-1.5 sm:p-2 bg-stone-900 text-amber-400 rounded-lg sm:rounded-xl shadow-xs shrink-0",children:l.jsx(br,{className:"w-4 h-4 sm:w-5 sm:h-5"})}),l.jsxs("div",{className:"min-w-0",children:[l.jsx("h1",{className:"text-sm sm:text-lg font-bold text-stone-900 dark:text-stone-100 leading-tight whitespace-nowrap truncate max-w-[200px] sm:max-w-md",children:f.name||"Gestor del Catálogo"}),l.jsxs("p",{className:"text-[11px] sm:text-xs text-stone-500 dark:text-stone-400 font-medium leading-normal mt-0.5 whitespace-nowrap",children:["Versión 30.0 (Estable) • Catálogo ",e.findIndex(C=>C.id===f.id)+1," de ",e.length]})]})]}),l.jsx("div",{className:"flex items-center gap-2 shrink-0",children:l.jsxs("button",{type:"button",id:"btn-return-preview",onClick:()=>r("preview"),className:"flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-semibold shadow-xs transition-all cursor-pointer whitespace-nowrap",children:[l.jsx(gs,{className:"w-3.5 h-3.5 text-amber-400"}),l.jsx("span",{children:"Ver Catálogo"})]})})]})}),l.jsxs("main",{className:"max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-4",children:[l.jsx(Oy,{projects:e,activeProjectId:f.id,onSelectProject:h,onAddProject:p,onRenameProject:v,onDeleteProject:w,onReorderProject:S}),l.jsxs("div",{className:"space-y-4",children:[l.jsx(Ry,{design:f.design,setDesign:H,catalogName:f.name,onUpdateCatalogName:C=>y(_=>({..._,name:C})),isOpen:s==="design",onToggle:()=>m("design")}),l.jsx(Ly,{customBlocks:x,setCustomBlocks:M,isOpen:s==="blocks",onToggle:()=>m("blocks")}),l.jsx(Hy,{categories:f.categories||["TODOS"],setCategories:z,products:f.products,setProducts:R,isOpen:s==="categories",onToggle:()=>m("categories")}),l.jsx(Uy,{tags:f.tags||[],setTags:B,products:f.products,setProducts:R,isOpen:s==="tags",onToggle:()=>m("tags")}),l.jsx(By,{products:f.products,setProducts:R,categories:f.categories||["TODOS"],tags:f.tags||[],primaryColor:(T=f.design)==null?void 0:T.primaryColor,isOpen:s==="products",onToggle:()=>m("products")}),l.jsx(Gy,{menuOptions:f.menuOptions||[],setMenuOptions:O,contact:f.contact,setContact:V,catalogDescription:f.description||"",onUpdateCatalogDescription:P,shareCatalogMessage:((G=f.messages)==null?void 0:G.shareCatalog)!==void 0?f.messages.shareCatalog:De.shareCatalog,onUpdateShareCatalogMessage:C=>X(_=>({..._,shareCatalog:C})),contactWhatsappMessage:((U=f.messages)==null?void 0:U.contactWhatsapp)!==void 0?f.messages.contactWhatsapp:De.contactWhatsapp||"Hola, me interesa ver más detalles de tu catálogo.",onUpdateContactWhatsappMessage:C=>X(_=>({..._,contactWhatsapp:C})),isOpen:s==="optionsMenu",onToggle:()=>m("optionsMenu")}),l.jsx(Yy,{messages:f.messages||De,setMessages:X,contact:f.contact,setContact:V,isOpen:s==="messages",onToggle:()=>m("messages")}),l.jsx(Zy,{isOpen:s==="versions",onToggle:()=>m("versions")}),l.jsx(Jy,{project:f,customBlocks:x,onOpenImport:()=>d(!0),onImportText:Z,isOpen:s==="export",onToggle:()=>m("export")})]})]}),l.jsx(Py,{isOpen:c,onClose:()=>d(!1),onImportText:Z})]})}S1.createRoot(document.getElementById("root")).render(l.jsx(pb.StrictMode,{children:l.jsx(Ky,{})}));
