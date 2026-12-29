(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function a(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(n){if(n.ep)return;n.ep=!0;const r=a(n);fetch(n.href,r)}})();function Mm(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Tm={exports:{}},pi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var D2=Symbol.for("react.transitional.element"),M2=Symbol.for("react.fragment");function Om(e,t,a){var o=null;if(a!==void 0&&(o=""+a),t.key!==void 0&&(o=""+t.key),"key"in t){a={};for(var n in t)n!=="key"&&(a[n]=t[n])}else a=t;return t=a.ref,{$$typeof:D2,type:e,key:o,ref:t!==void 0?t:null,props:a}}pi.Fragment=M2;pi.jsx=Om;pi.jsxs=Om;Tm.exports=pi;var l=Tm.exports,_m={exports:{}},K={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gc=Symbol.for("react.transitional.element"),T2=Symbol.for("react.portal"),O2=Symbol.for("react.fragment"),_2=Symbol.for("react.strict_mode"),B2=Symbol.for("react.profiler"),H2=Symbol.for("react.consumer"),R2=Symbol.for("react.context"),U2=Symbol.for("react.forward_ref"),L2=Symbol.for("react.suspense"),q2=Symbol.for("react.memo"),Bm=Symbol.for("react.lazy"),V2=Symbol.for("react.activity"),I2=Symbol.for("react.view_transition"),_u=Symbol.iterator;function G2(e){return e===null||typeof e!="object"?null:(e=_u&&e[_u]||e["@@iterator"],typeof e=="function"?e:null)}var Hm={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Rm=Object.assign,Um={};function Tn(e,t,a){this.props=e,this.context=t,this.refs=Um,this.updater=a||Hm}Tn.prototype.isReactComponent={};Tn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Tn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Lm(){}Lm.prototype=Tn.prototype;function Yc(e,t,a){this.props=e,this.context=t,this.refs=Um,this.updater=a||Hm}var Zc=Yc.prototype=new Lm;Zc.constructor=Yc;Rm(Zc,Tn.prototype);Zc.isPureReactComponent=!0;var Bu=Array.isArray;function Ss(){}var ke={H:null,A:null,T:null,S:null},qm=Object.prototype.hasOwnProperty;function Qc(e,t,a){var o=a.ref;return{$$typeof:Gc,type:e,key:t,ref:o!==void 0?o:null,props:a}}function Y2(e,t){return Qc(e.type,t,e.props)}function Fc(e){return typeof e=="object"&&e!==null&&e.$$typeof===Gc}function Z2(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var Hu=/\/+/g;function Ii(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Z2(""+e.key):t.toString(36)}function Q2(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Ss,Ss):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Yo(e,t,a,o,n){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(r){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Gc:case T2:i=!0;break;case Bm:return i=e._init,Yo(i(e._payload),t,a,o,n)}}if(i)return n=n(e),i=o===""?"."+Ii(e,0):o,Bu(n)?(a="",i!=null&&(a=i.replace(Hu,"$&/")+"/"),Yo(n,t,a,"",function(d){return d})):n!=null&&(Fc(n)&&(n=Y2(n,a+(n.key==null||e&&e.key===n.key?"":(""+n.key).replace(Hu,"$&/")+"/")+i)),t.push(n)),1;i=0;var s=o===""?".":o+":";if(Bu(e))for(var c=0;c<e.length;c++)o=e[c],r=s+Ii(o,c),i+=Yo(o,t,a,r,n);else if(c=G2(e),typeof c=="function")for(e=c.call(e),c=0;!(o=e.next()).done;)o=o.value,r=s+Ii(o,c++),i+=Yo(o,t,a,r,n);else if(r==="object"){if(typeof e.then=="function")return Yo(Q2(e),t,a,o,n);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function Kr(e,t,a){if(e==null)return e;var o=[],n=0;return Yo(e,o,"","",function(r){return t.call(a,r,n++)}),o}function F2(e){if(e._status===-1){var t=e._result,a=t();a.then(function(o){(e._status===0||e._status===-1)&&(e._status=1,e._result=o,a.status===void 0&&(a.status="fulfilled",a.value=o))},function(o){(e._status===0||e._status===-1)&&(e._status=2,e._result=o,a.status===void 0&&(a.status="rejected",a.reason=o))}),e._status===-1&&(e._status=0,e._result=a)}if(e._status===1)return e._result.default;throw e._result}var Ru=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Vm(e){var t=ke.T,a={};a.types=t!==null?t.types:null,ke.T=a;try{var o=e(),n=ke.S;n!==null&&n(a,o),typeof o=="object"&&o!==null&&typeof o.then=="function"&&o.then(Ss,Ru)}catch(r){Ru(r)}finally{t!==null&&a.types!==null&&(t.types=a.types),ke.T=t}}function Im(e){var t=ke.T;if(t!==null){var a=t.types;a===null?t.types=[e]:a.indexOf(e)===-1&&a.push(e)}else Vm(Im.bind(null,e))}var X2={map:Kr,forEach:function(e,t,a){Kr(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Kr(e,function(){t++}),t},toArray:function(e){return Kr(e,function(t){return t})||[]},only:function(e){if(!Fc(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};K.Activity=V2;K.Children=X2;K.Component=Tn;K.Fragment=O2;K.Profiler=B2;K.PureComponent=Yc;K.StrictMode=_2;K.Suspense=L2;K.ViewTransition=I2;K.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ke;K.__COMPILER_RUNTIME={__proto__:null,c:function(e){return ke.H.useMemoCache(e)}};K.addTransitionType=Im;K.cache=function(e){return function(){return e.apply(null,arguments)}};K.cacheSignal=function(){return null};K.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var o=Rm({},e.props),n=e.key;if(t!=null)for(r in t.key!==void 0&&(n=""+t.key),t)!qm.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(o[r]=t[r]);var r=arguments.length-2;if(r===1)o.children=a;else if(1<r){for(var i=Array(r),s=0;s<r;s++)i[s]=arguments[s+2];o.children=i}return Qc(e.type,n,o)};K.createContext=function(e){return e={$$typeof:R2,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:H2,_context:e},e};K.createElement=function(e,t,a){var o,n={},r=null;if(t!=null)for(o in t.key!==void 0&&(r=""+t.key),t)qm.call(t,o)&&o!=="key"&&o!=="__self"&&o!=="__source"&&(n[o]=t[o]);var i=arguments.length-2;if(i===1)n.children=a;else if(1<i){for(var s=Array(i),c=0;c<i;c++)s[c]=arguments[c+2];n.children=s}if(e&&e.defaultProps)for(o in i=e.defaultProps,i)n[o]===void 0&&(n[o]=i[o]);return Qc(e,r,n)};K.createRef=function(){return{current:null}};K.forwardRef=function(e){return{$$typeof:U2,render:e}};K.isValidElement=Fc;K.lazy=function(e){return{$$typeof:Bm,_payload:{_status:-1,_result:e},_init:F2}};K.memo=function(e,t){return{$$typeof:q2,type:e,compare:t===void 0?null:t}};K.startTransition=Vm;K.unstable_useCacheRefresh=function(){return ke.H.useCacheRefresh()};K.use=function(e){return ke.H.use(e)};K.useActionState=function(e,t,a){return ke.H.useActionState(e,t,a)};K.useCallback=function(e,t){return ke.H.useCallback(e,t)};K.useContext=function(e){return ke.H.useContext(e)};K.useDebugValue=function(){};K.useDeferredValue=function(e,t){return ke.H.useDeferredValue(e,t)};K.useEffect=function(e,t){return ke.H.useEffect(e,t)};K.useEffectEvent=function(e){return ke.H.useEffectEvent(e)};K.useId=function(){return ke.H.useId()};K.useImperativeHandle=function(e,t,a){return ke.H.useImperativeHandle(e,t,a)};K.useInsertionEffect=function(e,t){return ke.H.useInsertionEffect(e,t)};K.useLayoutEffect=function(e,t){return ke.H.useLayoutEffect(e,t)};K.useMemo=function(e,t){return ke.H.useMemo(e,t)};K.useOptimistic=function(e,t){return ke.H.useOptimistic(e,t)};K.useReducer=function(e,t,a){return ke.H.useReducer(e,t,a)};K.useRef=function(e){return ke.H.useRef(e)};K.useState=function(e){return ke.H.useState(e)};K.useSyncExternalStore=function(e,t,a){return ke.H.useSyncExternalStore(e,t,a)};K.useTransition=function(){return ke.H.useTransition()};K.version="19.3.0";_m.exports=K;var j=_m.exports;const J2=Mm(j);var Gm={exports:{}},hi={},Ym={exports:{}},Zm={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(N,L){var O=N.length;N.push(L);e:for(;0<O;){var G=O-1>>>1,J=N[G];if(0<n(J,L))N[G]=L,N[O]=J,O=G;else break e}}function a(N){return N.length===0?null:N[0]}function o(N){if(N.length===0)return null;var L=N[0],O=N.pop();if(O!==L){N[0]=O;e:for(var G=0,J=N.length,R=J>>>1;G<R;){var Z=2*(G+1)-1,mt=N[Z],Ae=Z+1,Aa=N[Ae];if(0>n(mt,O))Ae<J&&0>n(Aa,mt)?(N[G]=Aa,N[Ae]=O,G=Ae):(N[G]=mt,N[Z]=O,G=Z);else if(Ae<J&&0>n(Aa,O))N[G]=Aa,N[Ae]=O,G=Ae;else break e}}return L}function n(N,L){var O=N.sortIndex-L.sortIndex;return O!==0?O:N.id-L.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var r=performance;e.unstable_now=function(){return r.now()}}else{var i=Date,s=i.now();e.unstable_now=function(){return i.now()-s}}var c=[],d=[],g=1,b=null,m=3,h=!1,y=!1,k=!1,S=!1,p=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;function x(N){for(var L=a(d);L!==null;){if(L.callback===null)o(d);else if(L.startTime<=N)o(d),L.sortIndex=L.expirationTime,t(c,L);else break;L=a(d)}}function C(N){if(k=!1,x(N),!y)if(a(c)!==null)y=!0,B||(B=!0,D());else{var L=a(d);L!==null&&H(C,L.startTime-N)}}var B=!1,A=-1,U=5,Y=-1;function V(){return S?!0:!(e.unstable_now()-Y<U)}function te(){if(S=!1,B){var N=e.unstable_now();Y=N;var L=!0;try{e:{y=!1,k&&(k=!1,f(A),A=-1),h=!0;var O=m;try{t:{for(x(N),b=a(c);b!==null&&!(b.expirationTime>N&&V());){var G=b.callback;if(typeof G=="function"){b.callback=null,m=b.priorityLevel;var J=G(b.expirationTime<=N);if(N=e.unstable_now(),typeof J=="function"){b.callback=J,x(N),L=!0;break t}b===a(c)&&o(c),x(N)}else o(c);b=a(c)}if(b!==null)L=!0;else{var R=a(d);R!==null&&H(C,R.startTime-N),L=!1}}break e}finally{b=null,m=O,h=!1}L=void 0}}finally{L?D():B=!1}}}var D;if(typeof v=="function")D=function(){v(te)};else if(typeof MessageChannel<"u"){var F=new MessageChannel,M=F.port2;F.port1.onmessage=te,D=function(){M.postMessage(null)}}else D=function(){p(te,0)};function H(N,L){A=p(function(){N(e.unstable_now())},L)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(N){N.callback=null},e.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<N?Math.floor(1e3/N):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_next=function(N){switch(m){case 1:case 2:case 3:var L=3;break;default:L=m}var O=m;m=L;try{return N()}finally{m=O}},e.unstable_requestPaint=function(){S=!0},e.unstable_runWithPriority=function(N,L){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var O=m;m=N;try{return L()}finally{m=O}},e.unstable_scheduleCallback=function(N,L,O){var G=e.unstable_now();switch(typeof O=="object"&&O!==null?(O=O.delay,O=typeof O=="number"&&0<O?G+O:G):O=G,N){case 1:var J=-1;break;case 2:J=250;break;case 5:J=1073741823;break;case 4:J=1e4;break;default:J=5e3}return J=O+J,N={id:g++,callback:L,priorityLevel:N,startTime:O,expirationTime:J,sortIndex:-1},O>G?(N.sortIndex=O,t(d,N),a(c)===null&&N===a(d)&&(k?(f(A),A=-1):k=!0,H(C,O-G))):(N.sortIndex=J,t(c,N),y||h||(y=!0,B||(B=!0,D()))),N},e.unstable_shouldYield=V,e.unstable_wrapCallback=function(N){var L=m;return function(){var O=m;m=L;try{return N.apply(this,arguments)}finally{m=O}}}})(Zm);Ym.exports=Zm;var K2=Ym.exports,Qm={exports:{}},Pe={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var P2=j;function Fm(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Da(){}var tt={d:{f:Da,r:function(){throw Error(Fm(522))},D:Da,C:Da,L:Da,m:Da,X:Da,S:Da,M:Da},p:0,findDOMNode:null},$2=Symbol.for("react.portal"),W2=Symbol.for("react.recoverable"),Uu=Symbol.for("react.optimistic_key");function eb(e,t,a){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:$2,key:o==null?null:o===Uu?Uu:""+o,children:e,containerInfo:t,implementation:a}}var tr=P2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function gi(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Pe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=tt;Pe.browser=function(e){return{$$typeof:W2,_reason:e}};Pe.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Fm(299));return eb(e,t,null,a)};Pe.flushSync=function(e){var t=tr.T,a=tt.p;try{if(tr.T=null,tt.p=2,e)return e()}finally{tr.T=t,tt.p=a,tt.d.f()}};Pe.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,tt.d.C(e,t))};Pe.prefetchDNS=function(e){typeof e=="string"&&tt.d.D(e)};Pe.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,o=gi(a,t.crossOrigin),n=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?tt.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:o,integrity:n,fetchPriority:r}):a==="script"&&tt.d.X(e,{crossOrigin:o,integrity:n,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Pe.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=gi(t.as,t.crossOrigin);tt.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&tt.d.M(e)};Pe.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,o=gi(a,t.crossOrigin);tt.d.L(e,a,{crossOrigin:o,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Pe.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=gi(t.as,t.crossOrigin);tt.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else tt.d.m(e)};Pe.requestFormReset=function(e){tt.d.r(e)};Pe.unstable_batchedUpdates=function(e,t){return e(t)};Pe.useFormState=function(e,t,a){return tr.H.useFormState(e,t,a)};Pe.useFormStatus=function(){return tr.H.useHostTransitionStatus()};Pe.version="19.3.0";function Xm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xm)}catch(e){console.error(e)}}Xm(),Qm.exports=Pe;var tb=Qm.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Re=K2,Jm=j,ab=tb;function E(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Km(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Or(e){for(var t=e,a=t;a&&!a.alternate;)t=a,t.flags&4098&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Pm(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function $m(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Lu(e){if(Or(e)!==e)throw Error(E(188))}function ob(e){var t=e.alternate;if(!t){if(t=Or(e),t===null)throw Error(E(188));return t!==e?null:e}for(var a=e,o=t;;){var n=a.return;if(n===null)break;var r=n.alternate;if(r===null){if(o=n.return,o!==null){a=o;continue}break}if(n.child===r.child){for(r=n.child;r;){if(r===a)return Lu(n),e;if(r===o)return Lu(n),t;r=r.sibling}throw Error(E(188))}if(a.return!==o.return)a=n,o=r;else{for(var i=!1,s=n.child;s;){if(s===a){i=!0,a=n,o=r;break}if(s===o){i=!0,o=n,a=r;break}s=s.sibling}if(!i){for(s=r.child;s;){if(s===a){i=!0,a=r,o=n;break}if(s===o){i=!0,o=r,a=n;break}s=s.sibling}if(!i)throw Error(E(189))}}if(a.alternate!==o)throw Error(E(190))}if(a.tag!==3)throw Error(E(188));return a.stateNode.current===a?e:t}function Wm(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Wm(e),t!==null)return t;e=e.sibling}return null}function dt(e,t,a,o,n,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,o,n,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&dt(e.child,t,a,o,n,r))return!0;e=e.sibling}return!1}function _o(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function qu(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function ef(e){var t=[null,null],a=_o(e);return a===null||tf(t,e,a.child,{foundSelf:!1}),t}function tf(e,t,a,o){for(;a!==null;){if(a===t)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&tf(e,t,a.child,o))return!0;a=a.sibling}return!1}function He(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(E(559))}}var Jo=null,Es=null;function nb(e,t,a){return e===a?!0:e===t?(Jo=e,!0):!1}function rb(e,t,a){return e===a?(Es=e,!1):e===t?(Es!==null&&(Jo=e),!0):!1}function Vu(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function As(e,t,a){for(var o=0,n=e;n;n=a(n))o++;n=0;for(var r=t;r;r=a(r))n++;for(;0<o-n;)e=a(e),o--;for(;0<n-o;)t=a(t),n--;for(;o--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var be=Object.assign,lb=Symbol.for("react.element"),Pr=Symbol.for("react.transitional.element"),Jn=Symbol.for("react.portal"),Ko=Symbol.for("react.fragment"),af=Symbol.for("react.strict_mode"),zs=Symbol.for("react.profiler"),of=Symbol.for("react.consumer"),Wt=Symbol.for("react.context"),Xc=Symbol.for("react.forward_ref"),Ds=Symbol.for("react.suspense"),Ms=Symbol.for("react.suspense_list"),Jc=Symbol.for("react.memo"),_a=Symbol.for("react.lazy"),Ts=Symbol.for("react.activity"),ib=Symbol.for("react.legacy_hidden"),sb=Symbol.for("react.memo_cache_sentinel"),Os=Symbol.for("react.view_transition"),cb=Symbol.for("react.recoverable"),Iu=Symbol.iterator;function In(e){return e===null||typeof e!="object"?null:(e=Iu&&e[Iu]||e["@@iterator"],typeof e=="function"?e:null)}var db=Symbol.for("react.client.reference");function _s(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===db?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ko:return"Fragment";case zs:return"Profiler";case af:return"StrictMode";case Ds:return"Suspense";case Ms:return"SuspenseList";case Ts:return"Activity";case Os:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Jn:return"Portal";case Wt:return e.displayName||"Context";case of:return(e._context.displayName||"Context")+".Consumer";case Xc:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Jc:return t=e.displayName||null,t!==null?t:_s(e.type)||"Memo";case _a:t=e._payload,e=e._init;try{return _s(e(t))}catch{}}return null}var Kn=Array.isArray,X=Jm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,de=ab.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xo={pending:!1,data:null,method:null,action:null},Bs=[],Po=-1;function ca(e){return{current:e}}function Qe(e){0>Po||(e.current=Bs[Po],Bs[Po]=null,Po--)}function je(e,t){Po++,Bs[Po]=e.current,e.current=t}var oa=ca(null),gr=ca(null),Ga=ca(null),Bl=ca(null);function Hl(e,t){switch(je(Ga,t),je(gr,e),je(oa,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?tm(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=tm(t),e=Sh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Qe(oa),je(oa,e)}function vn(){Qe(oa),Qe(gr),Qe(Ga)}function Hs(e){var t=e.memoizedState;t!==null&&(An._currentValue=t.memoizedState,je(Bl,e)),t=oa.current;var a=Sh(t,e.type);t!==a&&(je(gr,e),je(oa,a))}function Rl(e){gr.current===e&&(Qe(oa),Qe(gr)),Bl.current===e&&(Qe(Bl),An._currentValue=xo)}var Gi,Gu;function Ta(e){if(Gi===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Gi=t&&t[1]||"",Gu=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Gi+e+Gu}var Yi=!1;function Zi(e,t){if(!e||Yi)return"";Yi=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(t){var b=function(){throw Error()};if(Object.defineProperty(b.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(b,[])}catch(y){var m=y}Reflect.construct(e,[],b)}else{try{b.call()}catch(y){m=y}b=!1;try{var h=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),b=!0,new e}finally{b&&(h!==void 0?Object.defineProperty(e.prototype,"props",h):delete e.prototype.props)}}}else{try{throw Error()}catch(y){m=y}(b=e())&&typeof b.catch=="function"&&b.catch(function(){})}}catch(y){if(y&&m&&typeof y.stack=="string")return[y.stack,m.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=o.DetermineComponentFrameRoot(),i=r[0],s=r[1];if(i&&s){var c=i.split(`
`),d=s.split(`
`);for(n=o=0;o<c.length&&!c[o].includes("DetermineComponentFrameRoot");)o++;for(;n<d.length&&!d[n].includes("DetermineComponentFrameRoot");)n++;if(o===c.length||n===d.length)for(o=c.length-1,n=d.length-1;1<=o&&0<=n&&c[o]!==d[n];)n--;for(;1<=o&&0<=n;o--,n--)if(c[o]!==d[n]){if(o!==1||n!==1)do if(o--,n--,0>n||c[o]!==d[n]){var g=`
`+c[o].replace(" at new "," at ");return e.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",e.displayName)),g}while(1<=o&&0<=n);break}}}finally{Yi=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Ta(a):""}function ub(e,t){switch(e.tag){case 26:case 27:case 5:return Ta(e.type);case 16:return Ta("Lazy");case 13:return e.child!==t&&t!==null?Ta("Suspense Fallback"):Ta("Suspense");case 19:return Ta("SuspenseList");case 0:case 15:return Zi(e.type,!1);case 11:return Zi(e.type.render,!1);case 1:return Zi(e.type,!0);case 31:return Ta("Activity");case 30:return Ta("ViewTransition");default:return""}}function Yu(e){try{var t="",a=null;do t+=ub(e,a),a=e,e=e.return;while(e);return t}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Rs=Object.prototype.hasOwnProperty,Kc=Re.unstable_scheduleCallback,Qi=Re.unstable_cancelCallback,mb=Re.unstable_shouldYield,fb=Re.unstable_requestPaint,kt=Re.unstable_now,pb=Re.unstable_getCurrentPriorityLevel,nf=Re.unstable_ImmediatePriority,rf=Re.unstable_UserBlockingPriority,Ul=Re.unstable_NormalPriority,hb=Re.unstable_LowPriority,lf=Re.unstable_IdlePriority,gb=Re.log,bb=Re.unstable_setDisableYieldValue,_r=null,jt=null;function Ra(e){if(typeof gb=="function"&&bb(e),jt&&typeof jt.setStrictMode=="function")try{jt.setStrictMode(_r,e)}catch{}}var Nt=Math.clz32?Math.clz32:yb,vb=Math.log,xb=Math.LN2;function yb(e){return e>>>=0,e===0?32:31-(vb(e)/xb|0)|0}var $r=256,Wr=262144,el=4194304;function po(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function bi(e,t,a){var o=e.pendingLanes;if(o===0)return 0;var n=0,r=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var s=o&134217727;return s!==0?(o=s&~r,o!==0?n=po(o):(i&=s,i!==0?n=po(i):a||(a=s&~e,a!==0&&(n=po(a))))):(s=o&~r,s!==0?n=po(s):i!==0?n=po(i):a||(a=o&~e,a!==0&&(n=po(a)))),n===0?0:t!==0&&t!==n&&!(t&r)&&(r=n&-n,a=t&-t,r>=a||r===32&&(a&4194048)!==0)?t:n}function Br(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function sf(e,t){t&8&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var o=31-Nt(a),n=1<<o;t|=e[o],a&=~n}return t}function wb(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cf(){var e=el;return el<<=1,!(el&62914560)&&(el=4194304),e}function Fi(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Hr(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function kb(e,t,a,o,n,r){var i=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,d=e.hiddenUpdates;for(a=i&~a;0<a;){var g=31-Nt(a),b=1<<g;s[g]=0,c[g]=-1;var m=d[g];if(m!==null)for(d[g]=null,g=0;g<m.length;g++){var h=m[g];h!==null&&(h.lane&=-536870913)}a&=~b}o!==0&&df(e,o,0),r!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=r&~(i&~t))}function df(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var o=31-Nt(t);e.entangledLanes|=t,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function uf(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var o=31-Nt(a),n=1<<o;n&t|e[o]&t&&(e[o]|=t),a&=~n}}function mf(e,t){var a=t&-t;return a=a&42?1:Pc(a),a&(e.suspendedLanes|t)?0:a}function Pc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function $c(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function ff(){var e=de.p;return e!==0?e:(e=window.event,e===void 0?32:Fh(e.type))}function Zu(e,t){var a=de.p;try{return de.p=e,t()}finally{de.p=a}}var Ca=Math.random().toString(36).slice(2),Ye="__reactFiber$"+Ca,ut="__reactProps$"+Ca,On="__reactContainer$"+Ca,Qu="__reactEvents$"+Ca,jb="__reactListeners$"+Ca,Nb="__reactHandles$"+Ca,Fu="__reactResources$"+Ca,Rr="__reactMarker$"+Ca,Ll="__reactLoad$"+Ca;function vi(e){delete e[Ye],delete e[ut],delete e[jb],delete e[Nb]}function bo(e){var t;if(t=e[Ye])return t;for(var a=e.parentNode;a;){if(t=a[On]||a[Ye]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=cm(e);e!==null;){if(a=e[Ye])return a;e=cm(e)}return t}e=a,a=e.parentNode}return null}function _n(e){if(e=e[Ye]||e[On]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Pn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(E(33))}function sn(e){var t=e[Fu];return t||(t=e[Fu]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function qe(e){e[Rr]=!0}function pf(e){e[Ll]=void 0}var hf=new Set,gf={};function Bo(e,t){xn(e,t),xn(e+"Capture",t)}function xn(e,t){for(gf[e]=t,e=0;e<t.length;e++)hf.add(t[e])}var Cb=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Xu={},Ju={};function Sb(e){return Rs.call(Ju,e)?!0:Rs.call(Xu,e)?!1:Cb.test(e)?Ju[e]=!0:(Xu[e]=!0,!1)}var ie=!1;function Ku(){var e=ie;return ie=!1,e}function hl(e,t,a){if(Sb(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var o=t.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function tl(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function ma(e,t,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,o)}}function gt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function bf(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Eb(e,t,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var n=o.get,r=o.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(i){a=""+i,r.call(this,i)}}),Object.defineProperty(e,t,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(i){a=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Us(e){if(!e._valueTracker){var t=bf(e)?"checked":"value";e._valueTracker=Eb(e,t,""+e[t])}}function vf(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),o="";return e&&(o=bf(e)?e.checked?"true":"false":e.value),e=o,e!==a?(t.setValue(e),!0):!1}var Ab=/[\n"\\]/g;function _t(e){return e.replace(Ab,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ls(e,t,a,o,n,r,i,s){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+gt(t)):e.value!==""+gt(t)&&(e.value=""+gt(t)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?Xi(e,gt(e.value)):Xi(e,gt(t)):a!=null?Xi(e,gt(a)):o!=null&&e.removeAttribute("value"),n==null&&r!=null&&(e.defaultChecked=!!r),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.name=""+gt(s):e.removeAttribute("name")}function xf(e,t,a,o,n,r,i,s){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||a!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){Us(e);return}a=a!=null?""+gt(a):"",t=t!=null?""+gt(t):a,s||t===e.value||(e.value=t),e.defaultValue=t}o=o??n,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=s?e.checked:!!o,e.defaultChecked=!!o,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),Us(e)}function Xi(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function cn(e,t,a,o){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&o&&(e[a].defaultSelected=!0)}else{for(a=""+gt(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,o&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function yf(e,t,a){if(t!=null&&(t=""+gt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+gt(a):""}function wf(e,t,a,o){if(t==null){if(o!=null){if(a!=null)throw Error(E(92));if(Kn(o)){if(1<o.length)throw Error(E(93));o=o[0]}a=o}a==null&&(a=""),t=a}a=gt(t),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),Us(e)}function yn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var zb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Pu(e,t,a){var o=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":o?e.setProperty(t,a):typeof a!="number"||a===0||zb.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function kf(e,t,a){if(t!=null&&typeof t!="object")throw Error(E(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||t!=null&&t.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",ie=!0);for(var n in t)o=t[n],t.hasOwnProperty(n)&&a[n]!==o&&(Pu(e,n,o),ie=!0)}else for(var r in t)t.hasOwnProperty(r)&&Pu(e,r,t[r])}function Wc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Db=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Mb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function gl(e){return Mb.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ea(){}var qs=null;function ed(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var $o=null,dn=null;function $u(e){var t=_n(e);if(t&&(e=t.stateNode)){var a=e[ut]||null;e:switch(e=t.stateNode,t.type){case"input":if(Ls(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+_t(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var o=a[t];if(o!==e&&o.form===e.form){var n=o[ut]||null;if(!n)throw Error(E(90));Ls(o,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)o=a[t],o.form===e.form&&vf(o)}break e;case"textarea":yf(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&cn(e,!!a.multiple,t,!1)}}}var Ji=!1;function jf(e,t,a){if(Ji)return e(t,a);Ji=!0;try{var o=e(t);return o}finally{if(Ji=!1,($o!==null||dn!==null)&&(Ti(),$o&&(t=$o,e=dn,dn=$o=null,$u(t),e)))for(t=0;t<e.length;t++)$u(e[t])}}function br(e,t){var a=e.stateNode;if(a===null)return null;var o=a[ut]||null;if(o===null)return null;a=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(E(231,t,typeof a));return a}var xa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vs=!1;if(xa)try{var Gn={};Object.defineProperty(Gn,"passive",{get:function(){Vs=!0}}),window.addEventListener("test",Gn,Gn),window.removeEventListener("test",Gn,Gn)}catch{Vs=!1}var Ua=null,td=null,bl=null;function Nf(){if(bl)return bl;var e,t=td,a=t.length,o,n="value"in Ua?Ua.value:Ua.textContent,r=n.length;for(e=0;e<a&&t[e]===n[e];e++);var i=a-e;for(o=1;o<=i&&t[a-o]===n[r-o];o++);return bl=n.slice(e,1<o?1-o:void 0)}function vl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function al(){return!0}function Wu(){return!1}function at(e){function t(a,o,n,r,i){this._reactName=a,this._targetInst=n,this.type=o,this.nativeEvent=r,this.target=i,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(a=e[s],this[s]=a?a(r):r[s]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?al:Wu,this.isPropagationStopped=Wu,this}return be(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=al)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=al)},persist:function(){},isPersistent:al}),t}var no={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xi=at(no),Ur=be({},no,{view:0,detail:0}),Tb=at(Ur),Ki,Pi,Yn,yi=be({},Ur,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ad,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Yn&&(Yn&&e.type==="mousemove"?(Ki=e.screenX-Yn.screenX,Pi=e.screenY-Yn.screenY):Pi=Ki=0,Yn=e),Ki)},movementY:function(e){return"movementY"in e?e.movementY:Pi}}),e0=at(yi),Ob=be({},yi,{dataTransfer:0}),_b=at(Ob),Bb=be({},Ur,{relatedTarget:0}),$i=at(Bb),Hb=be({},no,{animationName:0,elapsedTime:0,pseudoElement:0}),Rb=at(Hb),Ub=be({},no,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Lb=at(Ub),qb=be({},no,{data:0}),t0=at(qb),Vb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ib={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yb(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Gb[e])?!!t[e]:!1}function ad(){return Yb}var Zb=be({},Ur,{key:function(e){if(e.key){var t=Vb[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=vl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ib[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ad,charCode:function(e){return e.type==="keypress"?vl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?vl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Qb=at(Zb),Fb=be({},yi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),a0=at(Fb),Xb=be({},no,{submitter:0}),Jb=at(Xb),Kb=be({},Ur,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ad}),Pb=at(Kb),$b=be({},no,{propertyName:0,elapsedTime:0,pseudoElement:0}),Wb=at($b),ev=be({},yi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),tv=at(ev),av=be({},no,{newState:0,oldState:0,source:0}),ov=at(av),nv=[9,13,27,32],od=xa&&"CompositionEvent"in window,ar=null;xa&&"documentMode"in document&&(ar=document.documentMode);var rv=xa&&"TextEvent"in window&&!ar,Cf=xa&&(!od||ar&&8<ar&&11>=ar),o0=" ",n0=!1;function Sf(e,t){switch(e){case"keyup":return nv.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ef(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Wo=!1;function lv(e,t){switch(e){case"compositionend":return Ef(t);case"keypress":return t.which!==32?null:(n0=!0,o0);case"textInput":return e=t.data,e===o0&&n0?null:e;default:return null}}function iv(e,t){if(Wo)return e==="compositionend"||!od&&Sf(e,t)?(e=Nf(),bl=td=Ua=null,Wo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Cf&&t.locale!=="ko"?null:t.data;default:return null}}var sv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function r0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!sv[e.type]:t==="textarea"}function Af(e,t,a,o){$o?dn?dn.push(o):dn=[o]:$o=o,t=ii(t,"onChange"),0<t.length&&(a=new xi("onChange","change",null,a,o),e.push({event:a,listeners:t}))}var or=null,vr=null;function cv(e){jh(e,0)}function wi(e){var t=Pn(e);if(vf(t))return e}function l0(e,t){if(e==="change")return t}var zf=!1;if(xa){var Wi;if(xa){var es="oninput"in document;if(!es){var i0=document.createElement("div");i0.setAttribute("oninput","return;"),es=typeof i0.oninput=="function"}Wi=es}else Wi=!1;zf=Wi&&(!document.documentMode||9<document.documentMode)}function s0(){or&&(or.detachEvent("onpropertychange",Df),vr=or=null)}function Df(e){if(e.propertyName==="value"&&wi(vr)){var t=[];Af(t,vr,e,ed(e)),jf(cv,t)}}function dv(e,t,a){e==="focusin"?(s0(),or=t,vr=a,or.attachEvent("onpropertychange",Df)):e==="focusout"&&s0()}function uv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return wi(vr)}function mv(e,t){if(e==="click")return wi(t)}function fv(e,t){if(e==="input"||e==="change")return wi(t)}function pv(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var St=typeof Object.is=="function"?Object.is:pv;function xr(e,t){if(St(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),o=Object.keys(t);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var n=a[o];if(!Rs.call(t,n)||!St(e[n],t[n]))return!1}return!0}function Is(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function c0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function d0(e,t){var a=c0(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=t&&o>=t)return{node:a,offset:t-e};e=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=c0(a)}}function Mf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Mf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Tf(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Is(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Is(e.document)}return t}function nd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var hv=xa&&"documentMode"in document&&11>=document.documentMode,en=null,Gs=null,nr=null,Ys=!1;function u0(e,t,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ys||en==null||en!==Is(o)||(o=en,"selectionStart"in o&&nd(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),nr&&xr(nr,o)||(nr=o,o=ii(Gs,"onSelect"),0<o.length&&(t=new xi("onSelect","select",null,t,a),e.push({event:t,listeners:o}),t.target=en)))}function uo(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var tn={animationend:uo("Animation","AnimationEnd"),animationiteration:uo("Animation","AnimationIteration"),animationstart:uo("Animation","AnimationStart"),transitionrun:uo("Transition","TransitionRun"),transitionstart:uo("Transition","TransitionStart"),transitioncancel:uo("Transition","TransitionCancel"),transitionend:uo("Transition","TransitionEnd")},ts={},Of={};xa&&(Of=document.createElement("div").style,"AnimationEvent"in window||(delete tn.animationend.animation,delete tn.animationiteration.animation,delete tn.animationstart.animation),"TransitionEvent"in window||delete tn.transitionend.transition);function Ho(e){if(ts[e])return ts[e];if(!tn[e])return e;var t=tn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Of)return ts[e]=t[a];return e}var _f=Ho("animationend"),Bf=Ho("animationiteration"),Hf=Ho("animationstart"),gv=Ho("transitionrun"),bv=Ho("transitionstart"),vv=Ho("transitioncancel"),Rf=Ho("transitionend"),Uf=new Map,Zs="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Zs.push("scrollEnd");function Qt(e,t){Uf.set(e,t),Bo(t,[e])}var xv=0;function ya(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Zt.identifierPrefix;var a=xv++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function m0(e){if(e==null||typeof e=="string")return e;var t=null,a=bn;if(a!==null)for(var o=0;o<a.length;o++){var n=e[a[o]];if(n!=null){if(n==="none")return"none";t=t==null?n:t+(" "+n)}}return t??e.default}function Sa(e,t){return e=m0(e),t=m0(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var ql=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Mt=[],an=0,rd=0;function ki(){for(var e=an,t=rd=an=0;t<e;){var a=Mt[t];Mt[t++]=null;var o=Mt[t];Mt[t++]=null;var n=Mt[t];Mt[t++]=null;var r=Mt[t];if(Mt[t++]=null,o!==null&&n!==null){var i=o.pending;i===null?n.next=n:(n.next=i.next,i.next=n),o.pending=n}r!==0&&Lf(a,n,r)}}function ji(e,t,a,o){Mt[an++]=e,Mt[an++]=t,Mt[an++]=a,Mt[an++]=o,rd|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function ld(e,t,a,o){return ji(e,t,a,o),Vl(e)}function Ro(e,t){return ji(e,null,null,t),Vl(e)}function Lf(e,t,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var n=!1,r=e.return;r!==null;)r.childLanes|=a,o=r.alternate,o!==null&&(o.childLanes|=a),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(n=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,n&&t!==null&&(n=31-Nt(a),e=r.hiddenUpdates,o=e[n],o===null?e[n]=[t]:o.push(t),t.lane=a|536870912),r):null}function Vl(e){if(50<pr)throw pr=0,Al=null,Error(E(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var on={};function yv(e,t,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function st(e,t,a,o){return new yv(e,t,a,o)}function id(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ga(e,t){var a=e.alternate;return a===null?(a=st(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function qf(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function xl(e,t,a,o,n,r){var i=0;if(o=e,typeof o=="function")id(o)&&(i=1);else if(typeof o=="string")i=Xx(e,a,oa.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(o){case Ts:return e=st(31,a,t,n),e.elementType=Ts,e.lanes=r,e;case Ko:return yo(a.children,n,r,t);case af:i=8,n|=24;break;case zs:return e=st(12,a,t,n|2),e.elementType=zs,e.lanes=r,e;case Ds:return e=st(13,a,t,n),e.elementType=Ds,e.lanes=r,e;case Ms:return e=st(19,a,t,n),e.elementType=Ms,e.lanes=r,e;case ib:case Os:return e=n|32,e=st(30,a,t,e),e.elementType=Os,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case Wt:i=10;break e;case of:i=9;break e;case Xc:i=11;break e;case Jc:i=14;break e;case _a:i=16,o=null;break e}i=29,a=Error(E(130,e===null?"null":typeof e,"")),o=null}return t=st(i,a,t,n),t.elementType=e,t.type=o,t.lanes=r,t}function yo(e,t,a,o){return e=st(7,e,o,t),e.lanes=a,e}function as(e,t,a){return e=st(6,e,null,t),e.lanes=a,e}function Vf(e){var t=st(18,null,null,0);return t.stateNode=e,t}function os(e,t,a){return t=st(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var f0=new WeakMap;function Bt(e,t){if(typeof e=="object"&&e!==null){var a=f0.get(e);return a!==void 0?a:(t={value:e,source:t,stack:Yu(t)},f0.set(e,t),t)}return{value:e,source:t,stack:Yu(t)}}var nn=[],rn=0,Il=null,yr=0,Tt=[],Ot=0,Wa=null,ta=1,aa="";function pa(e,t){nn[rn++]=yr,nn[rn++]=Il,Il=e,yr=t}function If(e,t,a){Tt[Ot++]=ta,Tt[Ot++]=aa,Tt[Ot++]=Wa,Wa=e;var o=ta;e=aa;var n=32-Nt(o)-1;o&=~(1<<n),a+=1;var r=32-Nt(t)+n;if(30<r){var i=n-n%5;r=(o&(1<<i)-1).toString(32),o>>=i,n-=i,ta=1<<32-Nt(t)+n|a<<n|o,aa=r+e}else ta=1<<r|a<<n|o,aa=e}function Ni(e){e.return!==null&&(pa(e,1),If(e,1,0))}function sd(e){for(;e===Il;)Il=nn[--rn],nn[rn]=null,yr=nn[--rn],nn[rn]=null;for(;e===Wa;)Wa=Tt[--Ot],Tt[Ot]=null,aa=Tt[--Ot],Tt[Ot]=null,ta=Tt[--Ot],Tt[Ot]=null}function Gf(e,t){Tt[Ot++]=ta,Tt[Ot++]=aa,Tt[Ot++]=Wa,ta=t.id,aa=t.overflow,Wa=e}var Ve=null,we=null,ee=!1,Ya=null,Ht=!1,Qs=Error(E(519));function eo(e){var t=Error(E(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw wr(Bt(t,e)),Qs}function p0(e){var t=e.stateNode,a=e.type,o=e.memoizedProps;switch(t[Ye]=e,t[ut]=o,a){case"dialog":ae("cancel",t),ae("close",t);break;case"iframe":case"object":case"embed":ae("load",t);break;case"video":case"audio":for(a=0;a<Cr.length;a++)ae(Cr[a],t);break;case"source":ae("error",t);break;case"img":case"image":case"link":ae("error",t),ae("load",t);break;case"details":ae("toggle",t);break;case"input":ae("invalid",t),xf(t,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":ae("invalid",t);break;case"textarea":ae("invalid",t),wf(t,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||o.suppressHydrationWarning===!0||Ch(t.textContent,a)?(o.popover!=null&&(ae("beforetoggle",t),ae("toggle",t)),o.onScroll!=null&&ae("scroll",t),o.onScrollEnd!=null&&ae("scrollend",t),o.onClick!=null&&(t.onclick=ea),t=!0):t=!1,t||eo(e,!0)}function Gl(e){for(Ve=e.return;Ve;)switch(Ve.tag){case 5:case 31:case 13:Ht=!1;return;case 27:case 3:Ht=!0;return;default:Ve=Ve.return}}function Io(e){if(e!==Ve)return!1;if(!ee)return Gl(e),ee=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Dc(e.type,e.memoizedProps)),a=!a),a&&we&&eo(e),Gl(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));we=sm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));we=sm(e)}else t===27?(t=we,ro(e.type)?(e=_c,_c=null,we=e):we=t):we=Ve?Ut(e.stateNode.nextSibling):null;return!0}function So(){we=Ve=null,ee=!1}function ns(){var e=Ya;return e!==null&&(lt===null?lt=e:lt.push.apply(lt,e),Ya=null),e}function wr(e){Ya===null?Ya=[e]:Ya.push(e)}var Fs=ca(null),Uo=null,ha=null;function La(e,t,a){je(Fs,t._currentValue),t._currentValue=a}function ba(e){e._currentValue=Fs.current,Qe(Fs)}function yl(e,t,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===a)break;e=e.return}}function Xs(e,t,a,o){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var r=n.dependencies;if(r!==null){var i=n.child;r=r.firstContext;e:for(;r!==null;){var s=r;r=n;for(var c=0;c<t.length;c++)if(s.context===t[c]){r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),yl(r.return,a,e),o||(i=null);break e}r=s.next}}else if(n.tag===18){if(i=n.return,i===null)throw Error(E(341));i.lanes|=a,r=i.alternate,r!==null&&(r.lanes|=a),yl(i,a,e),i=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=a,i=n.alternate,i!==null&&(i.lanes|=a),yl(n.return,a,e),i=n.child,i=i!==null?i.sibling:null):i=n.child;if(i!==null)i.return=n;else for(i=n;i!==null;){if(i===e){i=null;break}if(n=i.sibling,n!==null){n.return=i.return,i=n;break}i=i.return}n=i}}function Eo(e,t,a,o){e=null;for(var n=t,r=!1;n!==null;){if(!r){if(n.flags&524288)r=!0;else if(n.flags&262144)break}if(n.tag===10){var i=n.alternate;if(i===null)throw Error(E(387));if(i=i.memoizedProps,i!==null){var s=n.type;St(n.pendingProps.value,i.value)||(e!==null?e.push(s):e=[s])}}else if(n===Bl.current){if(i=n.alternate,i===null)throw Error(E(387));i.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(An):e=[An])}n=n.return}return e!==null&&Xs(t,e,a,o),t.flags|=262144,e!==null}function Yl(e){for(e=e.firstContext;e!==null;){if(!St(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ao(e){Uo=e,ha=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ze(e){return Yf(Uo,e)}function ol(e,t){return Uo===null&&Ao(e),Yf(e,t)}function Yf(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},ha===null){if(e===null)throw Error(E(308));ha=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ha=ha.next=t;return a}var wv=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},kv=Re.unstable_scheduleCallback,jv=Re.unstable_NormalPriority,Te={$$typeof:Wt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function cd(){return{controller:new wv,data:new Map,refCount:0}}function Lr(e){e.refCount--,e.refCount===0&&kv(jv,function(){e.controller.abort()})}function h0(e,t){if(e.pendingLanes&4194048){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var o=t[e];a.indexOf(o)===-1&&a.push(o)}}}var $n=null;function Nv(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var rr=null,Js=0,zo=0,un=null;function Cv(e,t){if(rr===null){var a=rr=[];Js=0,zo=Rd(),un={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Js++,t.then(g0,g0),t}function g0(){if(--Js===0&&($n=null,rr!==null)){un!==null&&(un.status="fulfilled");var e=rr;rr=null,zo=0,un=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Sv(e,t){var a=[],o={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){o.status="fulfilled",o.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(o.status="rejected",o.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),o}var b0=X.S;X.S=function(e,t){if(sh=kt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Cv(e,t),$n!==null)for(var a=Cn;a!==null;)h0(a,$n),a=a.next;if(a=e.types,a!==null){for(var o=Cn;o!==null;)h0(o,a),o=o.next;if(zo!==0){o=$n,o===null&&(o=$n=[]);for(var n=0;n<a.length;n++){var r=a[n];o.indexOf(r)===-1&&o.push(r)}}}b0!==null&&b0(e,t)};var wo=ca(null);function dd(){var e=wo.current;return e!==null?e:ge.pooledCache}function wl(e,t){t===null?je(wo,wo.current):je(wo,t.pool)}function Zf(){var e=dd();return e===null?null:{parent:Te._currentValue,pool:e}}var Bn=Error(E(460)),ud=Error(E(474)),Ci=Error(E(542)),Zl={then:function(){}};function v0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Qf(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(ea,ea),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,y0(e),e===void 0&&!("reason"in t)?Error(E(600)):e;default:if(typeof t.status=="string")t.then(ea,ea);else{if(e=ge,e!==null&&100<e.shellSuspendCounter)throw Error(E(482));e=t,e.status="pending",e.then(function(o){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=o}},function(o){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=o}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,y0(e),e}throw ko=t,Bn}}function ho(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ko=a,Bn):a}}var ko=null;function x0(){if(ko===null)throw Error(E(459));var e=ko;return ko=null,e}function y0(e){if(e===Bn||e===Ci)throw Error(E(483))}var mn=null,kr=0;function nl(e){var t=kr;return kr+=1,mn===null&&(mn=[]),Qf(mn,e,t)}function Ma(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function rl(e,t){throw t.$$typeof===lb?Error(E(525)):(e=Object.prototype.toString.call(t),Error(E(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Ff(e){function t(p,f){if(e){var v=p.deletions;v===null?(p.deletions=[f],p.flags|=16):v.push(f)}}function a(p,f){if(!e)return null;for(;f!==null;)t(p,f),f=f.sibling;return null}function o(p){for(var f=new Map;p!==null;)p.key===null?f.set(p.index,p):f.set(p.key,p),p=p.sibling;return f}function n(p,f){return p=ga(p,f),p.index=0,p.sibling=null,p}function r(p,f,v){return p.index=v,e?(v=p.alternate,v!==null?(v=v.index,v<f?(p.flags|=2,f):v):(p.flags|=134217730,f)):(p.flags|=1048576,f)}function i(p){return e&&p.alternate===null&&(p.flags|=134217730),p}function s(p,f,v,x){return f===null||f.tag!==6?(f=as(v,p.mode,x),f.return=p,f):(f=n(f,v),f.return=p,f)}function c(p,f,v,x){var C=v.type;return C===Ko?(p=g(p,f,v.props.children,x,v.key),Ma(p,v),p):f!==null&&(f.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===_a&&ho(C)===f.type)?(f=n(f,v.props),Ma(f,v),f.return=p,f):(f=xl(v.type,v.key,v.props,null,p.mode,x),Ma(f,v),f.return=p,f)}function d(p,f,v,x){return f===null||f.tag!==4||f.stateNode.containerInfo!==v.containerInfo||f.stateNode.implementation!==v.implementation?(f=os(v,p.mode,x),f.return=p,f):(f=n(f,v.children||[]),f.return=p,f)}function g(p,f,v,x,C){return f===null||f.tag!==7?(f=yo(v,p.mode,x,C),f.return=p,f):(f=n(f,v),f.return=p,f)}function b(p,f,v){if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return f=as(""+f,p.mode,v),f.return=p,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Pr:return v=xl(f.type,f.key,f.props,null,p.mode,v),Ma(v,f),v.return=p,v;case Jn:return f=os(f,p.mode,v),f.return=p,f;case _a:return f=ho(f),b(p,f,v)}if(Kn(f)||In(f))return f=yo(f,p.mode,v,null),f.return=p,f;if(typeof f.then=="function")return b(p,nl(f),v);if(f.$$typeof===Wt)return b(p,ol(p,f),v);rl(p,f)}return null}function m(p,f,v,x){var C=f!==null?f.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return C!==null?null:s(p,f,""+v,x);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Pr:return v.key===C?c(p,f,v,x):null;case Jn:return v.key===C?d(p,f,v,x):null;case _a:return v=ho(v),m(p,f,v,x)}if(Kn(v)||In(v))return C!==null?null:g(p,f,v,x,null);if(typeof v.then=="function")return m(p,f,nl(v),x);if(v.$$typeof===Wt)return m(p,f,ol(p,v),x);rl(p,v)}return null}function h(p,f,v,x,C){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return p=p.get(v)||null,s(f,p,""+x,C);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Pr:return p=p.get(x.key===null?v:x.key)||null,c(f,p,x,C);case Jn:return p=p.get(x.key===null?v:x.key)||null,d(f,p,x,C);case _a:return x=ho(x),h(p,f,v,x,C)}if(Kn(x)||In(x))return p=p.get(v)||null,g(f,p,x,C,null);if(typeof x.then=="function")return h(p,f,v,nl(x),C);if(x.$$typeof===Wt)return h(p,f,v,ol(f,x),C);rl(f,x)}return null}function y(p,f,v,x){for(var C=null,B=null,A=f,U=f=0,Y=null;A!==null&&U<v.length;U++){A.index>U?(Y=A,A=null):Y=A.sibling;var V=m(p,A,v[U],x);if(V===null){A===null&&(A=Y);break}e&&A&&V.alternate===null&&t(p,A),f=r(V,f,U),B===null?C=V:B.sibling=V,B=V,A=Y}if(U===v.length)return a(p,A),ee&&pa(p,U),C;if(A===null){for(;U<v.length;U++)A=b(p,v[U],x),A!==null&&(f=r(A,f,U),B===null?C=A:B.sibling=A,B=A);return ee&&pa(p,U),C}for(A=o(A);U<v.length;U++)Y=h(A,p,U,v[U],x),Y!==null&&(e&&(V=Y.alternate,V!==null&&A.delete(V.key===null?U:V.key)),f=r(Y,f,U),B===null?C=Y:B.sibling=Y,B=Y);return e&&A.forEach(function(te){return t(p,te)}),ee&&pa(p,U),C}function k(p,f,v,x){if(v==null)throw Error(E(151));for(var C=null,B=null,A=f,U=f=0,Y=null,V=v.next();A!==null&&!V.done;U++,V=v.next()){A.index>U?(Y=A,A=null):Y=A.sibling;var te=m(p,A,V.value,x);if(te===null){A===null&&(A=Y);break}e&&A&&te.alternate===null&&t(p,A),f=r(te,f,U),B===null?C=te:B.sibling=te,B=te,A=Y}if(V.done)return a(p,A),ee&&pa(p,U),C;if(A===null){for(;!V.done;U++,V=v.next())V=b(p,V.value,x),V!==null&&(f=r(V,f,U),B===null?C=V:B.sibling=V,B=V);return ee&&pa(p,U),C}for(A=o(A);!V.done;U++,V=v.next())V=h(A,p,U,V.value,x),V!==null&&(e&&(Y=V.alternate,Y!==null&&A.delete(Y.key===null?U:Y.key)),f=r(V,f,U),B===null?C=V:B.sibling=V,B=V);return e&&A.forEach(function(D){return t(p,D)}),ee&&pa(p,U),C}function S(p,f,v,x){if(typeof v=="object"&&v!==null&&v.type===Ko&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Pr:e:{for(var C=v.key;f!==null;){if(f.key===C){if(C=v.type,C===Ko){if(f.tag===7){a(p,f.sibling),x=n(f,v.props.children),Ma(x,v),x.return=p,p=x;break e}}else if(f.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===_a&&ho(C)===f.type){a(p,f.sibling),x=n(f,v.props),Ma(x,v),x.return=p,p=x;break e}a(p,f);break}else t(p,f);f=f.sibling}v.type===Ko?(x=yo(v.props.children,p.mode,x,v.key),Ma(x,v),x.return=p,p=x):(x=xl(v.type,v.key,v.props,null,p.mode,x),Ma(x,v),x.return=p,p=x)}return i(p);case Jn:e:{for(C=v.key;f!==null;){if(f.key===C)if(f.tag===4&&f.stateNode.containerInfo===v.containerInfo&&f.stateNode.implementation===v.implementation){a(p,f.sibling),x=n(f,v.children||[]),x.return=p,p=x;break e}else{a(p,f);break}else t(p,f);f=f.sibling}x=os(v,p.mode,x),x.return=p,p=x}return i(p);case _a:return v=ho(v),S(p,f,v,x)}if(Kn(v))return y(p,f,v,x);if(In(v)){if(C=In(v),typeof C!="function")throw Error(E(150));return v=C.call(v),k(p,f,v,x)}if(typeof v.then=="function")return S(p,f,nl(v),x);if(v.$$typeof===Wt)return S(p,f,ol(p,v),x);rl(p,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,f!==null&&f.tag===6?(a(p,f.sibling),x=n(f,v),x.return=p,p=x):(a(p,f),x=as(v,p.mode,x),x.return=p,p=x),i(p)):a(p,f)}return function(p,f,v,x){try{kr=0;var C=S(p,f,v,x);return mn=null,C}catch(A){if(A===Bn||A===Ci)throw A;var B=st(29,A,null,p.mode);return B.lanes=x,B.return=p,B}finally{}}}var Do=Ff(!0),Xf=Ff(!1),Ba=!1;function md(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ks(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Za(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Qa(e,t,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,ce&2){var n=o.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),o.pending=t,t=Vl(e),Lf(e,null,a),t}return ji(e,o,t,a),Vl(e)}function lr(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,uf(e,a)}}function rs(e,t){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var n=null,r=null;if(a=a.firstBaseUpdate,a!==null){do{var i={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};r===null?n=r=i:r=r.next=i,a=a.next}while(a!==null);r===null?n=r=t:r=r.next=t}else n=r=t;a={baseState:o.baseState,firstBaseUpdate:n,lastBaseUpdate:r,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Ps=!1;function ir(){if(Ps){var e=un;if(e!==null)throw e}}function sr(e,t,a,o){Ps=!1;var n=e.updateQueue;Ba=!1;var r=n.firstBaseUpdate,i=n.lastBaseUpdate,s=n.shared.pending;if(s!==null){n.shared.pending=null;var c=s,d=c.next;c.next=null,i===null?r=d:i.next=d,i=c;var g=e.alternate;g!==null&&(g=g.updateQueue,s=g.lastBaseUpdate,s!==i&&(s===null?g.firstBaseUpdate=d:s.next=d,g.lastBaseUpdate=c))}if(r!==null){var b=n.baseState;i=0,g=d=c=null,s=r;do{var m=s.lane&-536870913,h=m!==s.lane;if(h?(ne&m)===m:(o&m)===m){m!==0&&m===zo&&(Ps=!0),g!==null&&(g=g.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var y=e,k=s;m=t;var S=a;switch(k.tag){case 1:if(y=k.payload,typeof y=="function"){b=y.call(S,b,m);break e}b=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=k.payload,m=typeof y=="function"?y.call(S,b,m):y,m==null)break e;b=be({},b,m);break e;case 2:Ba=!0}}m=s.callback,m!==null&&(e.flags|=64,h&&(e.flags|=8192),h=n.callbacks,h===null?n.callbacks=[m]:h.push(m))}else h={lane:m,tag:s.tag,payload:s.payload,callback:s.callback,next:null},g===null?(d=g=h,c=b):g=g.next=h,i|=m;if(s=s.next,s===null){if(s=n.shared.pending,s===null)break;h=s,s=h.next,h.next=null,n.lastBaseUpdate=h,n.shared.pending=null}}while(!0);g===null&&(c=b),n.baseState=c,n.firstBaseUpdate=d,n.lastBaseUpdate=g,r===null&&(n.shared.lanes=0),oo|=i,e.lanes=i,e.memoizedState=b}}function Jf(e,t){if(typeof e!="function")throw Error(E(191,e));e.call(t)}function Kf(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Jf(a[e],t)}var to=ca(null),Ql=ca(0);function w0(e,t){e=Na,je(Ql,e),je(to,t),Na=e|t.baseLanes}function $s(){je(Ql,Na),je(to,to.current)}function fd(){Na=Ql.current,Qe(to),Qe(Ql)}var Je=ca(null),Ke=null;function Fa(e){var t=e.alternate;je(Fe,Fe.current&1),je(Je,e),Ke===null&&(t===null||to.current!==null||t.memoizedState!==null)&&(Ke=e)}function Ws(e){je(Fe,Fe.current),je(Je,e),Ke===null&&(Ke=e)}function Pf(e){e.tag===22?(je(Fe,Fe.current),je(Je,e),Ke===null&&(Ke=e)):Xa()}function Xa(){je(Fe,Fe.current),je(Je,Je.current)}function bt(e){Qe(Je),Ke===e&&(Ke=null),Qe(Fe)}var Fe=ca(0);function jr(e,t){je(Je,Je.current),je(Fe,t)}function pd(e){Qe(Fe),Qe(Je),Ke===e&&(Ke=null)}function Fl(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Oc(a)||Vd(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var wa=0,$=null,he=null,Me=null,Xl=!1,fn=!1,Mo=!1,Jl=0,Nr=0,pn=null,Ev=0;function Se(){throw Error(E(321))}function hd(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!St(e[a],t[a]))return!1;return!0}function gd(e,t,a,o,n,r){return wa=r,$=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,X.H=e===null||e.memoizedState===null?Ap:zp,Mo=!1,r=a(o,n),Mo=!1,fn&&(r=Wf(t,a,o,n)),$f(e),r}function $f(e){X.H=Kl;var t=he!==null&&he.next!==null;if(wa=0,Me=he=$=null,Xl=!1,Nr=0,pn=null,t)throw Error(E(300));e===null||Oe||(e=e.dependencies,e!==null&&Yl(e)&&(Oe=!0))}function Wf(e,t,a,o){$=e;var n=0;do{if(fn&&(pn=null),Nr=0,fn=!1,25<=n)throw Error(E(301));if(n+=1,Me=he=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}X.H=Bv,r=t(a,o)}while(fn);return r}function Av(){var e=X.H,t=e.useState()[0];return t=typeof t.then=="function"?qr(t):t,e=e.useState()[0],(he!==null?he.memoizedState:null)!==e&&($.flags|=1024),t}function bd(){var e=Jl!==0;return Jl=0,e}function vd(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function xd(e){if(Xl){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Xl=!1}wa=0,Me=he=$=null,fn=!1,Nr=Jl=0,pn=null}function et(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Me===null?$.memoizedState=Me=e:Me=Me.next=e,Me}function De(){if(he===null){var e=$.alternate;e=e!==null?e.memoizedState:null}else e=he.next;var t=Me===null?$.memoizedState:Me.next;if(t!==null)Me=t,he=e;else{if(e===null)throw $.alternate===null?Error(E(467)):Error(E(310));he=e,e={memoizedState:he.memoizedState,baseState:he.baseState,baseQueue:he.baseQueue,queue:he.queue,next:null},Me===null?$.memoizedState=Me=e:Me=Me.next=e}return Me}function Si(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function qr(e){var t=Nr;return Nr+=1,pn===null&&(pn=[]),e=Qf(pn,e,t),t=$,(Me===null?t.memoizedState:Me.next)===null&&(t=t.alternate,X.H=t===null||t.memoizedState===null?Ap:zp),e}function Ei(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return qr(e);if(e.$$typeof===cb)return;if(e.$$typeof===Wt)return Ze(e)}throw Error(E(438,String(e)))}function yd(e){var t=null,a=$.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var o=$.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(t={data:o.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Si(),$.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),o=0;o<e;o++)a[o]=sb;return t.index++,a}function ka(e,t){return typeof t=="function"?t(e):t}function kl(e){var t=De();return wd(t,he,e)}function wd(e,t,a){var o=e.queue;if(o===null)throw Error(E(311));o.lastRenderedReducer=a;var n=e.baseQueue,r=o.pending;if(r!==null){if(n!==null){var i=n.next;n.next=r.next,r.next=i}t.baseQueue=n=r,o.pending=null}if(r=e.baseState,n===null)e.memoizedState=r;else{t=n.next;var s=i=null,c=null,d=t,g=!1;do{var b=d.lane&-536870913;if(b!==d.lane?(ne&b)===b:(wa&b)===b){var m=d.revertLane;if(m===0)c!==null&&(c=c.next={lane:0,revertLane:0,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),b===zo&&(g=!0);else if((wa&m)===m){d=d.next,m===zo&&(g=!0);continue}else b={lane:0,revertLane:d.revertLane,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},c===null?(s=c=b,i=r):c=c.next=b,$.lanes|=m,oo|=m;b=d.action,Mo&&a(r,b),r=d.hasEagerState?d.eagerState:a(r,b)}else m={lane:b,revertLane:d.revertLane,gesture:d.gesture,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},c===null?(s=c=m,i=r):c=c.next=m,$.lanes|=b,oo|=b;d=d.next}while(d!==null&&d!==t);if(c===null?i=r:c.next=s,!St(r,e.memoizedState)&&(Oe=!0,g&&(a=un,a!==null)))throw a;e.memoizedState=r,e.baseState=i,e.baseQueue=c,o.lastRenderedState=r}return n===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function ls(e){var t=De(),a=t.queue;if(a===null)throw Error(E(311));a.lastRenderedReducer=e;var o=a.dispatch,n=a.pending,r=t.memoizedState;if(n!==null){a.pending=null;var i=n=n.next;do r=e(r,i.action),i=i.next;while(i!==n);St(r,t.memoizedState)||(Oe=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),a.lastRenderedState=r}return[r,o]}function ep(e,t,a){var o=$,n=De(),r=ee;if(r){if(a===void 0)throw Error(E(407));a=a()}else a=t();var i=!St((he||n).memoizedState,a);if(i&&(n.memoizedState=a,Oe=!0),n=n.queue,kd(op.bind(null,o,n,e),[e]),e=n.getSnapshot!==t||i||Me!==null&&(Me.memoizedState.tag&1)!==0,wn(e?9:8,{destroy:void 0},ap.bind(null,o,n,a,t),null),e){if(o.flags|=2048,ge===null)throw Error(E(349));r||wa&127||tp(o,t,a)}return a}function tp(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=$.updateQueue,t===null?(t=Si(),$.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function ap(e,t,a,o){t.value=a,t.getSnapshot=o,np(t)&&rp(e)}function op(e,t,a){return a(function(){np(t)&&rp(e)})}function np(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!St(e,a)}catch{return!0}}function rp(e){var t=Ro(e,2);t!==null&&ct(t,e,2)}function ec(e){var t=et();if(typeof e=="function"){var a=e;if(e=a(),Mo){Ra(!0);try{a()}finally{Ra(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:e},t}function lp(e,t,a,o){return e.baseState=a,wd(e,he,typeof o=="function"?o:ka)}function zv(e,t,a,o,n){if(zi(e))throw Error(E(485));if(e=t.action,e!==null){var r={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){r.listeners.push(i)}};X.T!==null?a(!0):r.isTransition=!1,o(r),a=t.pending,a===null?(r.next=t.pending=r,ip(t,r)):(r.next=a.next,t.pending=a.next=r)}}function ip(e,t){var a=t.action,o=t.payload,n=e.state;if(t.isTransition){var r=X.T,i={};i.types=r!==null?r.types:null,X.T=i;try{var s=a(n,o),c=X.S;c!==null&&c(i,s),k0(e,t,s)}catch(d){tc(e,t,d)}finally{r!==null&&i.types!==null&&(r.types=i.types),X.T=r}}else try{r=a(n,o),k0(e,t,r)}catch(d){tc(e,t,d)}}function k0(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){j0(e,t,o)},function(o){return tc(e,t,o)}):j0(e,t,a)}function j0(e,t,a){t.status="fulfilled",t.value=a,sp(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,ip(e,a)))}function tc(e,t,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do t.status="rejected",t.reason=a,sp(t),t=t.next;while(t!==o)}e.action=null}function sp(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function cp(e,t){return t}function N0(e,t){if(ee){var a=ge.formState;if(a!==null){e:{var o=$;if(ee){if(we){t:{for(var n=we,r=Ht;n.nodeType!==8;){if(!r){n=null;break t}if(n=Ut(n.nextSibling),n===null){n=null;break t}}r=n.data,n=r==="F!"||r==="F"?n:null}if(n){we=Ut(n.nextSibling),o=n.data==="F!";break e}}eo(o)}o=!1}o&&(t=a[0])}}return a=et(),a.memoizedState=a.baseState=t,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:cp,lastRenderedState:t},a.queue=o,a=Cp.bind(null,$,o),o.dispatch=a,o=ec(!1),r=Sd.bind(null,$,!1,o.queue),o=et(),n={state:t,dispatch:null,action:e,pending:null},o.queue=n,a=zv.bind(null,$,n,r,a),n.dispatch=a,o.memoizedState=e,[t,a,!1]}function C0(e){var t=De();return dp(t,he,e)}function dp(e,t,a){if(t=wd(e,t,cp)[0],e=kl(ka)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var o=qr(t)}catch(i){throw i===Bn?Ci:i}else o=t;t=De();var n=t.queue,r=n.dispatch;return a!==t.memoizedState&&($.flags|=2048,wn(9,{destroy:void 0},Dv.bind(null,n,a),null)),[o,r,e]}function Dv(e,t){e.action=t}function S0(e){var t=De(),a=he;if(a!==null)return dp(t,a,e);De(),t=t.memoizedState,a=De();var o=a.queue.dispatch;return a.memoizedState=e,[t,o,!1]}function wn(e,t,a,o){return e={tag:e,create:a,deps:o,inst:t,next:null},t=$.updateQueue,t===null&&(t=Si(),$.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,t.lastEffect=e),e}function up(){return De().memoizedState}function jl(e,t,a,o){var n=et();$.flags|=e,n.memoizedState=wn(1|t,{destroy:void 0},a,o===void 0?null:o)}function Ai(e,t,a,o){var n=De();o=o===void 0?null:o;var r=n.memoizedState.inst;he!==null&&o!==null&&hd(o,he.memoizedState.deps)?n.memoizedState=wn(t,r,a,o):($.flags|=e,n.memoizedState=wn(1|t,r,a,o))}function E0(e,t){jl(8390656,8,e,t)}function kd(e,t){Ai(2048,8,e,t)}function Mv(e){$.flags|=4;var t=$.updateQueue;if(t===null)t=Si(),$.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function mp(e){var t=De().memoizedState;return Mv({ref:t,nextImpl:e}),function(){if(ce&2)throw Error(E(440));return t.impl.apply(void 0,arguments)}}function fp(e,t){return Ai(4,2,e,t)}function pp(e,t){return Ai(4,4,e,t)}function hp(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function gp(e,t,a){a=a!=null?a.concat([e]):null,Ai(4,4,hp.bind(null,t,e),a)}function jd(){}function bp(e,t){var a=De();t=t===void 0?null:t;var o=a.memoizedState;return t!==null&&hd(t,o[1])?o[0]:(a.memoizedState=[e,t],e)}function vp(e,t){var a=De();t=t===void 0?null:t;var o=a.memoizedState;if(t!==null&&hd(t,o[1]))return o[0];if(o=e(),Mo){Ra(!0);try{e()}finally{Ra(!1)}}return a.memoizedState=[o,t],o}function Nd(e,t,a){return a===void 0||wa&1073741824&&!(ne&261930)?e.memoizedState=t:(e.memoizedState=a,e=dh(),$.lanes|=e,oo|=e,a)}function xp(e,t,a,o){return St(a,t)?a:to.current!==null?(e=Nd(e,a,o),St(e,t)||(Oe=!0),e):!(wa&106)||wa&1073741824&&!(ne&261930)?(Oe=!0,e.memoizedState=a):(e=dh(),$.lanes|=e,oo|=e,t)}function yp(e,t,a,o,n){var r=de.p;de.p=r!==0&&8>r?r:8;var i=X.T,s={};s.types=i!==null?i.types:null,X.T=s,Sd(e,!1,t,a);try{var c=n(),d=X.S;if(d!==null&&d(s,c),c!==null&&typeof c=="object"&&typeof c.then=="function"){var g=Sv(c,o);cr(e,t,g,Ct(e))}else cr(e,t,o,Ct(e))}catch(b){cr(e,t,{then:function(){},status:"rejected",reason:b},Ct())}finally{de.p=r,i!==null&&s.types!==null&&(i.types=s.types),X.T=i}}function Tv(){}function ac(e,t,a,o){if(e.tag!==5)throw Error(E(476));var n=wp(e).queue;yp(e,n,t,xo,a===null?Tv:function(){return kp(e),a(o)})}function wp(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:xo,baseState:xo,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:xo},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function kp(e){var t=wp(e);t.next===null&&(t=e.alternate.memoizedState),cr(e,t.next.queue,{},Ct())}function Cd(){return Ze(An)}function jp(){return De().memoizedState}function Np(){return De().memoizedState}function Ov(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Ct();e=Za(a);var o=Qa(t,e,a);o!==null&&(ct(o,t,a),lr(o,t,a)),t={cache:cd()},e.payload=t;return}t=t.return}}function _v(e,t,a){var o=Ct();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},zi(e)?Sp(t,a):(a=ld(e,t,a,o),a!==null&&(ct(a,e,o),Ep(a,t,o)))}function Cp(e,t,a){var o=Ct();cr(e,t,a,o)}function cr(e,t,a,o){var n={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(zi(e))Sp(t,n);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var i=t.lastRenderedState,s=r(i,a);if(n.hasEagerState=!0,n.eagerState=s,St(s,i))return ji(e,t,n,0),ge===null&&ki(),!1}catch{}finally{}if(a=ld(e,t,n,o),a!==null)return ct(a,e,o),Ep(a,t,o),!0}return!1}function Sd(e,t,a,o){if(o={lane:2,revertLane:Rd(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},zi(e)){if(t)throw Error(E(479))}else t=ld(e,a,o,2),t!==null&&ct(t,e,2)}function zi(e){var t=e.alternate;return e===$||t!==null&&t===$}function Sp(e,t){fn=Xl=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Ep(e,t,a){if(a&4194048){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,uf(e,a)}}var Kl={readContext:Ze,use:Ei,useCallback:Se,useContext:Se,useEffect:Se,useImperativeHandle:Se,useLayoutEffect:Se,useInsertionEffect:Se,useMemo:Se,useReducer:Se,useRef:Se,useState:Se,useDebugValue:Se,useDeferredValue:Se,useTransition:Se,useSyncExternalStore:Se,useId:Se,useHostTransitionStatus:Se,useFormState:Se,useActionState:Se,useOptimistic:Se,useMemoCache:Se,useCacheRefresh:Se,useEffectEvent:Se},Ap={readContext:Ze,use:Ei,useCallback:function(e,t){return et().memoizedState=[e,t===void 0?null:t],e},useContext:Ze,useEffect:E0,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,jl(4194308,4,hp.bind(null,t,e),a)},useLayoutEffect:function(e,t){return jl(4194308,4,e,t)},useInsertionEffect:function(e,t){jl(4,2,e,t)},useMemo:function(e,t){var a=et();t=t===void 0?null:t;var o=e();if(Mo){Ra(!0);try{e()}finally{Ra(!1)}}return a.memoizedState=[o,t],o},useReducer:function(e,t,a){var o=et();if(a!==void 0){var n=a(t);if(Mo){Ra(!0);try{a(t)}finally{Ra(!1)}}}else n=t;return o.memoizedState=o.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},o.queue=e,e=e.dispatch=_v.bind(null,$,e),[o.memoizedState,e]},useRef:function(e){var t=et();return e={current:e},t.memoizedState=e},useState:function(e){e=ec(e);var t=e.queue,a=Cp.bind(null,$,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:jd,useDeferredValue:function(e,t){var a=et();return Nd(a,e,t)},useTransition:function(){var e=ec(!1);return e=yp.bind(null,$,e.queue,!0,!1),et().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var o=$,n=et();if(ee){if(a===void 0)throw Error(E(407));a=a()}else{if(a=t(),ge===null)throw Error(E(349));ne&127||tp(o,t,a)}n.memoizedState=a;var r={value:a,getSnapshot:t};return n.queue=r,E0(op.bind(null,o,r,e),[e]),o.flags|=2048,wn(9,{destroy:void 0},ap.bind(null,o,r,a,t),null),a},useId:function(){var e=et(),t=ge.identifierPrefix;if(ee){var a=aa,o=ta;a=(o&~(1<<32-Nt(o)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Jl++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Ev++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Cd,useFormState:N0,useActionState:N0,useOptimistic:function(e){var t=et();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Sd.bind(null,$,!0,a),a.dispatch=t,[e,t]},useMemoCache:yd,useCacheRefresh:function(){return et().memoizedState=Ov.bind(null,$)},useEffectEvent:function(e){var t=et(),a={impl:e};return t.memoizedState=a,function(){if(ce&2)throw Error(E(440));return a.impl.apply(void 0,arguments)}}},zp={readContext:Ze,use:Ei,useCallback:bp,useContext:Ze,useEffect:kd,useImperativeHandle:gp,useInsertionEffect:fp,useLayoutEffect:pp,useMemo:vp,useReducer:kl,useRef:up,useState:function(){return kl(ka)},useDebugValue:jd,useDeferredValue:function(e,t){var a=De();return xp(a,he.memoizedState,e,t)},useTransition:function(){var e=kl(ka)[0],t=De().memoizedState;return[typeof e=="boolean"?e:qr(e),t]},useSyncExternalStore:ep,useId:jp,useHostTransitionStatus:Cd,useFormState:C0,useActionState:C0,useOptimistic:function(e,t){var a=De();return lp(a,he,e,t)},useMemoCache:yd,useCacheRefresh:Np,useEffectEvent:mp},Bv={readContext:Ze,use:Ei,useCallback:bp,useContext:Ze,useEffect:kd,useImperativeHandle:gp,useInsertionEffect:fp,useLayoutEffect:pp,useMemo:vp,useReducer:ls,useRef:up,useState:function(){return ls(ka)},useDebugValue:jd,useDeferredValue:function(e,t){var a=De();return he===null?Nd(a,e,t):xp(a,he.memoizedState,e,t)},useTransition:function(){var e=ls(ka)[0],t=De().memoizedState;return[typeof e=="boolean"?e:qr(e),t]},useSyncExternalStore:ep,useId:jp,useHostTransitionStatus:Cd,useFormState:S0,useActionState:S0,useOptimistic:function(e,t){var a=De();return he!==null?lp(a,he,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:yd,useCacheRefresh:Np,useEffectEvent:mp};function is(e,t,a,o){t=e.memoizedState,a=a(o,t),a=a==null?t:be({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var oc={enqueueSetState:function(e,t,a){e=e._reactInternals;var o=Ct(),n=Za(o);n.payload=t,a!=null&&(n.callback=a),t=Qa(e,n,o),t!==null&&(ct(t,e,o),lr(t,e,o))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var o=Ct(),n=Za(o);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=Qa(e,n,o),t!==null&&(ct(t,e,o),lr(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Ct(),o=Za(a);o.tag=2,t!=null&&(o.callback=t),t=Qa(e,o,a),t!==null&&(ct(t,e,a),lr(t,e,a))}};function A0(e,t,a,o,n,r,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,r,i):t.prototype&&t.prototype.isPureReactComponent?!xr(a,o)||!xr(n,r):!0}function z0(e,t,a,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,o),t.state!==e&&oc.enqueueReplaceState(t,t.state,null)}function To(e,t){var a=t;if("ref"in t){a={};for(var o in t)o!=="ref"&&(a[o]=t[o])}if(e=e.defaultProps){a===t&&(a=be({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}function Dp(e){ql(e)}function Mp(e){console.error(e)}function Tp(e){ql(e)}function Pl(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(o){setTimeout(function(){throw o})}}function D0(e,t,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function nc(e,t,a){return a=Za(a),a.tag=3,a.payload={element:null},a.callback=function(){Pl(e,t)},a}function Op(e){return e=Za(e),e.tag=3,e}function _p(e,t,a,o){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var r=o.value;e.payload=function(){return n(r)},e.callback=function(){D0(t,a,o)}}var i=a.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){D0(t,a,o),typeof n!="function"&&(Ja===null?Ja=new Set([this]):Ja.add(this));var s=o.stack;this.componentDidCatch(o.value,{componentStack:s!==null?s:""})})}function Hv(e,t,a,o,n){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(t=a.alternate,t!==null&&Eo(t,a,n,!0),a=Je.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Ke===null?ri():a.alternate===null&&Ee===0&&(Ee=3),a.flags&=-257,a.flags|=65536,a.lanes=n,o===Zl?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([o]):t.add(o),ps(e,o,n)),!1;case 22:return a.flags|=65536,o===Zl?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([o]):a.add(o)),ps(e,o,n)),!1}throw Error(E(435,a.tag))}return ps(e,o,n),ri(),!1}if(ee)return t=Je.current,t!==null?(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=n,o!==Qs&&(e=Error(E(422),{cause:o}),wr(Bt(e,a)))):(o!==Qs&&(t=Error(E(423),{cause:o}),wr(Bt(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,o=Bt(o,a),n=nc(e.stateNode,o,n),rs(e,n),Ee!==4&&(Ee=2)),!1;var r=Error(E(520),{cause:o});if(r=Bt(r,a),fr===null?fr=[r]:fr.push(r),Ee!==4&&(Ee=2),t===null)return!0;o=Bt(o,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=nc(a.stateNode,o,e),rs(a,e),!1;case 1:if(t=a.type,r=a.stateNode,!(a.flags&128)&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Ja===null||!Ja.has(r))))return a.flags|=65536,n&=-n,a.lanes|=n,n=Op(n),_p(n,e,a,o),rs(a,n),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Ed=Error(E(461)),Oe=!1;function Be(e,t,a,o){t.child=e===null?Xf(t,null,a,o):Do(t,e.child,a,o)}function M0(e,t,a,o,n){a=a.render;var r=t.ref;if("ref"in o){var i={};for(var s in o)s!=="ref"&&(i[s]=o[s])}else i=o;return Ao(t),o=gd(e,t,a,i,r,n),s=bd(),e!==null&&!Oe?(vd(e,t,n),ja(e,t,n)):(ee&&s&&Ni(t),t.flags|=1,Be(e,t,o,n),t.child)}function T0(e,t,a,o,n){if(e===null){var r=a.type;return typeof r=="function"&&!id(r)&&r.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=r,Bp(e,t,r,o,n)):(e=xl(a.type,null,o,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!zd(e,n)){var i=r.memoizedProps;if(a=a.compare,a=a!==null?a:xr,a(i,o)&&e.ref===t.ref)return ja(e,t,n)}return t.flags|=1,e=ga(r,o),e.ref=t.ref,e.return=t,t.child=e}function Bp(e,t,a,o,n){if(e!==null){var r=e.memoizedProps;if(xr(r,o)&&e.ref===t.ref)if(Oe=!1,t.pendingProps=o=r,zd(e,n))e.flags&131072&&(Oe=!0);else return t.lanes=e.lanes,ja(e,t,n)}return rc(e,t,a,o,n)}function Hp(e,t,a,o){var n=o.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if(t.flags&128){if(r=r!==null?r.baseLanes|a:a,e!==null){for(o=t.child=e.child,n=0;o!==null;)n=n|o.lanes|o.childLanes,o=o.sibling;o=n&~r}else o=0,t.child=null;return O0(e,t,r,a,o)}if(a&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&wl(t,r!==null?r.cachePool:null),r!==null?w0(t,r):$s(),Pf(t);else return o=t.lanes=536870912,O0(e,t,r!==null?r.baseLanes|a:a,a,o)}else r!==null?(wl(t,r.cachePool),w0(t,r),Xa(),t.memoizedState=null):(e!==null&&wl(t,null),$s(),Xa());return Be(e,t,n,a),t.child}function dr(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function O0(e,t,a,o,n){var r=dd();return r=r===null?null:{parent:Te._currentValue,pool:r},t.memoizedState={baseLanes:a,cachePool:r},e!==null&&wl(t,null),$s(),Pf(t),e!==null&&Eo(e,t,o,!0),t.childLanes=n,null}function Nl(e,t){return t=Di({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function _0(e,t,a){return Do(t,e.child,null,a),e=Nl(t,t.pendingProps),e.flags|=2,bt(t),t.memoizedState=null,e}function Rv(e,t,a){var o=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ee){if(o.mode==="hidden")return e=Nl(t,o),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},dr(null,e);if(Ws(t),(e=we)?(e=Bh(e,Ht),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Wa!==null?{id:ta,overflow:aa}:null,retryLane:536870912,hydrationErrors:null},a=Vf(e),a.return=t,t.child=a,Ve=t,we=null)):e=null,e===null)throw eo(t);return t.lanes=536870912,null}return Nl(t,o)}var r=e.memoizedState;if(r!==null){var i=r.dehydrated;if(Ws(t),n)if(t.flags&256)t.flags&=-257,t=_0(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(E(558));else if(Oe||Eo(e,t,a,!1),n=(a&e.childLanes)!==0,Oe||n){if(to.current===null){if(o=ge,o!==null&&(i=mf(o,a),i!==0&&i!==r.retryLane))throw r.retryLane=i,Ro(e,i),ct(o,e,i),Ed;ri()}t=_0(e,t,a)}else e=r.treeContext,we=Ut(i.nextSibling),Ve=t,ee=!0,Ya=null,Ht=!1,e!==null&&Gf(t,e),t=Nl(t,o),t.flags|=134221824;return t}return e=ga(e.child,{mode:o.mode,children:o.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Zo(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(E(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function rc(e,t,a,o,n){return Ao(t),a=gd(e,t,a,o,void 0,n),o=bd(),e!==null&&!Oe?(vd(e,t,n),ja(e,t,n)):(ee&&o&&Ni(t),t.flags|=1,Be(e,t,a,n),t.child)}function B0(e,t,a,o,n,r){return Ao(t),t.updateQueue=null,a=Wf(t,o,a,n),$f(e),o=bd(),e!==null&&!Oe?(vd(e,t,r),ja(e,t,r)):(ee&&o&&Ni(t),t.flags|=1,Be(e,t,a,r),t.child)}function H0(e,t,a,o,n){if(Ao(t),t.stateNode===null){var r=on,i=a.contextType;typeof i=="object"&&i!==null&&(r=Ze(i)),r=new a(o,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=oc,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=o,r.state=t.memoizedState,r.refs={},md(t),i=a.contextType,r.context=typeof i=="object"&&i!==null?Ze(i):on,r.state=t.memoizedState,i=a.getDerivedStateFromProps,typeof i=="function"&&(is(t,a,i,o),r.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(i=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),i!==r.state&&oc.enqueueReplaceState(r,r.state,null),sr(t,o,r,n),ir(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),o=!0}else if(e===null){r=t.stateNode;var s=t.memoizedProps,c=To(a,s);r.props=c;var d=r.context,g=a.contextType;i=on,typeof g=="object"&&g!==null&&(i=Ze(g));var b=a.getDerivedStateFromProps;g=typeof b=="function"||typeof r.getSnapshotBeforeUpdate=="function",s=t.pendingProps!==s,g||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(s||d!==i)&&z0(t,r,o,i),Ba=!1;var m=t.memoizedState;r.state=m,sr(t,o,r,n),ir(),d=t.memoizedState,s||m!==d||Ba?(typeof b=="function"&&(is(t,a,b,o),d=t.memoizedState),(c=Ba||A0(t,a,c,o,m,d,i))?(g||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=d),r.props=o,r.state=d,r.context=i,o=c):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{r=t.stateNode,Ks(e,t),i=t.memoizedProps,g=To(a,i),r.props=g,b=t.pendingProps,m=r.context,d=a.contextType,c=on,typeof d=="object"&&d!==null&&(c=Ze(d)),s=a.getDerivedStateFromProps,(d=typeof s=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(i!==b||m!==c)&&z0(t,r,o,c),Ba=!1,m=t.memoizedState,r.state=m,sr(t,o,r,n),ir();var h=t.memoizedState;i!==b||m!==h||Ba||e!==null&&e.dependencies!==null&&Yl(e.dependencies)?(typeof s=="function"&&(is(t,a,s,o),h=t.memoizedState),(g=Ba||A0(t,a,g,o,m,h,c)||e!==null&&e.dependencies!==null&&Yl(e.dependencies))?(d||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(o,h,c),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(o,h,c)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||i===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=h),r.props=o,r.state=h,r.context=c,o=g):(typeof r.componentDidUpdate!="function"||i===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),o=!1)}return r=o,Zo(e,t),o=(t.flags&128)!==0,r||o?(r=t.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&o?(t.child=Do(t,e.child,null,n),t.child=Do(t,null,a,n)):Be(e,t,a,n),t.memoizedState=r.state,e=t.child):e=ja(e,t,n),e}function R0(e,t,a,o){return So(),t.flags|=256,Be(e,t,a,o),t.child}var lc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ic(e){return{baseLanes:e,cachePool:Zf()}}function sc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=yt),e}function Rp(e,t,a){var o=t.pendingProps,n=!1,r=(t.flags&128)!==0,i;if((i=r)||(i=e!==null&&e.memoizedState===null?!1:(Fe.current&2)!==0),i&&(n=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(ee){if(n?Fa(t):Xa(),(e=we)?(e=Bh(e,Ht),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Wa!==null?{id:ta,overflow:aa}:null,retryLane:536870912,hydrationErrors:null},a=Vf(e),a.return=t,t.child=a,Ve=t,we=null)):e=null,e===null)throw eo(t);return Vd(e)?t.lanes=32:t.lanes=536870912,null}return r=o.children,o=o.fallback,n?(Xa(),n=t.mode,r=Di({mode:"hidden",children:r},n),o=yo(o,n,a,null),r.return=t,o.return=t,r.sibling=o,t.child=r,o=t.child,o.memoizedState=ic(a),o.childLanes=sc(e,i,a),t.memoizedState=lc,dr(null,o)):(Fa(t),Ad(t,r))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return Uv(e,t,r,i,o,c,s,a)}return n?(Xa(),n=o.fallback,r=t.mode,s=e.child,c=s.sibling,o=ga(s,{mode:"hidden",children:o.children}),o.subtreeFlags=s.subtreeFlags&1206910976,c!==null?n=ga(c,n):(n=yo(n,r,a,null),n.flags|=2),n.return=t,o.return=t,o.sibling=n,t.child=o,dr(null,o),o=t.child,n=e.child.memoizedState,n===null?n=ic(a):(r=n.cachePool,r!==null?(s=Te._currentValue,r=r.parent!==s?{parent:s,pool:s}:r):r=Zf(),n={baseLanes:n.baseLanes|a,cachePool:r}),o.memoizedState=n,o.childLanes=sc(e,i,a),t.memoizedState=lc,dr(e.child,o)):(Fa(t),a=e.child,e=a.sibling,a=ga(a,{mode:"visible",children:o.children}),a.return=t,a.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=a,t.memoizedState=null,a)}function Ad(e,t){return t=Di({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Di(e,t){return e=st(22,e,null,t),e.lanes=0,e}function ll(e,t,a){return Do(t,e.child,null,a),e=Ad(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Uv(e,t,a,o,n,r,i,s){if(a)return t.flags&256?(Fa(t),t.flags&=-257,ll(e,t,s)):t.memoizedState!==null?(Xa(),t.child=e.child,t.flags|=128,null):(Xa(),r=n.fallback,i=t.mode,n=Di({mode:"visible",children:n.children},i),r=yo(r,i,s,null),r.flags|=2,n.return=t,r.return=t,n.sibling=r,t.child=n,Do(t,e.child,null,s),n=t.child,n.memoizedState=ic(s),n.childLanes=sc(e,o,s),t.memoizedState=lc,dr(null,n));if(Fa(t),Vd(r)){if(o=r.nextSibling&&r.nextSibling.dataset,o)var c=o.dgst;return o=c,o!==""&&(n=Error(E(419)),n.stack="",n.digest=o,wr({value:n,source:null,stack:null})),ll(e,t,s)}if(Oe||Eo(e,t,s,!1),o=(s&e.childLanes)!==0,Oe||o){if(to.current!==null)return ll(e,t,s);if(o=ge,o!==null&&(n=mf(o,s),n!==0&&n!==i.retryLane))throw i.retryLane=n,Ro(e,n),ct(o,e,n),Ed;return Oc(r)||ri(),ll(e,t,s)}return Oc(r)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,we=Ut(r.nextSibling),Ve=t,ee=!0,Ya=null,Ht=!1,e!==null&&Gf(t,e),t=Ad(t,n.children),t.flags|=134221824,t)}function U0(e,t,a){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),yl(e.return,t,a)}function L0(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Fl(a)===null&&(t=e),e=e.sibling}return t}function il(e,t,a,o,n,r){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:n,treeForkCount:r}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=o,i.tail=a,i.tailMode=n,i.treeForkCount=r)}function ss(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function cc(e,t,a){var o=t.pendingProps,n=o.revealOrder,r=o.tail;o=o.children;var i=Fe.current;if(t.flags&128)return jr(t,i),null;var s=(i&2)!==0;if(s?(i=i&1|2,t.flags|=128):i&=1,jr(t,i),n==="backwards"&&e!==null?(ss(e),Be(e,t,o,a),ss(e)):Be(e,t,o,a),o=ee?yr:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&U0(e,a,t);else if(e.tag===19)U0(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"backwards":a=L0(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null,ss(t)),il(t,!0,n,null,r,o);break;case"unstable_legacy-backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Fl(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}il(t,!0,a,null,r,o);break;case"together":il(t,!1,null,null,void 0,o);break;case"independent":t.memoizedState=null;break;default:a=L0(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),il(t,!1,n,a,r,o)}return t.child}function q0(e,t,a){var o=t.pendingProps;return La(t,t.type,o.value),Be(e,t,o.children,a),t.child}function ja(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),oo|=t.lanes,!(a&t.childLanes))if(e!==null){if(Eo(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(E(153));if(t.child!==null){for(e=t.child,a=ga(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=ga(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function zd(e,t){return e.lanes&t?!0:(e=e.dependencies,!!(e!==null&&Yl(e)))}function Lv(e,t,a){switch(t.tag){case 3:Hl(t,t.stateNode.containerInfo),La(t,Te,e.memoizedState.cache),So();break;case 27:case 5:Hs(t);break;case 4:Hl(t,t.stateNode.containerInfo);break;case 10:La(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ws(t),null;break;case 13:var o=t.memoizedState;if(o!==null){if(o.dehydrated!==null)return Fa(t),t.flags|=128,null;o=Eo(e,t,a,!1);var n=t.child.childLanes;return o||a&n?Rp(e,t,a):(Fa(t),e=ja(e,t,a),e!==null?e.sibling:null)}Fa(t);break;case 19:if(t.flags&128)return cc(e,t,a);if(n=(e.flags&128)!==0,o=(a&t.childLanes)!==0,o||(Eo(e,t,a,!1),o=(a&t.childLanes)!==0),n){if(o)return cc(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),jr(t,Fe.current),o)break;return null;case 22:return t.lanes=0,Hp(e,t,a,t.pendingProps);case 24:La(t,Te,e.memoizedState.cache)}return ja(e,t,a)}function Up(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Oe=!0;else{if(!zd(e,a)&&!(t.flags&128))return Oe=!1,Lv(e,t,a);Oe=!!(e.flags&131072)}else Oe=!1,ee&&t.flags&1048576&&If(t,yr,t.index);switch(t.lanes=0,t.tag){case 16:e:{var o=t.pendingProps;if(e=ho(t.elementType),t.type=e,typeof e=="function")id(e)?(o=To(e,o),t.tag=1,t=H0(null,t,e,o,a)):(t.tag=0,t=rc(null,t,e,o,a));else{if(e!=null){var n=e.$$typeof;if(n===Xc){t.tag=11,t=M0(null,t,e,o,a);break e}else if(n===Jc){t.tag=14,t=T0(null,t,e,o,a);break e}else if(n===Wt){t.tag=10,t.type=e,t=q0(null,t,a);break e}}throw t=_s(e)||e,Error(E(306,t,""))}}return t;case 0:return rc(e,t,t.type,t.pendingProps,a);case 1:return o=t.type,n=To(o,t.pendingProps),H0(e,t,o,n,a);case 3:e:{if(Hl(t,t.stateNode.containerInfo),e===null)throw Error(E(387));o=t.pendingProps;var r=t.memoizedState;n=r.element,Ks(e,t),sr(t,o,null,a);var i=t.memoizedState;if(o=i.cache,La(t,Te,o),o!==r.cache&&Xs(t,[Te],a,!0),ir(),o=i.element,r.isDehydrated)if(r={element:o,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=R0(e,t,o,a);break e}else if(o!==n){n=Bt(Error(E(424)),t),wr(n),t=R0(e,t,o,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(we=Ut(e.firstChild),Ve=t,ee=!0,Ya=null,Ht=!0,a=Xf(t,null,o,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(So(),o===n){t=ja(e,t,a);break e}Be(e,t,o,a)}t=t.child}return t;case 26:return Zo(e,t),e===null?(a=um(t.type,null,t.pendingProps,null))?t.memoizedState=a:ee||(t.stateNode=Eh(t.type,t.pendingProps,Ga.current,t)):t.memoizedState=um(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Hs(t),e===null&&ee&&(o=t.stateNode=Hh(t.type,t.pendingProps,Ga.current),Ve=t,Ht=!0,n=we,ro(t.type)?(_c=n,we=Ut(o.firstChild)):we=n),Be(e,t,t.pendingProps.children,a),Zo(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ee&&((n=o=we)&&(o=Ox(o,t.type,t.pendingProps,Ht),o!==null?(t.stateNode=o,Ve=t,we=Ut(o.firstChild),Ht=!1,n=!0):n=!1),n||eo(t)),Hs(t),n=t.type,r=t.pendingProps,i=e!==null?e.memoizedProps:null,o=r.children,Dc(n,r)?o=null:i!==null&&Dc(n,i)&&(t.flags|=32),t.memoizedState!==null&&(n=gd(e,t,Av,null,null,a),An._currentValue=n),Zo(e,t),Be(e,t,o,a),t.child;case 6:return e===null&&ee&&((e=a=we)&&(a=_x(a,t.pendingProps,Ht),a!==null?(t.stateNode=a,Ve=t,we=null,e=!0):e=!1),e||eo(t)),null;case 13:return Rp(e,t,a);case 4:return Hl(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=Do(t,null,o,a):Be(e,t,o,a),t.child;case 11:return M0(e,t,t.type,t.pendingProps,a);case 7:return o=t.pendingProps,Zo(e,t),Be(e,t,o,a),t.child;case 8:return Be(e,t,t.pendingProps.children,a),t.child;case 12:return Be(e,t,t.pendingProps.children,a),t.child;case 10:return q0(e,t,a);case 9:return n=t.type._context,o=t.pendingProps.children,Ao(t),n=Ze(n),o=o(n),t.flags|=1,Be(e,t,o,a),t.child;case 14:return T0(e,t,t.type,t.pendingProps,a);case 15:return Bp(e,t,t.type,t.pendingProps,a);case 19:return cc(e,t,a);case 31:return Rv(e,t,a);case 22:return Hp(e,t,a,t.pendingProps);case 24:return Ao(t),o=Ze(Te),e===null?(n=dd(),n===null&&(n=ge,r=cd(),n.pooledCache=r,r.refCount++,r!==null&&(n.pooledCacheLanes|=a),n=r),t.memoizedState={parent:o,cache:n},md(t),La(t,Te,n)):(e.lanes&a&&(Ks(e,t),sr(t,null,null,a),ir()),n=e.memoizedState,r=t.memoizedState,n.parent!==o?(n={parent:o,cache:o},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),La(t,Te,o)):(o=r.cache,La(t,Te,o),o!==n.cache&&Xs(t,[Te],a,!0))),Be(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=t.pendingProps,o.name!=null&&o.name!=="auto"?t.flags|=e===null?18882560:18874368:ee&&Ni(t),e!==null&&e.memoizedProps.name!==o.name?t.flags|=4194816:Zo(e,t),Be(e,t,o.children,a),t.child;case 29:throw t.pendingProps}throw Error(E(156,t.tag))}function fa(e){e.flags|=4}function cs(e,t,a,o,n){var r;if((r=(e.mode&32)!==0)&&(r=a===null?pm(t,o):pm(t,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),r){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(fh())e.flags|=8192;else throw ko=Zl,ud}else e.flags&=-16777217}function V0(e,t){if(t.type!=="stylesheet"||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!qh(t))if(fh())e.flags|=8192;else throw ko=Zl,ud}function sl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?cf():536870912,e.lanes|=t,kn|=t)}function Zn(e,t){if(!ee)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function ye(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,o|=n.subtreeFlags&1206910976,o|=n.flags&1206910976,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,o|=n.subtreeFlags,o|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=o,e.childLanes=a,t}function qv(e,t,a){var o=t.pendingProps;switch(sd(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ye(t),null;case 1:return ye(t),null;case 3:return a=t.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),t.memoizedState.cache!==o&&(t.flags|=2048),ba(Te),vn(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Io(t)?fa(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ns())),ye(t),null;case 26:var n=t.type,r=t.memoizedState;return e===null?(fa(t),r!==null?(ye(t),V0(t,r)):(ye(t),cs(t,n,null,o,a))):r?r!==e.memoizedState?(fa(t),ye(t),V0(t,r)):(ye(t),t.flags&=-16777217):(e=e.memoizedProps,e!==o&&fa(t),ye(t),cs(t,n,e,o,a)),null;case 27:if(Rl(t),a=Ga.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==o&&fa(t);else{if(!o){if(t.stateNode===null)throw Error(E(166));return ye(t),t.subtreeFlags&=-33554433,null}e=oa.current,Io(t)?p0(t):(e=Hh(n,o,a),t.stateNode=e,fa(t))}return ye(t),t.subtreeFlags&=-33554433,null;case 5:if(Rl(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==o&&fa(t);else{if(!o){if(t.stateNode===null)throw Error(E(166));return ye(t),t.subtreeFlags&=-33554433,null}if(r=oa.current,Io(t))p0(t);else{var i=Er(Ga.current);switch(r){case 1:r=i.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:r=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":r=i.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":r=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":r=i.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof o.is=="string"?i.createElement("select",{is:o.is}):i.createElement("select"),o.multiple?r.multiple=!0:o.size&&(r.size=o.size);break;default:r=typeof o.is=="string"?i.createElement(n,{is:o.is}):i.createElement(n)}}r[Ye]=t,r[ut]=o;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)r.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=r;e:switch(Xe(r,n,o),n){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&fa(t)}}return ye(t),t.subtreeFlags&=-33554433,cs(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==o&&fa(t);else{if(typeof o!="string"&&t.stateNode===null)throw Error(E(166));if(e=Ga.current,Io(t)){if(e=t.stateNode,a=t.memoizedProps,o=null,n=Ve,n!==null)switch(n.tag){case 27:case 5:o=n.memoizedProps}e[Ye]=t,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Ch(e.nodeValue,a)),e||eo(t,!0)}else e=Er(e).createTextNode(o),e[Ye]=t,t.stateNode=e}return ye(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(o=Io(t),a!==null){if(e===null){if(!o)throw Error(E(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(557));e[Ye]=t}else So(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ye(t),e=!1}else a=ns(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(bt(t),t):(bt(t),null);if(t.flags&128)throw Error(E(558))}return ye(t),null;case 13:if(o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=Io(t),o!==null&&o.dehydrated!==null){if(e===null){if(!n)throw Error(E(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(E(317));n[Ye]=t}else So(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ye(t),n=!1}else n=ns(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(bt(t),t):(bt(t),null)}return bt(t),t.flags&128?(t.lanes=a,t):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=t.child,n=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(n=o.alternate.memoizedState.cachePool.pool),r=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(r=o.memoizedState.cachePool.pool),r!==n&&(o.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),sl(t,t.updateQueue),ye(t),null);case 4:return vn(),e===null&&Ud(t.stateNode.containerInfo),t.flags|=67108864,ye(t),null;case 10:return ba(t.type),ye(t),null;case 19:if(pd(t),o=t.memoizedState,o===null)return ye(t),null;if(n=(t.flags&128)!==0,r=o.rendering,r===null)if(n)Zn(o,!1);else{if(Ee!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(r=Fl(e),r!==null){for(t.flags|=128,Zn(o,!1),e=r.updateQueue,t.updateQueue=e,sl(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)qf(a,e),a=a.sibling;return jr(t,Fe.current&1|2),ee&&pa(t,o.treeForkCount),t.child}e=e.sibling}o.tail!==null&&kt()>oi&&(t.flags|=128,n=!0,Zn(o,!1),t.lanes=4194304)}else{if(!n)if(e=Fl(r),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,sl(t,e),Zn(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!r.alternate&&!ee)return ye(t),null}else 2*kt()-o.renderingStartTime>oi&&a!==536870912&&(t.flags|=128,n=!0,Zn(o,!1),t.lanes=4194304);o.isBackwards?(r.sibling=t.child,t.child=r):(e=o.last,e!==null?e.sibling=r:t.child=r,o.last=r)}if(o.tail!==null){e=o.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=kt(),e.sibling=null,r=Fe.current,r=n?r&1|2:r&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||ee?jr(t,r):(a=r,je(Je,t),je(Fe,a),Ke===null&&(Ke=t)),ee&&pa(t,o.treeForkCount),e}return ye(t),null;case 22:case 23:return bt(t),fd(),o=t.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(t.flags|=8192):o&&(t.flags|=8192),o?a&536870912&&!(t.flags&128)&&(ye(t),t.subtreeFlags&6&&(t.flags|=8192)):ye(t),a=t.updateQueue,a!==null&&sl(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(o=t.memoizedState.cachePool.pool),o!==a&&(t.flags|=2048),e!==null&&Qe(wo),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),ba(Te),ye(t),null;case 25:return null;case 30:return t.flags|=33554432,ye(t),null}throw Error(E(156,t.tag))}function Vv(e,t){switch(sd(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ba(Te),vn(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Rl(t),null;case 31:if(t.memoizedState!==null){if(bt(t),t.alternate===null)throw Error(E(340));So()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(bt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(E(340));So()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return pd(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return vn(),null;case 10:return ba(t.type),null;case 22:case 23:return bt(t),fd(),e!==null&&Qe(wo),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ba(Te),null;case 25:return null;default:return null}}function Lp(e,t){switch(sd(t),t.tag){case 3:ba(Te),vn();break;case 26:case 27:case 5:Rl(t);break;case 4:vn();break;case 31:t.memoizedState!==null&&bt(t);break;case 13:bt(t);break;case 19:pd(t);break;case 10:ba(t.type);break;case 22:case 23:bt(t),fd(),e!==null&&Qe(wo);break;case 24:ba(Te)}}function Vr(e,t){try{var a=t.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var n=o.next;a=n;do{if((a.tag&e)===e){o=void 0;var r=a.create,i=a.inst;o=r(),i.destroy=o}a=a.next}while(a!==n)}}catch(s){pe(t,t.return,s)}}function ao(e,t,a){try{var o=t.updateQueue,n=o!==null?o.lastEffect:null;if(n!==null){var r=n.next;o=r;do{if((o.tag&e)===e){var i=o.inst,s=i.destroy;if(s!==void 0){i.destroy=void 0,n=t;var c=a,d=s;try{d()}catch(g){pe(n,c,g)}}}o=o.next}while(o!==r)}}catch(g){pe(t,t.return,g)}}function qp(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Kf(t,a)}catch(o){pe(e,e.return,o)}}}function Vp(e,t,a){a.props=To(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){pe(e,t,o)}}function Pt(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var n=e.stateNode,r=ya(e.memoizedProps,n);(n.ref===null||n.ref.name!==r)&&(n.ref=Dh(r)),o=n.ref;break;case 7:if(e.stateNode===null){var i=new Et(e);dt(e.child,!1,Mx,i,void 0,void 0),e.stateNode=i}o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(s){pe(e,t,s)}}function Ge(e,t){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(n){pe(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){pe(e,t,n)}else a.current=null}function $l(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)_h(e.stateNode,t[a])}function I0(e){for(var t=e.return;t!==null&&(Md(t)&&_h(e.stateNode,t.stateNode),!Dd(t));)t=t.return}function ur(e){for(var t=e.return;t!==null&&(Md(t)&&Tx(e.stateNode,t.stateNode),!Dd(t));)t=t.return}function Dd(e){return e.tag===5||e.tag===3||e.tag===27}function Md(e){return e&&e.tag===7&&e.stateNode!==null}function dc(e){var t=e.type,a=e.memoizedProps,o=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(n){pe(e,e.return,n)}}function ds(e,t,a){try{var o=e.stateNode;fx(o,e.type,a,t),o[ut]=t}catch(n){pe(e,e.return,n)}}function Ip(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ro(e.type)||e.tag===4}function us(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ip(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ro(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function uc(e,t,a,o){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(n,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(n),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=ea)),$l(e,o),ie=!0;else if(n!==4&&(n===27&&($l(e,o),o=null,ro(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(uc(e,t,a,o),e=e.sibling;e!==null;)uc(e,t,a,o),e=e.sibling}function Wl(e,t,a,o){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?a.insertBefore(n,t):a.appendChild(n),$l(e,o),ie=!0;else if(n!==4&&(n===27&&($l(e,o),o=null,ro(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Wl(e,t,a,o),e=e.sibling;e!==null;)Wl(e,t,a,o),e=e.sibling}function Gp(e){var t=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Xe(t,o,a),t[Ye]=e,t[ut]=a}catch(r){pe(e,e.return,r)}}var ei=!1,vt=null;function G0(e){(e.tag===30||e.subtreeFlags&33554432)&&(ei=!0)}var $t=null;function Y0(){var e=$t;return $t=null,e}var it=0;function Hn(e,t,a,o,n){return it=0,Yp(e.child,t,a,o,n)}function Yp(e,t,a,o,n){for(var r=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(o!==null){var s=Mc(i);o.push(s),s.view&&(r=!0)}else r||Mc(i).view&&(r=!0);ei=!0,Ah(i,it===0?t:t+"_"+it,a),it++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Yp(e.child,t,a,o,n)&&(r=!0));e=e.sibling}return r}function ra(e,t){for(;e!==null;)e.tag===5?zh(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||ra(e.child,t)),e=e.sibling}function Cl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Cl(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(E(544));var a=t.name;t=Sa(t.default,t.share),t!=="none"&&(Hn(e,a,t,null,!1)||ra(e.child,!1))}e=e.sibling}}function mc(e,t){if(e.tag===30){var a=e.stateNode,o=e.memoizedProps,n=ya(o,a),r=Sa(o.default,a.paired?o.share:o.enter);r!=="none"?Hn(e,n,r,null,!1)?(Cl(e),a.paired||t||jn(e,o.onEnter)):ra(e.child,!1):Cl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)mc(e,t),e=e.sibling;else Cl(e)}function fc(e){if(vt!==null&&vt.size!==0){var t=vt;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var a=e.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var n=t.get(o);if(n!==void 0){var r=Sa(a.default,a.share);if(r!=="none"&&(Hn(e,o,r,null,!1)?(r=e.stateNode,n.paired=r,r.paired=n,jn(e,a.onShare)):ra(e.child,!1)),t.delete(o),t.size===0)break}}}fc(e)}e=e.sibling}}}function pc(e){if(e.tag===30){var t=e.memoizedProps,a=ya(t,e.stateNode),o=vt!==null?vt.get(a):void 0,n=Sa(t.default,o!==void 0?t.share:t.exit);n!=="none"&&(Hn(e,a,n,null,!1)?o!==void 0?(n=e.stateNode,o.paired=n,n.paired=o,vt.delete(a),jn(e,t.onShare)):jn(e,t.onExit):ra(e.child,!1)),vt!==null&&fc(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)pc(e),e=e.sibling;else vt!==null&&fc(e)}function Zp(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=ya(t,e.stateNode);t=Sa(t.default,t.update),e.flags&=-5,t!=="none"&&Hn(e,a,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Zp(e);e=e.sibling}}function hc(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,ra(e.child,!1))}hc(e)}e=e.sibling}}function Sl(e){if(e.tag===30)e.stateNode.paired=null,ra(e.child,!1),hc(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Sl(e),e=e.sibling;else hc(e)}function Qp(e){for(e=e.child;e!==null;)e.tag===30?ra(e.child,!1):e.subtreeFlags&33554432&&Qp(e),e=e.sibling}function Td(e,t,a,o,n,r,i){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(r!==null&&it<r.length){var d=r[it],g=Mc(c);(d.view||g.view)&&(s=!0);var b;if(b=(e.flags&4)===0)if(g.clip)b=!0;else{b=d.rect;var m=g.rect;b=b.y!==m.y||b.x!==m.x||b.height!==m.height||b.width!==m.width}b&&(e.flags|=4),g.abs?g=!d.abs:(d=d.rect,g=g.rect,g=d.height!==g.height||d.width!==g.width),g&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Ah(c,it===0?a:a+"_"+it,n),s&&e.flags&4||($t===null&&($t=[]),$t.push(c,it===0?o:o+"_"+it,t.memoizedProps)),it++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?e.flags|=t.flags&32:Td(e,t.child,a,o,n,r,i)&&(s=!0));t=t.sibling}return s}function Fp(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,o=e.stateNode,n=ya(a,o),r=Sa(a.default,a.update),i;i=e.memoizedState,e.memoizedState=null,o=e;var s=e.child;it=0,n=Td(o,s,n,n,r,i,!1),e.flags&4&&n&&jn(e,a.onUpdate)}else e.subtreeFlags&33554432&&Fp(e);e=e.sibling}}var Ue=!1,ue=!1,Xt=!1,ms=!1,Z0=typeof WeakSet=="function"?WeakSet:Set,Le=null,Jt=!1,Wn=!1,ti=!1,gc=!1;function Iv(e,t,a){if(e=e.containerInfo,Ac=zn,e=Tf(e),nd(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else e:{o=(o=e.ownerDocument)&&o.defaultView||window;var n=o.getSelection&&o.getSelection();if(n&&n.rangeCount!==0){o=n.anchorNode;var r=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{o.nodeType,i.nodeType}catch{o=null;break e}var s=0,c=-1,d=-1,g=0,b=0,m=e,h=null;t:for(;;){for(var y;m!==o||r!==0&&m.nodeType!==3||(c=s+r),m!==i||n!==0&&m.nodeType!==3||(d=s+n),m.nodeType===3&&(s+=m.nodeValue.length),(y=m.firstChild)!==null;)h=m,m=y;for(;;){if(m===e)break t;if(h===o&&++g===r&&(c=s),h===i&&++b===n&&(d=s),(y=m.nextSibling)!==null)break;m=h,h=m.parentNode}m=y}o=c===-1||d===-1?null:{start:c,end:d}}else o=null}o=o||{start:0,end:0}}else o=null;for(zc={focusedElem:e,selectionRange:o},zn=!1,a=(a&335544064)===a,Le=t,t=a?9270:1024;Le!==null;){if(e=Le,a&&(o=e.deletions,o!==null))for(r=0;r<o.length;r++)a&&pc(o[r]);if(e.alternate===null&&e.flags&2)a&&G0(e),cl(a);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&pc(o),cl(a);continue}else if(o!==null&&o.memoizedState!==null){a&&G0(e),cl(a);continue}}o=e.child,e.subtreeFlags&t&&o!==null?(o.return=e,Le=o):(a&&Zp(e),cl(a))}}vt=null}function cl(e){for(;Le!==null;){var t=Le,a=e,o=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(n&1024&&o!==null){a=void 0,n=o.memoizedProps,o=o.memoizedState;var r=t.stateNode;try{var i=To(t.type,n);a=r.getSnapshotBeforeUpdate(i,o),r.__reactInternalSnapshotBeforeUpdate=a}catch(s){pe(t,t.return,s)}}break;case 3:if(n&1024){if(o=t.stateNode.containerInfo,a=o.nodeType,a===9)Tc(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Tc(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=ya(o.memoizedProps,o.stateNode),n=t.memoizedProps,n=Sa(n.default,n.update),n!=="none"&&Hn(o,a,n,o.memoizedState=[],!0));break;default:if(n&1024)throw Error(E(163))}if(o=t.sibling,o!==null){o.return=t.return,Le=o;break}Le=t.return}}function Xp(e,t,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:Kt(e,a),o&4&&Vr(5,a);break;case 1:if(Kt(e,a),o&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(i){pe(a,a.return,i)}else{var n=To(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){pe(a,a.return,i)}}o&64&&qp(a),o&512&&Pt(a,a.return);break;case 3:if(Kt(e,a),o&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Kf(e,t)}catch(i){pe(a,a.return,i)}}break;case 27:t===null&&o&4&&Gp(a);case 26:case 5:Kt(e,a),t===null&&o&4&&dc(a),o&512&&Pt(a,a.return);break;case 12:Kt(e,a);break;case 31:Kt(e,a),o&4&&$p(e,a);break;case 13:Kt(e,a),o&4&&Wp(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=ex.bind(null,a),Bx(e,a))));break;case 22:if(o=a.memoizedState!==null||Ue,!o){var r=t!==null&&t.memoizedState!==null||ue;t=Ue,n=ue,Ue=o,(ue=r)&&!n?(o=2,a.subtreeFlags&8772&&(o|=1),It(e,a,o)):Kt(e,a),Ue=t,ue=n}break;case 30:Kt(e,a),o&512&&Pt(a,a.return);break;case 7:o&512&&Pt(a,a.return);default:Kt(e,a)}}function bc(e,t){for(e=e.child;e!==null;)Jp(e,t),e=e.sibling}function Jp(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var n=e.stateNode,r=e.memoizedProps.style,i=r!=null&&r.hasOwnProperty("display")?r.display:null;n.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(c){pe(e,e.return,c)}vc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ie=!0}catch(c){pe(e,e.return,c)}break;case 18:try{var s=e.stateNode;t?rm(s,!0):rm(e.stateNode,!1)}catch(c){pe(e,e.return,c)}break;case 22:case 23:e.memoizedState===null&&bc(e,t);break;default:bc(e,t)}}function vc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,o=t;switch(a.tag){case 4:Jp(a,o);break e;case 22:a.memoizedState===null&&vc(a,o);break e;default:vc(a,o)}}e=e.sibling}}function Kp(e){var t=e.alternate;t!==null&&(e.alternate=null,Kp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&vi(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ne=null,rt=!1;function Vt(e,t,a){for(a=a.child;a!==null;)Pp(e,t,a),a=a.sibling}function Pp(e,t,a){if(jt&&typeof jt.onCommitFiberUnmount=="function")try{jt.onCommitFiberUnmount(_r,a)}catch{}switch(a.tag){case 26:ue||Ge(a,t),Vt(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ue&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ue||Ge(a,t),ur(a);var o=Ne,n=rt;ro(a.type)&&(Ne=a.stateNode,rt=!1),Vt(e,t,a),Rh(a.stateNode,a.type,a.memoizedProps),Ne=o,rt=n;break;case 5:ue||Ge(a,t),ur(a);case 6:if(a.tag===6&&ur(a),o=Ne,n=rt,Ne=null,Vt(e,t,a),Ne=o,rt=n,Ne!==null)if(rt)try{(Ne.nodeType===9?Ne.body:Ne.nodeName==="HTML"?Ne.ownerDocument.body:Ne).removeChild(a.stateNode),ie=!0}catch(r){pe(a,t,r)}else try{Ne.removeChild(a.stateNode),ie=!0}catch(r){pe(a,t,r)}break;case 18:Ne!==null&&(rt?(e=Ne,nm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Dn(e)):nm(Ne,a.stateNode));break;case 4:o=Ne,n=rt,Ne=a.stateNode.containerInfo,rt=!0,Vt(e,t,a),Ne=o,rt=n;break;case 0:case 11:case 14:case 15:ao(2,a,t),ue||ao(4,a,t),Vt(e,t,a);break;case 1:ue||(Ge(a,t),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Vp(a,t,o)),Vt(e,t,a);break;case 21:Vt(e,t,a);break;case 22:ue=(o=ue)||a.memoizedState!==null,Vt(e,t,a),ue=o;break;case 30:Ge(a,t),Vt(e,t,a);break;case 7:ue||Ge(a,t),Vt(e,t,a);break;default:Vt(e,t,a)}}function $p(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Dn(e)}catch(a){pe(t,t.return,a)}}}function Wp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Dn(e)}catch(a){pe(t,t.return,a)}}function Gv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Z0),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Z0),t;default:throw Error(E(435,e.tag))}}function dl(e,t){var a=Gv(e);t.forEach(function(o){if(!a.has(o)){a.add(o);var n=tx.bind(null,e,o);o.then(n,n)}})}function $e(e,t,a){var o=t.deletions;if(o!==null)for(var n=0;n<o.length;n++){var r=o[n],i=e,s=t,c=s;e:for(;c!==null;){switch(c.tag){case 27:if(ro(c.type)){Ne=c.stateNode,rt=!1;break e}break;case 5:Ne=c.stateNode,rt=!1;break e;case 3:case 4:Ne=c.stateNode.containerInfo,rt=!0;break e}c=c.return}if(Ne===null)throw Error(E(160));Pp(i,s,r),Ne=null,rt=!1,i=r.alternate,i!==null&&(i.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)eh(t,e,a),t=t.sibling}var Gt=null;function eh(e,t,a){var o=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(n&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var r=0;r<o.length;r++){var i=o[r];i.ref.impl=i.nextImpl}$e(t,e,a),We(e),n&4&&(ao(3,e,e.return),Vr(3,e),ao(5,e,e.return));break;case 1:$e(t,e,a),We(e),n&512&&(ue||o===null||Ge(o,o.return)),n&64&&Ue&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(r=Gt,$e(t,e,a),We(e),n&512&&(ue||o===null||Ge(o,o.return)),n&4)if(n=o!==null?o.memoizedState:null,a=e.memoizedState,o===null)if(a===null)if(e.stateNode===null)if(Ue)e.stateNode=Eh(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,n=r.ownerDocument||r;t:switch(t){case"title":o=n.getElementsByTagName("title")[0],(!o||o[Rr]||o[Ye]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=n.createElement(t),n.head.insertBefore(o,n.querySelector("head > title"))),Xe(o,t,a),o[Ye]=e,qe(o),t=o;break e;case"link":if(r=fm("link","href",n).get(t+(a.href||""))){for(i=0;i<r.length;i++)if(o=r[i],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(i,1);break t}}o=n.createElement(t),Xe(o,t,a),n.head.appendChild(o);break;case"meta":if(r=fm("meta","content",n).get(t+(a.content||""))){for(i=0;i<r.length;i++)if(o=r[i],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(i,1);break t}}o=n.createElement(t),Xe(o,t,a),n.head.appendChild(o);break;default:throw Error(E(468,t))}o[Ye]=e,qe(o),t=o}e.stateNode=t}else Ue||Bc(r,e.type,e.stateNode);else e.stateNode=mm(r,a,e.memoizedProps);else n!==a?(n===null?(t=o.stateNode,t===null||ue||t.parentNode.removeChild(t)):n.count--,a===null?Ue||Bc(r,e.type,e.stateNode):mm(r,a,e.memoizedProps)):a===null&&e.stateNode!==null&&ds(e,e.memoizedProps,o.memoizedProps);break;case 27:$e(t,e,a),We(e),n&512&&(ue||o===null||Ge(o,o.return)),o!==null&&n&4&&ds(e,e.memoizedProps,o.memoizedProps);break;case 5:if(r=Xt,Xt=!1,$e(t,e,a),Xt=r,We(e),n&512&&(ue||o===null||Ge(o,o.return)),e.flags&32){t=e.stateNode;try{yn(t,""),ie=!0}catch(g){pe(e,e.return,g)}}n&4&&e.stateNode!=null&&(t=e.memoizedProps,ds(e,t,o!==null?o.memoizedProps:t)),n&1024&&(ms=!0);break;case 6:if($e(t,e,a),We(e),n&4){if(e.stateNode===null)throw Error(E(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,ie=!0}catch(g){pe(e,e.return,g)}}break;case 3:if(ie=!1,Dl=null,r=Gt,Gt=Ar(t.containerInfo),$e(t,e,a),Gt=r,We(e),n&4&&o!==null&&o.memoizedState.isDehydrated)try{Dn(t.containerInfo)}catch(g){pe(e,e.return,g)}ms&&(ms=!1,th(e)),ie=!1;break;case 4:n=Xt,Xt=Ue,o=Ku(),r=Gt,Gt=Ar(e.stateNode.containerInfo),$e(t,e,a),We(e),Gt=r,ie&&Wn&&(ti=!0),ie=o,Xt=n;break;case 12:$e(t,e,a),We(e);break;case 31:$e(t,e,a),We(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,dl(e,t)));break;case 13:$e(t,e,a),We(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Mi=kt()),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,dl(e,t)));break;case 22:r=e.memoizedState!==null,i=o!==null&&o.memoizedState!==null;var s=Ue,c=ue,d=Xt;Ue=s||r,Xt=d||r,ue=c||i,$e(t,e,a),ue=c,Xt=d,Ue=s,We(e),n&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||o===null||i||Ue||ue||(t=i||ue,a=Ue,o=ue,Ue=r||Ue,ue=t,Oa(e,2),Ue=a,ue=o),!r&&Xt||bc(e,r)),n&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,dl(e,a))));break;case 19:$e(t,e,a),We(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,dl(e,t)));break;case 30:n&512&&(ue||o===null||Ge(o,o.return)),n=Ku(),r=Wn,i=(a&335544064)===a,s=e.memoizedProps,Wn=i&&Sa(s.default,s.update)!=="none",$e(t,e,a),We(e),i&&o!==null&&ie&&(e.flags|=4),Wn=r,ie=n;break;case 21:break;case 7:n&512&&(ue||o===null||Ge(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:$e(t,e,a),We(e)}}function We(e){var t=e.flags;if(t&2){try{for(var a,o=e.return;o!==null;){if(Ip(o)){a=o;break}o=o.return}o=null;for(var n=e.return;n!==null;){if(Md(n)){var r=n.stateNode;o===null?o=[r]:o.push(r)}if(Dd(n))break;n=n.return}var i=o;if(a==null)throw Error(E(160));switch(a.tag){case 27:var s=a.stateNode,c=us(e);Wl(e,c,s,i);break;case 5:var d=a.stateNode;a.flags&32&&(yn(d,""),a.flags&=-33);var g=us(e);Wl(e,g,d,i);break;case 3:case 4:var b=a.stateNode.containerInfo,m=us(e);uc(e,m,b,i);break;default:throw Error(E(161))}}catch(h){pe(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function th(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;th(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,zn=!0,t.reset(),zn=!1),e=e.sibling}}function Go(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)ah(t,e),t=t.sibling;else Fp(t)}function ah(e,t){var a=e.alternate;if(a===null)mc(e,!1);else switch(e.tag){case 3:if(gc=Jt=!1,Y0(),Go(t,e),!Jt&&!ti){if(e=$t,e!==null)for(var o=0;o<e.length;o+=3){a=e[o];var n=e[o+1];zh(a,e[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),gc=!0}$t=null;break;case 5:Go(t,e);break;case 4:o=Jt,Jt=!1,Go(t,e),Jt&&(ti=!0),Jt=o;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?mc(e,!1):Go(t,e));break;case 30:o=Jt,n=Y0(),Jt=!1,Go(t,e),Jt&&(e.flags|=4);var r=e.memoizedProps,i=e.stateNode;t=ya(r,i),i=ya(a.memoizedProps,i);var s=Sa(r.default,r.update);s==="none"?t=!1:(r=a.memoizedState,a.memoizedState=null,a=e.child,it=0,t=Td(e,a,t,i,s,r,!0),it!==(r===null?0:r.length)&&(e.flags|=32)),e.flags&4&&t?(jn(e,e.memoizedProps.onUpdate),$t=n):n!==null&&(n.push.apply(n,$t),$t=n),Jt=e.flags&32?!0:o;break;default:Go(t,e)}}function Kt(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Xp(e,t.alternate,t),t=t.sibling}function Oa(e,t){for(e=e.child;e!==null;){var a=e,o=t;switch(a.tag){case 0:case 11:case 14:case 15:ao(4,a,a.return),Oa(a,o);break;case 1:Ge(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&Vp(a,a.return,n),Oa(a,o);break;case 27:o&2&&Rh(a.stateNode,a.type,a.memoizedProps);case 5:Ge(a,a.return),a.tag!==5&&a.tag!==27||ur(a),Oa(a,o);break;case 6:ur(a);break;case 26:Ge(a,a.return),n=a.stateNode,a.memoizedState!==null||n===null||ue||n.parentNode.removeChild(n),Oa(a,o);break;case 22:a.memoizedState===null&&Oa(a,o);break;case 30:Ge(a,a.return),Oa(a,o);break;case 7:Ge(a,a.return);default:Oa(a,o)}e=e.sibling}}function It(e,t,a){for(a=t.subtreeFlags&8772?a:a&-2,t=t.child;t!==null;){var o=t.alternate,n=e,r=t,i=r.flags,s=(a&1)!==0;switch(r.tag){case 0:case 11:case 15:It(n,r,a),Vr(4,r);break;case 1:if(It(n,r,a),o=r,n=o.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(g){pe(o,o.return,g)}if(o=r,n=o.updateQueue,n!==null){var c=o.stateNode;try{var d=n.shared.hiddenCallbacks;if(d!==null)for(n.shared.hiddenCallbacks=null,n=0;n<d.length;n++)Jf(d[n],c)}catch(g){pe(o,o.return,g)}}s&&i&64&&qp(r),Pt(r,r.return);break;case 27:a&2&&Gp(r);case 5:r.tag!==5&&r.tag!==27||I0(r),It(n,r,a),s&&o===null&&i&4&&dc(r),Pt(r,r.return);break;case 6:I0(r);break;case 26:c=r.stateNode,r.memoizedState!==null||c===null||Ue||Bc(Ar(c.ownerDocument),r.type,c),It(n,r,a),s&&o===null&&i&4&&dc(r),Pt(r,r.return);break;case 12:It(n,r,a);break;case 31:It(n,r,a),s&&i&4&&$p(n,r);break;case 13:It(n,r,a),s&&i&4&&Wp(n,r);break;case 22:r.memoizedState===null&&It(n,r,a),Pt(r,r.return);break;case 30:It(n,r,a),Pt(r,r.return);break;case 7:Pt(r,r.return);default:It(n,r,a)}t=t.sibling}}function Od(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Lr(a))}function _d(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Lr(e))}function Dt(e,t,a,o){var n=(a&335544064)===a;if(t.subtreeFlags&(n?10262:10256))for(t=t.child;t!==null;)oh(e,t,a,o),t=t.sibling;else n&&Qp(t)}function oh(e,t,a,o){var n=(a&335544064)===a;n&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Sl(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:Dt(e,t,a,o),r&2048&&Vr(9,t);break;case 1:Dt(e,t,a,o);break;case 3:Dt(e,t,a,o),n&&gc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&Lr(r)));break;case 12:if(r&2048){Dt(e,t,a,o),r=t.stateNode;try{var i=t.memoizedProps,s=i.id,c=i.onPostCommit;typeof c=="function"&&c(s,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(d){pe(t,t.return,d)}}else Dt(e,t,a,o);break;case 31:Dt(e,t,a,o);break;case 13:Dt(e,t,a,o);break;case 23:break;case 22:i=t.stateNode,s=t.alternate,t.memoizedState!==null?(n&&s!==null&&s.memoizedState===null&&Sl(s),i._visibility&2?Dt(e,t,a,o):mr(e,t)):(n&&s!==null&&s.memoizedState!==null&&Sl(t),i._visibility&2?Dt(e,t,a,o):(i._visibility|=2,Qo(e,t,a,o,(t.subtreeFlags&10256)!==0||!1))),r&2048&&Od(s,t);break;case 24:Dt(e,t,a,o),r&2048&&_d(t.alternate,t);break;case 30:n&&(r=t.alternate,r!==null&&(ra(r.child,!0),ra(t.child,!0))),Dt(e,t,a,o);break;default:Dt(e,t,a,o)}}function Qo(e,t,a,o,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,i=t,s=a,c=o,d=i.flags;switch(i.tag){case 0:case 11:case 15:Qo(r,i,s,c,n),Vr(8,i);break;case 23:break;case 22:var g=i.stateNode;i.memoizedState!==null?g._visibility&2?Qo(r,i,s,c,n):mr(r,i):(g._visibility|=2,Qo(r,i,s,c,n)),n&&d&2048&&Od(i.alternate,i);break;case 24:Qo(r,i,s,c,n),n&&d&2048&&_d(i.alternate,i);break;default:Qo(r,i,s,c,n)}t=t.sibling}}function mr(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,o=t,n=o.flags;switch(o.tag){case 22:mr(a,o),n&2048&&Od(o.alternate,o);break;case 24:mr(a,o),n&2048&&_d(o.alternate,o);break;default:mr(a,o)}t=t.sibling}}var go=8192;function mo(e,t,a){if(e.subtreeFlags&go)for(e=e.child;e!==null;)nh(e,t,a),e=e.sibling}function nh(e,t,a){switch(e.tag){case 26:mo(e,t,a),e.flags&go&&(e.memoizedState!==null?Jx(a,Gt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&hm(a,e)));break;case 5:mo(e,t,a),e.flags&go&&(e=e.stateNode,(t&335544128)===t&&hm(a,e));break;case 3:case 4:var o=Gt;Gt=Ar(e.stateNode.containerInfo),mo(e,t,a),Gt=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=go,go=16777216,mo(e,t,a),go=o):mo(e,t,a));break;case 30:if(e.flags&go&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var n=e.stateNode;n.paired=null,vt===null&&(vt=new Map),vt.set(o,n)}mo(e,t,a);break;default:mo(e,t,a)}}function rh(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Qn(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var a=0;a<t.length;a++){var o=t[a];Le=o,ih(o,e)}rh(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)lh(e),e=e.sibling}function lh(e){switch(e.tag){case 0:case 11:case 15:Qn(e),e.flags&2048&&ao(9,e,e.return);break;case 3:Qn(e);break;case 12:Qn(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,El(e)):Qn(e);break;default:Qn(e)}}function El(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var a=0;a<t.length;a++){var o=t[a];Le=o,ih(o,e)}rh(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ao(8,t,t.return),El(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,El(t));break;default:El(t)}e=e.sibling}}function ih(e,t){for(;Le!==null;){var a=Le;switch(a.tag){case 0:case 11:case 15:ao(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Lr(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,Le=o;else e:for(a=e;Le!==null;){o=Le;var n=o.sibling,r=o.return;if(Kp(o),o===a){Le=null;break e}if(n!==null){n.return=r,Le=n;break e}Le=r}}}var Yv={getCacheForType:function(e){var t=Ze(Te),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return Ze(Te).controller.signal}},Zv=typeof WeakMap=="function"?WeakMap:Map,ce=0,ge=null,oe=null,ne=0,me=0,ht=null,qa=!1,Rn=!1,Bd=!1,Na=0,Ee=0,oo=0,jo=0,ai=0,yt=0,kn=0,fr=null,lt=null,xc=!1,Mi=0,sh=0,oi=1/0,ni=null,Ja=null,Ce=0,Zt=null,Oo=null,na=0,yc=0,wc=null,ch=null,hn=null,gn=null,bn=null,pr=0,Al=null;function Ct(){return ce&2&&ne!==0?ne&-ne:X.T!==null?Rd():ff()}function dh(){if(yt===0)if(!(ne&536870912)||ee){var e=Wr;Wr<<=1,!(Wr&3932160)&&(Wr=262144),yt=e}else yt=536870912;return e=Je.current,e!==null&&(e.flags|=32),yt}function jn(e,t){if(t!=null){var a=e.stateNode,o=a.ref;o===null&&(o=a.ref=Dh(ya(e.memoizedProps,a))),gn===null&&(gn=[]),gn.push(t.bind(null,o))}}function ct(e,t,a){(e===ge&&(me===2||me===9)||e.cancelPendingCommit!==null)&&(Nn(e,0),Va(e,ne,yt,!1)),Hr(e,a),(!(ce&2)||e!==ge)&&(e===ge&&(!(ce&2)&&(jo|=a),Ee===4&&Va(e,ne,yt,!1)),da(e))}function uh(e,t,a){if(ce&6)throw Error(E(327));var o=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Br(e,t),n=o?Xv(e,t):fs(e,t,!0),r=o;do{if(n===0){Rn&&!o&&Va(e,t,0,!1);break}else{if(a=e.current.alternate,r&&!Qv(a)){n=fs(e,t,!1),r=!1;continue}if(n===2){if(r=t,e.errorRecoveryDisabledLanes&r)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var s=e;n=fr;var c=s.current.memoizedState.isDehydrated;if(c&&(Nn(s,i).flags|=256),i=fs(s,i,!1),i!==2&&i!==6){if(Bd&&!c){s.errorRecoveryDisabledLanes|=r,jo|=r,n=4;break e}r=lt,lt=n,r!==null&&(lt===null?lt=r:lt.push.apply(lt,r))}n=i}if(r=!1,n!==2)continue}}if(n===1){Nn(e,0),Va(e,t,0,!0);break}e:{switch(o=e,r=n,r){case 0:case 1:throw Error(E(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Va(o,t,yt,!qa);break e;case 2:lt=null;break;case 3:case 5:break;default:throw Error(E(329))}if((t&62914560)===t&&(n=Mi+300-kt(),10<n)){if(Va(o,t,yt,!qa),bi(o,0,!0)!==0)break e;na=t,o.timeoutHandle=Ld(Q0.bind(null,o,a,lt,ni,xc,t,yt,jo,kn,qa,r,"Throttled",-0,0),n);break e}Q0(o,a,lt,ni,xc,t,yt,jo,kn,qa,r,null,-0,0)}}break}while(!0);da(e)}function Q0(e,t,a,o,n,r,i,s,c,d,g,b,m,h){e.timeoutHandle=-1;var y=t.subtreeFlags,k=(r&335544064)===r;if(b=null,(k||y&8192||(y&16785408)===16785408)&&(b={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ea},vt=null,nh(t,r,b),k&&(y=b,k=e.containerInfo,k=(k.nodeType===9?k:k.ownerDocument).__reactViewTransition,k!=null&&(y.count++,y.waitingForViewTransition=!0,y=zr.bind(y),k.finished.then(y,y))),y=(r&62914560)===r?Mi-kt():(r&4194048)===r?sh-kt():0,y=Kx(b,y),y!==null)){na=r,e.cancelPendingCommit=y(X0.bind(null,e,t,r,a,o,n,i,s,c,d,g,b,null,m,h)),Va(e,r,i,!d);return}X0(e,t,r,a,o,n,i,s,c,d,g,b)}function Qv(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var n=a[o],r=n.getSnapshot;n=n.value;try{if(!St(r(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Va(e,t,a,o){t=sf(e,t),t&=~ai,t&=~jo,e.suspendedLanes|=t,e.pingedLanes&=~t,o&&(e.warmLanes|=t),o=e.expirationTimes;for(var n=t;0<n;){var r=31-Nt(n),i=1<<r;o[r]=-1,n&=~i}a!==0&&df(e,a,t)}function Ti(){return ce&6?!0:(Ir(0),!1)}function Hd(){if(oe!==null){if(me===0)var e=oe.return;else e=oe,ha=Uo=null,xd(e),mn=null,kr=0,e=oe;for(;e!==null;)Lp(e.alternate,e),e=e.return;oe=null}}function Nn(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,gx(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),na=0,Hd(),ge=e,oe=a=ga(e.current,null),ne=t,me=0,ht=null,qa=!1,Rn=Br(e,t),Bd=!1,kn=yt=ai=jo=oo=Ee=0,lt=fr=null,xc=!1,Na=sf(e,t),ki(),a}function mh(e,t){$=null,X.H=Kl,t===Bn||t===Ci?(t=x0(),me=3):t===ud?(t=x0(),me=4):me=t===Ed?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ht=t,oe===null&&(Ee=1,Pl(e,Bt(t,e.current)))}function fh(){var e=Je.current;return e===null?!0:(ne&4194048)===ne?Ke===null:(ne&62914560)===ne||ne&536870912?e===Ke:!1}function ph(){var e=X.H;return X.H=Kl,e===null?Kl:e}function hh(){var e=X.A;return X.A=Yv,e}function ri(){Ee=4,qa||(ne&4194048)!==ne&&Je.current!==null||(Rn=!0),!(oo&134217727)&&!(jo&134217727)||ge===null||Va(ge,ne,yt,!1)}function fs(e,t,a){var o=ce;ce|=2;var n=ph(),r=hh();(ge!==e||ne!==t)&&(ni=null,Nn(e,t)),t=!1;var i=Ee;e:do try{if(me!==0&&oe!==null){var s=oe,c=ht;switch(me){case 8:Hd(),i=6;break e;case 3:case 2:case 9:case 6:Je.current===null&&(t=!0);var d=me;if(me=0,ht=null,ln(e,s,c,d),a&&Rn){i=0;break e}break;default:d=me,me=0,ht=null,ln(e,s,c,d)}}Fv(),i=Ee;break}catch(g){mh(e,g)}while(!0);return t&&e.shellSuspendCounter++,ha=Uo=null,ce=o,X.H=n,X.A=r,oe===null&&(ge=null,ne=0,ki()),i}function Fv(){for(;oe!==null;)gh(oe)}function Xv(e,t){var a=ce;ce|=2;var o=ph(),n=hh();ge!==e||ne!==t?(ni=null,oi=kt()+500,Nn(e,t)):Rn=Br(e,t);e:do try{if(me!==0&&oe!==null){t=oe;var r=ht;t:switch(me){case 1:me=0,ht=null,ln(e,t,r,1);break;case 2:case 9:if(v0(r)){me=0,ht=null,F0(t);break}t=function(){me!==2&&me!==9||ge!==e||(me=7),da(e)},r.then(t,t);break e;case 3:me=7;break e;case 4:me=5;break e;case 7:v0(r)?(me=0,ht=null,F0(t)):(me=0,ht=null,ln(e,t,r,7));break;case 5:var i=null;switch(oe.tag){case 26:i=oe.memoizedState;case 5:case 27:var s=oe;if(i?qh(i):s.stateNode.complete){me=0,ht=null;var c=s.sibling;if(c!==null)oe=c;else{var d=s.return;d!==null?(oe=d,Oi(d)):oe=null}break t}}me=0,ht=null,ln(e,t,r,5);break;case 6:me=0,ht=null,ln(e,t,r,6);break;case 8:Hd(),Ee=6;break e;default:throw Error(E(462))}}Jv();break}catch(g){mh(e,g)}while(!0);return ha=Uo=null,X.H=o,X.A=n,ce=a,oe!==null?0:(ge=null,ne=0,ki(),Ee)}function Jv(){for(;oe!==null&&!mb();)gh(oe)}function gh(e){var t=Up(e.alternate,e,Na);e.memoizedProps=e.pendingProps,t===null?Oi(e):oe=t}function F0(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=B0(a,t,t.pendingProps,t.type,void 0,ne);break;case 11:t=B0(a,t,t.pendingProps,t.type.render,t.ref,ne);break;case 5:xd(t);var o=t;o===Ve&&(ee?(Gl(o),o.tag===5&&o.stateNode!=null&&(we=o.stateNode)):(Gl(o),ee=!0));default:Lp(a,t),t=oe=qf(t,Na),t=Up(a,t,Na)}e.memoizedProps=e.pendingProps,t===null?Oi(e):oe=t}function ln(e,t,a,o){ha=Uo=null,xd(t),mn=null,kr=0;var n=t.return;try{if(Hv(e,n,t,a,ne)){Ee=1,Pl(e,Bt(a,e.current)),oe=null;return}}catch(r){if(n!==null)throw oe=n,r;Ee=1,Pl(e,Bt(a,e.current)),oe=null;return}t.flags&32768?(ee||o===1?e=!0:Rn||ne&536870912?e=!1:(qa=e=!0,(o===2||o===9||o===3||o===6)&&(o=Je.current,o!==null&&o.tag===13&&(o.flags|=16384))),bh(t,e)):Oi(t)}function Oi(e){var t=e;do{if(t.flags&32768){bh(t,qa);return}e=t.return;var a=qv(t.alternate,t,Na);if(a!==null){oe=a;return}if(t=t.sibling,t!==null){oe=t;return}oe=t=e}while(t!==null);Ee===0&&(Ee=5)}function bh(e,t){do{var a=Vv(e.alternate,e);if(a!==null){a.flags&=32767,oe=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){oe=e;return}oe=e=a}while(e!==null);Ee=6,oe=null}function X0(e,t,a,o,n,r,i,s,c,d,g,b){e.cancelPendingCommit=null;do _i();while(Ce!==0);if(ce&6)throw Error(E(327));if(t!==null){if(t===e.current)throw Error(E(177));e===ge&&(oe=ge=null,ne=0),Oo=t,Zt=e,na=a,wc=n,ch=o,Kv(e,t,a,i,s,c,b)}}function Kv(e,t,a,o,n,r,i){var s=t.lanes|t.childLanes;if(yc=s,s|=rd,kb(e,a,s,o,n,r),gn=null,(a&335544064)===a?(bn=Nv(e),o=10262):(bn=null,o=10256),t.subtreeFlags&o||t.flags&o?(e.callbackNode=null,e.callbackPriority=0,ax(Ul,function(){return Cc(),null})):(e.callbackNode=null,e.callbackPriority=0),ei=!1,o=(t.flags&13878)!==0,t.subtreeFlags&13878||o){o=X.T,X.T=null,n=de.p,de.p=2,r=ce,ce|=4;try{Iv(e,t,a)}finally{ce=r,de.p=n,X.T=o}}Ce=1,ei?hn=kx(i,e.containerInfo,bn,kc,jc,$v,Nc,Cc,Pv):(kc(),jc(),Nc())}function Pv(e){if(Ce!==0){var t=Zt.onRecoverableError;t(e,{componentStack:null})}}function $v(){Ce===3&&(Ce=0,ah(Oo,Zt),Ce=4)}function kc(){if(Ce===1){Ce=0;var e=Zt,t=Oo,a=na,o=(t.flags&13878)!==0;if(t.subtreeFlags&13878||o){o=X.T,X.T=null;var n=de.p;de.p=2;var r=ce;ce|=4;try{Wn=ti=!1,eh(t,e,a),a=zc;var i=Tf(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(i!==s&&s&&s.ownerDocument&&Mf(s.ownerDocument.documentElement,s)){if(c!==null&&nd(s)){var d=c.start,g=c.end;if(g===void 0&&(g=d),"selectionStart"in s)s.selectionStart=d,s.selectionEnd=Math.min(g,s.value.length);else{var b=s.ownerDocument||document,m=b&&b.defaultView||window;if(m.getSelection){var h=m.getSelection(),y=s.textContent.length,k=Math.min(c.start,y),S=c.end===void 0?k:Math.min(c.end,y);!h.extend&&k>S&&(i=S,S=k,k=i);var p=d0(s,k),f=d0(s,S);if(p&&f&&(h.rangeCount!==1||h.anchorNode!==p.node||h.anchorOffset!==p.offset||h.focusNode!==f.node||h.focusOffset!==f.offset)){var v=b.createRange();v.setStart(p.node,p.offset),h.removeAllRanges(),k>S?(h.addRange(v),h.extend(f.node,f.offset)):(v.setEnd(f.node,f.offset),h.addRange(v))}}}}for(b=[],h=s;h=h.parentNode;)h.nodeType===1&&b.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<b.length;s++){var x=b[s];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}zn=!!Ac,zc=Ac=null}finally{ce=r,de.p=n,X.T=o}}e.current=t,Ce=2}}function jc(){if(Ce===2){Ce=0;var e=Zt,t=Oo,a=(t.flags&8772)!==0;if(t.subtreeFlags&8772||a){a=X.T,X.T=null;var o=de.p;de.p=2;var n=ce;ce|=4;try{Xp(e,t.alternate,t)}finally{ce=n,de.p=o,X.T=a}}Ce=3}}function Nc(){if(Ce===4||Ce===3){Ce=0;var e=hn;hn=null,fb();var t=Zt,a=Oo,o=na,n=ch,r=(o&335544064)===o?10262:10256;if(a.subtreeFlags&r||a.flags&r?Ce=5:(Ce=0,Oo=Zt=null,vh(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(Ja=null),$c(o),a=a.stateNode,jt&&typeof jt.onCommitFiberRoot=="function")try{jt.onCommitFiberRoot(_r,a,void 0,(a.current.flags&128)===128)}catch{}if(n!==null){a=X.T,r=de.p,de.p=2,X.T=null;try{for(var i=t.onRecoverableError,s=0;s<n.length;s++){var c=n[s];i(c.value,{componentStack:c.stack})}}finally{X.T=a,de.p=r}}if(n=gn,i=bn,bn=null,n!==null&&(gn=null,i===null&&(i=[]),e!==null))for(c=0;c<n.length;c++)a=(0,n[c])(i),a!==void 0&&e.finished.finally(a);na&3&&_i(),da(t),r=t.pendingLanes,o&261930&&r&42?t===Al?pr++:(pr=0,Al=t):(pr=0,Al=null),Ir(0)}}function vh(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Lr(t)))}function _i(){return hn!==null&&(hn.skipTransition(),hn=null),kc(),jc(),Nc(),Cc()}function Cc(){if(Ce!==5)return!1;var e=Zt,t=yc;yc=0;var a=$c(na),o=X.T,n=de.p;try{de.p=32>a?32:a,X.T=null,a=wc,wc=null;var r=Zt,i=na;if(Ce=0,Oo=Zt=null,na=0,ce&6)throw Error(E(331));var s=ce;if(ce|=4,lh(r.current),oh(r,r.current,i,a),ce=s,Ir(0,!1),jt&&typeof jt.onPostCommitFiberRoot=="function")try{jt.onPostCommitFiberRoot(_r,r)}catch{}return!0}finally{de.p=n,X.T=o,vh(e,t)}}function J0(e,t,a){t=Bt(a,t),t=nc(e.stateNode,t,2),e=Qa(e,t,2),e!==null&&(Hr(e,2),da(e))}function pe(e,t,a){if(e.tag===3)J0(e,e,a);else for(;t!==null;){if(t.tag===3){J0(t,e,a);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Ja===null||!Ja.has(o))){e=Bt(a,e),a=Op(2),o=Qa(t,a,2),o!==null&&(_p(a,o,t,e),Hr(o,2),da(o));break}}t=t.return}}function ps(e,t,a){var o=e.pingCache;if(o===null){o=e.pingCache=new Zv;var n=new Set;o.set(t,n)}else n=o.get(t),n===void 0&&(n=new Set,o.set(t,n));n.has(a)||(Bd=!0,n.add(a),e=Wv.bind(null,e,t,a),t.then(e,e))}function Wv(e,t,a){var o=e.pingCache;o!==null&&o.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,ge===e&&(ne&a)===a&&(Ee===4||Ee===3&&(ne&62914560)===ne&&300>kt()-Mi?ce&2?ai|=a:Nn(e,0):ai|=a,kn===ne&&(kn=0)),da(e)}function xh(e,t){t===0&&(t=cf()),e=Ro(e,t),e!==null&&(Hr(e,t),da(e))}function ex(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),xh(e,a)}function tx(e,t){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(E(314))}o!==null&&o.delete(t),xh(e,a)}function ax(e,t){return Kc(e,t)}var Cn=null,Fo=null,Sc=!1,li=!1,hs=!1,Ia=0;function da(e){e!==Fo&&e.next===null&&(Fo===null?Cn=Fo=e:Fo=Fo.next=e),li=!0,Sc||(Sc=!0,nx())}function Ir(e,t){if(!hs&&li){hs=!0;do for(var a=!1,o=Cn;o!==null;){if(e!==0){var n=o.pendingLanes;if(n===0)var r=0;else{var i=o.suspendedLanes,s=o.pingedLanes;r=(1<<31-Nt(42|e)+1)-1,r&=n&~(i&~s),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(a=!0,K0(o,r))}else r=ne,r=bi(o,o===ge?r:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),!(r&3)||Br(o,r)||(a=!0,K0(o,r));o=o.next}while(a);hs=!1}}function ox(){yh()}function yh(){li=Sc=!1;var e=0;Ia!==0&&hx()&&(e=Ia);for(var t=kt(),a=null,o=Cn;o!==null;){var n=o.next,r=wh(o,t);r===0?(o.next=null,a===null?Cn=n:a.next=n,n===null&&(Fo=a)):(a=o,(e!==0||r&3)&&(li=!0)),o=n}Ce!==0&&Ce!==5||Ir(e),Ia!==0&&(Ia=0)}function wh(e,t){for(var a=e.suspendedLanes,o=e.pingedLanes,n=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var i=31-Nt(r),s=1<<i,c=n[i];c===-1?(!(s&a)||s&o)&&(n[i]=wb(s,t)):c<=t&&(e.expiredLanes|=s),r&=~s}if(t=ge,a=ne,a=bi(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===t&&(me===2||me===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&Qi(o),e.callbackNode=null,e.callbackPriority=0;if(!(a&3)||Br(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(o!==null&&Qi(o),$c(a)){case 2:case 8:a=rf;break;case 32:a=Ul;break;case 268435456:a=lf;break;default:a=Ul}return o=kh.bind(null,e),a=Kc(a,o),e.callbackPriority=t,e.callbackNode=a,t}return o!==null&&o!==null&&Qi(o),e.callbackPriority=2,e.callbackNode=null,2}function kh(e,t){if(Ce!==0&&Ce!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(_i()&&e.callbackNode!==a)return null;var o=ne;return o=bi(e,e===ge?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(uh(e,o,t),wh(e,kt()),e.callbackNode!=null&&e.callbackNode===a?kh.bind(null,e):null)}function K0(e,t){if(_i())return null;uh(e,t,!0)}function nx(){bx(function(){ce&6?Kc(nf,ox):yh()})}function Rd(){if(Ia===0){var e=zo;e===0&&(e=$r,$r<<=1,!($r&261888)&&($r=256)),Ia=e}return Ia}function P0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:gl(e)}function rx(e,t,a,o,n){if(t==="submit"&&a&&a.stateNode===n){var r=P0((n[ut]||null).action),i=o.submitter;i&&(t=(t=i[ut]||null)?P0(t.formAction):i.getAttribute("formAction"),t!==null&&(r=t,i=null));var s=new xi("action","action",null,o,n);e.push({event:s,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ia!==0){var c=new FormData(n,i);ac(a,{pending:!0,data:c,method:n.method,action:r},null,c)}}else typeof r=="function"&&(s.preventDefault(),c=new FormData(n,i),ac(a,{pending:!0,data:c,method:n.method,action:r},r,c))},currentTarget:n}]})}}for(var gs=0;gs<Zs.length;gs++){var bs=Zs[gs],lx=bs.toLowerCase(),ix=bs[0].toUpperCase()+bs.slice(1);Qt(lx,"on"+ix)}Qt(_f,"onAnimationEnd");Qt(Bf,"onAnimationIteration");Qt(Hf,"onAnimationStart");Qt("dblclick","onDoubleClick");Qt("focusin","onFocus");Qt("focusout","onBlur");Qt(gv,"onTransitionRun");Qt(bv,"onTransitionStart");Qt(vv,"onTransitionCancel");Qt(Rf,"onTransitionEnd");xn("onMouseEnter",["mouseout","mouseover"]);xn("onMouseLeave",["mouseout","mouseover"]);xn("onPointerEnter",["pointerout","pointerover"]);xn("onPointerLeave",["pointerout","pointerover"]);Bo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Bo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Bo("onBeforeInput",["compositionend","keypress","textInput","paste"]);Bo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Bo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Bo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Cr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Cr));function jh(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],n=o.event;o=o.listeners;e:{var r=void 0;if(t)for(var i=o.length-1;0<=i;i--){var s=o[i],c=s.instance,d=s.currentTarget;if(s=s.listener,c!==r&&n.isPropagationStopped())break e;r=s,n.currentTarget=d;try{r(n)}catch(g){ql(g)}n.currentTarget=null,r=c}else for(i=0;i<o.length;i++){if(s=o[i],c=s.instance,d=s.currentTarget,s=s.listener,c!==r&&n.isPropagationStopped())break e;r=s,n.currentTarget=d;try{r(n)}catch(g){ql(g)}n.currentTarget=null,r=c}}}}function ae(e,t){var a=t[Qu];a===void 0&&(a=t[Qu]=new Set);var o=e+"__bubble";a.has(o)||(Nh(t,e,2,!1),a.add(o))}function vs(e,t,a){var o=0;t&&(o|=4),Nh(a,e,o,t)}var ul="_reactListening"+Math.random().toString(36).slice(2);function Ud(e){if(!e[ul]){e[ul]=!0,hf.forEach(function(a){a!=="selectionchange"&&(sx.has(a)||vs(a,!1,e),vs(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ul]||(t[ul]=!0,vs("selectionchange",!1,t))}}function Nh(e,t,a,o){switch(Fh(t)){case 2:var n=e1;break;case 8:n=t1;break;default:n=Zd}a=n.bind(null,t,a,e),n=void 0,!Vs||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),o?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function xs(e,t,a,o,n){var r=o;if(!(t&1)&&!(t&2)&&o!==null)e:for(;;){if(o===null)return;var i=o.tag;if(i===3||i===4){var s=o.stateNode.containerInfo;if(s===n)break;if(i===4)for(i=o.return;i!==null;){var c=i.tag;if((c===3||c===4)&&i.stateNode.containerInfo===n)return;i=i.return}for(;s!==null;){if(i=bo(s),i===null)return;if(c=i.tag,c===5||c===6||c===26||c===27){o=r=i;continue e}s=s.parentNode}}o=o.return}jf(function(){var d=r,g=ed(a),b=[];e:{var m=Uf.get(e);if(m!==void 0){var h=xi,y=e;switch(e){case"keypress":if(vl(a)===0)break e;case"keydown":case"keyup":h=Qb;break;case"focusin":y="focus",h=$i;break;case"focusout":y="blur",h=$i;break;case"beforeblur":case"afterblur":h=$i;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=e0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=_b;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Pb;break;case _f:case Bf:case Hf:h=Rb;break;case Rf:h=Wb;break;case"scroll":case"scrollend":h=Tb;break;case"wheel":h=tv;break;case"copy":case"cut":case"paste":h=Lb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=a0;break;case"submit":h=Jb;break;case"toggle":case"beforetoggle":h=ov}var k=(t&4)!==0,S=!k&&(e==="scroll"||e==="scrollend"),p=k?m!==null?m+"Capture":null:m;k=[];for(var f=d,v;f!==null;){var x=f;if(v=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||v===null||p===null||(x=br(f,p),x!=null&&k.push(Sr(f,x,v))),S)break;f=f.return}0<k.length&&(m=new h(m,y,null,a,g),b.push({event:m,listeners:k}))}}if(!(t&7)){e:{if(h=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",h&&a!==qs&&(y=a.relatedTarget||a.fromElement)&&(bo(y)||y[On]))break e;(m||h)&&(y=g.window===g?g:(h=g.ownerDocument)?h.defaultView||h.parentWindow:window,m?(h=a.relatedTarget||a.toElement,m=d,h=h?bo(h):null,h!==null&&(S=Or(h),k=h.tag,h!==S||k!==5&&k!==27&&k!==6)&&(h=null)):(m=null,h=d),m!==h&&(k=e0,x="onMouseLeave",p="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(k=a0,x="onPointerLeave",p="onPointerEnter",f="pointer"),S=m==null?y:Pn(m),v=h==null?y:Pn(h),y=new k(x,f+"leave",m,a,g),y.target=S,y.relatedTarget=v,x=null,bo(g)===d&&(k=new k(p,f+"enter",h,a,g),k.target=v,k.relatedTarget=S,x=k),S=x,k=m&&h?As(m,h,cx):null,m!==null&&$0(b,y,m,k,!1),h!==null&&S!==null&&$0(b,S,h,k,!0)))}e:{if(m=d?Pn(d):window,h=m.nodeName&&m.nodeName.toLowerCase(),h==="select"||h==="input"&&m.type==="file")var C=l0;else if(r0(m))if(zf)C=fv;else{C=uv;var B=dv}else h=m.nodeName,!h||h.toLowerCase()!=="input"||m.type!=="checkbox"&&m.type!=="radio"?d&&Wc(d.elementType)&&(C=l0):C=mv;if(C&&(C=C(e,d))){Af(b,C,a,g);break e}B&&B(e,m,d)}switch(B=d?Pn(d):window,e){case"focusin":(r0(B)||B.contentEditable==="true")&&(en=B,Gs=d,nr=null);break;case"focusout":nr=Gs=en=null;break;case"mousedown":Ys=!0;break;case"contextmenu":case"mouseup":case"dragend":Ys=!1,u0(b,a,g);break;case"selectionchange":if(hv)break;case"keydown":case"keyup":u0(b,a,g)}var A;if(od)e:{switch(e){case"compositionstart":var U="onCompositionStart";break e;case"compositionend":U="onCompositionEnd";break e;case"compositionupdate":U="onCompositionUpdate";break e}U=void 0}else Wo?Sf(e,a)&&(U="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(U="onCompositionStart");U&&(Cf&&a.locale!=="ko"&&(Wo||U!=="onCompositionStart"?U==="onCompositionEnd"&&Wo&&(A=Nf()):(Ua=g,td="value"in Ua?Ua.value:Ua.textContent,Wo=!0)),B=ii(d,U),0<B.length&&(U=new t0(U,e,null,a,g),b.push({event:U,listeners:B}),A?U.data=A:(A=Ef(a),A!==null&&(U.data=A)))),(A=rv?lv(e,a):iv(e,a))&&(U=ii(d,"onBeforeInput"),0<U.length&&(B=new t0("onBeforeInput","beforeinput",null,a,g),b.push({event:B,listeners:U}),B.data=A)),rx(b,e,d,a,g)}jh(b,t)})}function Sr(e,t,a){return{instance:e,listener:t,currentTarget:a}}function ii(e,t){for(var a=t+"Capture",o=[];e!==null;){var n=e,r=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||r===null||(n=br(e,a),n!=null&&o.unshift(Sr(e,n,r)),n=br(e,t),n!=null&&o.push(Sr(e,n,r))),e.tag===3)return o;e=e.return}return[]}function cx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function $0(e,t,a,o,n){for(var r=t._reactName,i=[];a!==null&&a!==o;){var s=a,c=s.alternate,d=s.stateNode;if(s=s.tag,c!==null&&c===o)break;s!==5&&s!==26&&s!==27||d===null||(c=d,n?(d=br(a,r),d!=null&&i.unshift(Sr(a,d,c))):n||(d=br(a,r),d!=null&&i.push(Sr(a,d,c)))),a=a.return}i.length!==0&&e.push({event:t,listeners:i})}var dx=/\r\n?/g,ux=/\u0000|\uFFFD/g;function W0(e){return(typeof e=="string"?e:""+e).replace(dx,`
`).replace(ux,"")}function Ch(e,t){return t=W0(t),W0(e)===t}function fe(e,t,a,o,n,r){switch(a){case"children":if(typeof o=="string")t==="body"||t==="textarea"&&o===""||yn(e,o);else if(typeof o=="number"||typeof o=="bigint")t!=="body"&&yn(e,""+o);else return;break;case"className":tl(e,"class",o);break;case"tabIndex":tl(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":tl(e,a,o);break;case"style":kf(e,o,r);return;case"data":if(t!=="object"){tl(e,"data",o);break}case"src":case"href":if(o===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=gl(o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(a==="formAction"?(t!=="input"&&fe(e,t,"name",n.name,n,null),fe(e,t,"formEncType",n.formEncType,n,null),fe(e,t,"formMethod",n.formMethod,n,null),fe(e,t,"formTarget",n.formTarget,n,null)):(fe(e,t,"encType",n.encType,n,null),fe(e,t,"method",n.method,n,null),fe(e,t,"target",n.target,n,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=gl(o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=ea);return;case"onScroll":o!=null&&ae("scroll",e);return;case"onScrollEnd":o!=null&&ae("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(E(61));if(a=o.__html,a!=null){if(n.children!=null)throw Error(E(60));(r!=null?r.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=gl(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":ae("beforetoggle",e),ae("toggle",e),hl(e,"popover",o);break;case"xlinkActuate":ma(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":ma(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":ma(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":ma(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":ma(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":ma(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":ma(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":ma(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":ma(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":hl(e,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Db.get(a)||a,hl(e,a,o);else return}ie=!0}function Ec(e,t,a,o,n,r){switch(a){case"style":kf(e,o,r);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(E(61));if(a=o.__html,a!=null){if(n.children!=null)throw Error(E(60));(r!=null?r.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof o=="string")yn(e,o);else if(typeof o=="number"||typeof o=="bigint")yn(e,""+o);else return;break;case"onScroll":o!=null&&ae("scroll",e);return;case"onScrollEnd":o!=null&&ae("scrollend",e);return;case"onClick":o!=null&&(e.onclick=ea);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!gf.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),r=a.slice(2,n?a.length-7:void 0),t=e[ut]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(r,t,n),typeof o=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(r,o,n);break e}ie=!0,a in e?e[a]=o:o===!0?e.setAttribute(a,""):hl(e,a,o)}return}ie=!0}function Xe(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ae("error",e),ae("load",e);var o=!1,n=!1,r;for(r in a)if(a.hasOwnProperty(r)){var i=a[r];if(i!=null)switch(r){case"src":o=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(E(137,t));default:fe(e,t,r,i,a,null)}}n&&fe(e,t,"srcSet",a.srcSet,a,null),o&&fe(e,t,"src",a.src,a,null);return;case"input":ae("invalid",e);var s=r=i=n=null,c=null,d=null;for(o in a)if(a.hasOwnProperty(o)){var g=a[o];if(g!=null)switch(o){case"name":n=g;break;case"type":i=g;break;case"checked":c=g;break;case"defaultChecked":d=g;break;case"value":r=g;break;case"defaultValue":s=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(E(137,t));break;default:fe(e,t,o,g,a,null)}}xf(e,r,s,c,d,i,n,!1);return;case"select":ae("invalid",e),o=i=r=null;for(n in a)if(a.hasOwnProperty(n)&&(s=a[n],s!=null))switch(n){case"value":r=s;break;case"defaultValue":i=s;break;case"multiple":o=s;default:fe(e,t,n,s,a,null)}t=r,a=i,e.multiple=!!o,t!=null?cn(e,!!o,t,!1):a!=null&&cn(e,!!o,a,!0);return;case"textarea":ae("invalid",e),r=n=o=null;for(i in a)if(a.hasOwnProperty(i)&&(s=a[i],s!=null))switch(i){case"value":o=s;break;case"defaultValue":n=s;break;case"children":r=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(E(91));break;default:fe(e,t,i,s,a,null)}wf(e,o,n,r);return;case"option":for(c in a)if(a.hasOwnProperty(c)&&(o=a[c],o!=null))switch(c){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:fe(e,t,c,o,a,null)}return;case"dialog":ae("beforetoggle",e),ae("toggle",e),ae("cancel",e),ae("close",e);break;case"iframe":case"object":ae("load",e);break;case"video":case"audio":for(o=0;o<Cr.length;o++)ae(Cr[o],e);break;case"image":ae("error",e),ae("load",e);break;case"details":ae("toggle",e);break;case"embed":case"source":case"link":ae("error",e),ae("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(d in a)if(a.hasOwnProperty(d)&&(o=a[d],o!=null))switch(d){case"children":case"dangerouslySetInnerHTML":throw Error(E(137,t));default:fe(e,t,d,o,a,null)}return;default:if(Wc(t)){for(g in a)a.hasOwnProperty(g)&&(o=a[g],o!==void 0&&Ec(e,t,g,o,a,void 0));return}}for(s in a)a.hasOwnProperty(s)&&(o=a[s],o!=null&&fe(e,t,s,o,a,null))}var mx={};function fx(e,t,a,o){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,r=null,i=null,s=null,c=null,d=null,g=null;for(h in a){var b=a[h];if(a.hasOwnProperty(h)&&b!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":c=b;default:o.hasOwnProperty(h)||fe(e,t,h,null,o,b)}}for(var m in o){var h=o[m];if(b=a[m],o.hasOwnProperty(m)&&(h!=null||b!=null))switch(m){case"type":h!==b&&(ie=!0),r=h;break;case"name":h!==b&&(ie=!0),n=h;break;case"checked":h!==b&&(ie=!0),d=h;break;case"defaultChecked":h!==b&&(ie=!0),g=h;break;case"value":h!==b&&(ie=!0),i=h;break;case"defaultValue":h!==b&&(ie=!0),s=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(E(137,t));break;default:h!==b&&fe(e,t,m,h,o,b)}}Ls(e,i,s,c,d,g,r,n);return;case"select":h=i=s=m=null;for(r in a)if(c=a[r],a.hasOwnProperty(r)&&c!=null)switch(r){case"value":break;case"multiple":h=c;default:o.hasOwnProperty(r)||fe(e,t,r,null,o,c)}for(n in o)if(r=o[n],c=a[n],o.hasOwnProperty(n)&&(r!=null||c!=null))switch(n){case"value":r!==c&&(ie=!0),m=r;break;case"defaultValue":r!==c&&(ie=!0),s=r;break;case"multiple":r!==c&&(ie=!0),i=r;default:r!==c&&fe(e,t,n,r,o,c)}t=s,a=i,o=h,m!=null?cn(e,!!a,m,!1):!!o!=!!a&&(t!=null?cn(e,!!a,t,!0):cn(e,!!a,a?[]:"",!1));return;case"textarea":h=m=null;for(s in a)if(n=a[s],a.hasOwnProperty(s)&&n!=null&&!o.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:fe(e,t,s,null,o,n)}for(i in o)if(n=o[i],r=a[i],o.hasOwnProperty(i)&&(n!=null||r!=null))switch(i){case"value":n!==r&&(ie=!0),m=n;break;case"defaultValue":n!==r&&(ie=!0),h=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(E(91));break;default:n!==r&&fe(e,t,i,n,o,r)}yf(e,m,h);return;case"option":for(var y in a)if(m=a[y],a.hasOwnProperty(y)&&m!=null&&!o.hasOwnProperty(y))switch(y){case"selected":e.selected=!1;break;default:fe(e,t,y,null,o,m)}for(c in o)if(m=o[c],h=a[c],o.hasOwnProperty(c)&&m!==h&&(m!=null||h!=null))switch(c){case"selected":m!==h&&(ie=!0),e.selected=m&&typeof m!="function"&&typeof m!="symbol";break;default:fe(e,t,c,m,o,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var k in a)m=a[k],a.hasOwnProperty(k)&&m!=null&&!o.hasOwnProperty(k)&&fe(e,t,k,null,o,m);for(d in o)if(m=o[d],h=a[d],o.hasOwnProperty(d)&&m!==h&&(m!=null||h!=null))switch(d){case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(E(137,t));break;default:fe(e,t,d,m,o,h)}return;default:if(Wc(t)){for(var S in a)m=a[S],a.hasOwnProperty(S)&&m!==void 0&&!o.hasOwnProperty(S)&&Ec(e,t,S,void 0,o,m);for(g in o)m=o[g],h=a[g],!o.hasOwnProperty(g)||m===h||m===void 0&&h===void 0||Ec(e,t,g,m,o,h);return}}for(var p in a)m=a[p],a.hasOwnProperty(p)&&m!=null&&!o.hasOwnProperty(p)&&fe(e,t,p,null,o,m);for(b in o)m=o[b],h=a[b],!o.hasOwnProperty(b)||m===h||m==null&&h==null||fe(e,t,b,m,o,h)}function em(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function px(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var n=a[o],r=n.transferSize,i=n.initiatorType,s=n.duration;if(r&&s&&em(i)){for(i=0,s=n.responseEnd,o+=1;o<a.length;o++){var c=a[o],d=c.startTime;if(d>s)break;var g=c.transferSize,b=c.initiatorType;g&&em(b)&&(c=c.responseEnd,i+=g*(c<s?1:(s-d)/(c-d)))}if(--o,t+=8*(r+i)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Ac=null,zc=null;function Er(e){return e.nodeType===9?e:e.ownerDocument}function tm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Sh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Eh(e,t,a,o){return a=Er(a).createElement(e),a[Ye]=o,a[ut]=t,Xe(a,e,t),qe(a),a}function Dc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ys=null;function hx(){var e=window.event;return e&&e.type==="popstate"?e===ys?!1:(ys=e,!0):(ys=null,!1)}var Ld=typeof setTimeout=="function"?setTimeout:void 0,gx=typeof clearTimeout=="function"?clearTimeout:void 0,am=typeof Promise=="function"?Promise:void 0,om=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ld,bx=typeof queueMicrotask=="function"?queueMicrotask:typeof am<"u"?function(e){return am.resolve(null).then(e).catch(vx)}:Ld;function vx(e){setTimeout(function(){throw e})}function ro(e){return e==="head"}function nm(e,t){var a=t,o=0;do{var n=a.nextSibling;if(e.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(n),Dn(t);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")ks(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,ks(a);for(var r=a.firstChild;r;){var i=r.nextSibling,s=r.nodeName;r[Rr]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&r.rel.toLowerCase()==="stylesheet"||a.removeChild(r),r=i}}else a==="body"&&ks(e.ownerDocument.body);a=n}while(a);Dn(t)}function rm(e,t){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function Ah(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var o=1;else for(var n=o=0;n<t.length;n++){var r=t[n];0<r.width&&0<r.height&&o++}o===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function zh(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function xx(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Mc(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return xx(t,a,e)}function yx(e){return e.documentElement.clientHeight}function wx(e){this.addEventListener("load",e),this.addEventListener("error",e)}function kx(e,t,a,o,n,r,i,s,c){var d=t.nodeType===9?t:t.ownerDocument;try{var g=d.startViewTransition({update:function(){var m=d.defaultView,h=m.navigation&&m.navigation.transition,y=d.fonts.status;o();var k=[];if(y==="loaded"&&(yx(d),d.fonts.status==="loading"&&k.push(d.fonts.ready)),y=k.length,e!==null)for(var S=e.suspenseyImages,p=0,f=0;f<S.length;f++){var v=S[f];if(!v.complete){var x=v.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<m.innerHeight&&x.left<m.innerWidth){if(p+=Vh(v),p>Ml){k.length=y;break}v=new Promise(wx.bind(v)),k.push(v)}}}if(0<k.length)return m=Promise.race([Promise.all(k),new Promise(function(C){return setTimeout(C,500)})]).then(n,n),(h?Promise.allSettled([h.finished,m]):m).then(r,r);if(n(),h)return h.finished.then(r,r);r()},types:a});d.__reactViewTransition=g;var b=[];return g.ready.then(function(){for(var m=d.documentElement.getAnimations({subtree:!0}),h=0;h<m.length;h++){var y=m[h],k=y.effect,S=k.pseudoElement;if(S!=null&&S.startsWith("::view-transition")){b.push(y),y=k.getKeyframes();for(var p=S=void 0,f=!0,v=0;v<y.length;v++){var x=y[v],C=x.width;if(S===void 0)S=C;else if(S!==C){f=!1;break}if(C=x.height,p===void 0)p=C;else if(p!==C){f=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}f&&S!==void 0&&p!==void 0&&(k.setKeyframes(y),f=getComputedStyle(k.target,k.pseudoElement),f.width!==S||f.height!==p)&&(f=y[0],f.width=S,f.height=p,f=y[y.length-1],f.width=S,f.height=p,k.setKeyframes(y))}}i()},function(m){d.__reactViewTransition===g&&(d.__reactViewTransition=null);try{if(typeof m=="object"&&m!==null)switch(m.name){case"InvalidStateError":(m.message==="View transition was skipped because document visibility state is hidden."||m.message==="Skipping view transition because document visibility state has become hidden."||m.message==="Skipping view transition because viewport size changed."||m.message==="Transition was aborted because of invalid state")&&(m=null)}m!==null&&c(m)}finally{o(),n(),i()}}),g.finished.finally(function(){for(var m=0;m<b.length;m++)b[m].cancel();d.__reactViewTransition===g&&(d.__reactViewTransition=null),s()}),g}catch{return o(),n(),i(),null}}function vo(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}vo.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:be({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};vo.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),o=[],n=0;n<a.length;n++){var r=a[n].effect;r!==null&&r.target===e&&r.pseudoElement===t&&o.push(a[n])}return o};vo.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Dh(e){return{name:e,group:new vo("group",e),imagePair:new vo("image-pair",e),old:new vo("old",e),new:new vo("new",e)}}function Et(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Et.prototype.addEventListener=function(e,t,a){var o=null,n=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(Mh(r,e,t,a)===-1){var i=this,s=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(s=function(c){i.removeEventListener(e,t,a),typeof t=="function"?t.call(this,c):t.handleEvent(c)}),o!==null&&(n=i.removeEventListener.bind(i,e,t,a),o.addEventListener("abort",n,{once:!0}),n=o.removeEventListener.bind(o,"abort",n)),o=Sn(a),r.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:s,cleanup:n}),dt(this._fragmentFiber.child,!1,jx,e,s,o)}this._eventListeners=r}};function jx(e,t,a,o){return He(e).addEventListener(t,a,o),!1}Et.prototype.removeEventListener=function(e,t,a){var o=this._eventListeners;if(o!==null&&(t=Mh(o,e,t,a),t!==-1)){var n=o[t];a=n.attachedListener;var r=n.cleanup;n=Sn(n.optionsOrUseCapture),dt(this._fragmentFiber.child,!1,Nx,e,a,n),o.splice(t,1),r!==null&&r()}};function Nx(e,t,a,o){return He(e).removeEventListener(t,a,o),!1}function Sn(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function lm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Mh(e,t,a,o){if(e.length===0)return-1;o=lm(o);for(var n=0;n<e.length;n++){var r=e[n];if(r.type===t&&r.listener===a&&lm(r.optionsOrUseCapture)===o)return n}return-1}Et.prototype.dispatchEvent=function(e){var t=_o(this._fragmentFiber);if(t===null)return!0;t=He(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var o=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var n=0;n<a.length;n++){var r=a[n];o.addEventListener(r.type,r.attachedListener,Sn(r.optionsOrUseCapture))}if(t.appendChild(o),e=o.dispatchEvent(e),a)for(n=0;n<a.length;n++)r=a[n],o.removeEventListener(r.type,r.attachedListener,Sn(r.optionsOrUseCapture));return t.removeChild(o),e}return t.dispatchEvent(e)};Et.prototype.focus=function(e){dt(this._fragmentFiber.child,!0,Th,e,void 0,void 0)};function Th(e,t){return e.tag===6?!1:(e=He(e),Hx(e,t))}Et.prototype.focusLast=function(e){var t=[];dt(this._fragmentFiber.child,!0,qd,t,void 0,void 0);for(var a=t.length-1;0<=a&&!Th(t[a],e);a--);};function qd(e,t){return t.push(e),!1}Et.prototype.blur=function(){var e=_o(this._fragmentFiber);e!==null&&(e=He(e),e=Er(e).activeElement,e!==null&&dt(this._fragmentFiber.child,!1,Cx,e,void 0,void 0))};function Cx(e,t){return e.tag===6?!1:(e=He(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Et.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),dt(this._fragmentFiber.child,!1,Sx,e,void 0,void 0)};function Sx(e,t){return e.tag===6||(e=He(e),t.observe(e)),!1}Et.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),dt(this._fragmentFiber.child,!1,Ex,e,void 0,void 0);for(var a=t=0;a<Yt.length;a++){var o=Yt[a];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):Yt[t++]=o}Yt.length=t}};function Ex(e,t){return e.tag===6||(e=He(e),t.unobserve(e)),!1}var Yt=[],ws=!1;function Ax(e,t,a){Yt.push({fragmentInstance:e,observer:t,instance:a}),ws||(ws=!0,Rx(function(){ws=!1;var o=Yt;Yt=[];for(var n=0;n<o.length;n++){var r=o[n];r.observer.unobserve(r.instance)}}))}Et.prototype.getClientRects=function(){var e=[];return dt(this._fragmentFiber.child,!1,zx,e,void 0,void 0),e};function zx(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=He(e),t.push.apply(t,e.getClientRects());return!1}Et.prototype.getRootNode=function(e){var t=_o(this._fragmentFiber);return t===null?this:He(t).getRootNode(e)};Et.prototype.compareDocumentPosition=function(e){var t=_o(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];dt(this._fragmentFiber.child,!1,qd,a,void 0,void 0);var o=He(t);if(a.length===0){if(a=o,qu(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var n=o=a.compareDocumentPosition(e);return a===e?n=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=ef(t)[1],a===null?n=Node.DOCUMENT_POSITION_PRECEDING:(e=He(a).compareDocumentPosition(e),n=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=He(a[0]),n=He(a[a.length-1]);var r=qu(this._fragmentFiber)?t.parentElement:o;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),s=n.compareDocumentPosition(e),c=i&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=o&&r&&i&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=o&&t===e||r&&n===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&t===e||!r&&n===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Dx(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Dx(e,t,a,o,n){var r=bo(n);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){a=!0;break e}r=r.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=n.ownerDocument,n===r||n===r.documentElement||n===r.body;e:{for(r=t,t=_o(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===a)&&(t=As(a,r,Vu),t===null?t=!1:(dt(t,!0,nb,r,a),r=Jo,Jo=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===o)&&(t=As(o,r,Vu),t===null?t=!1:(dt(t,!0,rb,r,o),r=Jo,Es=Jo=null,t=r!==null)),t):!1}function im(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Et.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(E(566));var t=[];dt(this._fragmentFiber.child,!1,qd,t,void 0,void 0);var a=e!==!1;if(t.length===0){var o=ef(this._fragmentFiber);if(o=a?o[1]||o[0]||_o(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=He(o),im(e,a);return}if(o=He(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=a?t.length-1:0;o!==(a?-1:t.length);){var n=t[o];n.tag===6?(n=He(n),im(n,a)):He(n).scrollIntoView(e),o+=a?-1:1}};function Mx(e,t){return e=He(e),Oh(e,t),!1}function Oh(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function _h(e,t){var a=t._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var n=a[o];e.addEventListener(n.type,n.attachedListener,Sn(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(r){for(var i=0,s=0;s<Yt.length;s++){var c=Yt[s];(c.fragmentInstance!==t||c.observer!==r||c.instance!==e)&&(Yt[i++]=c)}Yt.length=i,r.observe(e)}),Oh(e,t))}function Tx(e,t){var a=t._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var n=a[o];e.removeEventListener(n.type,n.attachedListener,Sn(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(r){typeof r.rootMargin=="string"?Ax(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Tc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Tc(a),vi(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Ox(e,t,a,o){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[Rr])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Ut(e.nextSibling),e===null)break}return null}function _x(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ut(e.nextSibling),e===null))return null;return e}function Bh(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ut(e.nextSibling),e===null))return null;return e}function Oc(e){return e.data==="$?"||e.data==="$~"}function Vd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Bx(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var o=function(){t(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function Ut(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var _c=null;function sm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Ut(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function cm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Hx(e,t){function a(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return o}function Rx(e){om(function(){om(function(t){return e(t)})})}function Hh(e,t,a){switch(t=Er(a),e){case"html":if(e=t.documentElement,!e)throw Error(E(452));return e;case"head":if(e=t.head,!e)throw Error(E(453));return e;case"body":if(e=t.body,!e)throw Error(E(454));return e;default:throw Error(E(451))}}function Rh(e,t,a){for(var o in a){var n=a[o];a.hasOwnProperty(o)&&n!=null&&fe(e,t,o,null,mx,n)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ea&&(e.onclick=null),vi(e)}function ks(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);vi(e)}var Lt=new Map,dm=new Set;function Ar(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Ea=de.d;de.d={f:Ux,r:Lx,D:qx,C:Vx,L:Ix,m:Gx,X:Zx,S:Yx,M:Qx};function Ux(){var e=Ea.f(),t=Ti();return e||t}function Lx(e){var t=_n(e);t!==null&&t.tag===5&&t.type==="form"?kp(t):Ea.r(e)}var Un=typeof document>"u"?null:document;function Uh(e,t,a){var o=Un;if(o&&typeof t=="string"&&t){var n=_t(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),dm.has(n)||(dm.add(n),e={rel:e,crossOrigin:a,href:t},o.querySelector(n)===null&&(t=o.createElement("link"),Xe(t,"link",e),qe(t),o.head.appendChild(t)))}}function qx(e){Ea.D(e),Uh("dns-prefetch",e,null)}function Vx(e,t){Ea.C(e,t),Uh("preconnect",e,t)}function Ix(e,t,a){Ea.L(e,t,a);var o=Un;if(o&&e&&t){var n='link[rel="preload"][as="'+_t(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+_t(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+_t(a.imageSizes)+'"]')):n+='[href="'+_t(e)+'"]';var r=n;switch(t){case"style":r=En(e);break;case"script":r=Ln(e)}if(!(Lt.has(r)||(e=be({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Lt.set(r,e),o.querySelector(n)!==null||t==="style"&&o.querySelector(Gr(r))||t==="script"&&o.querySelector(Yr(r))))){var i=o.createElement("link");Xe(i,"link",e),t==="style"&&(i[Ll]=!0,i.onload=i.onerror=function(){pf(i)}),qe(i),o.head.appendChild(i)}}}function Gx(e,t){Ea.m(e,t);var a=Un;if(a&&e){var o=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+_t(o)+'"][href="'+_t(e)+'"]',r=n;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Ln(e)}if(!Lt.has(r)&&(e=be({rel:"modulepreload",href:e},t),Lt.set(r,e),a.querySelector(n)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Yr(r)))return}o=a.createElement("link"),Xe(o,"link",e),qe(o),a.head.appendChild(o)}}}function Yx(e,t,a){Ea.S(e,t,a);var o=Un;if(o&&e){var n=sn(o).hoistableStyles,r=En(e);t=t||"default";var i=n.get(r);if(!i){var s={loading:0,preload:null};if(i=o.querySelector(Gr(r)))s.loading=5;else{e=be({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Lt.get(r))&&Id(e,a);var c=i=o.createElement("link");qe(c),Xe(c,"link",e),c._p=new Promise(function(d,g){c.onload=d,c.onerror=g}),c.addEventListener("load",function(){s.loading|=1}),c.addEventListener("error",function(){s.loading|=2}),s.loading|=4,zl(i,t,o)}i={type:"stylesheet",instance:i,count:1,state:s},n.set(r,i)}}}function Zx(e,t){Ea.X(e,t);var a=Un;if(a&&e){var o=sn(a).hoistableScripts,n=Ln(e),r=o.get(n);r||(r=a.querySelector(Yr(n)),r||(e=be({src:e,async:!0},t),(t=Lt.get(n))&&Gd(e,t),r=a.createElement("script"),qe(r),Xe(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},o.set(n,r))}}function Qx(e,t){Ea.M(e,t);var a=Un;if(a&&e){var o=sn(a).hoistableScripts,n=Ln(e),r=o.get(n);r||(r=a.querySelector(Yr(n)),r||(e=be({src:e,async:!0,type:"module"},t),(t=Lt.get(n))&&Gd(e,t),r=a.createElement("script"),qe(r),Xe(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},o.set(n,r))}}function um(e,t,a,o){var n=(n=Ga.current)?Ar(n):null;if(!n)throw Error(E(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=En(a.href),t=sn(n).hoistableStyles,o=t.get(a),o||(o={type:"style",instance:null,count:0,state:null},t.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=En(a.href);var r=sn(n).hoistableStyles,i=r.get(e);if(i||(n=n.ownerDocument||n,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,i),(r=n.querySelector(Gr(e)))?r._p||(i.instance=r,i.state.loading=5):(r=Lt.get(e),r||(r={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Lt.set(e,r)),Fx(n,e,r,i.state))),t&&o===null)throw Error(E(528,""));return i}if(t&&o!==null)throw Error(E(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=Ln(a),t=sn(n).hoistableScripts,o=t.get(a),o||(o={type:"script",instance:null,count:0,state:null},t.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(E(444,e))}}function En(e){return'href="'+_t(e)+'"'}function Gr(e){return'link[rel="stylesheet"]['+e+"]"}function Lh(e){return be({},e,{"data-precedence":e.precedence,precedence:null})}function Fx(e,t,a,o){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Ll]!==!0){o.loading=1;return}}else t=e.createElement("link"),t[Ll]=!0,t.onload=t.onerror=pf.bind(null,t),Xe(t,"link",a),qe(t),e.head.appendChild(t);o.preload=t,t.addEventListener("load",function(){return o.loading|=1}),t.addEventListener("error",function(){return o.loading|=2})}function Ln(e){return'[src="'+_t(e)+'"]'}function Yr(e){return"script[async]"+e}function mm(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var o=e.querySelector('style[data-href~="'+_t(a.href)+'"]');if(o)return t.instance=o,qe(o),o;var n=be({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),qe(o),Xe(o,"style",n),zl(o,a.precedence,e),t.instance=o;case"stylesheet":n=En(a.href);var r=e.querySelector(Gr(n));if(r)return t.state.loading|=4,t.instance=r,qe(r),r;o=Lh(a),(n=Lt.get(n))&&Id(o,n),r=(e.ownerDocument||e).createElement("link"),qe(r);var i=r;return i._p=new Promise(function(s,c){i.onload=s,i.onerror=c}),Xe(r,"link",o),t.state.loading|=4,zl(r,a.precedence,e),t.instance=r;case"script":return r=Ln(a.src),(n=e.querySelector(Yr(r)))?(t.instance=n,qe(n),n):(o=a,(n=Lt.get(r))&&(o=be({},a),Gd(o,n)),e=e.ownerDocument||e,n=e.createElement("script"),qe(n),Xe(n,"link",o),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(E(443,t.type))}else t.type==="stylesheet"&&!(t.state.loading&4)&&(o=t.instance,t.state.loading|=4,zl(o,a.precedence,e));return t.instance}function zl(e,t,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=o.length?o[o.length-1]:null,r=n,i=0;i<o.length;i++){var s=o[i];if(s.dataset.precedence===t)r=s;else if(r!==n)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Id(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Gd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Dl=null;function fm(e,t,a){if(Dl===null){var o=new Map,n=Dl=new Map;n.set(a,o)}else n=Dl,o=n.get(a),o||(o=new Map,n.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var r=a[n];if(!(r[Rr]||r[Ye]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var i=r.getAttribute(t)||"";i=e+i;var s=o.get(i);s?s.push(r):o.set(i,[r])}}return o}function Bc(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Xx(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function pm(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function qh(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function Vh(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function hm(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Vh(t),e.suspenseyImages.push(t)),e=Px.bind(e),t.decode().then(e,e))}function Jx(e,t,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&!(a.state.loading&4)){if(a.instance===null){var n=En(o.href),r=t.querySelector(Gr(n));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=zr.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=r,qe(r);return}r=t.ownerDocument||t,o=Lh(o),(n=Lt.get(n))&&Id(o,n),r=r.createElement("link"),qe(r);var i=r;i._p=new Promise(function(s,c){i.onload=s,i.onerror=c}),Xe(r,"link",o),a.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&!(a.state.loading&3)&&(e.count++,a=zr.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var Ml=0;function Kx(e,t){return e.stylesheets&&e.count===0&&Tl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&Tl(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&Ml===0&&(Ml=62500*px());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Tl(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Ml?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(n)}}:null}function Ih(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Tl(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function zr(){this.count--,Ih(this)}function Px(){this.imgCount--,Ih(this)}var si=null;function Tl(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,si=new Map,t.forEach($x,e),si=null,zr.call(e))}function $x(e,t){if(!(t.state.loading&4)){var a=si.get(e);if(a)var o=a.get(null);else{a=new Map,si.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<n.length;r++){var i=n[r];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(a.set(i.dataset.precedence,i),o=i)}o&&a.set(null,o)}n=t.instance,i=n.getAttribute("data-precedence"),r=a.get(i)||o,r===o&&a.set(null,n),a.set(i,n),this.count++,o=zr.bind(this),n.addEventListener("load",o),n.addEventListener("error",o),r?r.parentNode.insertBefore(n,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var An={$$typeof:Wt,Provider:null,Consumer:null,_currentValue:xo,_currentValue2:xo,_threadCount:0};function Wx(e,t,a,o,n,r,i,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Fi(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fi(0),this.hiddenUpdates=Fi(null),this.identifierPrefix=o,this.onUncaughtError=n,this.onCaughtError=r,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function Gh(e,t,a,o,n,r,i,s,c,d,g,b){return e=new Wx(e,t,a,i,c,d,g,b,s),t=1,r===!0&&(t|=24),r=st(3,null,null,t),e.current=r,r.stateNode=e,t=cd(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:o,isDehydrated:a,cache:t},md(r),e}function Yh(e){return e?(e=on,e):on}function Zh(e,t,a,o,n,r){n=Yh(n),o.context===null?o.context=n:o.pendingContext=n,o=Za(t),o.payload={element:a},r=r===void 0?null:r,r!==null&&(o.callback=r),a=Qa(e,o,t),a!==null&&(ct(a,e,t),lr(a,e,t))}function gm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Yd(e,t){gm(e,t),(e=e.alternate)&&gm(e,t)}function Qh(e){if(e.tag===13||e.tag===31){var t=Ro(e,67108864);t!==null&&ct(t,e,67108864),Yd(e,67108864)}}function bm(e){if(e.tag===13||e.tag===31){var t=Ct();t=Pc(t);var a=Ro(e,t);a!==null&&ct(a,e,t),Yd(e,t)}}var zn=!0;function e1(e,t,a,o){var n=X.T;X.T=null;var r=de.p;try{de.p=2,Zd(e,t,a,o)}finally{de.p=r,X.T=n}}function t1(e,t,a,o){var n=X.T;X.T=null;var r=de.p;try{de.p=8,Zd(e,t,a,o)}finally{de.p=r,X.T=n}}function Zd(e,t,a,o){if(zn){var n=Hc(o);if(n===null)xs(e,t,o,ci,a),vm(e,o);else if(o1(n,e,t,a,o))o.stopPropagation();else if(vm(e,o),t&4&&-1<a1.indexOf(e)){for(;n!==null;){var r=_n(n);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var i=po(r.pendingLanes);if(i!==0){var s=r;for(s.pendingLanes|=2,s.entangledLanes|=2;i;){var c=1<<31-Nt(i);s.entanglements[1]|=c,i&=~c}da(r),!(ce&6)&&(oi=kt()+500,Ir(0))}}break;case 31:case 13:s=Ro(r,2),s!==null&&ct(s,r,2),Ti(),Yd(r,2)}if(r=Hc(o),r===null&&xs(e,t,o,ci,a),r===n)break;n=r}n!==null&&o.stopPropagation()}else xs(e,t,o,null,a)}}function Hc(e){return e=ed(e),Qd(e)}var ci=null;function Qd(e){if(ci=null,e=bo(e),e!==null){var t=Or(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=Pm(t),e!==null)return e;e=null}else if(a===31){if(e=$m(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return ci=e,null}function Fh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(pb()){case nf:return 2;case rf:return 8;case Ul:case hb:return 32;case lf:return 268435456;default:return 32}default:return 32}}var Rc=!1,Ka=null,Pa=null,$a=null,Dr=new Map,Mr=new Map,Ha=[],a1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function vm(e,t){switch(e){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Pa=null;break;case"mouseover":case"mouseout":$a=null;break;case"pointerover":case"pointerout":Dr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mr.delete(t.pointerId)}}function Fn(e,t,a,o,n,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:a,eventSystemFlags:o,nativeEvent:r,targetContainers:[n]},t!==null&&(t=_n(t),t!==null&&Qh(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function o1(e,t,a,o,n){switch(t){case"focusin":return Ka=Fn(Ka,e,t,a,o,n),!0;case"dragenter":return Pa=Fn(Pa,e,t,a,o,n),!0;case"mouseover":return $a=Fn($a,e,t,a,o,n),!0;case"pointerover":var r=n.pointerId;return Dr.set(r,Fn(Dr.get(r)||null,e,t,a,o,n)),!0;case"gotpointercapture":return r=n.pointerId,Mr.set(r,Fn(Mr.get(r)||null,e,t,a,o,n)),!0}return!1}function Xh(e){var t=bo(e.target);if(t!==null){var a=Or(t);if(a!==null){if(t=a.tag,t===13){if(t=Pm(a),t!==null){e.blockedOn=t,Zu(e.priority,function(){bm(a)});return}}else if(t===31){if(t=$m(a),t!==null){e.blockedOn=t,Zu(e.priority,function(){bm(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ol(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Hc(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);qs=o,a.target.dispatchEvent(o),qs=null}else return t=_n(a),t!==null&&Qh(t),e.blockedOn=a,!1;t.shift()}return!0}function xm(e,t,a){Ol(e)&&a.delete(t)}function n1(){Rc=!1,Ka!==null&&Ol(Ka)&&(Ka=null),Pa!==null&&Ol(Pa)&&(Pa=null),$a!==null&&Ol($a)&&($a=null),Dr.forEach(xm),Mr.forEach(xm)}function ml(e,t){e.blockedOn===t&&(e.blockedOn=null,Rc||(Rc=!0,Re.unstable_scheduleCallback(Re.unstable_NormalPriority,n1)))}var fl=null;function ym(e){fl!==e&&(fl=e,Re.unstable_scheduleCallback(Re.unstable_NormalPriority,function(){fl===e&&(fl=null);for(var t=0;t<e.length;t+=3){var a=e[t],o=e[t+1],n=e[t+2];if(typeof o!="function"){if(Qd(o||a)===null)continue;break}var r=_n(a);r!==null&&(e.splice(t,3),t-=3,ac(r,{pending:!0,data:n,method:a.method,action:o},o,n))}}))}function Dn(e){function t(c){return ml(c,e)}Ka!==null&&ml(Ka,e),Pa!==null&&ml(Pa,e),$a!==null&&ml($a,e),Dr.forEach(t),Mr.forEach(t);for(var a=0;a<Ha.length;a++){var o=Ha[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Ha.length&&(a=Ha[0],a.blockedOn===null);)Xh(a),a.blockedOn===null&&Ha.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var n=a[o],r=a[o+1],i=n[ut]||null;if(typeof r=="function")i||ym(a);else if(i){var s=null;if(r&&r.hasAttribute("formAction")){if(n=r,i=r[ut]||null)s=i.formAction;else if(Qd(n)!==null)continue}else s=i.action;typeof s=="function"?a[o+1]=s:(a.splice(o,3),o-=3),ym(a)}}}function Jh(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(i){return n=i})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function Fd(e){this._internalRoot=e}Bi.prototype.render=Fd.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(E(409));var a=t.current,o=Ct();Zh(a,o,e,t,null,null)};Bi.prototype.unmount=Fd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Zh(e.current,2,null,e,null,null),Ti(),t[On]=null}};function Bi(e){this._internalRoot=e}Bi.prototype.unstable_scheduleHydration=function(e){if(e){var t=ff();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Ha.length&&t!==0&&t<Ha[a].priority;a++);Ha.splice(a,0,e),a===0&&Xh(e)}};var wm=Jm.version;if(wm!=="19.3.0")throw Error(E(527,wm,"19.3.0"));de.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(E(188)):(e=Object.keys(e).join(","),Error(E(268,e)));return e=ob(t),e=e!==null?Wm(e):null,e=e===null?null:e.stateNode,e};var r1={bundleType:0,version:"19.3.0",rendererPackageName:"react-dom",currentDispatcherRef:X,reconcilerVersion:"19.3.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pl.isDisabled&&pl.supportsFiber)try{_r=pl.inject(r1),jt=pl}catch{}}hi.createRoot=function(e,t){if(!Km(e))throw Error(E(299));var a=!1,o="",n=Dp,r=Mp,i=Tp;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Gh(e,1,!1,null,null,a,o,null,n,r,i,Jh),e[On]=t.current,Ud(e),new Fd(t)};hi.hydrateRoot=function(e,t,a){if(!Km(e))throw Error(E(299));var o=!1,n="",r=Dp,i=Mp,s=Tp,c=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(i=a.onCaughtError),a.onRecoverableError!==void 0&&(s=a.onRecoverableError),a.formState!==void 0&&(c=a.formState)),t=Gh(e,1,!0,t,a??null,o,n,c,r,i,s,Jh),t.context=Yh(null),a=t.current,o=Ct(),o=Pc(o),n=Za(o),n.callback=null,Qa(a,n,o),a=o,t.current.lanes=a,Hr(t,a),da(t),e[On]=t.current,Ud(e),new Bi(t)};hi.version="19.3.0";function Kh(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Kh)}catch(e){console.error(e)}}Kh(),Gm.exports=hi;var l1=Gm.exports;const i1=Mm(l1),Xn={chair:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20600%22%20width%3D%22800%22%20height%3D%22600%22%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23e0f2fe%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23bae6fd%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%3Cfilter%20id%3D%22sh%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%0A%20%20%20%20%20%20%20%20%3CfeDropShadow%20dx%3D%220%22%20dy%3D%228%22%20stdDeviation%3D%2216%22%20flood-color%3D%22%23000000%22%20flood-opacity%3D%220.18%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2Ffilter%3E%0A%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22url(%23g)%22%20%2F%3E%0A%20%20%20%20%3Cg%20filter%3D%22url(%23sh)%22%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%22180%22%20y%3D%2280%22%20width%3D%22440%22%20height%3D%22440%22%20rx%3D%2232%22%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.95%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20transform%3D%22translate(300%2C%20140)%22%3E%0A%20%20%20%20%20%20%20%20%3Csvg%20width%3D%22200%22%20height%3D%22200%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%230284c7%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M19%209V6a2%202%200%200%200-2-2H7a2%202%200%200%200-2%202v3%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M5%2011a2%202%200%200%200-2%202v2a2%202%200%200%200%202%202h14a2%202%200%200%200%202-2v-2a2%202%200%200%200-2-2z%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M6%2017v4%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M18%2017v4%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M9%204v7%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M15%204v7%22%2F%3E%0A%3C%2Fsvg%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22420%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20fill%3D%22%231c1917%22%20text-anchor%3D%22middle%22%3ESilla%20Acapulco%3C%2Ftext%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22460%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22500%22%20fill%3D%22%2378716c%22%20text-anchor%3D%22middle%22%3EMuebles%20de%20Exterior%3C%2Ftext%3E%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%3C%2Fsvg%3E",lamp:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20600%22%20width%3D%22800%22%20height%3D%22600%22%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23fef3c7%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23fde68a%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%3Cfilter%20id%3D%22sh%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%0A%20%20%20%20%20%20%20%20%3CfeDropShadow%20dx%3D%220%22%20dy%3D%228%22%20stdDeviation%3D%2216%22%20flood-color%3D%22%23000000%22%20flood-opacity%3D%220.18%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2Ffilter%3E%0A%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22url(%23g)%22%20%2F%3E%0A%20%20%20%20%3Cg%20filter%3D%22url(%23sh)%22%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%22180%22%20y%3D%2280%22%20width%3D%22440%22%20height%3D%22440%22%20rx%3D%2232%22%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.95%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20transform%3D%22translate(300%2C%20140)%22%3E%0A%20%20%20%20%20%20%20%20%3Csvg%20width%3D%22200%22%20height%3D%22200%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23d97706%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M9%202h6%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M12%202v4%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M5%2012l2-6h10l2%206%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M5%2012a7%207%200%200%200%2014%200%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M12%2019v3%22%2F%3E%0A%3C%2Fsvg%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22420%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20fill%3D%22%231c1917%22%20text-anchor%3D%22middle%22%3ELámpara%20Mimbre%3C%2Ftext%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22460%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22500%22%20fill%3D%22%2378716c%22%20text-anchor%3D%22middle%22%3EIluminación%3C%2Ftext%3E%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%3C%2Fsvg%3E",pot:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20600%22%20width%3D%22800%22%20height%3D%22600%22%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23dcfce7%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23bbf7d0%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%3Cfilter%20id%3D%22sh%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%0A%20%20%20%20%20%20%20%20%3CfeDropShadow%20dx%3D%220%22%20dy%3D%228%22%20stdDeviation%3D%2216%22%20flood-color%3D%22%23000000%22%20flood-opacity%3D%220.18%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2Ffilter%3E%0A%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22url(%23g)%22%20%2F%3E%0A%20%20%20%20%3Cg%20filter%3D%22url(%23sh)%22%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%22180%22%20y%3D%2280%22%20width%3D%22440%22%20height%3D%22440%22%20rx%3D%2232%22%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.95%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20transform%3D%22translate(300%2C%20140)%22%3E%0A%20%20%20%20%20%20%20%20%3Csvg%20width%3D%22200%22%20height%3D%22200%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2316a34a%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M7%2010h10%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M6%2010l1.5%209h9L18%2010%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M12%2010V3%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M8%205l4-2%204%202%22%2F%3E%0A%3C%2Fsvg%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22420%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20fill%3D%22%231c1917%22%20text-anchor%3D%22middle%22%3EMacetero%20Geométrico%3C%2Ftext%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22460%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22500%22%20fill%3D%22%2378716c%22%20text-anchor%3D%22middle%22%3EDecoración%20y%20Jardín%3C%2Ftext%3E%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%3C%2Fsvg%3E",table:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20600%22%20width%3D%22800%22%20height%3D%22600%22%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ffedd5%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23fed7aa%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%3Cfilter%20id%3D%22sh%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%0A%20%20%20%20%20%20%20%20%3CfeDropShadow%20dx%3D%220%22%20dy%3D%228%22%20stdDeviation%3D%2216%22%20flood-color%3D%22%23000000%22%20flood-opacity%3D%220.18%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2Ffilter%3E%0A%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22url(%23g)%22%20%2F%3E%0A%20%20%20%20%3Cg%20filter%3D%22url(%23sh)%22%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%22180%22%20y%3D%2280%22%20width%3D%22440%22%20height%3D%22440%22%20rx%3D%2232%22%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.95%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20transform%3D%22translate(300%2C%20140)%22%3E%0A%20%20%20%20%20%20%20%20%3Csvg%20width%3D%22200%22%20height%3D%22200%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23ea580c%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Cpath%20d%3D%22M3%208h18%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M4%208v11%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M20%208v11%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M8%208v11%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M16%208v11%22%2F%3E%0A%3C%2Fsvg%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22420%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20fill%3D%22%231c1917%22%20text-anchor%3D%22middle%22%3EMesa%20de%20Centro%3C%2Ftext%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22460%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22500%22%20fill%3D%22%2378716c%22%20text-anchor%3D%22middle%22%3EMuebles%20de%20Interior%3C%2Ftext%3E%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%3C%2Fsvg%3E",cushion:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20600%22%20width%3D%22800%22%20height%3D%22600%22%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23f3e8ff%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23e9d5ff%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%3Cfilter%20id%3D%22sh%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%0A%20%20%20%20%20%20%20%20%3CfeDropShadow%20dx%3D%220%22%20dy%3D%228%22%20stdDeviation%3D%2216%22%20flood-color%3D%22%23000000%22%20flood-opacity%3D%220.18%22%20%2F%3E%0A%20%20%20%20%20%20%3C%2Ffilter%3E%0A%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22url(%23g)%22%20%2F%3E%0A%20%20%20%20%3Cg%20filter%3D%22url(%23sh)%22%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%22180%22%20y%3D%2280%22%20width%3D%22440%22%20height%3D%22440%22%20rx%3D%2232%22%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.95%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20transform%3D%22translate(300%2C%20140)%22%3E%0A%20%20%20%20%20%20%20%20%3Csvg%20width%3D%22200%22%20height%3D%22200%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%239333ea%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%20%20%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2218%22%20height%3D%2218%22%20rx%3D%224%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M3%203l18%2018%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M21%203L3%2021%22%2F%3E%0A%3C%2Fsvg%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22420%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20fill%3D%22%231c1917%22%20text-anchor%3D%22middle%22%3ECojín%20de%20Lino%3C%2Ftext%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22460%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20BlinkMacSystemFont%2C%20Segoe%20UI%2C%20Roboto%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22500%22%20fill%3D%22%2378716c%22%20text-anchor%3D%22middle%22%3ETelas%20y%20Textiles%3C%2Ftext%3E%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%3C%2Fsvg%3E"},s1=[{id:"prod-5",name:"Cojín de Lino Lavado Boho",sku:"TEXT-CUS88",price:15,currency:"USD",category:"Telas y Textiles",description:"Funda de cojín confeccionada en lino 100% lavado belga con flecos rústicos deshilachados en los bordes. Tacto ultra suave, transpirable y resistente. Cremallera invisible para fácil lavado.",dimensions:"45 cm x 45 cm",material:"Lino Lavado",moq:30,images:[Xn.cushion],tags:["Suave","Orgánico","Textiles","Boho-chic"],colors:["Lino Natural","Mostaza","Terracota","Salvia"],createdAt:1700000005e3},{id:"prod-4",name:"Mesa de Centro Rústica de Roble",sku:"MUEB-TAB22",price:195,currency:"USD",category:"Muebles de Interior",description:"Mesa de centro construida con madera recuperada de roble europeo certificado. Conserva las vetas, texturas y nudos rústicos naturales protegidos con barniz ecológico mate de base acuosa. Patas de horquilla de hierro industrial.",dimensions:"110 cm x 60 cm x 45 cm",material:"Roble Recuperado y Hierro",moq:5,images:[Xn.table],tags:["Madera Real","Industrial","Ecológico","Duradero"],colors:["Roble Natural","Roble Ahumado"],createdAt:1700000004e3},{id:"prod-3",name:"Macetero Geométrico Cerámico",sku:"JARD-POT12",price:18,currency:"USD",category:"Decoración y Jardín",description:"Maceta de cerámica esmaltada de alta cocción con base de madera de bambú natural. Diseño contemporáneo y minimalista con detalles en relieve hexagonal y orificio de drenaje inteligente.",dimensions:"Diámetro 18 cm, Alto 20 cm",material:"Cerámica y Madera de Bambú",moq:50,images:[Xn.pot],tags:["Minimalista","Geométrico","Elegante","Premium"],colors:["Blanco Mate","Gris Arena","Verde Oliva"],createdAt:1700000003e3},{id:"prod-2",name:"Lámpara de Techo de Mimbre",sku:"ILUM-LMP05",price:45.5,currency:"USD",category:"Iluminación",description:"Hermosa lámpara de techo tejida de fibra de ratán / mimbre 100% natural sostenible. Proporciona una luz ambiental cálida con sombras orgánicas proyectadas en las paredes. Apto para bombillas LED E27.",dimensions:"Diámetro 40 cm, Alto 30 cm",material:"Mimbre y Cable Textil",moq:25,images:[Xn.lamp],tags:["Sostenible","Naturaleza","Tejido","Boho"],colors:["Marrón Natural","Negro Mate"],createdAt:1700000002e3},{id:"prod-1",name:"Silla Acapulco Clásica",sku:"MUEB-CHR01",price:89.99,currency:"USD",category:"Muebles de Exterior",description:"La icónica silla mexicana tejida a mano con hilos de PVC flexible de alta calidad y marco de acero con recubrimiento de polvo negro. Resistente a rayos UV, ideal para jardín, balcón o espacios interiores retro.",dimensions:"75 cm x 85 cm x 90 cm",material:"PVC y Acero",moq:10,images:[Xn.chair],tags:["Icónico","Tejido","Retro","Exterior"],colors:["Azul Turquesa","Amarillo","Negro","Coral"],createdAt:1700000001e3}],Rt=[{id:"favorites",label:"Productos Favoritos",iconName:"Heart",color:"neutral",visible:!0},{id:"share",label:"Compartir catálogo",iconName:"Share2",color:"neutral",visible:!0},{id:"whatsapp",label:"Contactar por WhatsApp",iconName:"Phone",color:"#10b981",visible:!0,content:"Hola, me interesa ver más detalles de tu catálogo."},{id:"company",label:"Información de la empresa",iconName:"Building",color:"#f59e0b",visible:!0},{id:"about",label:"Información del Catálogo",iconName:"Info",color:"#6366f1",visible:!0},{id:"how_it_works",label:"¿Cómo funciona?",iconName:"HelpCircle",color:"#8b5cf6",visible:!0,steps:[{title:"Explora sin compromiso",desc:"Este es un catálogo 100% de exhibición."},{title:"Contacta si te gusta",desc:"¿Viste algo que te encantó? Puedes contactarnos y pedir más detalles."},{title:"Encuentra lo que buscas",desc:"Usa el buscador por nombre, categoría o material para ir directo al grano."},{title:"Guarda tus favoritos",desc:"Haz clic en el corazón ❤️ para marcar tus piezas preferidas y encontrarlas fácilmente después."},{title:"Comparte con quien quieras",desc:"¿Tienes un amigo al que le encantaría esto? Compártelo directamente por WhatsApp con un solo toque."}]}],ze={shareCatalog:`¡Hola! Te invito a explorar nuestro catálogo digital interactivo *{nombre_catalogo}*:

🌐 *Ver Catálogo:* {url}`,shareProduct:`¡Hola! Mira este producto de nuestro catálogo:

🖼️ *Foto:* {imagen}
📦 *Producto:* {nombre}
🏷️ *Categoría:* {categoria}

🌐 *Catálogo:* {url}`,consultProduct:`Hola, estoy interesado en consultar sobre el siguiente producto de su catálogo:

*Producto:* {nombre}
*Categoría:* {categoria}
{precio}

🌐 *Catálogo:* {url}

¿Podría brindarme más detalles?`,contactWhatsapp:"Hola, me interesa ver más detalles de tu catálogo."},No=[{id:"proj-1",name:"Muestra de Exportación - Primavera",subtitle:"Diseño natural, moderno y regalos que marcan",createdAt:Date.now()-3*24*3600*1e3,description:`Catálogo de exhibición de artículos variados en madera y corte láser. Fotos reales. Pregunta sin compromiso. El detalle perfecto, natural y moderno.

Hay regalos que marcan para siempre. Deja tu Huella.`,products:s1,categories:["TODOS","Muebles de Exterior","Muebles de Interior","Iluminación","Decoración y Jardín","Telas y Textiles"],tags:["Icónico","Tejido","Retro","Exterior","Sostenible","Naturaleza","Boho","Minimalista","Geométrico","Elegante","Premium","Madera Real","Industrial","Ecológico","Duradero","Suave","Orgánico","Textiles","Boho-chic"],contact:{name:"Sofía Valenzuela",email:"export@artesaniasglobales.com",phone:"+52 55 1234 5678",company:"Artesanías Globales S.A.",address:"Paseo de la Reforma 450, Ciudad de México, México",website:"www.artesaniasglobales.com"},design:{primaryColor:"#8c6d58",secondaryColor:"#2b3a32",fontFamily:"serif",footerText:"© 2026 Artesanías Globales S.A. | Reservados todos los derechos.",layoutGrid:"2x2",subtitle:"Diseño natural, moderno y regalos que marcan",logoImage:""},favorites:[],menuOptions:Rt,messages:ze}],c1="CatalogExporterDB",d1=2,la="projects_store",Mn="blocks_store";function qn(){return new Promise(e=>{if(typeof window>"u"||!window.indexedDB){e(null);return}try{const t=indexedDB.open(c1,d1);t.onupgradeneeded=()=>{const a=t.result;a.objectStoreNames.contains(la)||a.createObjectStore(la),a.objectStoreNames.contains(Mn)||a.createObjectStore(Mn)},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null)}catch{e(null)}})}async function u1(e){if(e){try{localStorage.setItem("catalog-active-project-id",e)}catch{}try{const t=await qn();t&&await new Promise(a=>{const r=t.transaction(la,"readwrite").objectStore(la).put(e,"catalog-active-project-id");r.onsuccess=()=>a(),r.onerror=()=>a()})}catch{}}}async function m1(){try{const e=localStorage.getItem("catalog-active-project-id");if(e&&e.trim()!=="")return e.trim()}catch{}try{const e=await qn();if(e){const t=await new Promise(a=>{const r=e.transaction(la,"readonly").objectStore(la).get("catalog-active-project-id");r.onsuccess=()=>a(r.result||null),r.onerror=()=>a(null)});if(t&&typeof t=="string"&&t.trim()!=="")return t.trim()}}catch{}return null}async function f1(e){if(!(!e||!Array.isArray(e))){try{const t=await qn();t&&await new Promise(a=>{const r=t.transaction(la,"readwrite").objectStore(la).put(e,"catalog-all-projects");r.onsuccess=()=>a(),r.onerror=()=>a()})}catch(t){console.warn("[DBService] IndexedDB save error:",t)}try{localStorage.setItem("catalog-all-projects",JSON.stringify(e))}catch{console.warn("[DBService] LocalStorage quota exceeded. Data kept in IndexedDB.")}}}async function p1(){try{const e=await qn();if(e){const t=await new Promise(a=>{const r=e.transaction(la,"readonly").objectStore(la).get("catalog-all-projects");r.onsuccess=()=>a(r.result||null),r.onerror=()=>a(null)});if(t&&Array.isArray(t)&&t.length>0)return t}}catch(e){console.warn("[DBService] IndexedDB load error:",e)}try{const e=localStorage.getItem("catalog-all-projects");if(e){const t=JSON.parse(e);if(Array.isArray(t)&&t.length>0)return t}}catch{}return null}async function h1(e){if(!(!e||!Array.isArray(e))){try{const t=await qn();t&&await new Promise(a=>{const r=t.transaction(Mn,"readwrite").objectStore(Mn).put(e,"catalog-custom-blocks");r.onsuccess=()=>a(),r.onerror=()=>a()})}catch{}try{localStorage.setItem("catalog-custom-blocks",JSON.stringify(e))}catch{}}}async function g1(){try{const e=await qn();if(e){const t=await new Promise(a=>{const r=e.transaction(Mn,"readonly").objectStore(Mn).get("catalog-custom-blocks");r.onsuccess=()=>a(r.result||null),r.onerror=()=>a(null)});if(t&&Array.isArray(t))return t}}catch{}try{const e=localStorage.getItem("catalog-custom-blocks");if(e){const t=JSON.parse(e);if(Array.isArray(t))return t}}catch{}return null}function b1(e,t=[]){var y,k,S,p,f,v,x,C,B,A,U,Y,V,te,D,F,M,H;const a=No[0],o=((y=e.design)==null?void 0:y.subtitle)!==void 0?e.design.subtitle:e.subtitle!==void 0?e.subtitle:"",n=e.menuOptions&&e.menuOptions.length>0?e.menuOptions:Rt,r=n.find(N=>N.id==="whatsapp"),i=((k=e.messages)==null?void 0:k.contactWhatsapp)!==void 0?e.messages.contactWhatsapp:(r==null?void 0:r.content)!==void 0?r.content:ze.contactWhatsapp||"Hola, me interesa ver más detalles de tu catálogo.",s=n.map(N=>({id:N.id,label:N.label,iconName:N.iconName,visible:N.visible!==!1,color:N.color,content:N.id==="whatsapp"?i:N.content,steps:N.steps})),c={contactWhatsapp:i,shareCatalog:((S=e.messages)==null?void 0:S.shareCatalog)!==void 0?e.messages.shareCatalog:ze.shareCatalog,shareProduct:((p=e.messages)==null?void 0:p.shareProduct)!==void 0?e.messages.shareProduct:ze.shareProduct,consultProduct:((f=e.messages)==null?void 0:f.consultProduct)!==void 0?e.messages.consultProduct:ze.consultProduct},d={name:((v=e.contact)==null?void 0:v.name)??a.contact.name,company:((x=e.contact)==null?void 0:x.company)??a.contact.company,phone:((C=e.contact)==null?void 0:C.phone)??a.contact.phone,email:((B=e.contact)==null?void 0:B.email)??a.contact.email,address:((A=e.contact)==null?void 0:A.address)??a.contact.address??"",website:((U=e.contact)==null?void 0:U.website)??a.contact.website??""},g={primaryColor:((Y=e.design)==null?void 0:Y.primaryColor)||a.design.primaryColor,secondaryColor:((V=e.design)==null?void 0:V.secondaryColor)||a.design.secondaryColor,fontFamily:((te=e.design)==null?void 0:te.fontFamily)||a.design.fontFamily,layoutGrid:((D=e.design)==null?void 0:D.layoutGrid)||a.design.layoutGrid||"2x2",footerText:((F=e.design)==null?void 0:F.footerText)!==void 0?e.design.footerText:a.design.footerText??"",bannerImage:((M=e.design)==null?void 0:M.bannerImage)??"",logoImage:((H=e.design)==null?void 0:H.logoImage)??"",subtitle:o},b=Array.isArray(t)?t:Array.isArray(e.customBlocks)?e.customBlocks:[],m={...e,id:e.id||"proj-1",name:e.name!==void 0?e.name:a.name,subtitle:o,createdAt:e.createdAt||Date.now(),description:e.description!==void 0?e.description:a.description,products:Array.isArray(e.products)?e.products:[],categories:Array.isArray(e.categories)&&e.categories.length>0?e.categories:["TODOS"],tags:Array.isArray(e.tags)?e.tags:[],contact:d,design:g,favorites:Array.isArray(e.favorites)?e.favorites:[],menuOptions:s,messages:c,customBlocks:b},h={version:"29.0",exportDate:new Date().toISOString(),project:m,customBlocks:b};return JSON.stringify(h,null,2)}function Xd(e){var v,x,C,B,A,U,Y,V,te,D,F,M,H,N,L,O,G,J;let t=(e||"").trim();if(t.startsWith("<!DOCTYPE")||t.startsWith("<html")){const R=t.match(/<script[^>]*id=["']catalog-project-data["'][^>]*>([\s\S]*?)<\/script>/i);R&&R[1]&&(t=R[1].trim())}const a=JSON.parse(t);if(!a||typeof a!="object")throw new Error("El archivo JSON no tiene un formato válido.");let o,n=[];if(a.project&&typeof a.project=="object")o=a.project,Array.isArray(a.customBlocks)?n=a.customBlocks:Array.isArray(a.project.customBlocks)&&(n=a.project.customBlocks);else if(a.name!==void 0||Array.isArray(a.products))o=a,Array.isArray(a.customBlocks)&&(n=a.customBlocks);else throw new Error("No se encontró información de catálogo válida en el archivo JSON.");const r=No[0],i=new Map(Rt.map(R=>[R.id,R])),s=((v=o.design)==null?void 0:v.subtitle)!==void 0?o.design.subtitle:o.subtitle!==void 0?o.subtitle:"",c=Array.isArray(o.menuOptions)&&o.menuOptions.length>0?o.menuOptions.map(R=>{const Z=i.get(R.id);return{...Z,...R,id:R.id||(Z==null?void 0:Z.id)||`opt-${Date.now()}`,label:R.label!==void 0?R.label:(Z==null?void 0:Z.label)||"",iconName:R.iconName||(Z==null?void 0:Z.iconName)||"Info",visible:R.visible!==void 0?R.visible:(Z==null?void 0:Z.visible)??!0,color:R.color||(Z==null?void 0:Z.color)||(R.id==="favorites"||R.id==="share"?"neutral":void 0),steps:R.steps&&R.steps.length>0?R.steps:Z==null?void 0:Z.steps}}):Rt,d=c.find(R=>R.id==="whatsapp"),g=((x=o.messages)==null?void 0:x.contactWhatsapp)!==void 0?o.messages.contactWhatsapp:(d==null?void 0:d.content)!==void 0?d.content:ze.contactWhatsapp||"Hola, me interesa ver más detalles de tu catálogo.",b=c.map(R=>R.id==="whatsapp"?{...R,content:g}:R),m={contactWhatsapp:g,shareCatalog:((C=o.messages)==null?void 0:C.shareCatalog)!==void 0?o.messages.shareCatalog:ze.shareCatalog,shareProduct:((B=o.messages)==null?void 0:B.shareProduct)!==void 0?o.messages.shareProduct:ze.shareProduct,consultProduct:((A=o.messages)==null?void 0:A.consultProduct)!==void 0?o.messages.consultProduct:ze.consultProduct},h={name:((U=o.contact)==null?void 0:U.name)!==void 0?o.contact.name:r.contact.name,company:((Y=o.contact)==null?void 0:Y.company)!==void 0?o.contact.company:r.contact.company,phone:((V=o.contact)==null?void 0:V.phone)!==void 0?o.contact.phone:r.contact.phone,email:((te=o.contact)==null?void 0:te.email)!==void 0?o.contact.email:r.contact.email,address:((D=o.contact)==null?void 0:D.address)!==void 0?o.contact.address:r.contact.address||"",website:((F=o.contact)==null?void 0:F.website)!==void 0?o.contact.website:r.contact.website||""},y={primaryColor:((M=o.design)==null?void 0:M.primaryColor)||r.design.primaryColor,secondaryColor:((H=o.design)==null?void 0:H.secondaryColor)||r.design.secondaryColor,fontFamily:((N=o.design)==null?void 0:N.fontFamily)||r.design.fontFamily,layoutGrid:((L=o.design)==null?void 0:L.layoutGrid)||r.design.layoutGrid||"2x2",footerText:((O=o.design)==null?void 0:O.footerText)!==void 0?o.design.footerText:r.design.footerText||"",bannerImage:((G=o.design)==null?void 0:G.bannerImage)!==void 0?o.design.bannerImage:"",logoImage:((J=o.design)==null?void 0:J.logoImage)!==void 0?o.design.logoImage:"",subtitle:s},k=Array.isArray(o.products)?o.products.map(R=>({...R,id:R.id||`prod-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,name:R.name??"",sku:R.sku??"",price:typeof R.price=="number"?R.price:Number(R.price)||0,currency:R.currency||"USD",category:R.category||"General",categories:Array.isArray(R.categories)?R.categories:R.category?[R.category]:[],description:R.description??"",dimensions:R.dimensions??"",material:R.material??"",moq:R.moq,images:Array.isArray(R.images)?R.images:[],tags:Array.isArray(R.tags)?R.tags:[],colors:Array.isArray(R.colors)?R.colors:[],affiliateLinks:Array.isArray(R.affiliateLinks)?R.affiliateLinks.filter(Z=>Z&&typeof Z.url=="string"&&Z.url.trim().length>0).map(Z=>({url:Z.url.trim(),...Z.icon&&typeof Z.icon=="string"&&Z.icon.trim().length>0?{icon:Z.icon.trim()}:{}})):void 0,createdAt:R.createdAt||Date.now(),views:R.views,highlighted:R.highlighted})):[],S=Array.isArray(o.categories)&&o.categories.length>0?o.categories:["TODOS"],p=S.includes("TODOS")?S:["TODOS",...S];return{project:{...o,id:o.id||"proj-1",name:o.name!==void 0?o.name:r.name,subtitle:s,createdAt:o.createdAt||Date.now(),description:o.description!==void 0?o.description:r.description,products:k,categories:p,tags:Array.isArray(o.tags)?o.tags:[],contact:h,design:y,favorites:Array.isArray(o.favorites)?o.favorites:[],menuOptions:b,messages:m,customBlocks:n},customBlocks:n}}function v1(e){const t=(e||"").trim();if(!t)throw new Error("El archivo HTML no contiene datos válidos del catálogo");let a="";if(typeof DOMParser<"u")try{const n=new DOMParser().parseFromString(t,"text/html").getElementById("catalog-project-data");n&&n.textContent&&(a=n.textContent.trim())}catch{}if(!a){const o=t.match(/<script[^>]*id=["']catalog-project-data["'][^>]*>([\s\S]*?)<\/script>/i);o&&o[1]&&(a=o[1].trim())}if(!a)throw new Error("El archivo HTML no contiene datos válidos del catálogo");try{const o=JSON.parse(a);if(!o||typeof o!="object")throw new Error("Invalid JSON");const{project:n,customBlocks:r}=Xd(a);if(!n||!Array.isArray(n.products))throw new Error("Invalid project data");return{extractedJson:a,project:n,customBlocks:r}}catch{throw new Error("El archivo HTML no contiene datos válidos del catálogo")}}/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=e=>e==null?void 0:e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function y1(e,t,a=[]){if(t==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:x1(e),size:24,node:t,...a.length>0?{aliases:a}:{}}}/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=e=>{let t="",a=!1;for(const o of e){if(o==="-"||o==="_"||o<=" "){a=t.length>0;continue}t.length===0?t+=o.toLowerCase():t+=a?o.toUpperCase():o,a=!1}return t};/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k1=e=>{const t=w1(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uc=(...e)=>e.filter((t,a,o)=>!!t&&t.trim()!==""&&o.indexOf(t)===a).join(" ").trim();/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fo={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function js(e){return e!=null}function j1(e,t={}){var m,h;const a=t.attributeNames??{},o=y=>a[y]??y,n=e.size??e.width??fo.width,r=e.size??e.height??fo.height,i=((m=e.aliases)==null?void 0:m.filter(y=>typeof y=="string"&&y.trim()!=="").map(y=>`lucide-${y}`))??[],s=[...e.name?[`lucide-${e.name}`]:[],...i],c=((h=t.className)==null?void 0:h.split(" ").filter(Boolean))??[],d=t.includeDefaultClasses===!1?Uc(...c):Uc("lucide",...s,...c),g=t.absoluteStrokeWidth?Number(t.strokeWidth??fo["stroke-width"])*Number(e.size??e.width??fo.width)/Number(t.size??t.width??fo.width):t.strokeWidth??fo["stroke-width"];return["svg",{...Object.entries(fo).reduce((y,[k,S])=>(y[o(k)]=S,y),{}),..."color"in t&&t.color&&{[o("stroke")]:t.color},..."size"in t&&js(t.size)&&{[o("width")]:t.size,[o("height")]:t.size},..."width"in t&&js(t.width)&&{[o("width")]:t.width},..."height"in t&&js(t.height)&&{[o("height")]:t.height},[o("stroke-width")]:g,...d&&{[o("class")]:d},[o("viewBox")]:`0 0 ${n} ${r}`,...t.hasA11yProp===!1?{[o("aria-hidden")]:"true"}:{},..."attributes"in t&&t.attributes},e.node.map(y=>{const[k,S,p]=y,f=t.nonScalingStroke?{[o("vector-effect")]:"non-scaling-stroke",...S}:S;return p?[k,f,p]:[k,f]})]}/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function N1(e,t={}){return j1(e,{...t,attributeNames:{...t.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},S1=j.createContext({}),E1=()=>j.useContext(S1),A1=j.forwardRef(({color:e,size:t,width:a,height:o,strokeWidth:n,absoluteStrokeWidth:r,nonScalingStroke:i,className:s="",children:c,iconNode:d=[],icon:g={node:d,aliases:[],size:24},...b},m)=>{const{size:h=24,strokeWidth:y=2,absoluteStrokeWidth:k=!1,nonScalingStroke:S=!1,color:p="currentColor",className:f=""}=E1()??{},v=!!c||C1(b),[x,C,B=[]]=N1(g,{color:e??p,width:a??t??h,height:o??t??h,strokeWidth:n??y,absoluteStrokeWidth:r??k,nonScalingStroke:i??S,className:Uc(f,s),hasA11yProp:v,attributes:b});return j.createElement(x,{ref:m,...C},[...B.map(([A,U])=>j.createElement(A,U)),...Array.isArray(c)?c:[c]])});/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function I(e,t=[],a=[]){const o=typeof e=="string"?y1(e,t,a):e,n=j.forwardRef(({className:r,...i},s)=>j.createElement(A1,{ref:s,icon:o,className:r,...i}));return o.name&&(n.displayName=k1(o.name)),n}/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ph={name:"arrow-down-a-z",size:24,node:[["path",{d:"m3 16 4 4 4-4",key:"1co6wj"}],["path",{d:"M7 20V4",key:"1yoxec"}],["path",{d:"M20 8h-5",key:"1vsyxs"}],["path",{d:"M15 10V6.5a2.5 2.5 0 0 1 5 0V10",key:"ag13bf"}],["path",{d:"M15 14h5l-5 6h5",key:"ur5jdg"}]],aliases:["arrow-down-az"]};Ph.node;const z1=I(Ph);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $h={name:"arrow-down",size:24,node:[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]};$h.node;const D1=I($h);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wh={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};Wh.node;const Ns=I(Wh);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eg={name:"arrow-up-down",size:24,node:[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]};eg.node;const M1=I(eg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg={name:"arrow-up-z-a",size:24,node:[["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}],["path",{d:"M15 4h5l-5 6h5",key:"8asdl1"}],["path",{d:"M15 20v-3.5a2.5 2.5 0 0 1 5 0V20",key:"r6l5cz"}],["path",{d:"M20 18h-5",key:"18j1r2"}]],aliases:["arrow-up-za"]};tg.node;const T1=I(tg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag={name:"arrow-up",size:24,node:[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]};ag.node;const og=I(ag);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ng={name:"award",size:24,node:[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]};ng.node;const O1=I(ng);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]]};rg.node;const lg=I(rg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig={name:"building",size:24,node:[["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M12 6h.01",key:"1vi96p"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M16 6h.01",key:"1x0f13"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M8 6h.01",key:"1dz90k"}],["path",{d:"M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3",key:"cabbwy"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2",key:"1uxh74"}]]};ig.node;const Jd=I(ig);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};sg.node;const er=I(sg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};cg.node;const ia=I(cg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};dg.node;const km=I(dg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};ug.node;const jm=I(ug);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg={name:"chevron-up",size:24,node:[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]};mg.node;const sa=I(mg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg={name:"circle-alert",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],aliases:["alert-circle"]};fg.node;const pg=I(fg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};hg.node;const _1=I(hg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};gg.node;const Lc=I(gg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg={name:"clock",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]]};bg.node;const B1=I(bg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg={name:"download",size:24,node:[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]]};vg.node;const Nm=I(vg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg={name:"eye-off",size:24,node:[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]};xg.node;const H1=I(xg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};yg.node;const di=I(yg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg={name:"file-braces",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1",key:"1oajmo"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1",key:"mpwhp6"}]],aliases:["file-json"]};wg.node;const kg=I(wg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jg={name:"file-code",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}]]};jg.node;const Cm=I(jg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ng={name:"flame",size:24,node:[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]]};Ng.node;const Cs=I(Ng);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cg={name:"folder-open",size:24,node:[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]};Cg.node;const R1=I(Cg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg={name:"gift",size:24,node:[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8",key:"1sqzm4"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5",key:"kc0143"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1",key:"1hberx"}]]};Sg.node;const U1=I(Sg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eg={name:"globe",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]};Eg.node;const Kd=I(Eg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ag={name:"hash",size:24,node:[["line",{x1:"4",x2:"20",y1:"9",y2:"9",key:"4lhtct"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15",key:"vyu0kd"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21",key:"1ggp8o"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21",key:"weycgp"}]]};Ag.node;const L1=I(Ag);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zg={name:"heart",size:24,node:[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]]};zg.node;const Xo=I(zg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dg={name:"image",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]};Dg.node;const ui=I(Dg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg={name:"info",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]};Mg.node;const qc=I(Mg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tg={name:"layout-grid",size:24,node:[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]};Tg.node;const Sm=I(Tg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Og={name:"log-out",size:24,node:[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]]};Og.node;const _g=I(Og);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bg={name:"mail",size:24,node:[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]]};Bg.node;const Pd=I(Bg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hg={name:"map-pin",size:24,node:[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]};Hg.node;const $d=I(Hg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rg={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};Rg.node;const q1=I(Rg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ug={name:"message-circle",size:24,node:[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]]};Ug.node;const Lg=I(Ug);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qg={name:"message-square",size:24,node:[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}]]};qg.node;const V1=I(qg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vg={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};Vg.node;const I1=I(Vg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ig={name:"package-open",size:24,node:[["path",{d:"M12 22v-9",key:"x3hkom"}],["path",{d:"M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z",key:"2ntwy6"}],["path",{d:"M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13",key:"1pmm1c"}],["path",{d:"M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z",key:"12ttoo"}]]};Ig.node;const G1=I(Ig);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gg={name:"package",size:24,node:[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]};Gg.node;const Wd=I(Gg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yg={name:"palette",size:24,node:[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",key:"e79jfc"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}]]};Yg.node;const Y1=I(Yg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zg={name:"panels-top-left",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M9 21V9",key:"1oto5p"}]],aliases:["layout"]};Zg.node;const Z1=I(Zg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qg={name:"pen",size:24,node:[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}]],aliases:["edit-2"]};Qg.node;const Fg=I(Qg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xg={name:"pencil",size:24,node:[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]};Xg.node;const Q1=I(Xg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jg={name:"phone",size:24,node:[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]]};Jg.node;const mi=I(Jg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kg={name:"plus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]};Kg.node;const Co=I(Kg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pg={name:"rotate-ccw-clock",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],aliases:["history"]};Pg.node;const F1=I(Pg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $g={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};$g.node;const X1=I($g);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wg={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};Wg.node;const Vc=I(Wg);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e2={name:"share-2",size:24,node:[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]};e2.node;const _l=I(e2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t2={name:"shield-alert",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]};t2.node;const J1=I(t2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a2={name:"shopping-bag",size:24,node:[["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}],["path",{d:"M3.103 6.034h17.794",key:"awc11p"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",key:"o988cm"}]]};a2.node;const o2=I(a2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n2={name:"sliders-horizontal",size:24,node:[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]]};n2.node;const hr=I(n2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r2={name:"sliders-vertical",size:24,node:[["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M12 21v-9",key:"17s77i"}],["path",{d:"M12 8V3",key:"13r4qs"}],["path",{d:"M17 16h4",key:"h1uq16"}],["path",{d:"M19 12V3",key:"o1uvq1"}],["path",{d:"M19 21v-5",key:"qua636"}],["path",{d:"M3 14h4",key:"bcjad9"}],["path",{d:"M5 10V3",key:"cb8scm"}],["path",{d:"M5 21v-7",key:"1w1uti"}]],aliases:["sliders"]};r2.node;const K1=I(r2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l2={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};l2.node;const Hi=I(l2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i2={name:"star",size:24,node:[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]};i2.node;const s2=I(i2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c2={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};c2.node;const P1=I(c2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d2={name:"tag",size:24,node:[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]]};d2.node;const eu=I(d2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u2={name:"text-align-start",size:24,node:[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M15 12H3",key:"6jk70r"}],["path",{d:"M17 19H3",key:"z6ezky"}]],aliases:["text","align-left"]};u2.node;const $1=I(u2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m2={name:"trash",size:24,node:[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],aliases:["trash-2"]};m2.node;const va=I(m2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f2={name:"triangle-alert",size:24,node:[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["alert-triangle"]};f2.node;const W1=I(f2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p2={name:"type",size:24,node:[["path",{d:"M12 4v16",key:"1654pz"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2",key:"e0r10z"}],["path",{d:"M9 20h6",key:"s66wpe"}]]};p2.node;const ey=I(p2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h2={name:"upload",size:24,node:[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]]};h2.node;const fi=I(h2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g2={name:"user",size:24,node:[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]};g2.node;const ty=I(g2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b2={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};b2.node;const xt=I(b2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v2={name:"zoom-in",size:24,node:[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]};v2.node;const ay=I(v2);/**
 * @license lucide-react v1.49.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x2={name:"zoom-out",size:24,node:[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]};x2.node;const oy=I(x2),tu="catalogo-madera-laser",au="https://abacus.jasoncameron.dev",ny=5e3,ou=6,y2="catalog-pending-counter-hits";function w2(e){return e?e.replace(/[^a-zA-Z0-9_-]/g,"_").toLowerCase():"general"}async function ry(e,t={},a=ny){const o=new AbortController,n=setTimeout(()=>o.abort(),a);try{return await fetch(e,{...t,credentials:"omit",signal:o.signal})}finally{clearTimeout(n)}}async function nu(e,t={},a=2){let o=0,n=1e3;for(;;)try{const r=await ry(e,t);if(r.ok||r.status===404)return r;if(r.status===429&&o<a){await new Promise(i=>setTimeout(i,n)),n*=2,o++;continue}return r}catch(r){if(o<a){await new Promise(i=>setTimeout(i,n)),n*=2,o++;continue}throw r}}function k2(){try{const e=localStorage.getItem(y2);return e?JSON.parse(e):{}}catch{return{}}}function j2(e){try{localStorage.setItem(y2,JSON.stringify(e))}catch{}}function Em(e){const t=k2();t[e]=(t[e]||0)+1,j2(t)}async function ly(e){const t=w2(e),a=`${au}/get/${encodeURIComponent(tu)}/${encodeURIComponent(t)}`;try{const o=await nu(a,{method:"GET"});if(!o.ok)return null;const n=await o.json();return typeof n.value=="number"?n.value:null}catch{return null}}async function iy(e){const t=w2(e),a=`${au}/hit/${encodeURIComponent(tu)}/${encodeURIComponent(t)}`;try{const o=await nu(a,{method:"GET"});if(!o.ok)return Em(t),null;const n=await o.json();return typeof n.value=="number"?n.value:null}catch{return Em(t),null}}async function sy(){const e=k2(),t=Object.keys(e);if(t.length===0)return;const a={};await N2(t,async o=>{const n=e[o];for(let r=0;r<n;r++){const i=`${au}/hit/${encodeURIComponent(tu)}/${encodeURIComponent(o)}`;try{(await nu(i,{method:"GET"},1)).ok||(a[o]=(a[o]||0)+1)}catch{a[o]=(a[o]||0)+1}}},ou),j2(a)}async function N2(e,t,a=ou){if(!e||e.length===0)return;let o=0;async function n(){for(;o<e.length;){const i=o++;try{await t(e[i])}catch{}}}const r=Array.from({length:Math.min(a,e.length)},()=>n());await Promise.all(r)}async function cy(e,t){!e||e.length===0||await N2(e,async a=>{const o=await ly(a);o!==null&&o>=0&&t(a,o)},ou)}const dy=["prod-1","prod-2","prod-3","prod-4","prod-5","prod-1785815071398","prod-1785816961280","prod-1786334061118","prod-1786334469584","prod-1786334712033","prod-1786334896287","prod-1786335220716","prod-1786335525853","prod-1786335600799","prod-1786336038010","prod-1786336681682","prod-1786508437646","prod-1786654500119","prod-1786655205374","prod-1786656194815","prod-1786656567057","prod-1787250790361","prod-1787093566184","prod-1787248810166","prod-1786336181559"],Ic=new Map;dy.forEach((e,t)=>{Ic.set(e,1785e9+t*36e5)});function uy(e){if(!e)return 0;if(e.id&&Ic.has(e.id))return Ic.get(e.id);if(typeof e.createdAt=="number"&&!isNaN(e.createdAt)&&e.createdAt>0)return e.createdAt;if(typeof e.createdAt=="string"&&e.createdAt.trim()!==""){const t=Number(e.createdAt);if(!isNaN(t)&&t>0)return t;const a=Date.parse(e.createdAt);if(!isNaN(a)&&a>0)return a}return 0}function my(e){if(!Array.isArray(e)||e.length<=1)return Array.isArray(e)?e:[];const t=e.map((a,o)=>({product:a,index:o,ts:uy(a)}));return t.sort((a,o)=>a.ts!==o.ts&&a.ts>0&&o.ts>0?o.ts-a.ts:a.ts>0&&o.ts===0?-1:o.ts>0&&a.ts===0?1:a.index-o.index),t.map(a=>a.product)}function fy(e){if(!e)return 0;if(typeof e.createdAt=="number"&&!isNaN(e.createdAt)&&e.createdAt>0)return e.createdAt;if(typeof e.createdAt=="string"&&e.createdAt.trim()!==""){const t=Number(e.createdAt);if(!isNaN(t)&&t>0)return t;const a=Date.parse(e.createdAt);if(!isNaN(a)&&a>0)return a}if(e.id&&typeof e.id=="string"){const t=e.id.match(/\d{10,}/);if(t){const a=parseInt(t[0],10);if(!isNaN(a)&&a>0)return a}}return 0}function py(e){return!e||!Array.isArray(e)?[]:e.map((t,a)=>({block:t,index:a,ts:fy(t)})).sort((t,a)=>t.ts!==a.ts&&t.ts>0&&a.ts>0?a.ts-t.ts:t.ts>0&&a.ts===0?-1:a.ts>0&&t.ts===0?1:t.index-a.index).map(t=>t.block)}function hy({isOpen:e,onCancel:t,onConfirmExit:a,primaryColor:o="#8c6d58",fontFamily:n="serif"}){if(!e)return null;const r=n==="serif"?"font-serif":n==="mono"?"font-mono":"font-sans";return l.jsx("div",{id:"exit-confirm-modal-overlay",style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md transition-all duration-300 select-none",onClick:t,children:l.jsxs("div",{id:"exit-confirm-modal-card",style:{overscrollBehavior:"contain"},className:`modal-overscroll-contain overscroll-contain bg-white dark:bg-stone-900 rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center border border-stone-200/80 dark:border-stone-800 transform transition-all scale-100 ${r}`,onClick:i=>i.stopPropagation(),children:[l.jsx("div",{className:"w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center text-white shadow-md",style:{backgroundColor:o},children:l.jsx(_g,{className:"w-7 h-7"})}),l.jsx("h3",{className:"text-xl font-bold text-stone-900 dark:text-stone-100 mb-2 leading-snug",children:"¡Estás saliendo del Catálogo!"}),l.jsx("p",{className:"text-stone-600 dark:text-stone-400 text-sm mb-6 leading-relaxed",children:"¿Estás seguro que deseas salir?"}),l.jsxs("div",{className:"flex items-center justify-center gap-3",children:[l.jsx("button",{type:"button",id:"btn-exit-cancel",onClick:t,className:"flex-1 px-4 py-2.5 text-sm font-semibold text-stone-700 dark:text-stone-200 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 rounded-xl transition-all cursor-pointer active:scale-95",children:"Cancelar"}),l.jsx("button",{type:"button",id:"btn-exit-confirm",onClick:a,className:"flex-1 px-4 py-2.5 text-sm font-semibold text-white rounded-xl shadow-md transition-all cursor-pointer active:scale-95",style:{backgroundColor:o},children:"Salir"})]})]})})}function gy({project:e,customBlocks:t=[],onOpenAdmin:a}){var gu,bu,vu,xu,yu,wu,ku,ju,Nu,Cu,Su,Eu,Au,zu,Du,Mu,Tu,Ou;const[o,n]=j.useState("TODOS"),[r,i]=j.useState(""),[s,c]=j.useState(null),[d,g]=j.useState(null),[b,m]=j.useState(0),[h,y]=j.useState(!1),[k,S]=j.useState(1),p=j.useRef(null),[f,v]=j.useState(e.favorites||[]),[x,C]=j.useState(!1),[B,A]=j.useState(!1),[U,Y]=j.useState(!1),[V,te]=j.useState(null),[D,F]=j.useState({}),[M,H]=j.useState(!1),[N,L]=j.useState(()=>localStorage.getItem("cat_theme")||"light"),O=()=>{const u=N==="light"?"dark":"light";L(u),localStorage.setItem("cat_theme",u),u==="dark"?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark")};j.useEffect(()=>{N==="dark"?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark")},[N]),j.useEffect(()=>{if(typeof document>"u"||!document.head)return;let u=document.head.querySelector('meta[name="fo-verify"]');if(u)u.content="a6374b0a-b4b5-480c-9127-f396cff2fa82";else{u=document.createElement("meta"),u.name="fo-verify",u.content="a6374b0a-b4b5-480c-9127-f396cff2fa82";const w=document.head.querySelector("title");w?document.head.insertBefore(u,w):document.head.appendChild(u)}},[]),j.useEffect(()=>{!s||!s.images||s.images.forEach(u=>{if(u){const w=new Image;w.decoding="async",w.src=u}})},[s]);const[G,J]=j.useState("default"),[R,Z]=j.useState(!1),mt=j.useRef(null),[Ae,Aa]=j.useState("2x2"),[Ft,ft]=j.useState(!1),ua=j.useRef(null),[Zr,Lo]=j.useState(!1);j.useEffect(()=>{const u=w=>{if(w.key==="Escape"){if(h){y(!1);return}if(s){c(null);return}if(d){g(null);return}if(V){te(null),U&&A(!0);return}if(B){A(!1);return}if(x){C(!1),U&&A(!0);return}}};return window.addEventListener("keydown",u),()=>window.removeEventListener("keydown",u)},[h,s,d,V,B,x]);const At=j.useRef([]),zt=j.useRef(0),Qr=j.useRef(0),lo=()=>{try{Qr.current+=1,window.history.pushState({catalogNav:"guard",seq:Qr.current},""),zt.current+=1}catch{}},io=(u=6)=>{const w=Math.max(u,At.current.length+4);for(;zt.current<w;)lo()},ot=u=>{At.current=At.current.filter(w=>w!==u)},pt=u=>{const w=At.current.includes(u);ot(u),At.current.push(u),io(At.current.length+4),w||lo()};j.useEffect(()=>{x?pt("favorites"):ot("favorites")},[x]),j.useEffect(()=>{r&&r.trim().length>0?pt("search"):ot("search")},[r]),j.useEffect(()=>{o&&o!=="TODOS"?pt("category"):ot("category")},[o]),j.useEffect(()=>{G!=="default"?pt("sort"):ot("sort")},[G]),j.useEffect(()=>{s?pt("detail"):ot("detail")},[s]),j.useEffect(()=>{h?pt("zoom"):ot("zoom")},[h]),j.useEffect(()=>{d?pt("promo"):ot("promo")},[d]),j.useEffect(()=>{V?pt("info"):ot("info")},[V]),j.useEffect(()=>{B?pt("menu"):ot("menu")},[B]),j.useEffect(()=>{R||Ft?pt("dropdown"):ot("dropdown")},[R,Ft]),j.useEffect(()=>{M?pt("exit"):ot("exit")},[M]),j.useEffect(()=>(!!(s||h||B||V||d||M)?(document.documentElement.style.overflow="hidden",document.documentElement.style.overscrollBehavior="none",document.body.style.overflow="hidden",document.body.style.overscrollBehavior="none",document.documentElement.classList.add("modal-scroll-locked"),document.body.classList.add("modal-scroll-locked")):(document.documentElement.style.overflow="",document.documentElement.style.overscrollBehavior="",document.body.style.overflow="",document.body.style.overscrollBehavior="",document.documentElement.classList.remove("modal-scroll-locked"),document.body.classList.remove("modal-scroll-locked")),()=>{document.documentElement.style.overflow="",document.documentElement.style.overscrollBehavior="",document.body.style.overflow="",document.body.style.overscrollBehavior="",document.documentElement.classList.remove("modal-scroll-locked"),document.body.classList.remove("modal-scroll-locked")}),[s,h,B,V,d,M]),j.useEffect(()=>{const u=["click","touchend","pointerup","keydown"],w=()=>{io(6)};return u.forEach(_=>document.addEventListener(_,w,{capture:!0,passive:!0})),lo(),lo(),()=>{u.forEach(_=>document.removeEventListener(_,w,{capture:!0}))}},[]),j.useEffect(()=>{const u=()=>{if(zt.current>0&&(zt.current-=1),zt.current<2&&lo(),h){y(!1);return}if(M){H(!1);return}if(s){c(null);return}if(d){g(null);return}if(V){te(null),Y(!1);return}if(B){A(!1);return}if(R||Ft){Z(!1),ft(!1);return}for(;At.current.length>0;){const w=At.current.pop();if(w==="favorites"&&x){C(!1),Y(!1);return}if(w==="search"&&r){i("");return}if(w==="category"&&o!=="TODOS"){n("TODOS");return}if(w==="sort"&&G!=="default"){J("default");return}}if(x){C(!1),Y(!1);return}if(r){i("");return}if(o!=="TODOS"){n("TODOS");return}if(G!=="default"){J("default");return}H(!0)};return window.addEventListener("popstate",u),()=>window.removeEventListener("popstate",u)},[h,s,d,V,B,R,Ft,M,x,r,o,G]),j.useEffect(()=>{const u=()=>{Lo(window.scrollY>300)};return window.addEventListener("scroll",u,{passive:!0}),u(),()=>window.removeEventListener("scroll",u)},[]);const Ri=()=>{window.scrollTo({top:0,behavior:"smooth"})};j.useEffect(()=>{function u(w){mt.current&&!mt.current.contains(w.target)&&Z(!1),ua.current&&!ua.current.contains(w.target)&&ft(!1)}return document.addEventListener("mousedown",u),()=>document.removeEventListener("mousedown",u)},[]);const Ui=[{id:"1x1",label:"1 Columna (Grande)",icon:l.jsx("svg",{className:"w-4 h-4 text-stone-600 shrink-0",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:l.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"2"})})},{id:"2x2",label:"2 Columnas (Estándar)",icon:l.jsxs("svg",{className:"w-4 h-4 text-stone-600 dark:text-stone-300 shrink-0",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[l.jsx("rect",{x:"3",y:"3",width:"8",height:"18",rx:"1.5"}),l.jsx("rect",{x:"13",y:"3",width:"8",height:"18",rx:"1.5"})]})},{id:"3x3",label:"3 Columnas (Compacto)",icon:l.jsxs("svg",{className:"w-4 h-4 text-stone-600 dark:text-stone-300 shrink-0",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[l.jsx("rect",{x:"3",y:"3",width:"5",height:"18",rx:"1"}),l.jsx("rect",{x:"9.5",y:"3",width:"5",height:"18",rx:"1"}),l.jsx("rect",{x:"16",y:"3",width:"5",height:"18",rx:"1"})]})}],Li=[{id:"default",label:"Orden por defecto (Más recientes)",icon:l.jsx(B1,{className:"w-4 h-4 text-stone-600 dark:text-stone-300 shrink-0"})},{id:"az",label:"De la A a la Z",icon:l.jsx(z1,{className:"w-4 h-4 text-indigo-500 shrink-0"})},{id:"za",label:"De la Z a la A",icon:l.jsx(T1,{className:"w-4 h-4 text-purple-500 shrink-0"})},{id:"price_asc",label:"Precio: de Menor a Mayor",icon:l.jsxs("svg",{className:"w-4 h-4 text-emerald-600 shrink-0",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[l.jsx("path",{d:"M8 18V6"}),l.jsx("path",{d:"m4 10 4-4 4 4"}),l.jsx("path",{d:"M17 9a2 2 0 0 0-2-2h-1a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-2a2 2 0 0 1-2-2"}),l.jsx("path",{d:"M16 5v14"})]})},{id:"price_desc",label:"Precio: de Mayor a Menor",icon:l.jsxs("svg",{className:"w-4 h-4 text-amber-600 shrink-0",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[l.jsx("path",{d:"M8 6v12"}),l.jsx("path",{d:"m4 14 4 4 4-4"}),l.jsx("path",{d:"M17 9a2 2 0 0 0-2-2h-1a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-2a2 2 0 0 1-2-2"}),l.jsx("path",{d:"M16 5v14"})]})},{id:"popular",label:"Más Vistos (Popularidad)",icon:l.jsx(Cs,{className:"flame-icon-solid w-4 h-4 text-orange-500 fill-orange-500 shrink-0",style:{color:"#f97316",fill:"#f97316",stroke:"#f97316"}})}],ve=e.design,so=(ve==null?void 0:ve.primaryColor)||"#8c6d58";ve!=null&&ve.secondaryColor;const Vn=(ve==null?void 0:ve.fontFamily)||"serif",Fr=((gu=ve==null?void 0:ve.subtitle)==null?void 0:gu.trim())||"",za=((bu=ve==null?void 0:ve.logoImage)==null?void 0:bu.trim())||"",z=((vu=ve==null?void 0:ve.bannerImage)==null?void 0:vu.trim())||"",le=Vn==="serif"?"font-serif":Vn==="mono"?"font-mono":"font-sans",se=j.useMemo(()=>my(e.products||[]),[e.products]),xe=j.useMemo(()=>py(t),[t]),re=j.useRef(null);j.useEffect(()=>{if(xe.length<=1)return;const u=setInterval(()=>{if(!re.current)return;const w=re.current,_=w.scrollWidth-w.clientWidth,T=w.clientWidth*.85;w.scrollLeft>=_-15?w.scrollTo({left:0,behavior:"smooth"}):w.scrollTo({left:w.scrollLeft+T,behavior:"smooth"})},5e3);return()=>clearInterval(u)},[xe.length]);const qt=j.useRef(!1),ru=async()=>{if(!qt.current){qt.current=!0;try{const u=se.map(w=>w.id);await cy(u,(w,_)=>{F(T=>({...T,[w]:_}))}),await sy()}catch(u){console.warn("Counter fetch error:",u)}finally{qt.current=!1}}};j.useEffect(()=>{ru();const u=setInterval(()=>{ru()},12e3);return()=>clearInterval(u)},[se]);const lu=(u,w)=>{w&&w.stopPropagation(),v(_=>_.includes(u)?_.filter(T=>T!==u):[..._,u])},iu=async u=>{c(u),m(0),y(!1),S(1),setTimeout(()=>{p.current&&(p.current.scrollTop=0)},40),F(w=>({...w,[u.id]:(w[u.id]||0)+1}));try{const w=await iy(u.id);w!==null&&F(_=>({..._,[u.id]:w}))}catch{}},su=j.useMemo(()=>{if(!s)return[];const u=(s.category||"").trim().toLowerCase(),w=(s.tags||[]).map(T=>T.trim().toLowerCase().replace(/^#+/,"")).filter(Boolean),_=e.products.filter(T=>T.id!==s.id).map(T=>{const q=(T.category||"").trim().toLowerCase(),Q=u&&q&&u===q?1:0,W=(T.tags||[]).map(nt=>nt.trim().toLowerCase().replace(/^#+/,"")).filter(Boolean);let P=0;w.length>0&&(P=w.filter(z2=>W.includes(z2)).length/w.length);const _e=.7*Q+.3*P,Ie=D[T.id]??T.views??0;return{product:T,score:_e,views:Ie}}).filter(T=>T.score>0);return _.sort((T,q)=>Math.abs(q.score-T.score)>1e-4?q.score-T.score:q.views-T.views),_.slice(0,3).map(T=>T.product)},[s,e.products,D]),cu=j.useMemo(()=>{let u=se.filter(w=>{const _=w.name.toLowerCase().includes(r.toLowerCase())||w.description&&w.description.toLowerCase().includes(r.toLowerCase())||w.material&&w.material.toLowerCase().includes(r.toLowerCase())||w.tags&&w.tags.some(Q=>Q.toLowerCase().includes(r.toLowerCase())),T=o==="TODOS"||w.category===o,q=!x||f.includes(w.id);return _&&T&&q});return G==="az"?u=[...u].sort((w,_)=>w.name.localeCompare(_.name,"es",{sensitivity:"base"})):G==="za"?u=[...u].sort((w,_)=>_.name.localeCompare(w.name,"es",{sensitivity:"base"})):G==="price_asc"?u=[...u].sort((w,_)=>(Number(w.price)||0)-(Number(_.price)||0)):G==="price_desc"?u=[...u].sort((w,_)=>(Number(_.price)||0)-(Number(w.price)||0)):G==="popular"&&(u=[...u].sort((w,_)=>{const T=D[w.id]??w.views??0;return(D[_.id]??_.views??0)-T})),u},[se,r,o,x,f,G,D]),qo=j.useMemo(()=>{if(se.length===0)return{message:"El catálogo está vacío",icon:"package"};if(x)return{message:"No se encontraron productos seleccionados como favoritos",icon:"heart"};const u=r.trim().length>0,w=o!=="TODOS";return u&&w?{message:"No hay productos que coincidan con los filtros aplicados",icon:"filter"}:u?{message:"No se encontraron productos para tu búsqueda",icon:"search"}:w?{message:"No hay productos en esta categoría",icon:"category"}:{message:"No hay productos que coincidan con los filtros aplicados",icon:"filter"}},[se.length,x,r,o]),Xr=j.useMemo(()=>{let u=0;for(const w of se){const _=D[w.id]??w.views??0;_>u&&(u=_)}return u},[se,D]),co=j.useRef({}),Jr=j.useRef({});j.useEffect(()=>{se.forEach(u=>{var _,T;const w=(T=(_=u.images)==null?void 0:_[0])==null?void 0:T.trim();if(w&&!Jr.current[w]){const q=new Image;w.startsWith("data:")||(q.crossOrigin="anonymous"),q.decoding="async",q.src=w,Jr.current[w]=q}})},[se]);const qi=()=>{var _;const u=window.location.href.split("#")[0],w=u.toLowerCase();if(w.startsWith("http://")||w.startsWith("https://"))return u;if((_=e.contact)!=null&&_.website&&e.contact.website.trim().length>0){const T=e.contact.website.trim();return!T.toLowerCase().startsWith("http://")&&!T.toLowerCase().startsWith("https://")?`https://${T}`:T}return""},du=(u,w)=>`${(u||"producto").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9-_]+/g,"-").replace(/^-+|-+$/g,"")||"producto"}${w}`,uu=(u,w)=>{if(!u||!u.startsWith("data:image/"))return null;const _=u.indexOf(",");if(_===-1)return null;const T=u.substring(0,_).toLowerCase(),q=u.substring(_+1);if(!T.includes(";base64"))return null;let Q="image/jpeg",W=".jpg";if(T.startsWith("data:image/png"))Q="image/png",W=".png";else if(T.startsWith("data:image/jpeg")||T.startsWith("data:image/jpg"))Q="image/jpeg",W=".jpg";else return null;try{const P=atob(q),_e=P.length,Ie=new Uint8Array(_e);for(let nt=0;nt<_e;nt++)Ie[nt]=P.charCodeAt(nt);return new File([Ie],du(w,W),{type:Q,lastModified:Date.now()})}catch{return null}},Vi=(u,w)=>{if(!u||!u.complete||!u.naturalWidth||!u.naturalHeight)return null;try{let _=u.naturalWidth||800,T=u.naturalHeight||600;const q=1200;(_>q||T>q)&&(_>T?(T=Math.round(T*q/_),_=q):(_=Math.round(_*q/T),T=q));const Q=document.createElement("canvas");Q.width=_,Q.height=T;const W=Q.getContext("2d");if(!W)return null;W.fillStyle="#ffffff",W.fillRect(0,0,_,T),W.drawImage(u,0,0,_,T);const P=Q.toDataURL("image/jpeg",.92);return uu(P,w)}catch{return null}},mu=u=>{var Q,W;if(co.current[u.id])return co.current[u.id];const w=(W=(Q=u.images)==null?void 0:Q[0])==null?void 0:W.trim();if(!w)return null;const _=uu(w,u.name);if(_)return co.current[u.id]=_,_;const T=Jr.current[w];if(T&&T.complete&&T.naturalWidth>0){const P=Vi(T,u.name);if(P)return co.current[u.id]=P,P}const q=document.querySelectorAll("img");for(let P=0;P<q.length;P++){const _e=q[P];if((_e.getAttribute("src")===w||_e.src===w)&&_e.complete&&_e.naturalWidth>0){const Ie=Vi(_e,u.name);if(Ie)return co.current[u.id]=Ie,Ie}}return null},C2=u=>{var T,q;const w=mu(u);if(w)return Promise.resolve(w);const _=(q=(T=u.images)==null?void 0:T[0])==null?void 0:q.trim();return _?new Promise(Q=>{const W=new Image;_.startsWith("data:")||(W.crossOrigin="anonymous"),W.onload=()=>{Jr.current[_]=W;const P=Vi(W,u.name);if(P){co.current[u.id]=P,Q(P);return}Q(null)},W.onerror=()=>{fetch(_).then(P=>P.blob()).then(P=>{const _e=P.type==="image/png"?".png":".jpg",Ie=P.type==="image/png"?"image/png":"image/jpeg",nt=new File([P],du(u.name,_e),{type:Ie,lastModified:Date.now()});co.current[u.id]=nt,Q(nt)}).catch(()=>Q(null))},W.src=_}):Promise.resolve(null)},fu=(u,w,_)=>{const T=qi(),q=_?`Precio: $${w.price} ${w.currency||"USD"}`:`$${w.price} ${w.currency||"USD"}`,Q=(u||"").split(`
`),W=[];for(const Ie of Q){if(Ie.includes("{imagen}")||Ie.includes("{url}")&&!T)continue;const nt=Ie.split("{nombre}").join(w.name||"").split("{categoria}").join(w.category||"General").split("{precio}").join(q).split("{descripcion}").join(w.description||"").split("{url}").join(T);nt.includes("content://")||nt.includes("file://")||W.push(nt)}const P=[];let _e=0;for(const Ie of W)Ie.trim()===""?(_e++,_e<=1&&P.push("")):(_e=0,P.push(Ie));return P.join(`
`).trim()},Vo=u=>{const w=document.createElement("a");w.href=u,w.target="_blank",w.rel="noopener noreferrer",w.style.display="none",document.body.appendChild(w),w.click(),setTimeout(()=>{w.parentNode&&w.parentNode.removeChild(w)},150)},pu=(u,w,_)=>{var q;const T=mu(u);if(T&&typeof navigator<"u"&&typeof navigator.share=="function"){let Q=!0;if(typeof navigator.canShare=="function")try{Q=navigator.canShare({files:[T]})}catch{Q=!0}if(Q){navigator.share({files:[T],title:u.name||"Producto",text:w}).catch(W=>{W&&W.name==="AbortError"||navigator.share({files:[T],text:w}).catch(P=>{P&&P.name==="AbortError"||Vo(_)})});return}}if(((q=u.images)==null?void 0:q.length)>0&&typeof navigator<"u"&&typeof navigator.share=="function"){C2(u).then(Q=>{if(Q){let W=!0;if(typeof navigator.canShare=="function")try{W=navigator.canShare({files:[Q]})}catch{W=!0}if(W)return navigator.share({files:[Q],title:u.name||"Producto",text:w}).catch(P=>{if(!(P&&P.name==="AbortError"))return navigator.share({files:[Q],text:w})})}Vo(_)}).catch(Q=>{Q&&Q.name==="AbortError"||Vo(_)});return}Vo(_)},S2=()=>{var T;const u=qi(),_=(((T=e.messages)==null?void 0:T.shareCatalog)||"Catálogo {nombre_catalogo}: {url}").split("{nombre_catalogo}").join(e.name).split("{url}").join(u);Vo(`https://wa.me/?text=${encodeURIComponent(_)}`)},hu=(u,w)=>{var P;w&&(w.stopPropagation(),w.preventDefault());const _=((P=e.messages)==null?void 0:P.shareProduct)||"",q=!_||_.includes("Te comparto {nombre}")?`¡Hola! Mira este producto de nuestro catálogo:

📦 *Producto:* {nombre}
🏷️ *Categoría:* {categoria}

🌐 *Catálogo:* {url}`:_,Q=fu(q,u,!1),W=`https://wa.me/?text=${encodeURIComponent(Q)}`;pu(u,Q,W)},E2=(u,w)=>{var W,P;const _=((W=e.messages)==null?void 0:W.consultProduct)||`Hola, estoy interesado en consultar sobre el siguiente producto de su catálogo:

*Producto:* {nombre}
*Categoría:* {categoria}
{precio}

🌐 *Catálogo:* {url}

¿Podría brindarme más detalles?`,T=fu(_,u,!0),q=(P=e.contact)!=null&&P.phone?e.contact.phone.replace(/[^0-9]/g,""):"",Q=q?`https://wa.me/${q}?text=${encodeURIComponent(T)}`:`https://wa.me/?text=${encodeURIComponent(T)}`;pu(u,T,Q)},A2=()=>{H(!1);try{window.close()}catch{}setTimeout(()=>{window.location.href="about:blank"},100)};return l.jsxs("div",{className:`catalog-page-bg min-h-screen transition-colors duration-200 ${le} relative flex flex-col ${N==="dark"?"dark bg-stone-950 text-stone-100":"bg-stone-100/70 text-stone-900"}`,children:[l.jsxs("header",{className:"sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs transition-all",children:[l.jsxs("div",{className:`relative overflow-hidden transition-all ${z?"py-5 sm:py-7 px-4 sm:px-6":"py-3.5 px-4 sm:px-6"}`,children:[z?l.jsxs(l.Fragment,{children:[l.jsx("img",{src:z,alt:"",className:`absolute inset-0 w-full h-full object-cover transition-all ${za?"blur-sm brightness-70 scale-105":"brightness-90"}`}),l.jsx("div",{className:`absolute inset-0 transition-colors ${za?"bg-black/35 backdrop-blur-[2px]":"bg-gradient-to-r from-black/60 via-black/30 to-black/15"}`})]}):null,l.jsxs("div",{className:"max-w-7xl mx-auto flex items-center justify-between gap-4 relative z-10",children:[l.jsxs("div",{className:"flex items-center gap-3.5 min-w-0",children:[za?l.jsx("div",{className:`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden shrink-0 flex items-center justify-center transition-all ${z?"bg-white/95 border-2 border-white/85 shadow-lg":"bg-stone-100 border border-stone-200/90 shadow-2xs"}`,children:l.jsx("img",{src:za,alt:e.name,className:"w-full h-full object-contain p-0.5"})}):null,l.jsxs("div",{className:"min-w-0",children:[e.name?l.jsx("h1",{className:`text-lg sm:text-2xl font-bold tracking-tight truncate leading-tight transition-colors ${z?"text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]":"text-stone-900"}`,children:e.name}):null,Fr?l.jsx("p",{className:`text-xs sm:text-sm truncate leading-normal mt-0.5 transition-colors ${z?"text-stone-100/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]":"text-stone-600 dark:text-stone-300 font-medium"}`,children:Fr}):null]})]}),l.jsxs("div",{className:"flex items-center gap-1.5 sm:gap-2 shrink-0",children:[a&&l.jsxs("button",{type:"button",id:"btn-nav-admin",onClick:a,className:`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${z?"bg-white/90 hover:bg-white text-stone-800 shadow-sm":"bg-stone-100 hover:bg-stone-200 text-stone-700"}`,children:[l.jsx(hr,{className:"w-3.5 h-3.5"})," Gestor"]}),l.jsx("button",{type:"button",id:"btn-theme-toggle",onClick:O,className:`p-2 rounded-xl transition-colors cursor-pointer ${z?"bg-white/85 dark:bg-stone-900/80 hover:bg-white dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 shadow-sm border border-stone-200/50 dark:border-stone-700/60":"text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"}`,title:N==="dark"?"Modo oscuro activado (clic para cambiar a claro)":"Modo claro activado (clic para cambiar a oscuro)","aria-label":N==="dark"?"Cambiar a modo claro":"Cambiar a modo oscuro",children:N==="dark"?l.jsx(I1,{className:"w-6 h-6 text-amber-300 fill-amber-300/20"}):l.jsx(P1,{className:"w-6 h-6 text-amber-500"})}),l.jsx("button",{type:"button",id:"btn-header-menu",onClick:()=>A(!0),className:`p-2 rounded-xl transition-colors cursor-pointer ${z?"bg-white/85 dark:bg-stone-900/80 hover:bg-white dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 shadow-sm border border-stone-200/50 dark:border-stone-700/60":"text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"}`,"aria-label":"Abrir Menú",children:l.jsx(q1,{className:"w-6 h-6"})})]})]})]}),l.jsx("div",{className:`max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3 ${z?"border-t border-stone-200/70 bg-white/95":"pt-1 pb-3"}`,children:l.jsxs("div",{className:"flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-1 relative z-50",style:{position:"relative",zIndex:50},children:[l.jsxs("div",{className:"relative flex-1 min-w-0",children:[l.jsx(Vc,{className:"w-4 h-4 text-stone-500 dark:text-stone-300 absolute left-3.5 top-1/2 -translate-y-1/2"}),l.jsx("input",{type:"text",id:"catalog-search-input",value:r,onChange:u=>i(u.target.value),placeholder:"Buscar...",className:"w-full text-xs sm:text-sm pl-10 pr-4 py-2 bg-stone-50/90 border border-stone-200/90 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-400/20 text-stone-900 dark:text-stone-100"}),r&&l.jsx("button",{type:"button",onClick:()=>i(""),className:"absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-700 dark:text-stone-300 dark:hover:text-white cursor-pointer",children:l.jsx(xt,{className:"w-4 h-4"})})]}),l.jsxs("div",{className:"relative shrink-0 z-50",ref:mt,children:[l.jsxs("button",{type:"button",id:"btn-catalog-sort",onClick:()=>{Z(!R),ft(!1)},className:`p-2 sm:px-3 sm:py-2 border rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${R||G!=="default"?"bg-stone-900 text-white border-stone-900 shadow-xs":"bg-stone-50/90 border-stone-200/90 hover:bg-stone-100 text-stone-700 dark:text-stone-200"}`,title:"Ordenar catálogo",children:[l.jsx(M1,{className:"w-4 h-4"}),l.jsx("span",{className:"hidden md:inline text-xs font-semibold",children:"Ordenar"})]}),R&&l.jsxs("div",{className:"catalog-dropdown-menu absolute top-full right-0 sm:left-0 sm:right-auto mt-2 w-64 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-2xl py-1.5 z-[100] overflow-hidden",style:{position:"absolute",top:"100%",marginTop:"0.5rem",zIndex:999},children:[l.jsx("div",{className:"catalog-dropdown-header px-3.5 py-2 text-[11px] font-bold text-stone-600 dark:text-stone-300 uppercase tracking-wider border-b border-stone-200 dark:border-stone-700 bg-stone-50/80 dark:bg-stone-800/90",children:"Ordenar por"}),Li.map(u=>{const w=G===u.id;return l.jsxs("button",{type:"button",onClick:()=>{J(u.id),Z(!1)},className:`catalog-dropdown-item w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer text-left ${w?"bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-white font-semibold":"text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800/60"}`,children:[l.jsx("span",{className:"w-5 h-5 flex items-center justify-center shrink-0",children:u.icon}),l.jsx("span",{className:"flex-1 truncate",children:u.label}),w&&l.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-stone-900 dark:bg-amber-400 shrink-0"})]},u.id)})]})]}),l.jsxs("div",{className:"relative shrink-0 z-50",ref:ua,children:[l.jsxs("button",{type:"button",id:"btn-catalog-grid",onClick:()=>{ft(!Ft),Z(!1)},className:`p-2 sm:px-3 sm:py-2 border rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${Ft||Ae!==((ve==null?void 0:ve.layoutGrid)||"2x2")?"bg-stone-900 text-white border-stone-900 shadow-xs":"bg-stone-50/90 border-stone-200/90 hover:bg-stone-100 text-stone-700 dark:text-stone-200"}`,title:"Cambiar cuadrícula (1, 2, 3 columnas)",children:[l.jsx(Sm,{className:"w-4 h-4"}),l.jsx("span",{className:"hidden md:inline text-xs font-semibold",children:"Cuadrícula"})]}),Ft&&l.jsxs("div",{className:"catalog-dropdown-menu absolute top-full right-0 mt-2 w-56 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-2xl py-1.5 z-[100] overflow-hidden",style:{position:"absolute",top:"100%",marginTop:"0.5rem",zIndex:999},children:[l.jsx("div",{className:"catalog-dropdown-header px-3.5 py-2 text-[11px] font-bold text-stone-600 dark:text-stone-300 uppercase tracking-wider border-b border-stone-200 dark:border-stone-700 bg-stone-50/80 dark:bg-stone-800/90",children:"Cuadrícula"}),Ui.map(u=>{const w=Ae===u.id;return l.jsxs("button",{type:"button",onClick:()=>{Aa(u.id),ft(!1)},className:`catalog-dropdown-item w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer text-left ${w?"bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-white font-semibold":"text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800/60"}`,children:[l.jsx("span",{className:"w-5 h-5 flex items-center justify-center shrink-0",children:u.icon}),l.jsx("span",{className:"flex-1 truncate",children:u.label}),w&&l.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-stone-900 dark:bg-amber-400 shrink-0"})]},u.id)})]})]})]}),l.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none relative z-10",style:{position:"relative",zIndex:10},children:(e.categories||["TODOS"]).map(u=>{const w=o===u&&!x;return l.jsx("button",{type:"button",onClick:()=>{n(u),C(!1),Y(!1)},className:`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${w?"cat-pill-active text-white shadow-xs border-transparent":"cat-pill-inactive bg-white text-stone-600 border-stone-200/80 hover:bg-stone-50"}`,style:w?N==="dark"?{backgroundColor:"#211F1E",color:"#D49B72",borderColor:"#D49B72"}:{backgroundColor:so}:N==="dark"?{backgroundColor:"#1C1A19",color:"#827B76",borderColor:"#302D2B"}:void 0,children:u},u)})})]})})]}),l.jsxs("main",{className:"max-w-7xl mx-auto px-4 sm:px-6 pt-3 sm:pt-4 pb-6 flex-1 w-full",children:[x&&l.jsxs("div",{className:"mb-4 flex items-center gap-3.5 bg-white dark:bg-stone-900 px-4 py-3 rounded-2xl border border-stone-200/80 dark:border-stone-800 shadow-xs",children:[l.jsx("button",{type:"button",onClick:()=>{C(!1),Y(!1)},className:"w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-white shadow-md transition-all cursor-pointer shrink-0 border border-stone-300 dark:border-stone-600 hover:border-stone-400",title:"Regresar al Inicio","aria-label":"Regresar al Inicio",children:l.jsx(Ns,{className:"w-5 h-5 sm:w-6 sm:h-6"})}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("h2",{className:"text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100",children:"Productos favoritos"}),l.jsx(Xo,{className:"fav-icon-heart fav-is-active w-5 h-5 shrink-0",fill:"#ef4444"})]})]}),!x&&xe.length>0&&l.jsx("div",{className:"relative mb-3.5 sm:mb-4 overflow-hidden",children:l.jsx("div",{ref:re,className:"flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 scrollbar-none",style:{scrollbarWidth:"none",msOverflowStyle:"none"},children:xe.map(u=>l.jsxs("div",{onClick:()=>g(u),className:`bg-white rounded-2xl p-4 border border-stone-200/70 shadow-xs flex items-center gap-4 relative overflow-hidden cursor-pointer hover:border-stone-300 hover:shadow-md transition-all active:scale-[0.99] ${xe.length===1?"w-full":"w-[85%] sm:w-[460px] md:w-[500px] shrink-0 snap-start"}`,title:"Ver detalle de la promoción",children:[u.image&&l.jsx("img",{src:u.image,alt:u.title,className:"w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-contain border border-stone-100 bg-stone-50 shrink-0"}),l.jsxs("div",{className:"flex-1 min-w-0",children:[l.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[u.badge&&l.jsx("span",{className:"px-2 py-0.5 bg-amber-100 text-amber-900 rounded-md text-[10px] font-bold uppercase",children:u.badge}),l.jsx("h3",{className:"font-bold text-sm sm:text-base text-stone-900 truncate",children:u.title})]}),u.content&&l.jsx("p",{className:"text-xs text-stone-600 line-clamp-2 leading-relaxed",children:u.content})]})]},u.id))})}),cu.length===0?l.jsxs("div",{className:"text-center py-16 bg-white rounded-2xl border border-stone-200/70 p-8 shadow-xs max-w-lg mx-auto",children:[l.jsxs("div",{className:"w-12 h-12 mx-auto mb-3 rounded-full bg-stone-100 flex items-center justify-center",children:[qo.icon==="heart"&&l.jsx(Xo,{className:"fav-icon-heart fav-is-empty w-6 h-6 text-stone-900 dark:text-white"}),qo.icon==="search"&&l.jsx(Vc,{className:"w-6 h-6 text-stone-400"}),qo.icon==="category"&&l.jsx(R1,{className:"w-6 h-6 text-stone-400"}),qo.icon==="filter"&&l.jsx(hr,{className:"w-6 h-6 text-stone-400"}),qo.icon==="package"&&l.jsx(G1,{className:"w-6 h-6 text-stone-400"})]}),l.jsx("p",{className:"text-stone-600 text-sm font-medium",children:qo.message}),(r||x||o!=="TODOS")&&l.jsx("button",{type:"button",onClick:()=>{i(""),n("TODOS"),C(!1),Y(!1)},className:"mt-4 px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors",children:"Regresar al Inicio"})]}):l.jsx("div",{className:`grid ${Ae==="1x1"?"grid-cols-1 gap-4 sm:gap-6 max-w-3xl mx-auto w-full":Ae==="3x3"?"grid-cols-3 gap-2 sm:gap-3 md:gap-5":"grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6"}`,children:cu.map(u=>{const w=f.includes(u.id),_=D[u.id]||0,T=Xr>0&&_===Xr;return l.jsxs("div",{id:`product-card-${u.id}`,onClick:()=>iu(u),className:"product-card bg-white dark:bg-stone-900 rounded-2xl border border-stone-200/80 dark:border-stone-800 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden group cursor-pointer",children:[l.jsxs("div",{className:"relative w-full aspect-card bg-transparent overflow-hidden shrink-0",children:[l.jsx("img",{src:u.images[0],alt:u.name,className:"absolute inset-0 w-full h-full object-contain bg-transparent group-hover:scale-103 transition-transform duration-300"}),l.jsxs("div",{className:"btn-views-card absolute top-2 left-2 sm:top-2.5 sm:left-2.5 px-2 py-1 bg-white/95 dark:bg-stone-900/95 backdrop-blur-sm text-stone-700 dark:text-stone-200 border border-stone-200/80 dark:border-stone-700/80 rounded-lg sm:rounded-xl text-[10px] sm:text-[11px] font-bold flex items-center gap-1.5 shadow-sm z-10 transition-colors",children:[T?l.jsx(Cs,{className:"flame-icon-solid w-3.5 h-3.5 text-orange-500 fill-orange-500 shrink-0",style:{color:"#f97316",fill:"#f97316",stroke:"#f97316"}}):l.jsx(di,{className:"icon-eye-neutral w-3.5 h-3.5 text-stone-900 dark:text-white shrink-0"}),l.jsx("span",{className:"font-bold text-stone-700 dark:text-stone-200",children:_})]}),l.jsx("button",{type:"button",onClick:q=>lu(u.id,q),className:"btn-favorite-card absolute top-2 right-2 sm:top-2.5 sm:right-2.5 p-1.5 sm:p-2 bg-white/95 dark:bg-stone-900/95 backdrop-blur-sm rounded-lg sm:rounded-xl text-stone-900 dark:text-white border border-stone-200/80 dark:border-stone-700/80 transition-colors shadow-sm cursor-pointer z-10",title:"Guardar favorito",children:l.jsx(Xo,{className:`fav-icon-heart ${w?"fav-is-active scale-110":"fav-is-empty"} w-3.5 h-3.5 sm:w-4 sm:h-4 text-stone-900 dark:text-white`})})]}),l.jsxs("div",{className:`${Ae==="3x3"?"p-2 sm:p-3 md:p-4":Ae==="2x2"?"p-2.5 sm:p-3.5 md:p-4":"p-4 sm:p-5"} flex-1 flex flex-col justify-between`,children:[l.jsxs("div",{children:[l.jsx("h3",{className:"font-bold text-stone-900 dark:text-stone-100 text-xs sm:text-base leading-snug line-clamp-1 mb-1",children:u.name}),u.category&&l.jsx("div",{className:"mb-1",children:l.jsx("span",{className:"text-[10px] sm:text-[11px] font-semibold text-stone-600 dark:text-stone-300 uppercase tracking-wider truncate block",children:u.category})}),Ae==="1x1"&&u.description&&l.jsx("p",{className:"text-xs text-stone-600 dark:text-stone-300 line-clamp-2 leading-relaxed mb-3",children:u.description})]}),l.jsxs("div",{className:"pt-2 sm:pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between gap-1 sm:gap-2",children:[l.jsxs("span",{className:"text-xs sm:text-base font-bold text-stone-900 dark:text-stone-100 truncate",children:["$",u.price," ",l.jsx("span",{className:"text-[10px] sm:text-xs font-medium text-stone-600 dark:text-stone-300",children:u.currency||"USD"})]}),l.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[l.jsx("button",{type:"button",onClick:q=>hu(u,q),className:"btn-share-card p-1 sm:p-1.5 bg-white/95 dark:bg-stone-900/95 text-stone-900 dark:text-white rounded-lg sm:rounded-xl border border-stone-200/80 dark:border-stone-700/80 transition-colors shadow-2xs cursor-pointer flex items-center justify-center",title:"Compartir por WhatsApp",children:l.jsx(_l,{className:"icon-share-neutral w-3.5 h-3.5 sm:w-4 sm:h-4 text-stone-900 dark:text-white"})}),Ae==="1x1"&&l.jsx("span",{className:"px-2 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-semibold text-white rounded-lg sm:rounded-xl shadow-2xs",style:{backgroundColor:so},children:"Detalles"})]})]})]})]},u.id)})})]}),l.jsx("footer",{className:"catalog-footer w-full shrink-0 mt-auto border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 pt-6 pb-12 sm:pb-8 px-4 text-center text-xs font-medium text-stone-700 dark:text-stone-300",children:l.jsx("div",{className:"max-w-7xl mx-auto px-2 leading-relaxed break-words whitespace-normal",children:l.jsx("p",{className:"leading-relaxed break-words whitespace-normal",children:(ve==null?void 0:ve.footerText)||`© ${new Date().getFullYear()} ${e.name}. Catálogo Digital.`})})}),s&&(()=>{const u=D[s.id]??s.views??1,w=Xr>0&&u===Xr,_=f.includes(s.id);return s.images[b]||s.images[0],l.jsx("div",{id:"product-detail-modal-overlay",style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fadeIn",onClick:()=>c(null),children:l.jsxs("div",{id:"product-detail-modal-card",style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain bg-white dark:bg-stone-900 rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[92vh] border border-stone-200 dark:border-stone-800 animate-scaleUp text-stone-900 dark:text-stone-100",onClick:T=>T.stopPropagation(),children:[l.jsxs("div",{className:"flex items-center justify-between px-5 py-3 border-b border-stone-100 dark:border-stone-800",children:[l.jsx("button",{type:"button",id:"btn-close-product-detail",onClick:()=>c(null),className:"w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-white shadow-md transition-all cursor-pointer shrink-0 border border-stone-300 dark:border-stone-600 hover:border-stone-400",title:"Regresar / Cerrar","aria-label":"Regresar o cerrar modal",children:l.jsx(Ns,{className:"w-5 h-5 sm:w-6 sm:h-6"})}),l.jsx("span",{className:"text-xs font-bold text-stone-600 dark:text-stone-300 uppercase tracking-wider",children:"Detalles del producto"}),l.jsx("div",{className:"w-10"})]}),l.jsxs("div",{ref:p,style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain p-4 sm:p-6 overflow-y-auto space-y-5",children:[l.jsxs("div",{className:"space-y-3",children:[l.jsxs("div",{id:"modal-main-image-zoom-trigger",onClick:()=>{y(!0),S(1)},style:{position:"relative",width:"100%",aspectRatio:"16 / 10",minHeight:"220px"},className:"aspect-modal-img relative w-full aspect-16/10 bg-[#fafaf9] dark:bg-[#1c1917] rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 cursor-zoom-in group flex items-center justify-center select-none",title:"Hacer clic para ampliar imagen",children:[(s.images.length>0?s.images:[""]).map((T,q)=>{const Q=q===b;return l.jsx("img",{src:T,alt:s.name,className:"modal-product-slide-img w-full h-full object-contain bg-transparent group-hover:scale-103 pointer-events-none",style:{opacity:Q?1:0,visibility:Q?"visible":"hidden",zIndex:Q?2:1}},q)}),s.images.length>1&&l.jsxs(l.Fragment,{children:[l.jsx("button",{type:"button",onClick:T=>{T.stopPropagation(),m(q=>q===0?s.images.length-1:q-1)},className:"absolute left-2.5 top-1/2 -translate-y-1/2 p-2 bg-white/85 dark:bg-stone-900/85 backdrop-blur-sm rounded-full shadow-md text-stone-700 dark:text-stone-200 hover:bg-white dark:hover:bg-stone-900 transition-all cursor-pointer z-10","aria-label":"Imagen anterior",children:l.jsx(km,{className:"w-4 h-4 sm:w-5 sm:h-5"})}),l.jsx("button",{type:"button",onClick:T=>{T.stopPropagation(),m(q=>q===s.images.length-1?0:q+1)},className:"absolute right-2.5 top-1/2 -translate-y-1/2 p-2 bg-white/85 dark:bg-stone-900/85 backdrop-blur-sm rounded-full shadow-md text-stone-700 dark:text-stone-200 hover:bg-white dark:hover:bg-stone-900 transition-all cursor-pointer z-10","aria-label":"Imagen siguiente",children:l.jsx(jm,{className:"w-4 h-4 sm:w-5 sm:h-5"})})]})]}),s.images.length>1&&l.jsxs("div",{className:"space-y-1.5",children:[l.jsx("div",{children:l.jsx("span",{className:"text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider",children:"Productos Similares"})}),l.jsx("div",{className:"flex gap-2.5 overflow-x-auto pb-1.5 scrollbar-thin",children:s.images.map((T,q)=>{const Q=b===q;return l.jsx("button",{type:"button",onClick:()=>m(q),className:`w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 transition-all p-1 bg-stone-50 dark:bg-stone-800/80 cursor-pointer flex items-center justify-center ${Q?"border-2 border-amber-600 dark:border-amber-500 ring-2 ring-amber-600/30 dark:ring-amber-500/30 scale-102":"border border-stone-200 dark:border-stone-700 opacity-70 hover:opacity-100 hover:border-stone-400"}`,children:l.jsx("img",{src:T,alt:`Muestra ${q+1}`,className:"w-full h-full object-contain bg-transparent"})},q)})})]})]}),l.jsxs("div",{className:"space-y-4",children:[l.jsx("h2",{className:"text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-stone-50 leading-tight text-center",children:s.name}),l.jsxs("div",{className:"space-y-2",children:[s.category&&l.jsx("div",{children:l.jsx("span",{className:"inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider bg-[#634832] dark:bg-[#7d5c41] text-white shadow-sm border border-[#4d3625]/20",children:s.category})}),s.tags&&s.tags.length>0&&l.jsx("div",{className:"flex flex-wrap items-center gap-1.5",children:s.tags.map((T,q)=>l.jsxs("span",{className:"inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60",children:["#",T.replace(/^#/,"")]},q))})]}),l.jsxs("div",{className:"flex items-center gap-2 sm:gap-3 py-2 border-y border-stone-100 dark:border-stone-800",children:[l.jsxs("div",{className:"flex-none flex items-center justify-center gap-1 sm:gap-1.5 h-10 px-2.5 sm:px-3 rounded-xl text-xs font-bold border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800/80 text-stone-700 dark:text-stone-300 transition-colors whitespace-nowrap",children:[w?l.jsx(Cs,{className:"flame-icon-solid w-4 h-4 text-orange-500 fill-orange-500 shrink-0",style:{color:"#f97316",fill:"#f97316",stroke:"#f97316"}}):l.jsx(di,{className:"icon-eye-neutral w-4 h-4 text-stone-900 dark:text-white shrink-0"}),l.jsxs("span",{children:[u," ",u===1?"vista":"vistas"]})]}),l.jsxs("button",{type:"button",onClick:()=>lu(s.id),className:"flex-1 min-w-0 flex items-center justify-center gap-1 sm:gap-1.5 h-10 px-2 sm:px-3 rounded-xl text-xs font-semibold border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800/80 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 transition-all cursor-pointer",title:"Guardar producto en favoritos",children:[l.jsx(Xo,{className:`fav-icon-heart ${_?"fav-is-active scale-110":"fav-is-empty"} w-4 h-4 shrink-0 text-stone-900 dark:text-white transition-transform`,fill:_?"#ef4444":"none"}),l.jsx("span",{className:"truncate",children:_?"Guardado":"Guardar"})]}),l.jsxs("button",{type:"button",onClick:()=>hu(s),className:"flex-1 min-w-0 flex items-center justify-center gap-1 sm:gap-1.5 h-10 px-2 sm:px-3 rounded-xl text-xs font-semibold bg-stone-50 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 transition-all cursor-pointer whitespace-nowrap",title:"Compartir enlace del producto",children:[l.jsx(_l,{className:"icon-share-neutral w-4 h-4 text-stone-900 dark:text-white shrink-0"}),l.jsx("span",{className:"whitespace-nowrap",children:"Compartir"})]})]}),s.description&&l.jsx("p",{className:"text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed whitespace-pre-line",children:s.description}),(s.dimensions||s.material||s.moq&&s.moq>0)&&l.jsx("div",{className:"p-3 sm:p-3.5 bg-stone-50 dark:bg-stone-800/50 rounded-xl border border-stone-200/80 dark:border-stone-700/80 text-xs sm:text-sm text-stone-700 dark:text-stone-300",children:l.jsxs("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-1.5",children:[s.dimensions&&l.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[l.jsx("span",{className:"text-base select-none",children:"📐"}),l.jsx("span",{className:"text-stone-600 dark:text-stone-300 font-medium",children:"Medidas:"}),l.jsx("span",{className:"font-semibold text-stone-900 dark:text-stone-100",children:s.dimensions})]}),s.dimensions&&s.material&&l.jsx("span",{className:"text-stone-300 dark:text-stone-600 hidden sm:inline select-none",children:"|"}),s.material&&l.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[l.jsx("span",{className:"text-base select-none",children:"🪵"}),l.jsx("span",{className:"text-stone-600 dark:text-stone-300 font-medium",children:"Materiales:"}),l.jsx("span",{className:"font-semibold text-stone-900 dark:text-stone-100",children:s.material})]}),(s.dimensions||s.material)&&s.moq&&s.moq>0&&l.jsx("span",{className:"text-stone-300 dark:text-stone-600 hidden sm:inline select-none",children:"|"}),s.moq&&s.moq>0?l.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[l.jsx("span",{className:"text-base select-none",children:"📦"}),l.jsx("span",{className:"text-stone-600 dark:text-stone-300 font-medium",children:"Pedido Mínimo:"}),l.jsxs("span",{className:"font-semibold text-stone-900 dark:text-stone-100",children:[s.moq," unidades"]})]}):null]})}),l.jsx("div",{className:"p-4 rounded-2xl bg-amber-500/10 dark:bg-amber-400/10 border border-amber-500/20 dark:border-amber-400/20 flex items-center justify-between",children:l.jsxs("div",{children:[l.jsx("span",{className:"text-xs uppercase font-extrabold tracking-wider text-amber-800 dark:text-amber-400 block",children:"Precio FOB"}),l.jsxs("div",{className:"text-2xl sm:text-3xl font-black text-stone-900 dark:text-stone-50",children:["$",s.price," ",l.jsx("span",{className:"text-sm font-semibold text-stone-600 dark:text-stone-300",children:s.currency||"USD"})]})]})}),l.jsx("div",{children:l.jsxs("button",{type:"button",id:"btn-whatsapp-consult",onClick:()=>E2(s),className:"w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl text-base font-bold shadow-lg shadow-emerald-600/25 transition-all cursor-pointer",children:[l.jsx(mi,{className:"w-5 h-5 fill-white"}),l.jsx("span",{children:"Consultar por WhatsApp"})]})}),(()=>{const T=Array.isArray(s.affiliateLinks)?s.affiliateLinks.filter(q=>q&&typeof q.url=="string"&&/^https?:\/\/.+/i.test(q.url.trim())):[];return T.length===0?null:l.jsxs("div",{className:"p-4 sm:p-5 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200/80 dark:border-stone-700/80 space-y-3 text-center",children:[l.jsxs("div",{children:[l.jsx("h3",{className:"text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100 leading-snug text-center",children:"¿Te gusta este diseño?"}),l.jsx("p",{className:"text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-0.5 text-center",children:"Puedes conseguirlo aquí"})]}),l.jsx("div",{className:"space-y-2",children:T.map((q,Q)=>{const W=q.icon&&typeof q.icon=="string"?q.icon.trim():"";return l.jsxs("a",{href:q.url.trim(),target:"_blank",rel:"noopener noreferrer",className:"w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-100 border border-stone-200 dark:border-stone-700 rounded-xl text-xs sm:text-sm font-semibold shadow-2xs transition-all cursor-pointer",children:[W?l.jsx("img",{src:W,alt:"",className:"w-5 h-5 object-contain shrink-0"}):null,l.jsx("span",{children:"Ver diseño disponible"})]},Q)})}),l.jsx("p",{className:"text-[11px] text-stone-400 dark:text-stone-400 leading-snug text-center pt-0.5",children:"Enlaces de afiliado"})]})})(),su.length>0&&l.jsxs("div",{className:"pt-4 border-t border-stone-200 dark:border-stone-800",children:[l.jsx("h3",{className:"text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-3",children:"Productos relacionados"}),l.jsx("div",{className:"grid grid-cols-3 gap-2.5 sm:gap-3",children:su.map(T=>l.jsxs("div",{onClick:()=>iu(T),className:"group/rel flex flex-col bg-stone-50 dark:bg-stone-800/50 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl p-2 border border-stone-200/80 dark:border-stone-700/80 transition-all cursor-pointer hover:shadow-sm",children:[l.jsx("div",{className:"w-full aspect-square bg-transparent rounded-lg overflow-hidden mb-1.5 flex items-center justify-center p-1",children:l.jsx("img",{src:T.images[0],alt:T.name,className:"w-full h-full object-contain group-hover/rel:scale-105 transition-transform"})}),l.jsx("p",{className:"text-xs font-semibold text-stone-800 dark:text-stone-200 line-clamp-1 mb-0.5",children:T.name}),l.jsxs("p",{className:"text-[11px] font-bold text-amber-700 dark:text-amber-400",children:["$",T.price," ",l.jsx("span",{className:"text-[9px] font-medium text-stone-600 dark:text-stone-300",children:T.currency||"USD"})]})]},T.id))})]})]})]})]})})})(),h&&s&&(()=>{const u=s.images[b]||s.images[0];return l.jsxs("div",{id:"image-zoom-modal-overlay",className:"modal-overscroll-contain overscroll-contain fixed inset-0 z-[100] bg-stone-100/98 dark:bg-stone-950/98 text-stone-900 dark:text-stone-100 backdrop-blur-md flex flex-col justify-between p-3 sm:p-5 animate-fadeIn",style:{zIndex:100,overscrollBehavior:"contain"},onClick:()=>y(!1),children:[l.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-stone-200 dark:border-white/10",onClick:w=>w.stopPropagation(),children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("button",{type:"button",id:"btn-close-zoom",onClick:()=>y(!1),className:"w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-white shadow-md transition-all cursor-pointer shrink-0 border border-stone-300 dark:border-stone-600 hover:border-stone-400",title:"Cerrar zoom","aria-label":"Cerrar zoom",children:l.jsx(Ns,{className:"w-5 h-5 sm:w-6 sm:h-6"})}),l.jsx("span",{className:"text-xs text-stone-600 dark:text-stone-300 font-medium hidden sm:inline truncate max-w-xs ml-1",children:s.name})]}),l.jsxs("div",{className:"flex items-center gap-1.5 sm:gap-2",children:[l.jsx("button",{type:"button",onClick:()=>S(w=>Math.max(1,+(w-.5).toFixed(1))),disabled:k<=1,className:"p-1.5 sm:px-2.5 sm:py-1 bg-stone-200/80 hover:bg-stone-300 dark:bg-white/10 dark:hover:bg-white/20 disabled:opacity-40 text-stone-800 dark:text-white rounded-lg text-xs font-bold transition-colors cursor-pointer",title:"Reducir zoom",children:l.jsx(oy,{className:"w-4 h-4"})}),l.jsxs("span",{className:"text-xs font-mono font-semibold px-1 min-w-12 text-center text-stone-800 dark:text-white",children:[Math.round(k*100),"%"]}),l.jsx("button",{type:"button",onClick:()=>S(w=>Math.min(3,+(w+.5).toFixed(1))),disabled:k>=3,className:"p-1.5 sm:px-2.5 sm:py-1 bg-stone-200/80 hover:bg-stone-300 dark:bg-white/10 dark:hover:bg-white/20 disabled:opacity-40 text-stone-800 dark:text-white rounded-lg text-xs font-bold transition-colors cursor-pointer",title:"Aumentar zoom",children:l.jsx(ay,{className:"w-4 h-4"})}),k>1&&l.jsx("button",{type:"button",onClick:()=>S(1),className:"text-[11px] px-2 py-1 bg-stone-200/80 hover:bg-stone-300 dark:bg-white/10 dark:hover:bg-white/20 text-stone-700 dark:text-stone-300 rounded-lg transition-colors cursor-pointer",children:"100%"})]})]}),l.jsxs("div",{style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain flex-1 overflow-auto flex items-center justify-center p-2 sm:p-4 cursor-pointer relative",onClick:w=>{w.stopPropagation(),S(_=>_>1?1:2)},children:[l.jsx("img",{src:u,alt:s.name,className:"max-w-full max-h-[75vh] object-contain transition-transform duration-200 select-none drop-shadow-2xl",style:{transform:`scale(${k})`}}),s.images.length>1&&l.jsxs(l.Fragment,{children:[l.jsx("button",{type:"button",onClick:w=>{w.stopPropagation(),m(_=>_===0?s.images.length-1:_-1)},className:"absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-black/60 hover:bg-black/90 text-white rounded-full transition-all cursor-pointer backdrop-blur-md","aria-label":"Anterior imagen",children:l.jsx(km,{className:"w-5 h-5 sm:w-6 sm:h-6"})}),l.jsx("button",{type:"button",onClick:w=>{w.stopPropagation(),m(_=>_===s.images.length-1?0:_+1)},className:"absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-black/60 hover:bg-black/90 text-white rounded-full transition-all cursor-pointer backdrop-blur-md","aria-label":"Siguiente imagen",children:l.jsx(jm,{className:"w-5 h-5 sm:w-6 sm:h-6"})})]})]}),s.images.length>1&&l.jsx("div",{className:"pt-2 border-t border-white/10 flex items-center justify-center gap-2 overflow-x-auto pb-1",onClick:w=>w.stopPropagation(),children:s.images.map((w,_)=>l.jsx("button",{type:"button",onClick:()=>m(_),className:`w-12 h-12 rounded-lg overflow-hidden shrink-0 transition-all p-1 bg-white/5 cursor-pointer ${b===_?"border-2 border-amber-500 ring-2 ring-amber-500/40 scale-105":"border border-white/20 opacity-60 hover:opacity-100"}`,children:l.jsx("img",{src:w,alt:"",className:"w-full h-full object-contain bg-transparent"})},_))})]})})(),B&&l.jsx("div",{id:"drawer-overlay",style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs animate-fadeIn",onClick:()=>A(!1),children:l.jsxs("div",{id:"drawer-panel",style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain w-80 max-w-full bg-white dark:bg-stone-900 h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto animate-slideInRight",onClick:u=>u.stopPropagation(),children:[l.jsxs("div",{children:[l.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-stone-100 dark:border-stone-800 mb-4",children:[l.jsxs("div",{className:"flex items-center gap-2.5",children:[za?l.jsx("img",{src:za,alt:"",className:"w-8 h-8 rounded-lg object-contain border border-stone-200"}):null,l.jsx("h3",{className:"font-bold text-stone-900 dark:text-stone-100 text-base truncate",children:e.name})]}),l.jsx("button",{type:"button",onClick:()=>A(!1),className:"p-1 text-stone-500 hover:text-stone-800 dark:text-stone-300 dark:hover:text-white rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer",children:l.jsx(xt,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"space-y-1.5",children:[(e.menuOptions||[]).filter(u=>u.visible).map(u=>{const w=u.color&&u.color!=="neutral"?{color:u.color}:void 0;return l.jsxs("button",{type:"button",onClick:()=>{var _,T,q;if(A(!1),u.id==="all_products")Y(!1),i(""),n("TODOS"),C(!1);else if(u.id==="favorites")Y(!0),C(!0);else if(u.id==="share")S2();else if(u.id==="whatsapp"){const Q=(_=e.contact)!=null&&_.phone?e.contact.phone.replace(/[^0-9]/g,""):"",W=u.content!==void 0&&u.content!==""?u.content:((T=e.messages)==null?void 0:T.contactWhatsapp)||"Hola, me interesa ver más detalles de tu catálogo.",P=qi(),_e=W.split("{nombre_catalogo}").join(e.name||"").split("{empresa}").join(((q=e.contact)==null?void 0:q.company)||e.name||"").split("{url}").join(P).trim();Vo(Q?`https://wa.me/${Q}?text=${encodeURIComponent(_e)}`:`https://wa.me/?text=${encodeURIComponent(_e)}`)}else u.id==="company"?(Y(!0),te("company")):u.id==="about"?(Y(!0),te("about")):u.id==="how_it_works"&&(Y(!0),te("how_it_works"))},className:"w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-stone-700 hover:text-stone-950 hover:bg-stone-50 rounded-xl transition-colors text-left cursor-pointer",children:[(u.id==="favorites"||u.iconName==="Heart")&&l.jsx(Xo,{className:"fav-icon-heart fav-is-active w-4 h-4 text-stone-900 dark:text-white shrink-0",fill:"#ef4444"}),u.id!=="favorites"&&u.iconName==="Share2"&&l.jsx(_l,{className:"icon-share-neutral w-4 h-4 text-stone-900 dark:text-white shrink-0"}),u.id!=="favorites"&&u.iconName==="ShoppingBag"&&l.jsx(o2,{className:"w-4 h-4 text-stone-900 dark:text-white shrink-0",style:w}),u.id!=="favorites"&&u.iconName==="Package"&&l.jsx(Wd,{className:"w-4 h-4 text-stone-900 dark:text-white shrink-0",style:w}),u.id!=="favorites"&&u.iconName==="LayoutGrid"&&l.jsx(Sm,{className:"w-4 h-4 text-stone-900 dark:text-white shrink-0",style:w}),u.id!=="favorites"&&u.iconName==="Tag"&&l.jsx(eu,{className:"w-4 h-4 text-stone-900 dark:text-white shrink-0",style:w}),u.id!=="favorites"&&u.iconName==="Phone"&&l.jsx(mi,{className:"w-4 h-4 text-emerald-500 shrink-0",style:w}),u.id!=="favorites"&&u.iconName==="MessageCircle"&&l.jsx(Lg,{className:"w-4 h-4 text-emerald-500 shrink-0",style:w}),u.id!=="favorites"&&u.iconName==="Building"&&l.jsx(Jd,{className:"w-4 h-4 text-amber-500 shrink-0",style:w}),u.id!=="favorites"&&u.iconName==="Info"&&l.jsx(qc,{className:"w-4 h-4 text-indigo-500 shrink-0",style:w}),u.id!=="favorites"&&u.iconName==="HelpCircle"&&l.jsx(Lc,{className:"w-4 h-4 text-violet-500 shrink-0",style:w}),u.id!=="favorites"&&u.iconName==="Sparkles"&&l.jsx(Hi,{className:"w-4 h-4 text-amber-500 shrink-0",style:w}),u.id!=="favorites"&&u.iconName==="Star"&&l.jsx(s2,{className:"w-4 h-4 text-amber-500 shrink-0",style:w}),u.id!=="favorites"&&u.iconName==="Globe"&&l.jsx(Kd,{className:"w-4 h-4 text-sky-500 shrink-0",style:w}),u.id!=="favorites"&&u.iconName==="Mail"&&l.jsx(Pd,{className:"w-4 h-4 text-indigo-500 shrink-0",style:w}),u.id!=="favorites"&&u.iconName==="MapPin"&&l.jsx($d,{className:"w-4 h-4 text-rose-500 shrink-0",style:w}),l.jsx("span",{children:u.label})]},u.id)}),a&&l.jsxs("button",{type:"button",onClick:()=>{A(!1),a()},className:"w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 rounded-xl transition-colors text-left border-t border-stone-100 mt-2 pt-3 cursor-pointer",children:[l.jsx(hr,{className:"w-4 h-4 text-stone-600"}),l.jsx("span",{children:"Panel de Administración"})]}),l.jsxs("button",{type:"button",onClick:()=>{A(!1),H(!0)},className:"w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-colors text-left cursor-pointer",children:[l.jsx(_g,{className:"w-4 h-4"}),l.jsx("span",{children:"Salir del Catálogo"})]})]})]}),l.jsx("div",{className:"drawer-footer-company pt-4 border-t border-stone-200 dark:border-stone-800 text-xs font-semibold text-stone-700 dark:text-stone-300 text-center",children:((xu=e.contact)==null?void 0:xu.company)||e.name})]})}),V&&l.jsx("div",{id:"standalone-info-modal",style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn",onClick:()=>{te(null),Y(!1)},children:l.jsx("div",{style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain bg-white rounded-2xl shadow-2xl max-w-lg w-full p-5 sm:p-6 border border-stone-100 max-h-[90vh] flex flex-col",onClick:u=>u.stopPropagation(),children:V==="how_it_works"?l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"flex items-center justify-between pb-3.5 border-b border-stone-100 shrink-0",children:[l.jsxs("div",{className:"flex items-center gap-3",children:[l.jsx("div",{className:"w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-200/50",children:l.jsx(Lc,{className:"w-5 h-5 text-amber-500"})}),l.jsxs("div",{children:[l.jsx("h3",{className:"font-bold text-stone-900 dark:text-stone-100 text-base sm:text-lg leading-tight",children:((yu=(e.menuOptions||[]).find(u=>u.id==="how_it_works"))==null?void 0:yu.label)||"¿Cómo funciona?"}),l.jsx("p",{className:"text-xs text-stone-600 dark:text-stone-300 font-medium mt-0.5",children:((wu=(e.menuOptions||[]).find(u=>u.id==="how_it_works"))==null?void 0:wu.content)||"¿Cómo usar este catálogo?"})]})]}),l.jsx("button",{type:"button",onClick:()=>{te(null),Y(!1)},className:"p-1.5 text-stone-400 hover:text-stone-600 rounded-xl hover:bg-stone-100 transition-colors cursor-pointer","aria-label":"Cerrar",children:l.jsx(xt,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"overflow-y-auto pt-3.5 pb-1 space-y-2.5 flex-1 pr-1",children:[l.jsx("p",{className:"text-xs text-stone-600 leading-relaxed mb-3",children:"Sigue estos sencillos pasos para sacarle el máximo provecho a nuestra plataforma de exhibición digital:"}),(((ku=(e.menuOptions||[]).find(u=>u.id==="how_it_works"))==null?void 0:ku.steps)||[{title:"Explora sin compromiso",desc:"Este es un catálogo 100% de exhibición."},{title:"Contacta si te gusta",desc:"¿Viste algo que te encantó? Puedes contactarnos y pedir más detalles."},{title:"Encuentra lo que buscas",desc:"Usa el buscador por nombre, categoría o material para ir directo al grano."},{title:"Guarda tus favoritos",desc:"Haz clic en el corazón ❤️ para marcar tus piezas preferidas y encontrarlas fácilmente después."},{title:"Comparte con quien quieras",desc:"¿Tienes un amigo al que le encantaría esto? Compártelo directamente por WhatsApp con un solo toque."}]).map((u,w)=>l.jsxs("div",{className:"flex items-start gap-3 p-3 bg-stone-50/80 rounded-xl border border-stone-200/60",children:[l.jsx("span",{className:"w-6 h-6 rounded-full bg-stone-900 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-2xs",children:w+1}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("h4",{className:"font-bold text-stone-900 text-xs sm:text-sm",children:u.title}),l.jsx("p",{className:"text-[11px] sm:text-xs text-stone-600 mt-0.5 leading-relaxed",children:u.desc})]})]},w))]})]}):l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-stone-100 mb-4 shrink-0",children:[l.jsxs("h3",{className:"font-bold text-stone-900 text-base",children:[V==="company"&&(((ju=(e.menuOptions||[]).find(u=>u.id==="company"))==null?void 0:ju.label)||"Información de la Empresa"),V==="about"&&(((Nu=(e.menuOptions||[]).find(u=>u.id==="about"))==null?void 0:Nu.label)||"Información del Catálogo")]}),l.jsx("button",{type:"button",onClick:()=>{te(null),Y(!1)},className:"p-1 text-stone-400 hover:text-stone-600 rounded-lg cursor-pointer","aria-label":"Cerrar",children:l.jsx(xt,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"overflow-y-auto flex-1",children:[V==="company"&&l.jsxs("div",{className:"space-y-3 text-xs text-stone-600",children:[((Cu=e.contact)==null?void 0:Cu.company)&&l.jsxs("p",{children:[l.jsx("strong",{className:"text-stone-800",children:"Empresa:"})," ",e.contact.company]}),((Su=e.contact)==null?void 0:Su.name)&&l.jsxs("p",{children:[l.jsx("strong",{className:"text-stone-800",children:"Contacto:"})," ",e.contact.name]}),((Eu=e.contact)==null?void 0:Eu.phone)&&l.jsxs("p",{children:[l.jsx("strong",{className:"text-stone-800",children:"Teléfono:"})," ",e.contact.phone]}),((Au=e.contact)==null?void 0:Au.email)&&l.jsxs("p",{children:[l.jsx("strong",{className:"text-stone-800",children:"Correo:"})," ",e.contact.email]}),((zu=e.contact)==null?void 0:zu.address)&&l.jsxs("p",{children:[l.jsx("strong",{className:"text-stone-800",children:"Ubicación:"})," ",e.contact.address]}),((Du=e.contact)==null?void 0:Du.website)&&l.jsxs("p",{children:[l.jsx("strong",{className:"text-stone-800",children:"Web:"})," ",e.contact.website]}),((Mu=(e.menuOptions||[]).find(u=>u.id==="company"))==null?void 0:Mu.content)&&l.jsx("p",{className:"pt-2 border-t border-stone-100 whitespace-pre-line",children:(Tu=(e.menuOptions||[]).find(u=>u.id==="company"))==null?void 0:Tu.content})]}),V==="about"&&l.jsx("div",{className:"text-xs text-stone-600 leading-relaxed whitespace-pre-line",children:e.description||((Ou=(e.menuOptions||[]).find(u=>u.id==="about"))==null?void 0:Ou.content)||"Catálogo de exhibición de productos de alta calidad."})]})]})})}),d&&l.jsx("div",{id:"promo-detail-modal",style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn",onClick:()=>g(null),children:l.jsxs("div",{style:{overscrollBehavior:"contain"},className:"modal-overscroll-contain overscroll-contain bg-white rounded-2xl shadow-2xl max-w-lg w-full p-5 sm:p-6 border border-stone-100 max-h-[90vh] flex flex-col animate-fadeIn",onClick:u=>u.stopPropagation(),children:[l.jsxs("div",{className:"flex items-start justify-between gap-3 pb-3 border-b border-stone-100 shrink-0",children:[l.jsx("div",{className:"flex items-center gap-2 flex-wrap",children:d.badge?l.jsx("span",{className:"px-2.5 py-1 bg-amber-100 text-amber-900 rounded-md text-xs font-bold uppercase tracking-wider",children:d.badge}):l.jsx("span",{className:"px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200/60 rounded-md text-xs font-bold uppercase tracking-wider",children:"Promoción Especial"})}),l.jsx("button",{type:"button",onClick:()=>g(null),className:"p-1.5 text-stone-400 hover:text-stone-600 rounded-xl hover:bg-stone-100 transition-colors cursor-pointer","aria-label":"Cerrar",children:l.jsx(xt,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"overflow-y-auto py-4 flex-1 space-y-4 pr-1",children:[l.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-stone-900 leading-snug",children:d.title}),d.image&&l.jsx("div",{className:"w-full rounded-2xl overflow-hidden bg-stone-50 border border-stone-200/60 flex items-center justify-center max-h-72",children:l.jsx("img",{src:d.image,alt:d.title,className:"w-full max-h-72 object-contain"})}),d.content&&l.jsx("div",{className:"text-sm text-stone-700 leading-relaxed whitespace-pre-line",children:d.content})]}),l.jsx("div",{className:"pt-3 border-t border-stone-100 flex justify-end shrink-0",children:l.jsx("button",{type:"button",onClick:()=>g(null),className:"w-full sm:w-auto px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors shadow-2xs",children:"Cerrar"})})]})}),l.jsx(hy,{isOpen:M,onCancel:()=>H(!1),onConfirmExit:A2,primaryColor:so,fontFamily:Vn}),l.jsx("button",{type:"button",id:"btn-scroll-top",onClick:Ri,className:`fixed ${a?"bottom-16 right-4 sm:bottom-18 sm:right-5":"bottom-5 right-5 sm:bottom-6 sm:right-6"} z-40 w-10 h-10 sm:w-11 sm:h-11 bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-white rounded-full shadow-md border border-stone-300 dark:border-stone-600 hover:border-stone-400 backdrop-blur-sm transition-all duration-300 cursor-pointer flex items-center justify-center ${Zr?"opacity-100 translate-y-0 pointer-events-auto":"opacity-0 translate-y-4 pointer-events-none"}`,title:"Subir al inicio","aria-label":"Subir al inicio",children:l.jsx(og,{className:"w-5 h-5 text-stone-800 dark:text-white"})})]})}async function Tr(e,t=1e3,a=.8){return new Promise(o=>{const n=new FileReader;n.onload=r=>{var d;const i=(d=r.target)==null?void 0:d.result;if(!i){o("");return}if(e.type==="image/svg+xml"||e.name.toLowerCase().endsWith(".svg")||i.startsWith("data:image/svg+xml")){o(i);return}const c=new Image;c.onload=()=>{try{let g=c.width,b=c.height;(g>t||b>t)&&(g>b?(b=Math.round(b*t/g),g=t):(g=Math.round(g*t/b),b=t));const m=document.createElement("canvas");m.width=g,m.height=b;const h=m.getContext("2d");if(h)if(h.imageSmoothingEnabled=!0,h.imageSmoothingQuality="high",e.type==="image/png"||e.name.toLowerCase().endsWith(".png")){h.clearRect(0,0,g,b),h.drawImage(c,0,0,g,b);const k=m.toDataURL("image/png");if(k&&k.startsWith("data:image/")){o(k);return}}else{h.drawImage(c,0,0,g,b);const k=m.toDataURL("image/jpeg",a);if(k&&k.startsWith("data:image/")){o(k);return}}o(i)}catch{o(i)}},c.onerror=()=>o(i),c.src=i},n.onerror=()=>o(""),n.readAsDataURL(e)})}function wt(e,t=40){if(!e||typeof window>"u")return;const a=()=>{if(!e)return;const o=document.querySelector("header.sticky"),r=(o?o.getBoundingClientRect().height:60)+12;e.style.scrollMarginTop=`${r}px`;const i=e.getBoundingClientRect(),s=window.scrollY||window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0,c=Math.max(0,s+i.top-r);window.scrollTo({top:c,behavior:"smooth"})};requestAnimationFrame(()=>{setTimeout(a,t),setTimeout(a,t+110)})}function by({isOpen:e,title:t,message:a,confirmText:o="Aceptar",cancelText:n="Cancelar",isDestructive:r=!1,onConfirm:i,onCancel:s}){return e?l.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn",children:l.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-stone-100 transform transition-all animate-scaleUp",children:[l.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[l.jsx("div",{className:`p-3 rounded-xl ${r?"bg-red-50 text-red-600":"bg-amber-50 text-amber-600"}`,children:r?l.jsx(W1,{className:"w-6 h-6"}):l.jsx(J1,{className:"w-6 h-6"})}),l.jsx("h3",{className:"text-lg font-bold text-stone-900 leading-tight",children:t})]}),l.jsx("p",{className:"text-stone-600 text-sm mb-6 whitespace-pre-line leading-relaxed",children:a}),l.jsxs("div",{className:"flex justify-end gap-3",children:[l.jsx("button",{type:"button",onClick:s,className:"px-4 py-2 text-sm font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-xl transition-colors cursor-pointer",children:n}),l.jsx("button",{type:"button",onClick:i,className:`px-4 py-2 text-sm font-medium text-white rounded-xl shadow-sm transition-colors cursor-pointer ${r?"bg-red-600 hover:bg-red-700":"bg-stone-900 hover:bg-stone-800"}`,children:o})]})]})}):null}function vy({products:e,setProducts:t,categories:a,tags:o,primaryColor:n="#8c6d58",isOpen:r,onToggle:i}){const[s,c]=j.useState(!0),d=r!==void 0?!r:s,g=j.useRef(null),[b,m]=j.useState(""),[h,y]=j.useState("TODOS"),[k,S]=j.useState(!1),[p,f]=j.useState(null),[v,x]=j.useState(null),[C,B]=j.useState(""),[A,U]=j.useState(""),[Y,V]=j.useState(""),[te,D]=j.useState("USD"),[F,M]=j.useState(a[1]||"General"),[H,N]=j.useState(""),[L,O]=j.useState(""),[G,J]=j.useState(""),[R,Z]=j.useState(""),[mt,Ae]=j.useState([]),[Aa,Ft]=j.useState([]),[ft,ua]=j.useState([]),[Zr,Lo]=j.useState(!1),[At,zt]=j.useState(null);j.useEffect(()=>{d?S(!1):wt(g.current,30)},[d]),j.useEffect(()=>{k&&!d&&wt(g.current,30)},[k,v,d]);const Qr=()=>{i?i():c(!s)},lo=e.filter(z=>{const le=z.name.toLowerCase().includes(b.toLowerCase())||z.sku&&z.sku.toLowerCase().includes(b.toLowerCase())||z.material&&z.material.toLowerCase().includes(b.toLowerCase()),se=h==="TODOS"||z.category===h;return le&&se}),io=()=>{x(null),B(""),U(""),V(""),D("USD"),M(a[1]||"General"),N(""),O(""),J(""),Z(""),Ae([]),Ft([]),ua([]),Lo(!1),zt(null),S(!1)},ot=z=>{x(z.id),B(z.name),U(z.sku),V(z.price),D(z.currency||"USD"),M(z.category),N(z.description),O(z.dimensions||""),J(z.material||""),Z(z.moq||""),Ae(z.images||[]),Ft(z.tags||[]);const le=Array.isArray(z.affiliateLinks)?z.affiliateLinks.map(se=>({url:se.url||"",icon:se.icon||""})):[];ua(le),Lo(!1),zt(null),S(!0),wt(g.current,40)},pt=()=>{io(),S(!0),wt(g.current,40)},Ri=async z=>{const le=z.target.files;if(!le)return;const se=[];for(let xe=0;xe<le.length;xe++){const re=await Tr(le[xe],800,.82);re&&se.push(re)}Ae(xe=>[...xe,...se]),z.target.value=""},Ui=z=>{Ae(le=>le.filter((se,xe)=>xe!==z))},Li=()=>{ua(z=>[...z,{url:"",icon:""}]),zt(null)},ve=z=>{ua(le=>le.filter((se,xe)=>xe!==z)),zt(null)},so=(z,le,se)=>{ua(xe=>xe.map((re,qt)=>qt===z?{...re,[le]:se}:re)),At&&zt(null)},Vn=async(z,le)=>{var re;const se=(re=le.target.files)==null?void 0:re[0];if(!se)return;const xe=await Tr(se,200,.9);xe&&so(z,"icon",xe),le.target.value=""},Fr=z=>{var xe;if(z.preventDefault(),!C.trim())return;for(let re=0;re<ft.length;re++){const qt=(ft[re].url||"").trim();if(!qt||!/^https?:\/\/.+/i.test(qt)){Lo(!0),zt(`El enlace #${re+1} debe tener una URL válida que comience con http:// o https://`);return}}const le=ft.map(re=>({url:re.url.trim(),...re.icon&&re.icon.trim()?{icon:re.icon.trim()}:{}})).filter(re=>re.url.length>0),se={id:v||`prod-${Date.now()}`,name:C.trim(),sku:A.trim()||`SKU-${Date.now().toString().slice(-4)}`,price:typeof Y=="number"?Y:0,currency:te,category:F,description:H.trim(),dimensions:L.trim()||void 0,material:G.trim()||void 0,moq:typeof R=="number"?R:void 0,images:mt.length>0?mt:['data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23f5f5f4"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="20" fill="%23a8a29e">Sin Imagen</text></svg>'],tags:Aa,affiliateLinks:le.length>0?le:void 0,createdAt:v&&((xe=e.find(re=>re.id===v))==null?void 0:xe.createdAt)||Date.now()};t(v?re=>re.map(qt=>qt.id===v?se:qt):re=>[se,...re]),io()},za=()=>{p&&(t(z=>z.filter(le=>le.id!==p)),f(null))};return l.jsxs("div",{ref:g,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:Qr,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-amber-50 border border-amber-200/60 rounded-xl text-amber-700 group-hover:bg-amber-100 transition-colors shrink-0",children:l.jsx(Wd,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Productos"}),l.jsx("span",{className:"px-2 py-0.5 bg-amber-50 border border-amber-200/60 text-amber-800 rounded-full text-xs font-semibold",children:e.length})]}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Gestión de catálogo, precios, fotos y medidas"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:d?l.jsx(ia,{className:"w-5 h-5"}):l.jsx(sa,{className:"w-5 h-5"})})]}),!d&&l.jsx("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-5 animate-fadeIn",children:k?l.jsxs("form",{onSubmit:Fr,className:"bg-stone-50 p-4 sm:p-5 rounded-2xl border border-stone-200/80 space-y-4 animate-fadeIn",children:[l.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-stone-200",children:[l.jsx("h4",{className:"font-bold text-stone-900 text-sm",children:v?"Editar Producto":"Crear Nuevo Producto"}),l.jsx("button",{type:"button",onClick:io,className:"p-1 text-stone-400 hover:text-stone-600 rounded-lg hover:bg-stone-200/60 cursor-pointer",children:l.jsx(xt,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[l.jsxs("div",{className:"sm:col-span-2",children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Nombre del Producto *"}),l.jsx("input",{type:"text",required:!0,value:C,onChange:z=>B(z.target.value),placeholder:"Ej. Silla Acapulco Clásica",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"SKU / Código"}),l.jsx("input",{type:"text",value:A,onChange:z=>U(z.target.value),placeholder:"PROD-01",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Precio"}),l.jsx("input",{type:"number",step:"0.01",value:Y,onChange:z=>V(z.target.value===""?"":parseFloat(z.target.value)),placeholder:"0.00",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Moneda"}),l.jsx("input",{type:"text",value:te,onChange:z=>D(z.target.value),placeholder:"USD",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Categoría"}),l.jsx("select",{value:F,onChange:z=>M(z.target.value),className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none",children:a.filter(z=>z!=="TODOS").map(z=>l.jsx("option",{value:z,children:z},z))})]})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Descripción"}),l.jsx("textarea",{rows:3,value:H,onChange:z=>N(z.target.value),placeholder:"Detalla el material, diseño, uso y características...",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Dimensiones"}),l.jsx("input",{type:"text",value:L,onChange:z=>O(z.target.value),placeholder:"Ej. 75 x 85 x 90 cm",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Material"}),l.jsx("input",{type:"text",value:G,onChange:z=>J(z.target.value),placeholder:"Ej. Madera de Roble",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Pedido Mínimo (MOQ)"}),l.jsx("input",{type:"number",value:R,onChange:z=>Z(z.target.value===""?"":parseInt(z.target.value,10)),placeholder:"Ej. 10",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Imágenes del Producto"}),l.jsxs("div",{className:"flex flex-wrap gap-2 mb-2",children:[mt.map((z,le)=>l.jsxs("div",{className:"relative group w-20 h-20 rounded-xl overflow-hidden border border-stone-200 bg-white",children:[l.jsx("img",{src:z,alt:"",className:"w-full h-full object-cover"}),l.jsx("button",{type:"button",onClick:()=>Ui(le),className:"absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer",children:l.jsx(va,{className:"w-4 h-4"})})]},le)),l.jsxs("label",{className:"w-20 h-20 rounded-xl border-2 border-dashed border-stone-300 hover:border-stone-400 flex flex-col items-center justify-center cursor-pointer bg-white text-stone-400 hover:text-stone-600 transition-colors",children:[l.jsx(Co,{className:"w-5 h-5"}),l.jsx("span",{className:"text-[10px] font-semibold mt-1",children:"Añadir"}),l.jsx("input",{type:"file",multiple:!0,accept:"image/*",onChange:Ri,className:"hidden"})]})]})]}),l.jsxs("div",{className:"bg-white rounded-xl border border-stone-200 overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:()=>Lo(z=>!z),className:"w-full flex items-center justify-between px-3.5 py-2.5 text-left hover:bg-stone-50 transition-colors cursor-pointer",children:[l.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[l.jsx(Hi,{className:"w-4 h-4 text-amber-600 shrink-0"}),l.jsx("span",{className:"text-xs font-semibold text-stone-800",children:"Enlaces de afiliados (opcional)"}),ft.length>0&&l.jsx("span",{className:"px-2 py-0.5 bg-amber-50 border border-amber-200/60 text-amber-800 rounded-full text-[11px] font-semibold",children:ft.length})]}),l.jsx("div",{className:"text-stone-400 shrink-0",children:Zr?l.jsx(sa,{className:"w-4 h-4"}):l.jsx(ia,{className:"w-4 h-4"})})]}),Zr&&l.jsxs("div",{className:"p-3.5 pt-3 border-t border-stone-100 space-y-3",children:[ft.length>0&&l.jsx("div",{className:"space-y-2.5",children:ft.map((z,le)=>{const se=(z.url||"").trim(),xe=se.length>0&&!/^https?:\/\/.+/i.test(se);return l.jsxs("div",{className:"p-3 bg-stone-50 rounded-xl border border-stone-200/80 space-y-2",children:[l.jsxs("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-end gap-2.5",children:[l.jsxs("div",{className:"shrink-0",children:[l.jsx("label",{className:"block text-[11px] font-semibold text-stone-700 mb-1",children:"Ícono (imagen)"}),l.jsxs("div",{className:"flex items-center gap-2",children:[z.icon?l.jsxs("div",{className:"relative w-9 h-9 rounded-xl border border-stone-200 bg-white flex items-center justify-center p-1 shrink-0",children:[l.jsx("img",{src:z.icon,alt:"Ícono",className:"w-full h-full object-contain"}),l.jsx("button",{type:"button",onClick:()=>so(le,"icon",""),className:"absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xs cursor-pointer",title:"Quitar ícono",children:l.jsx(xt,{className:"w-2.5 h-2.5"})})]}):null,l.jsxs("label",{className:"inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 rounded-xl text-xs font-semibold transition-colors cursor-pointer",children:[l.jsx(ui,{className:"w-3.5 h-3.5 text-stone-500"}),l.jsx("span",{children:z.icon?"Cambiar":"Subir ícono"}),l.jsx("input",{type:"file",accept:"image/jpeg,image/png,image/svg+xml,image/*",onChange:re=>Vn(le,re),className:"hidden"})]})]})]}),l.jsxs("div",{className:"flex-1 min-w-0",children:[l.jsx("label",{className:"block text-[11px] font-semibold text-stone-700 mb-1",children:"URL del enlace *"}),l.jsx("input",{type:"url",required:!0,value:z.url,onChange:re=>so(le,"url",re.target.value),placeholder:"https://ejemplo.com/diseno",className:`w-full min-w-0 text-xs px-3 py-2 bg-white text-stone-900 border ${xe?"border-red-500":"border-stone-200"} rounded-xl focus:outline-none`})]}),l.jsxs("button",{type:"button",onClick:()=>ve(le),className:"shrink-0 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 border border-red-200 rounded-xl transition-colors cursor-pointer",title:"Eliminar enlace",children:[l.jsx(va,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Eliminar"})]})]}),xe&&l.jsx("p",{className:"text-[11px] text-red-600 font-medium",children:"La URL debe comenzar con http:// o https://"})]},le)})}),At&&l.jsx("p",{className:"text-xs text-red-600 font-semibold",children:At}),l.jsx("div",{children:l.jsxs("button",{type:"button",onClick:Li,className:"inline-flex items-center gap-1.5 px-3.5 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer",children:[l.jsx(Co,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"+ Agregar enlace"})]})})]})]}),l.jsxs("div",{className:"flex flex-wrap justify-end gap-2 pt-3 border-t border-stone-200",children:[l.jsx("button",{type:"button",onClick:io,className:"px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-200/60 rounded-xl transition-colors cursor-pointer",children:"Cancelar"}),l.jsx("button",{type:"submit",className:"px-5 py-2 text-xs font-semibold text-white bg-stone-900 hover:bg-stone-800 rounded-xl shadow-sm transition-colors cursor-pointer",children:"Guardar Producto"})]})]}):l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5",children:[l.jsxs("div",{className:"relative flex-1 min-w-0",children:[l.jsx(Vc,{className:"w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2"}),l.jsx("input",{type:"text",value:b,onChange:z=>m(z.target.value),placeholder:"Buscar por nombre, SKU o material...",className:"w-full min-w-0 text-xs pl-9 pr-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("select",{value:h,onChange:z=>y(z.target.value),className:"flex-1 sm:flex-initial min-w-0 text-xs px-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none",children:a.map(z=>l.jsx("option",{value:z,children:z},z))}),l.jsxs("button",{type:"button",onClick:pt,className:"shrink-0 px-3.5 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-stone-800 transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer",children:[l.jsx(Co,{className:"w-4 h-4 shrink-0"}),l.jsx("span",{children:"Nuevo Producto"})]})]})]}),l.jsx("div",{className:"divide-y divide-stone-100",children:lo.map(z=>l.jsxs("div",{className:"py-3 flex items-center justify-between gap-2 sm:gap-3 hover:bg-stone-50/50 rounded-xl px-2 transition-colors",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"w-12 h-12 rounded-xl bg-stone-100 overflow-hidden border border-stone-200 shrink-0",children:l.jsx("img",{src:z.images[0],alt:z.name,className:"w-full h-full object-cover"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("h4",{className:"text-sm font-bold text-stone-900 leading-tight truncate",children:z.name}),l.jsxs("div",{className:"flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 text-xs text-stone-500",children:[l.jsxs("span",{className:"font-semibold text-stone-800",children:["$",z.price," ",z.currency]}),l.jsx("span",{children:"•"}),l.jsx("span",{className:"truncate",children:z.category}),z.sku&&l.jsxs("span",{className:"truncate",children:["• ",z.sku]})]})]})]}),l.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[l.jsx("button",{type:"button",onClick:()=>ot(z),className:"p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer",title:"Editar producto",children:l.jsx(Fg,{className:"w-4 h-4"})}),l.jsx("button",{type:"button",onClick:()=>f(z.id),className:"p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer",title:"Eliminar producto",children:l.jsx(va,{className:"w-4 h-4"})})]})]},z.id))})]})}),l.jsx(by,{isOpen:p!==null,title:"¿Eliminar este producto?",message:"Esta acción no se puede deshacer. El producto será eliminado del catálogo.",confirmText:"Eliminar",cancelText:"Cancelar",isDestructive:!0,onConfirm:za,onCancel:()=>f(null)})]})}function xy({design:e,setDesign:t,catalogName:a="",onUpdateCatalogName:o,isOpen:n,onToggle:r}){const[i,s]=j.useState(!0),c=n!==void 0?!n:i,d=j.useRef(null);j.useEffect(()=>{c||wt(d.current,30)},[c]);const g=()=>{r?r():s(!i)},b=(y,k)=>{t(S=>({...S,[y]:k}))},m=async y=>{var p;const k=(p=y.target.files)==null?void 0:p[0];if(!k)return;const S=await Tr(k,400,.85);S&&b("logoImage",S),y.target.value=""},h=async y=>{var p;const k=(p=y.target.files)==null?void 0:p[0];if(!k)return;const S=await Tr(k,1600,.85);S&&b("bannerImage",S),y.target.value=""};return l.jsxs("div",{ref:d,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:g,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-purple-50 border border-purple-100 rounded-xl text-purple-600 group-hover:bg-purple-100 transition-colors shrink-0",children:l.jsx(Y1,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Diseño y Cabecera"}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Título, subtítulo, logo, banner, colores, tipografía y diseño de cuadrícula"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:c?l.jsx(ia,{className:"w-5 h-5"}):l.jsx(sa,{className:"w-5 h-5"})})]}),!c&&l.jsxs("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-5 animate-fadeIn",children:[l.jsxs("div",{className:"bg-stone-50/80 p-4 rounded-xl border border-stone-200/60",children:[l.jsxs("label",{htmlFor:"admin-project-name-input",className:"block text-xs font-bold text-stone-800 mb-2 flex items-center gap-1.5",children:[l.jsx(lg,{className:"w-3.5 h-3.5 text-amber-600 shrink-0"}),l.jsx("span",{children:"Título del Catálogo (Nombre)"})]}),l.jsxs("div",{className:"relative flex items-center",children:[l.jsx("input",{type:"text",id:"admin-project-name-input",value:a,onChange:y=>o&&o(y.target.value),placeholder:"Agregar nombre del catálogo...",className:"w-full min-w-0 text-sm sm:text-base font-bold px-3.5 py-2 pr-9 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400 transition-colors"}),a&&l.jsx("button",{type:"button",onClick:()=>o&&o(""),className:"absolute right-2.5 p-1 text-stone-400 hover:text-stone-600 rounded-lg hover:bg-stone-200/60 transition-colors cursor-pointer",title:"Eliminar título del catálogo","aria-label":"Eliminar título del catálogo",children:l.jsx(xt,{className:"w-4 h-4"})})]})]}),l.jsxs("div",{className:"bg-stone-50/80 p-4 rounded-xl border border-stone-200/60",children:[l.jsxs("label",{htmlFor:"input-catalog-subtitle",className:"block text-xs font-bold text-stone-800 mb-2 flex items-center gap-1.5",children:[l.jsx($1,{className:"w-3.5 h-3.5 text-amber-600 shrink-0"}),l.jsx("span",{children:"Subtítulo del Catálogo"})]}),l.jsxs("div",{className:"relative flex items-center",children:[l.jsx("input",{type:"text",id:"input-catalog-subtitle",value:e.subtitle||"",onChange:y=>b("subtitle",y.target.value),placeholder:"Agregar subtítulo (ej. Diseño natural, regalos y corte láser)...",className:"w-full min-w-0 text-xs sm:text-sm font-medium px-3.5 py-2.5 pr-9 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400 transition-colors"}),e.subtitle&&l.jsx("button",{type:"button",onClick:()=>b("subtitle",""),className:"absolute right-2.5 p-1 text-stone-400 hover:text-stone-600 rounded-lg hover:bg-stone-200/60 transition-colors cursor-pointer",title:"Eliminar subtítulo del catálogo","aria-label":"Eliminar subtítulo del catálogo",children:l.jsx(xt,{className:"w-4 h-4"})})]})]}),l.jsxs("div",{className:"bg-stone-50/80 p-4 rounded-xl border border-stone-200/60",children:[l.jsxs("label",{className:"block text-xs font-bold text-stone-800 mb-2 flex items-center gap-1.5",children:[l.jsx(ui,{className:"w-3.5 h-3.5 text-stone-500 shrink-0"}),l.jsx("span",{children:"Logo o Ícono de la Cabecera"})]}),e.logoImage&&e.logoImage.trim()!==""?l.jsxs("div",{className:"flex flex-wrap items-center gap-3 bg-white p-3 rounded-xl border border-stone-200",children:[l.jsx("div",{className:"w-14 h-14 rounded-xl bg-stone-100 flex items-center justify-center overflow-hidden border border-stone-200 shrink-0",children:l.jsx("img",{src:e.logoImage,alt:"Logo actual",className:"w-full h-full object-contain"})}),l.jsxs("div",{className:"flex-1 min-w-0",children:[l.jsx("p",{className:"text-xs font-semibold text-stone-800 truncate",children:"Logo cargado"}),l.jsx("p",{className:"text-[11px] text-stone-400",children:"Visible en la cabecera junto al título"})]}),l.jsxs("button",{type:"button",id:"btn-remove-logo",onClick:()=>b("logoImage",""),className:"px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-1 border border-red-200 cursor-pointer shrink-0",children:[l.jsx(va,{className:"w-3.5 h-3.5 shrink-0"})," Quitar Logo"]})]}):l.jsxs("label",{className:"flex items-center justify-center gap-2 border-2 border-dashed border-stone-300 hover:border-stone-400 rounded-xl p-4 cursor-pointer bg-white transition-colors text-center",children:[l.jsx(fi,{className:"w-4 h-4 text-stone-500 shrink-0"}),l.jsx("span",{className:"text-xs font-semibold text-stone-700",children:"Subir Logo o Ícono (PNG, SVG, JPG)"}),l.jsx("input",{type:"file",id:"file-input-logo",accept:"image/*,.svg",onChange:m,className:"hidden"})]}),l.jsx("p",{className:"text-[11px] text-stone-500 mt-2 leading-normal",children:"💡 Si está vacío, no se mostrará ninguna imagen rota ni margen en blanco."})]}),l.jsxs("div",{className:"bg-stone-50/80 p-4 rounded-xl border border-stone-200/60",children:[l.jsxs("label",{className:"block text-xs font-bold text-stone-800 mb-2 flex items-center gap-1.5",children:[l.jsx(ui,{className:"w-3.5 h-3.5 text-stone-500 shrink-0"}),l.jsx("span",{children:"Banner de la Cabecera (Imagen o SVG)"})]}),e.bannerImage&&e.bannerImage.trim()!==""?l.jsxs("div",{className:"space-y-3 bg-white p-3 rounded-xl border border-stone-200",children:[l.jsx("div",{className:"w-full h-28 sm:h-36 rounded-xl bg-stone-100 flex items-center justify-center overflow-hidden border border-stone-200",children:l.jsx("img",{src:e.bannerImage,alt:"Banner actual",className:"w-full h-full object-cover"})}),l.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-1",children:[l.jsxs("div",{className:"min-w-0",children:[l.jsx("p",{className:"text-xs font-semibold text-stone-800",children:"Banner cargado"}),l.jsx("p",{className:"text-[11px] text-stone-400",children:"Visible en la parte superior del catálogo"})]}),l.jsxs("button",{type:"button",id:"btn-remove-banner",onClick:()=>b("bannerImage",""),className:"px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-1 border border-red-200 cursor-pointer shrink-0",children:[l.jsx(va,{className:"w-3.5 h-3.5 shrink-0"})," Quitar Banner"]})]})]}):l.jsxs("label",{className:"flex items-center justify-center gap-2 border-2 border-dashed border-stone-300 hover:border-stone-400 rounded-xl p-4 cursor-pointer bg-white transition-colors text-center",children:[l.jsx(fi,{className:"w-4 h-4 text-stone-500 shrink-0"}),l.jsx("span",{className:"text-xs font-semibold text-stone-700",children:"Subir Banner (PNG, SVG, JPG)"}),l.jsx("input",{type:"file",id:"file-input-banner",accept:"image/*,.svg",onChange:h,className:"hidden"})]}),l.jsx("p",{className:"text-[11px] text-stone-500 mt-2 leading-normal",children:"💡 Si está vacío, no se mostrará ninguna imagen rota ni margen residual en el catálogo o HTML exportado."})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:"Color Primario (Acento, botones y destacados)"}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("input",{type:"color",value:e.primaryColor,onChange:y=>b("primaryColor",y.target.value),className:"w-10 h-10 rounded-xl cursor-pointer border border-stone-200 shrink-0"}),l.jsx("input",{type:"text",value:e.primaryColor,onChange:y=>b("primaryColor",y.target.value),className:"flex-1 min-w-0 text-sm font-mono px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:"Color Secundario (Fondos o detalles)"}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("input",{type:"color",value:e.secondaryColor,onChange:y=>b("secondaryColor",y.target.value),className:"w-10 h-10 rounded-xl cursor-pointer border border-stone-200 shrink-0"}),l.jsx("input",{type:"text",value:e.secondaryColor,onChange:y=>b("secondaryColor",y.target.value),className:"flex-1 min-w-0 text-sm font-mono px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]})]})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx(ey,{className:"w-3.5 h-3.5 text-stone-400 shrink-0"})," Estilo Tipográfico"]}),l.jsxs("select",{value:e.fontFamily,onChange:y=>b("fontFamily",y.target.value),className:"w-full min-w-0 text-sm px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-400/20",children:[l.jsx("option",{value:"serif",children:"Playfair / Elegante (Serif)"}),l.jsx("option",{value:"sans",children:"Moderno / Limpio (Sans-serif)"}),l.jsx("option",{value:"mono",children:"Técnico / Detallado (Mono)"})]})]}),l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx(Z1,{className:"w-3.5 h-3.5 text-stone-400 shrink-0"})," Cuadrícula de Productos"]}),l.jsxs("select",{value:e.layoutGrid,onChange:y=>b("layoutGrid",y.target.value),className:"w-full min-w-0 text-sm px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-400/20",children:[l.jsx("option",{value:"2x2",children:"2 Columnas (Recomendado móviles y tablets)"}),l.jsx("option",{value:"1x1",children:"1 Columna (Tarjetas grandes destacadas)"}),l.jsx("option",{value:"3x3",children:"3 Columnas (Compacto escritorio)"})]})]})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Texto del Pie de Página (Footer)"}),l.jsx("input",{type:"text",value:e.footerText||"",onChange:y=>b("footerText",y.target.value),placeholder:"© 2026 Mi Empresa. Todos los derechos reservados.",className:"w-full min-w-0 text-sm px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-400/20"})]})]})]})}function yy({categories:e,setCategories:t,products:a=[],setProducts:o,isOpen:n,onToggle:r}){const[i,s]=j.useState(!0),c=n!==void 0?!n:i,d=j.useRef(null),[g,b]=j.useState(""),[m,h]=j.useState(null),[y,k]=j.useState("");j.useEffect(()=>{c||wt(d.current,30)},[c]);const S=()=>{r?r():s(!i)},p=C=>{C.preventDefault();const B=g.trim();!B||e.includes(B)||(t(A=>[...A,B]),b(""))},f=C=>{C!=="TODOS"&&t(B=>B.filter(A=>A!==C))},v=(C,B)=>{h(C),k(B)},x=C=>{const B=y.trim();if(!B)return;const A=e[C];t(U=>{const Y=[...U];return Y[C]=B,Y}),o&&a.length>0&&o(U=>U.map(Y=>Y.category===A?{...Y,category:B}:Y)),h(null)};return l.jsxs("div",{ref:d,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:S,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-600 group-hover:bg-emerald-100 transition-colors shrink-0",children:l.jsx(eu,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Categorías"}),l.jsx("span",{className:"px-2 py-0.5 bg-emerald-50 border border-emerald-200/60 text-emerald-700 rounded-full text-xs font-semibold",children:e.length})]}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Organización y filtros principales de productos"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:c?l.jsx(ia,{className:"w-5 h-5"}):l.jsx(sa,{className:"w-5 h-5"})})]}),!c&&l.jsxs("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-4 animate-fadeIn",children:[l.jsxs("form",{onSubmit:p,className:"flex flex-col sm:flex-row gap-2",children:[l.jsx("input",{type:"text",value:g,onChange:C=>b(C.target.value),placeholder:"Nombre de la nueva categoría...",className:"flex-1 min-w-0 w-full text-sm px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-400/20"}),l.jsxs("button",{type:"submit",className:"shrink-0 px-4 py-2 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-stone-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer",children:[l.jsx(Co,{className:"w-4 h-4 shrink-0"}),l.jsx("span",{children:"Agregar"})]})]}),l.jsx("div",{className:"flex flex-wrap gap-2",children:e.map((C,B)=>l.jsx("div",{className:"flex items-center gap-1.5 px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-800 max-w-full",children:m===B?l.jsxs("div",{className:"flex items-center gap-1 max-w-full",children:[l.jsx("input",{type:"text",value:y,onChange:A=>k(A.target.value),className:"min-w-0 w-28 sm:w-36 px-2 py-0.5 text-xs bg-white text-stone-900 border border-stone-300 rounded focus:outline-none",autoFocus:!0}),l.jsx("button",{type:"button",onClick:()=>x(B),className:"text-emerald-600 hover:text-emerald-700 p-0.5 cursor-pointer shrink-0",children:l.jsx(er,{className:"w-3.5 h-3.5"})}),l.jsx("button",{type:"button",onClick:()=>h(null),className:"text-stone-400 hover:text-stone-600 p-0.5 cursor-pointer shrink-0",children:l.jsx(xt,{className:"w-3.5 h-3.5"})})]}):l.jsxs(l.Fragment,{children:[l.jsx("span",{className:"font-medium truncate",children:C}),C!=="TODOS"&&l.jsxs("div",{className:"flex items-center gap-0.5 ml-1 border-l border-stone-200 pl-1 shrink-0",children:[l.jsx("button",{type:"button",onClick:()=>v(B,C),className:"text-stone-400 hover:text-stone-700 p-0.5 transition-colors cursor-pointer",title:"Editar",children:l.jsx(Fg,{className:"w-3 h-3"})}),l.jsx("button",{type:"button",onClick:()=>f(C),className:"text-stone-400 hover:text-red-600 p-0.5 transition-colors cursor-pointer",title:"Eliminar",children:l.jsx(va,{className:"w-3 h-3"})})]})]})},B))})]})]})}function wy({tags:e,setTags:t,isOpen:a,onToggle:o}){const[n,r]=j.useState(!0),i=a!==void 0?!a:n,s=j.useRef(null),[c,d]=j.useState("");j.useEffect(()=>{i||wt(s.current,30)},[i]);const g=()=>{o?o():r(!n)},b=h=>{h.preventDefault();const y=c.trim();!y||e.includes(y)||(t(k=>[...k,y]),d(""))},m=h=>{t(y=>y.filter(k=>k!==h))};return l.jsxs("div",{ref:s,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:g,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-teal-50 border border-teal-100 rounded-xl text-teal-600 group-hover:bg-teal-100 transition-colors shrink-0",children:l.jsx(L1,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Etiquetas"}),l.jsx("span",{className:"px-2 py-0.5 bg-teal-50 border border-teal-200/60 text-teal-700 rounded-full text-xs font-semibold",children:e.length})]}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Palabras clave y distintivos de productos"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:i?l.jsx(ia,{className:"w-5 h-5"}):l.jsx(sa,{className:"w-5 h-5"})})]}),!i&&l.jsxs("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-4 animate-fadeIn",children:[l.jsxs("form",{onSubmit:b,className:"flex flex-col sm:flex-row gap-2",children:[l.jsx("input",{type:"text",value:c,onChange:h=>d(h.target.value),placeholder:"Nueva etiqueta (ej. Sostenible, Regalo)...",className:"flex-1 min-w-0 w-full text-sm px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-400/20"}),l.jsxs("button",{type:"submit",className:"shrink-0 px-4 py-2 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-stone-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer",children:[l.jsx(Co,{className:"w-4 h-4 shrink-0"}),l.jsx("span",{children:"Agregar"})]})]}),l.jsx("div",{className:"flex flex-wrap gap-2",children:e.map((h,y)=>l.jsxs("div",{className:"flex items-center gap-1 px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-xs font-medium max-w-full",children:[l.jsxs("span",{className:"truncate",children:["#",h]}),l.jsx("button",{type:"button",onClick:()=>m(h),className:"text-stone-400 hover:text-red-500 ml-1 transition-colors cursor-pointer shrink-0",children:l.jsx(va,{className:"w-3 h-3"})})]},y))})]})]})}function ky({customBlocks:e,setCustomBlocks:t,isOpen:a,onToggle:o}){const[n,r]=j.useState(!0),i=a!==void 0?!a:n,s=j.useRef(null),[c,d]=j.useState(""),[g,b]=j.useState(""),[m,h]=j.useState(""),[y,k]=j.useState("");j.useEffect(()=>{i||wt(s.current,30)},[i]);const S=()=>{o?o():r(!n)},p=async x=>{var A;const C=(A=x.target.files)==null?void 0:A[0];if(!C)return;const B=await Tr(C,800,.8);B&&k(B),x.target.value=""},f=x=>{if(x.preventDefault(),!c.trim()&&!g.trim())return;const C={id:`block-${Date.now()}`,title:c.trim(),content:g.trim(),badge:m.trim()||void 0,image:y||void 0,createdAt:Date.now()};t(B=>[C,...B]),d(""),b(""),h(""),k("")},v=x=>{t(C=>C.filter(B=>B.id!==x))};return l.jsxs("div",{ref:s,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:S,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 group-hover:bg-rose-100 transition-colors shrink-0",children:l.jsx(Hi,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Promociones"}),l.jsx("span",{className:"px-2 py-0.5 bg-rose-50 border border-rose-200/60 text-rose-700 rounded-full text-xs font-semibold",children:e.length})]}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Banners destacados y ofertas especiales"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:i?l.jsx(ia,{className:"w-5 h-5"}):l.jsx(sa,{className:"w-5 h-5"})})]}),!i&&l.jsxs("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-5 animate-fadeIn",children:[l.jsxs("form",{onSubmit:f,className:"bg-stone-50 p-4 rounded-xl border border-stone-200/60 space-y-3",children:[l.jsx("h4",{className:"text-xs font-bold text-stone-800 uppercase tracking-wider",children:"Nuevo Bloque Destacado"}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[l.jsx("input",{type:"text",value:c,onChange:x=>d(x.target.value),placeholder:"Título del bloque o anuncio...",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"}),l.jsx("input",{type:"text",value:m,onChange:x=>h(x.target.value),placeholder:"Distintivo / Badge (ej. Promo, Nuevo)...",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"})]}),l.jsx("textarea",{rows:2,value:g,onChange:x=>b(x.target.value),placeholder:"Texto o descripción del aviso...",className:"w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"}),l.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[l.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[l.jsxs("label",{className:"flex items-center gap-1.5 px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs font-medium text-stone-700 cursor-pointer hover:bg-stone-100",children:[l.jsx(ui,{className:"w-4 h-4 text-stone-500 shrink-0"}),l.jsx("span",{children:y?"Cambiar Imagen":"Subir Imagen"}),l.jsx("input",{type:"file",accept:"image/*",onChange:p,className:"hidden"})]}),y&&l.jsx("button",{type:"button",onClick:()=>k(""),className:"text-xs text-red-600 hover:underline cursor-pointer",children:"Quitar imagen"})]}),l.jsxs("button",{type:"submit",className:"w-full sm:w-auto justify-center px-4 py-2 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-stone-800 transition-colors flex items-center gap-1.5 cursor-pointer shrink-0",children:[l.jsx(Co,{className:"w-4 h-4 shrink-0"}),l.jsx("span",{children:"Agregar Bloque"})]})]})]}),l.jsx("div",{className:"space-y-3",children:e.map(x=>l.jsxs("div",{className:"flex items-center justify-between gap-3 p-3.5 bg-white border border-stone-200 rounded-xl shadow-xs",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[x.image&&l.jsx("img",{src:x.image,alt:"",className:"w-12 h-12 rounded-lg object-cover border border-stone-200 shrink-0"}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[x.badge&&l.jsx("span",{className:"px-2 py-0.5 bg-amber-100 text-amber-800 rounded-md text-[10px] font-bold shrink-0",children:x.badge}),l.jsx("h4",{className:"text-sm font-bold text-stone-900 truncate",children:x.title})]}),x.content&&l.jsx("p",{className:"text-xs text-stone-500 line-clamp-1 mt-0.5",children:x.content})]})]}),l.jsx("button",{type:"button",onClick:()=>v(x.id),className:"text-stone-400 hover:text-red-600 p-1.5 transition-colors shrink-0 cursor-pointer",children:l.jsx(va,{className:"w-4 h-4"})})]},x.id))})]})]})}const jy=[{name:"Heart",label:"Corazón (Favoritos)"},{name:"Share2",label:"Compartir"},{name:"Phone",label:"Teléfono / WhatsApp"},{name:"MessageCircle",label:"Mensaje / Chat"},{name:"Building",label:"Empresa / Tienda"},{name:"Info",label:"Información"},{name:"HelpCircle",label:"Ayuda / ¿Cómo funciona?"},{name:"Star",label:"Estrella"},{name:"Sparkles",label:"Destellos"},{name:"ShoppingBag",label:"Bolsa de compra"},{name:"Package",label:"Producto / Caja"},{name:"Tag",label:"Etiqueta / Oferta"},{name:"Globe",label:"Web / Mundo"},{name:"Mail",label:"Correo"},{name:"MapPin",label:"Ubicación"},{name:"BookOpen",label:"Catálogo / Guía"},{name:"Award",label:"Calidad / Garantía"},{name:"Gift",label:"Regalo"}],Ny=[{value:"neutral",label:"Neutro (Negro/Blanco según modo)",previewBg:"#1c1917"},{value:"#ef4444",label:"Rojo",previewBg:"#ef4444"},{value:"#10b981",label:"Verde Esmeralda",previewBg:"#10b981"},{value:"#f59e0b",label:"Naranja / Ámbar",previewBg:"#f59e0b"},{value:"#6366f1",label:"Índigo",previewBg:"#6366f1"},{value:"#8b5cf6",label:"Violeta",previewBg:"#8b5cf6"},{value:"#3b82f6",label:"Azul",previewBg:"#3b82f6"},{value:"#ec4899",label:"Rosa",previewBg:"#ec4899"},{value:"#14b8a6",label:"Turquesa",previewBg:"#14b8a6"},{value:"#8c6d58",label:"Madera / Tierra",previewBg:"#8c6d58"}];function Cy(e,t,a=!1,o="w-4 h-4 shrink-0"){const n=!t||t==="neutral",r=n?void 0:t;if(e==="Heart")return l.jsx(Xo,{className:`fav-icon-heart ${a?"fav-is-active":"fav-is-empty"} ${o} ${n?"text-stone-900 dark:text-white":""}`,style:r?{color:r,stroke:r,fill:a?"#ef4444":"none"}:{fill:a?"#ef4444":"none"},fill:a?"#ef4444":"none"});if(e==="Share2")return l.jsx(_l,{className:`${n?"icon-share-neutral text-stone-900 dark:text-white":""} ${o}`,style:r?{color:r,stroke:r}:void 0});const i=r?{color:r,stroke:r}:void 0,s=n?"text-stone-900 dark:text-white":"";switch(e){case"Phone":return l.jsx(mi,{className:`${o} ${s||"text-emerald-500"}`,style:i});case"MessageCircle":return l.jsx(Lg,{className:`${o} ${s||"text-emerald-500"}`,style:i});case"Building":return l.jsx(Jd,{className:`${o} ${s||"text-amber-500"}`,style:i});case"Info":return l.jsx(qc,{className:`${o} ${s||"text-indigo-500"}`,style:i});case"HelpCircle":return l.jsx(Lc,{className:`${o} ${s||"text-violet-500"}`,style:i});case"Star":return l.jsx(s2,{className:`${o} ${s||"text-amber-500"}`,style:i});case"Sparkles":return l.jsx(Hi,{className:`${o} ${s||"text-amber-500"}`,style:i});case"ShoppingBag":return l.jsx(o2,{className:`${o} ${s||"text-rose-500"}`,style:i});case"Package":return l.jsx(Wd,{className:`${o} ${s||"text-amber-600"}`,style:i});case"Tag":return l.jsx(eu,{className:`${o} ${s||"text-emerald-600"}`,style:i});case"Globe":return l.jsx(Kd,{className:`${o} ${s||"text-blue-500"}`,style:i});case"Mail":return l.jsx(Pd,{className:`${o} ${s||"text-indigo-500"}`,style:i});case"MapPin":return l.jsx($d,{className:`${o} ${s||"text-red-500"}`,style:i});case"BookOpen":return l.jsx(lg,{className:`${o} ${s||"text-violet-500"}`,style:i});case"Award":return l.jsx(O1,{className:`${o} ${s||"text-amber-500"}`,style:i});case"Gift":return l.jsx(U1,{className:`${o} ${s||"text-pink-500"}`,style:i});default:return l.jsx(qc,{className:`${o} ${s||"text-stone-500"}`,style:i})}}function Sy({menuOptions:e,setMenuOptions:t,contact:a,setContact:o,catalogDescription:n,onUpdateCatalogDescription:r,shareCatalogMessage:i,onUpdateShareCatalogMessage:s,contactWhatsappMessage:c,onUpdateContactWhatsappMessage:d,isOpen:g,onToggle:b}){const[m,h]=j.useState(!0),y=g!==void 0?!g:m,k=j.useRef(null),[S,p]=j.useState(null);j.useEffect(()=>{y?p(null):wt(k.current,30)},[y]),j.useEffect(()=>{if(S&&!y){const D=document.getElementById(`admin-menu-opt-${S}`);wt(D||k.current,35)}},[S,y]);const f=()=>{b?b():h(!m)},v=D=>D.color?D.color:D.id==="favorites"||D.iconName==="Heart"||D.id==="share"||D.iconName==="Share2"?"neutral":D.id==="whatsapp"||D.iconName==="Phone"?"#10b981":D.id==="company"||D.iconName==="Building"?"#f59e0b":D.id==="about"||D.iconName==="Info"?"#6366f1":D.id==="how_it_works"||D.iconName==="HelpCircle"?"#8b5cf6":"neutral",x=(D,F)=>{t(M=>M.map(H=>H.id===D?{...H,...F}:H))},C=D=>{t(F=>F.map(M=>M.id===D?{...M,visible:!M.visible}:M))},B=(D,F)=>{t(M=>{const H=F==="up"?D-1:D+1;if(H<0||H>=M.length)return M;const N=[...M],[L]=N.splice(D,1);return N.splice(H,0,L),N})},A=(D,F)=>{o(M=>({...M,[D]:F}))},U=(D,F,M,H)=>{t(N=>N.map(L=>{var J;if(L.id!==D)return L;const G=(L.steps||((J=Rt.find(R=>R.id==="how_it_works"))==null?void 0:J.steps)||[]).map((R,Z)=>Z===F?{...R,[M]:H}:R);return{...L,steps:G}}))},Y=D=>{t(F=>F.map(M=>{var N;if(M.id!==D)return M;const H=M.steps||((N=Rt.find(L=>L.id==="how_it_works"))==null?void 0:N.steps)||[];return{...M,steps:[...H,{title:"Nuevo paso",desc:"Descripción del paso."}]}}))},V=(D,F)=>{t(M=>M.map(H=>{var L;if(H.id!==D)return H;const N=H.steps||((L=Rt.find(O=>O.id==="how_it_works"))==null?void 0:L.steps)||[];return{...H,steps:N.filter((O,G)=>G!==F)}}))},te=()=>{t(Rt),p(null)};return l.jsxs("div",{ref:k,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:f,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-violet-50 border border-violet-100 rounded-xl text-violet-600 group-hover:bg-violet-100 transition-colors shrink-0",children:l.jsx(K1,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Menú de Opciones"}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Orden, visibilidad, información de empresa, catálogo, mensajes y pasos"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:y?l.jsx(ia,{className:"w-5 h-5"}):l.jsx(sa,{className:"w-5 h-5"})})]}),!y&&l.jsxs("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-3 animate-fadeIn",children:[l.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pb-1",children:[l.jsx("p",{className:"text-xs text-stone-500",children:"Usa las flechas (↑↓) para ordenar, el ojo para mostrar/ocultar y el lápiz para editar cada opción:"}),l.jsxs("button",{type:"button",onClick:te,className:"inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors cursor-pointer shrink-0",title:"Restaurar valores por defecto del menú",children:[l.jsx(X1,{className:"w-3.5 h-3.5 shrink-0"}),l.jsx("span",{children:"Restaurar por defecto"})]})]}),e.map((D,F)=>{var L;const M=S===D.id,H=v(D),N=D.id==="how_it_works"?D.steps||((L=Rt.find(O=>O.id==="how_it_works"))==null?void 0:L.steps)||[]:[];return l.jsxs("div",{id:`admin-menu-opt-${D.id}`,className:"bg-stone-50 rounded-xl border border-stone-200/80 overflow-hidden transition-all",children:[l.jsxs("div",{className:"flex items-center justify-between p-2.5 sm:p-3 gap-2",children:[l.jsxs("div",{className:"flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2 bg-white rounded-lg shadow-2xs border border-stone-200/60 shrink-0 flex items-center justify-center",children:Cy(D.iconName,H,D.id==="favorites")}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("h4",{className:"text-xs sm:text-sm font-bold text-stone-800 truncate",children:D.label}),l.jsxs("p",{className:"text-[10px] text-stone-400 truncate",children:[D.visible?"Visible":"Oculto"," · Ícono: ",D.iconName]})]})]}),l.jsxs("div",{className:"flex items-center gap-1 sm:gap-1.5 shrink-0",children:[l.jsx("button",{type:"button",onClick:()=>B(F,"up"),disabled:F===0,className:`p-1.5 sm:p-2 rounded-lg border text-xs transition-colors ${F===0?"bg-stone-100 text-stone-300 border-stone-200/50 cursor-not-allowed opacity-50":"bg-white text-stone-700 border-stone-200 hover:bg-stone-100 cursor-pointer"}`,title:"Subir opción","aria-label":"Subir opción",children:l.jsx(og,{className:"w-3.5 h-3.5 shrink-0"})}),l.jsx("button",{type:"button",onClick:()=>B(F,"down"),disabled:F===e.length-1,className:`p-1.5 sm:p-2 rounded-lg border text-xs transition-colors ${F===e.length-1?"bg-stone-100 text-stone-300 border-stone-200/50 cursor-not-allowed opacity-50":"bg-white text-stone-700 border-stone-200 hover:bg-stone-100 cursor-pointer"}`,title:"Bajar opción","aria-label":"Bajar opción",children:l.jsx(D1,{className:"w-3.5 h-3.5 shrink-0"})}),l.jsx("button",{type:"button",onClick:()=>C(D.id),className:`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer ${D.visible?"bg-emerald-100 text-emerald-800 hover:bg-emerald-200":"bg-stone-200 text-stone-600 hover:bg-stone-300"}`,title:D.visible?"Visible en el menú (tocar para ocultar)":"Oculto en el menú (tocar para mostrar)","aria-label":D.visible?"Ocultar opción":"Mostrar opción",children:D.visible?l.jsxs(l.Fragment,{children:[l.jsx(di,{className:"w-3.5 h-3.5 shrink-0"}),l.jsx("span",{className:"hidden md:inline",children:"Visible"})]}):l.jsxs(l.Fragment,{children:[l.jsx(H1,{className:"w-3.5 h-3.5 shrink-0"}),l.jsx("span",{className:"hidden md:inline",children:"Oculto"})]})}),l.jsxs("button",{type:"button",onClick:()=>p(M?null:D.id),className:`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer border ${M?"bg-stone-900 text-white border-stone-900":"bg-white text-stone-700 border-stone-200 hover:bg-stone-100"}`,title:M?"Cerrar edición":"Editar opción","aria-label":M?"Cerrar edición":"Editar opción",children:[l.jsx(Q1,{className:"w-3.5 h-3.5 shrink-0"}),l.jsx("span",{className:"hidden sm:inline",children:M?"Cerrar":"Editar"})]})]})]}),M&&l.jsxs("div",{className:"p-4 bg-white border-t border-stone-200/70 space-y-4 animate-fadeIn",children:[l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-bold text-stone-700 mb-1",children:"Texto de la opción en el menú"}),l.jsx("input",{type:"text",value:D.label,onChange:O=>x(D.id,{label:O.target.value}),placeholder:"Nombre en el menú...",className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-bold text-stone-700 mb-1",children:"Ícono"}),l.jsx("select",{value:D.iconName,onChange:O=>x(D.id,{iconName:O.target.value}),className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400 cursor-pointer",children:jy.map(O=>l.jsx("option",{value:O.name,children:O.label},O.name))})]})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-bold text-stone-700 mb-1.5",children:"Color del ícono"}),l.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[Ny.map(O=>{const G=H===O.value;return l.jsxs("button",{type:"button",onClick:()=>x(D.id,{color:O.value}),className:`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${G?"border-stone-900 bg-stone-900 text-white shadow-2xs":"border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"}`,children:[l.jsx("span",{className:"w-3 h-3 rounded-full border border-white/40 shrink-0",style:{background:O.value==="neutral"?"linear-gradient(135deg, #1c1917 50%, #ffffff 50%)":O.previewBg}}),l.jsx("span",{children:O.label})]},O.value)}),l.jsxs("label",{className:"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 cursor-pointer",children:[l.jsx("input",{type:"color",value:H.startsWith("#")?H:"#8c6d58",onChange:O=>x(D.id,{color:O.target.value}),className:"w-4 h-4 rounded cursor-pointer border-0 bg-transparent"}),l.jsx("span",{children:"Personalizado"})]})]}),(D.id==="favorites"||D.iconName==="Heart")&&l.jsx("p",{className:"text-[11px] text-stone-400 mt-1",children:'Nota: En modo "Neutro", el corazón usa contorno negro/blanco según el tema y relleno rojo (#ef4444) cuando hay favoritos marcados.'})]}),D.id==="company"&&l.jsxs("div",{className:"space-y-4 pt-3 border-t border-stone-100",children:[l.jsx("h5",{className:"text-xs font-bold text-stone-800 uppercase tracking-wider",children:"Datos de la Empresa y Contacto"}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx(Jd,{className:"w-3.5 h-3.5 text-stone-400 shrink-0"})," Empresa o Marca"]}),l.jsx("input",{type:"text",value:a.company,onChange:O=>A("company",O.target.value),className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400",placeholder:"Ej. Artesanías México"})]}),l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx(ty,{className:"w-3.5 h-3.5 text-stone-400 shrink-0"})," Nombre del Contacto"]}),l.jsx("input",{type:"text",value:a.name,onChange:O=>A("name",O.target.value),className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400",placeholder:"Ej. Juan Pérez"})]})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx(mi,{className:"w-3.5 h-3.5 text-emerald-600 shrink-0"})," Teléfono / WhatsApp"]}),l.jsx("input",{type:"text",value:a.phone,onChange:O=>A("phone",O.target.value),className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400",placeholder:"Ej. +52 55 1234 5678"}),l.jsx("p",{className:"text-[11px] text-stone-400 mt-1",children:"Se reutiliza automáticamente en Contactar por WhatsApp y al consultar productos."})]}),l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx(Pd,{className:"w-3.5 h-3.5 text-stone-400 shrink-0"})," Correo Electrónico"]}),l.jsx("input",{type:"email",value:a.email,onChange:O=>A("email",O.target.value),className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400",placeholder:"contacto@miempresa.com"})]})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx($d,{className:"w-3.5 h-3.5 text-stone-400 shrink-0"})," Dirección"]}),l.jsx("input",{type:"text",value:a.address||"",onChange:O=>A("address",O.target.value),className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400",placeholder:"Ciudad, País"})]}),l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5",children:[l.jsx(Kd,{className:"w-3.5 h-3.5 text-stone-400 shrink-0"})," Sitio Web"]}),l.jsx("input",{type:"text",value:a.website||"",onChange:O=>A("website",O.target.value),className:"w-full min-w-0 text-xs px-3 py-2 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400",placeholder:"www.miempresa.com"})]})]})]}),D.id==="about"&&l.jsx("div",{className:"space-y-3 pt-3 border-t border-stone-100",children:l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-semibold text-stone-700 mb-1 flex flex-wrap items-center justify-between gap-1",children:[l.jsx("span",{children:"Descripción del Catálogo"}),l.jsx("span",{className:"text-[11px] text-stone-400 font-normal",children:"Soporta saltos de línea"})]}),l.jsx("textarea",{rows:4,value:n,onChange:O=>r(O.target.value),placeholder:"Escribe la historia, presentación o descripción general de tu catálogo...",className:"w-full min-w-0 text-xs p-3 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400"})]})}),D.id==="whatsapp"&&l.jsxs("div",{className:"space-y-2 pt-3 border-t border-stone-100",children:[l.jsx("label",{className:"block text-xs font-bold text-stone-700 mb-1",children:'Mensaje al tocar "Contactar por WhatsApp"'}),l.jsx("textarea",{rows:3,value:c,onChange:O=>{d(O.target.value)},placeholder:"Hola, me interesa ver más detalles de tu catálogo.",className:"w-full min-w-0 text-xs font-mono p-3 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400"}),l.jsxs("p",{className:"text-[11px] text-stone-400",children:["Variables opcionales: ","{nombre_catalogo}",", ","{empresa}",", ","{url}",'. Se enviará al número registrado en "Información de Empresa".']})]}),D.id==="share"&&l.jsxs("div",{className:"space-y-2 pt-3 border-t border-stone-100",children:[l.jsx("label",{className:"block text-xs font-bold text-stone-700 mb-1",children:"Mensaje al Compartir el Catálogo Completo"}),l.jsx("textarea",{rows:3,value:i,onChange:O=>s(O.target.value),placeholder:"¡Hola! Te invito a explorar nuestro catálogo digital interactivo {nombre_catalogo}: {url}",className:"w-full min-w-0 text-xs font-mono p-3 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-400"}),l.jsxs("p",{className:"text-[11px] text-stone-400",children:["Variables disponibles: ","{nombre_catalogo}",", ","{url}"]})]}),D.id==="how_it_works"&&l.jsxs("div",{className:"space-y-2.5 pt-3 border-t border-stone-100",children:[l.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[l.jsx("label",{className:"block text-xs font-bold text-stone-700",children:'Pasos de "¿Cómo funciona?"'}),l.jsxs("button",{type:"button",onClick:()=>Y(D.id),className:"inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg cursor-pointer transition-colors shrink-0",children:[l.jsx(Co,{className:"w-3.5 h-3.5 shrink-0"}),l.jsx("span",{children:"Añadir paso"})]})]}),l.jsx("div",{className:"space-y-2",children:N.map((O,G)=>l.jsxs("div",{className:"p-2.5 bg-stone-50 rounded-xl border border-stone-200/70 flex items-start gap-2.5",children:[l.jsx("span",{className:"w-5 h-5 rounded-full bg-stone-900 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-1",children:G+1}),l.jsxs("div",{className:"flex-1 min-w-0 space-y-1.5",children:[l.jsx("input",{type:"text",value:O.title,onChange:J=>U(D.id,G,"title",J.target.value),placeholder:"Título del paso...",className:"w-full min-w-0 text-xs font-bold px-2.5 py-1.5 bg-white border border-stone-200 rounded-lg focus:outline-none"}),l.jsx("textarea",{rows:2,value:O.desc,onChange:J=>U(D.id,G,"desc",J.target.value),placeholder:"Descripción del paso...",className:"w-full min-w-0 text-xs px-2.5 py-1.5 bg-white border border-stone-200 rounded-lg focus:outline-none"})]}),N.length>1&&l.jsx("button",{type:"button",onClick:()=>V(D.id,G),className:"p-1.5 text-stone-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors cursor-pointer shrink-0",title:"Eliminar paso",children:l.jsx(va,{className:"w-4 h-4"})})]},G))})]})]})]},D.id)})]})]})}function Ey({messages:e,setMessages:t,isOpen:a,onToggle:o}){const[n,r]=j.useState(!0),i=a!==void 0?!a:n,s=j.useRef(null);j.useEffect(()=>{i||wt(s.current,30)},[i]);const c=()=>{o?o():r(!n)},d=(g,b)=>{t(m=>({...m,[g]:b}))};return l.jsxs("div",{ref:s,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:c,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-green-50 border border-green-100 rounded-xl text-green-600 group-hover:bg-green-100 transition-colors shrink-0",children:l.jsx(V1,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Mensajes de WhatsApp"}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Compartir producto y consultar producto por WhatsApp"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:i?l.jsx(ia,{className:"w-5 h-5"}):l.jsx(sa,{className:"w-5 h-5"})})]}),!i&&l.jsxs("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-4 animate-fadeIn",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Compartir Producto (Mensaje al compartir un producto individual):"}),l.jsx("textarea",{rows:4,value:e.shareProduct,onChange:g=>d("shareProduct",g.target.value),className:"w-full min-w-0 text-xs font-mono p-3 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none"}),l.jsxs("p",{className:"text-[11px] text-stone-400 mt-1",children:["Variables disponibles: ","{imagen}"," (foto), ","{nombre}",", ","{categoria}",", ","{url}"," (URL del catálogo), ","{precio}"]})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-semibold text-stone-700 mb-1",children:"Consultar Producto por WhatsApp (Mensaje de consulta al vendedor):"}),l.jsx("textarea",{rows:3,value:e.consultProduct,onChange:g=>d("consultProduct",g.target.value),className:"w-full min-w-0 text-xs font-mono p-3 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none"}),l.jsxs("p",{className:"text-[11px] text-stone-400 mt-1",children:["Variables disponibles: ","{nombre}",", ","{categoria}",", ","{precio}",", ","{url}",'. Se envía automáticamente al número registrado en "Información de Empresa".']})]})]})]})}const Am=[{version:"29.0",date:"28 de Septiembre de 2026",title:"Versión Estable v29.0 - HTML offline corregido, contraste y diseño final",badge:"Estable",isCurrent:!0,highlights:["Auditoría completa 110/110 pruebas exitosas: Verificación integral de todas las funcionalidades del gestor, catálogo, vistas detalladas, filtros, respaldos y exportación.","HTML exportado 100% autónomo (sin dependencias externas) y funcional en modo avión: CSS embebido completo (src/standalone-css.ts) y recursos integrados para operar sin conexión a Internet.","Error de comillas escapadas corregido en src/exporter.ts: Doble escape seguro en los eventos onclick de los menús de ordenamiento y cuadrícula, garantizando la ejecución limpia de render() en el HTML exportado.","Contraste mejorado y pie de página sin recortes: Mayor legibilidad en modo claro y oscuro para el pie del menú lateral (nombre de empresa), pie de página completo sin cortes en todas las vistas (incluyendo Favoritos) y textos secundarios.",'Menú "Ordenar por" sin superposiciones: Posicionamiento, fondos sólidos y z-index superior para que el desplegable se muestre limpiamente sobre las categorías.',"Colores exactos de categorías en modo oscuro (#1C1A19, #827B76, #302D2B) y SKU visible en la vista detallada (manteniéndose oculto en la tarjeta principal)."]},{version:"27.0",date:"28 de Septiembre de 2026",title:"Versión Estable v27.0 - Reorganización del menú de opciones, título y subtítulo en Diseño y Cabecera, flecha de favoritos a la izquierda",badge:"Estable",isCurrent:!1,highlights:['Título y Subtítulo en "Diseño y Cabecera": El Título del Catálogo (nombre) y el Subtítulo están integrados al principio del apartado "Diseño y Cabecera" en orden jerárquico (1. Título, 2. Subtítulo, 3. Logo, 4. Banner, 5. Colores, 6. Tipografía, 7. Diseño de cuadrícula, 8. Pie de página).',"Flecha de Favoritos a la Izquierda: En la lista de Productos Favoritos, el botón de regreso es una flecha circular ubicada a la izquierda del título, con idéntico diseño, tamaño y estilo que la flecha de la vista detallada, regresando directamente a la pantalla principal del catálogo.","Menú de Opciones Reorganizado y Editable: Edición completa desde administración (textos, íconos, colores, visibilidad y flechas ↑↓ para cambiar el orden). Incluye Información de Empresa (sin duplicar teléfono), Información del Catálogo (solo descripción), Contactar por WhatsApp, Compartir Catálogo y ¿Cómo funciona?, mientras que Compartir Producto y Consultar Producto van en la sección de Mensajes de WhatsApp.",'Navegación Directa a Pantalla Principal y Acordeón Exclusivo: Al tocar la "X" o el botón físico "Atrás" del celular en las sub-vistas, regresa directamente a la vista principal del catálogo; el gestor de administración funciona con acordeón exclusivo (una sola sección abierta a la vez) y auto-scroll al inicio de la sección abierta.','Botón "Importar HTML" y Respaldo Completo 100% Offline: Permite restaurar el catálogo completo tanto desde archivos de respaldo JSON como desde cualquier archivo index.html exportado previamente (<script id="catalog-project-data">).','Consolidación Integral de Funciones Clave: Contador global con API Abacus, productos visibles inmediatamente, cuadrículas 1/2/3 columnas, producto más popular con llama (🔥), menú hamburguesa, imágenes uniformes, botón flotante para subir al inicio, mensajes contextuales, modal "¿Cómo funciona?", vista detallada completa con zoom, scroll bloqueado en modales y compartir producto con imagen adjunta y URL.']},{version:"26.0",date:"27 de Septiembre de 2026",title:"Versión Estable v26.0 - Respaldo completo, compartir WhatsApp corregido, menú de opciones editable",badge:"Estable",isCurrent:!1,highlights:["Respaldo y Restauración 100% Completa y Offline (JSON / HTML): El respaldo incluye y restaura automáticamente los 6 bloques de datos editables: Información de Empresa, Mensajes de WhatsApp, Información del Catálogo (nombre, subtítulo, descripción, logo, banner), Menú de Opciones (textos, íconos, colores, visibilidad, pasos), Productos con todas sus imágenes/precios/categorías/etiquetas/promociones, y Configuración de Diseño.",'Envío de Imagen como Adjunto Real por WhatsApp: Al compartir un producto ("Compartir") y al consultar por un producto ("Consultar por WhatsApp"), la foto principal se envía como archivo adjunto real (File JPEG/PNG vía Web Share API) sin rutas internas de Android (content://media/external/file/...).','Edición Completa de Mensajes de WhatsApp: Se agregó en el administrador la edición del mensaje al tocar "Contactar por WhatsApp" en el menú lateral, junto con los mensajes para compartir el catálogo completo, compartir producto individual y consultar al vendedor, con diseño limpio y uniforme.',"Menú de Opciones Editable y Cromático: Administración completa de textos, íconos, colores personalizados y visibilidad de cada opción del menú lateral; ícono de Favoritos con contorno neutro y relleno rojo activo, e ícono de Compartir neutro adaptable al modo claro/oscuro.",'Navegación de Sub-vistas y Vista de Favoritos Mejorada: Al salir de Productos Favoritos o modales informativos se regresa al Menú de Opciones; la vista de Favoritos muestra el subtítulo "Productos favoritos" sin promociones, y los estados vacíos cuentan con el botón "Regresar al Inicio".',"HTML Exportado 100% Autónomo y Blindado: Eliminado error de escape en expresiones regulares dentro del template literal de src/exporter.ts y apertura directa sin flash al compartir por WhatsApp."]},{version:"25.0",date:"25 de Septiembre de 2026",title:"Versión Estable v25.0 - Navegación corregida, imágenes en detalle, scroll bloqueado",badge:"Estable",isCurrent:!1,highlights:['Navegación con botón físico "Atrás" corregida (Android): Pila jerárquica de sub-vistas (zoom → detalle → favoritos/modales/búsqueda/filtros → pantalla principal → modal de confirmación de salida) sin salidas accidentales.','Imágenes visibles y fluidas en la vista detallada del HTML exportado: Contenedor con dimensiones blindadas (16:10), fondo sólido adaptable a modo claro/oscuro, precarga automática de miniaturas y transición suave fade de 200ms sin "flash" ni "rastros".','Scroll bloqueado en todos los modales: Bloqueo de overflow en html y body al abrir cualquier modal (vista detallada, zoom, menú lateral, promociones, "¿Cómo funciona?", salida) y overscroll-behavior: contain para evitar desplazamientos del fondo y pull-to-refresh.',"Vista detallada completa y zoom a pantalla completa: Nombre centrado, categoría, etiquetas, botones de vistas/favoritos/compartir, descripción, medidas y materiales en una línea, precio FOB, WhatsApp, productos relacionados ponderados y zoom interactivo adaptable al tema.","Funcionalidades base consolidadas: Administración reorganizada, contador global con API Abacus en paralelo, cuadrículas de 1, 2 y 3 columnas (2 por defecto), producto más popular con llama naranja sólida (🔥), menú hamburguesa (☰), botón flotante para subir al inicio, mensajes contextuales y exportación 100% autónoma a index.html."]},{version:"24.10",date:"25 de Septiembre de 2026",title:"5 Ajustes Clave en Vista de Cliente: Inicio Adaptable, Zoom Temático, Botón Atrás de Android y Llama Sólida Naranja",badge:"Estable",isCurrent:!1,highlights:['Ajuste 1 - Color del botón "Regresar al inicio" (⬆️): El botón flotante de subir al inicio ahora adapta dinámicamente su color al modo activo (fondo claro con ícono oscuro en modo claro; fondo oscuro con ícono claro en modo oscuro), con diseño circular, borde gris y sombra armónica idéntica al botón de regresar del detalle.',"Ajuste 2 - Fondo de la pantalla del zoom adaptable al modo: La pantalla de imagen ampliada adapta su fondo al tema activo (fondo crema/blanco piedra en modo claro, negro/gris oscuro profundo en modo oscuro) asegurando óptimo contraste de las fotos y botón de cerrar idéntico al de la vista detallada.",'Ajuste 3 - Navegación jerárquica con el botón físico "Atrás" de Android: Se corrigió la intercepción de popstate. Si el usuario está en el zoom de una imagen, cierra el zoom; si está en la vista detallada, vuelve al catálogo; si está en favoritos o promociones, regresa al catálogo principal; solo si está en la pantalla principal del catálogo pregunta si desea salir.','Ajustes 4 y 5 - Ícono de la llama (🔥) naranja y relleno sólido: La llama de popularidad ahora es de color naranja vivo (#f97316) con relleno sólido en todas las vistas (tarjeta principal del producto más visto, vista detallada del producto y menú de filtros "Más Vistos").',"Preservación integral: Todas las funcionalidades existentes se mantienen 100% operativas (contador global paralelo con Abacus, filtros, categorías, WhatsApp, imágenes y sistema de versiones)."]},{version:"24.9",date:"25 de Septiembre de 2026",title:"Corrección Definitiva del Zoom en Catálogo HTML Exportado",badge:"Estable",isCurrent:!1,highlights:["Diagnóstico y corrección de causa raíz en el exportador: En src/exporter.ts, el evento onclick de la imagen principal intentaba evaluar la variable local currentImgIndex que no residía en el ámbito global (window), generando un ReferenceError en el navegador al hacer clic en el catálogo exportado.","Sincronización global y paso numérico seguro: Se expuso window.currentImgIndex en el runtime autónomo, se interpoló el valor numérico literal en el atributo onclick (openImageZoomModal con índice numérico) y se añadió vinculación directa de eventos por JavaScript (#modal-main-image-zoom-trigger.onclick).","Blindaje de dimensiones y posicionamiento del modal de zoom: Se agregaron estilos en línea directos (`position: fixed; z-index: 99999; top: 0; left: 0; width: 100vw; height: 100vh; display: flex;`) garantizando que el modal de zoom se superponga de manera absoluta en cualquier navegador y dispositivo móvil.","Preservación integral: Todas las funcionalidades del catálogo continúan 100% operativas (flecha circular oscura con borde gris claro en detalle y zoom, modo claro/oscuro, filtros, WhatsApp y exportación offline)."]},{version:"24.8",date:"24 de Septiembre de 2026",title:"Restablecimiento de Flecha de Regresar Original y Corrección Integral de Zoom de Imágenes",badge:"Estable",isCurrent:!1,highlights:["Problema 1: Botón de regresar / cerrar restaurado con el ícono correcto de flecha hacia la izquierda (ArrowLeft) y tamaño completo (w-10 h-10 con ícono w-5 h-5 / w-6 h-6), fondo circular oscuro y borde gris claro elegante, garantizando idéntico diseño en la vista detallada y en el modal de zoom.","Problema 2: Zoom de imágenes corregido y blindado. Al tocar o hacer clic sobre la imagen se abre instantáneamente en pantalla completa con imagen nítida, centrada y sin deformaciones. Se eliminó la concatenación de URLs base64 en atributos onclick que causaba anomalías en el catálogo exportado.","Botón de cierre del zoom unificado: El botón de cerrar del zoom se ubica en la misma posición (arriba a la izquierda) y con el mismo diseño exacto (flecha circular oscura con borde gris claro) que el botón de regresar del detalle, cerrando el zoom y retornando limpiamente a la vista detallada.","Compatibilidad universal garantizada: Funcionamiento verificado en dispositivos móviles, tablets y computadoras, con soporte para teclado (Esc), controles táctiles y alternancia de zoom 1x / 2x / 3x.","Preservación integral: Todas las funcionalidades existentes se mantienen 100% operativas (modo claro/oscuro, filtros, categorías, promociones, WhatsApp, productos relacionados ponderados y exportación offline)."]},{version:"24.7",date:"24 de Septiembre de 2026",title:"Corrección Crítica de Exportación HTML: Eliminación de Error de Sintaxis y Blindaje 100% Offline",badge:"Estable",isCurrent:!1,highlights:["Corrección de causa raíz en exportación: Se corrigió el escape de comillas en el evento onclick de las promociones (openPromoDetail) dentro de src/exporter.ts, el cual generaba un SyntaxError en el script embebido impidiendo la ejecución de render() y provocando que el catálogo exportado saliera en blanco.","Blindaje autónomo y offline: Se añadieron salvaguardas en las funciones de red (fetchWithTimeout y fetchAllProductViewsParallel) protegiendo contra la ausencia de AbortController o falta de conexión a Internet, permitiendo que el catálogo cargue instantáneamente de forma 100% offline.","Navegación defensiva en sliders: Verificación segura de elementos hijos en el carrusel de promociones y botones flotantes para prevenir excepciones de ejecución.","Verificación completa: Comprobada la carga íntegra de productos, categorías, imágenes, tarjetas con nombre primero y categoría después, vista detallada con título centrado y estilos en modo claro/oscuro."]},{version:"24.6",date:"24 de Septiembre de 2026",title:"Alineación Centrada del Nombre en Detalle y Nombre Primero en Ficha Principal",badge:"Estable",isCurrent:!1,highlights:["Ajuste 1: Nombre del producto centrado (alineación centrada) en la vista detallada del producto, manteniendo su tamaño grande y destacado.","Ajuste 2: Reorganización en la ficha principal de producto (tarjeta del catálogo), mostrando primero el nombre destacado y después la categoría en tamaño más pequeño.","Preservación integral: Todas las funcionalidades previas intactas en modo claro y oscuro, tanto en la aplicación interactiva como en el catálogo exportado."]},{version:"24.5",date:"24 de Septiembre de 2026",title:"Ajustes en Vista Detallada: Nombre Primero, Categoría y Etiquetas, y Botones con Íconos Cromáticos",badge:"Estable",isCurrent:!1,highlights:["Ajuste 1: Bordes de los 3 botones (vistas, favoritos y compartir) restablecidos a tono neutro gris claro suave, preservando el color cromático exclusivamente en sus íconos (vistas: azul, favoritos: rojo, compartir: verde).","Ajuste 2: Jerarquía de información reorganizada con el nombre del producto en primer lugar destacado arriba, seguido de la categoría en badge sobrio y elegante, y las etiquetas situadas debajo.","Preservación integral: Todas las funcionalidades previas intactas en modo claro y oscuro, tanto en la aplicación interactiva como en el catálogo exportado."]},{version:"24.4",date:"24 de Septiembre de 2026",title:"Ajustes en Vista Detallada: Productos Similares, Categoría Elegante, Bordes Cromáticos y Botón Regresar con Borde",badge:"Estable",isCurrent:!1,highlights:['Ajuste 1: Se cambió el encabezado de las miniaturas a "Productos Similares".','Ajuste 2: Se eliminó el texto secundario "Fotos de muestra", dejando limpias las miniaturas interactivas.',"Ajuste 3: Color de la categoría actualizado a un tono marrón sobrio, refinado y elegante con texto blanco, en perfecta sintonía con el estilo artesanal del catálogo.","Ajuste 4: Bordes cromáticos suaves y sugerentes en los 3 botones: vistas con borde azul suave, favoritos con borde rojo suave y compartir con borde verde suave.",'Ajuste 5: Botón circular oscuro de "Regresar/Atrás" estilizado con un borde gris claro elegante tanto en la vista detallada como en el modal de zoom.',"Preservación integral: Todas las funcionalidades previas intactas en modo claro y oscuro, tanto en la aplicación interactiva como en el catálogo exportado."]},{version:"24.3",date:"24 de Septiembre de 2026",title:"Ajustes en Vista Detallada: Resaltado de Categoría, Bordes Naranja Sugerentes y Botón Compartir Completo",badge:"Estable",isCurrent:!1,highlights:["Ajuste 1: Categoría destacada como elemento principal con relleno de acento naranja vibrante, texto blanco en mayúsculas, tamaño superior al de las etiquetas y esquinas redondeadas.","Ajuste 2: Borde uniforme con color sugerente (naranja suave) aplicado a los 3 botones de acción (vistas, favoritos y compartir) para una armonía visual perfecta.",'Ajuste 3: Botón de vistas optimizado y compacto, garantizando espacio suficiente para que el botón "Compartir" se visualice de manera íntegra sin cortes ni truncamiento.',"Ajustes previos preservados: Limpieza de imagen sin carteles de zoom, etiquetas debajo de la categoría, medidas y materiales en una sola línea horizontal, y productos relacionados sin enunciados redundantes.","Preservación integral: Todas las funcionalidades previas intactas en modo claro y oscuro, tanto en la aplicación interactiva como en el catálogo exportado."]},{version:"24.2",date:"24 de Septiembre de 2026",title:"Restauración de Vista Detallada de Producto, Modo Zoom Pantalla Completa y Productos Relacionados",badge:"Estable",isCurrent:!1,highlights:["Encabezado: Botón de cierre accesible y estilizado.","Imagen principal con Zoom a Pantalla Completa: Imagen centrada de alta calidad adaptable a modo claro y oscuro. Al hacer clic se abre en pantalla completa con controles de zoom (+, -, 100%), navegación y tecla Esc.",'Lista de productos / Fotos de muestra: Fila de miniaturas con título "Lista de productos", resaltado de borde en la imagen seleccionada y alternancia instantánea. Oculta si solo hay una imagen.','Información del producto: Título destacado, badges de categoría y etiquetas (#...), contador de vistas (ojo o llama si es el más popular), botón "Guardar" (❤️) y botón "Compartir".',"Descripción y especificaciones: Texto íntegro sin truncar, medidas con ícono 📐, materiales con ícono 🪵 y cantidad mínima si aplica.","Precio FOB y WhatsApp: Bloque destacado con precio FOB y botón verde amplio para consulta por WhatsApp.","Cálculo ponderado de productos relacionados: Fórmula de relevancia con 70% de coincidencia de categoría y 30% de coincidencia de etiquetas. Filtra el producto activo, muestra solo los 3 de mayor puntuación, desempata por popularidad (vistas) y prescinde del precio.","Sincronización total: Idéntico funcionamiento y soporte de modo claro/oscuro en la aplicación y en el catálogo HTML exportado."]},{version:"24.1",date:"23 de Septiembre de 2026",title:"Transparencia de Imágenes PNG en Tarjetas de Producto y Adaptabilidad de Temas",badge:"Estable",isCurrent:!1,highlights:["Transparencia obligatoria en imágenes y contenedores: background: transparent !important, background-color: transparent !important, border: none !important y box-shadow: none !important en .aspect-card y en la etiqueta <img>.","Ajuste visual y mezcla: mix-blend-mode: normal !important y object-fit: contain !important para que las siluetas PNG floten limpiamente sobre el fondo sin recortes.","Compresión no destructiva para PNG: El procesamiento de carga de imágenes ahora preserva el canal alfa y formato transparente (image/png) en lugar de forzar JPEG con fondo negro.","Soporte completo para PNG transparente en Modo Claro y Oscuro: Eliminado el fondo gris residual y cualquier recuadro negro en modo oscuro.","Fondo de tarjeta adaptable: La tarjeta (.product-card) utiliza variables CSS (--card-bg) para responder al modo claro (blanco) y oscuro (oscuro) manteniendo intacta la transparencia del área de imagen.","Tamaño uniforme garantizado: Se preserva la relación de aspecto 4:3 y object-fit: contain !important, garantizando dimensiones idénticas en todas las tarjetas de la cuadrícula.","Sincronización total: Mismo comportamiento en la vista previa interactiva y en el archivo HTML exportado."]},{version:"24.0",date:"22 de Septiembre de 2026",title:"Modo Claro/Oscuro, Vista Detallada de Promociones, 2 Columnas por Defecto e Imágenes Completas",badge:"Estable",isCurrent:!1,highlights:["Vista por defecto en 2 columnas: Al abrir el catálogo (preview o exportado), inicia siempre en 2 columnas, permitiendo alternar a 1 o 3.","Promociones con vista detallada: Al hacer clic en cualquier promoción se abre un modal con título amplio, descripción completa, imagen nítida, badges y botón de cierre.","Imágenes completas sin alterar tamaño de tarjetas: Visualización íntegra (object-contain) dentro del contenedor uniforme con letterbox suave, manteniendo el tamaño idéntico de todas las tarjetas.","Botón de Modo Claro / Oscuro: Ubicado al lado del menú hamburguesa con ícono de Sol (☀️) en modo claro y Luna (🌙) en modo oscuro, con transición visual completa y persistencia en localStorage."]},{version:"23.0",date:"22 de Septiembre de 2026",title:"Versión Estable v23.0 - Ajustes de diseño y menú hamburguesa completados",badge:"Estable",isCurrent:!1,highlights:["Vista de administración reorganizada: apartados cerrados por defecto, nombres cortos, íconos suaves, exportación al final, banner y guía de 5 pasos.",'Contador global con API Abacus: namespace permanente "catalogo-madera-laser", IDs estables por producto, consultas paralelas y cola offline.',"Productos visibles inmediatamente sin bloqueos.","Cuadrículas funcionales en móvil y desktop (1, 2 y 3 columnas).","Visibilidad según cuadrícula: 1 columna (descripción, detalles, precio); 2 columnas (precio, sin detalles, sin descripción); 3 columnas (precio, sin detalles, sin descripción).",'Botón "Detalles": visible exclusivamente en 1 columna, oculto en 2 y 3 columnas.',"SKU oculto en tarjeta principal para una interfaz despejada.","Producto más popular con llama (🔥) integrado en el contador de vistas y coherente con el menú de filtros.","Menú hamburguesa (☰) clásico en el HTML exportado con panel lateral desplegable.","Imágenes uniformes en tarjetas: mismo tamaño, ancho y alto con object-cover sin deformación.","Botón flotante para subir al inicio con desplazamiento suave.",'Mensajes de error y estados vacíos específicos según contexto: favoritos ("No se encontraron productos seleccionados como favoritos"), búsqueda, categoría, filtros y catálogo vacío.','Modal "¿Cómo funciona?" del catálogo: ícono de interrogación naranja, subtítulo, introducción, 5 pasos numerados y botón Cerrar.','Archivo exportado descargado siempre con el nombre exacto "index.html".']},{version:"22.0",date:"22 de Septiembre de 2026",title:"Botón Flotante para Subir al Inicio, Integración de Llama en Contador y Máxima Estabilidad",badge:"Estable",isCurrent:!1,highlights:["Botón Flotante para Subir al Inicio: Botón con ícono de flecha superior (ArrowUp) en la esquina inferior derecha que aparece tras bajar 300px de scroll y sube la página automáticamente al inicio de forma suave y fluida tanto en móviles como en computadoras.","Llama del Producto Más Popular Integrada: El producto con mayor cantidad de visitas sustituye el ícono del ojo por una llama en la misma pastilla o badge del contador, manteniendo el ojo en todos los demás productos.","Sincronización Dinámica: Transición instantánea del ícono en tiempo real conforme cambian las visitas globales sin saltos visuales ni elementos duplicados.","Cuadrícula y Botón «Detalles» Adaptables: Visualización en 1, 2 o 3 columnas con botón «Detalles» siempre visible en 1 y 2 columnas y oculto en 3 columnas para preservar la estética compacta.","HTML Exportado 100% Autónomo: Todas las mejoras están completamente integradas en el fichero exportado con soporte para salida con confirmación desenfocada y contador global compartido."]},{version:"21.0",date:"21 de Septiembre de 2026",title:"Rediseño y Estabilidad de la Vista de Administración",badge:"Estable",isCurrent:!1,highlights:["Rediseño Estructural de la Administración: Todos los apartados aparecen colapsados por defecto con nombres concisos e íconos en tonalidades suaves para un panel despejado y ordenado.","Flujo Intuitivo de Configuración: Guía de uso en primer lugar (colapsable), seguida de Nombre del catálogo, Diseño y Cabecera, Descripción del catálogo, Empresa y Contacto, Promociones, Categorías, Etiquetas, Productos, Menú, Mensajes, Historial de versiones y Exportación.","Soporte Completo de Banner en Cabecera: Campo de subida y eliminación de imagen/SVG con previsualización panorámica. Si no se define o se quita, no deja espacio vacío, margen residual ni imagen rota en el HTML exportado.","Limpieza y Depuración de la Barra Superior: Se removieron botones redundantes de exportación y restauración, y el botón «Ver Catálogo» fue ajustado para garantizar la visibilidad íntegra del título y la versión en todo tipo de pantallas."]},{version:"20.0",date:"21 de Septiembre de 2026",title:"Optimización Paralela del Contador, Modal de Confirmación con Blur, Subtítulo y Logo Editables",badge:"Estable",isCurrent:!1,highlights:["Optimización de Velocidad en el Contador Global: Consultas a la API de Abacus en paralelo sin bloqueos secuenciales con grupo de concurrencia activa (hasta 6 peticiones simultáneas) y sin pausas innecesarias, logrando que los últimos productos se actualicen a la misma alta velocidad que los primeros.",'Modal Personalizado de Confirmación de Salida: Diálogo centrado con tipografía de la app, fondo desenfocado (blur) y oscurecido que inmoviliza la web, con los textos exactos solicitados: "¡Estás saliendo del Catálogo!", "¿Estás seguro de que deseas salir?" y botones "Cancelar" y "Salir". Funciona tanto en la vista web como en el HTML exportado.',"Edición y Ocultamiento Inteligente de Subtítulo y Logo: Se agregaron campos para editar el subtítulo y el logo/ícono del catálogo. Si están vacíos, no se dibuja ningún espacio en blanco, margen residual ni ícono roto.",'Guía Explicativa Completa: Se agregó el 5to punto a la guía del gestor: "5. Cuando ya esté todo listo, Exportar el HTML. Es un fichero compacto con toda la información necesaria para poder usarlo a gusto de cada cual."']},{version:"19.5",date:"20 de Septiembre de 2026",title:"Resiliencia del Contador Global con Reintentos Exponenciales, Cola Offline y Restauración de Pantallas",badge:"Estable",highlights:["Sistema de Reintentos con Backoff Exponencial: Implementación de reintentos automáticos a intervalos de 1s, 2s y 4s ante fallos de conexión o límite de tasa (HTTP 429), con timeout de 5 segundos.","Cola de Visitas Pendientes en LocalStorage: Si la API de conteo experimenta retrasos, los incrementos de visitas se almacenan en una cola local persistente y se sincronizan en segundo plano."]},{version:"19.4",date:"15 de Septiembre de 2026",title:"Contador Global de Visitas en Tiempo Real por Producto con API Abacus y Namespace Permanente",badge:"Estable",highlights:["Contador de visitas centralizado y compartido entre dispositivos y navegadores.",'Namespace permanente "catalogo-madera-laser" con IDs estables por producto.',"Carga no bloqueante en segundo plano."]}];function Ay({isOpen:e,onToggle:t}={}){var s;const[a,o]=j.useState(!0),n=e!==void 0?!e:a,r=j.useRef(null);j.useEffect(()=>{n||wt(r.current,30)},[n]);const i=()=>{t?t():o(!a)};return l.jsxs("div",{ref:r,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:i,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-stone-100 rounded-xl text-stone-700 group-hover:bg-stone-200 transition-colors shrink-0",children:l.jsx(F1,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Historial de Versiones"}),l.jsxs("span",{className:"px-2 py-0.5 bg-amber-100 text-amber-900 rounded-md text-[11px] font-bold",children:["v",((s=Am[0])==null?void 0:s.version)||"21.0"," Actual"]})]}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Registro de mejoras continuas, arquitectura y estabilidad"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:n?l.jsx(ia,{className:"w-5 h-5"}):l.jsx(sa,{className:"w-5 h-5"})})]}),!n&&l.jsx("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-4 animate-fadeIn",children:Am.map(c=>l.jsxs("div",{className:`p-4 rounded-xl border ${c.isCurrent?"bg-amber-50/40 border-amber-200":"bg-stone-50 border-stone-200/70"}`,children:[l.jsxs("div",{className:"flex items-center justify-between mb-2",children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsxs("span",{className:"font-bold text-sm text-stone-900",children:["Versión ",c.version]}),c.isCurrent&&l.jsx("span",{className:"px-2 py-0.5 bg-amber-500 text-white rounded-full text-[10px] font-bold",children:"ACTUAL"})]}),l.jsx("span",{className:"text-[11px] text-stone-500",children:c.date})]}),l.jsx("h4",{className:"text-xs font-semibold text-stone-800 mb-2",children:c.title}),l.jsx("ul",{className:"space-y-1.5",children:c.highlights.map((d,g)=>l.jsxs("li",{className:"text-xs text-stone-600 flex items-start gap-2",children:[l.jsx(_1,{className:"w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5"}),l.jsx("span",{children:d})]},g))})]},c.version))})]})}const zy=`/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-scroll-snap-strictness:proximity;--tw-space-y-reverse:0;--tw-divide-y-reverse:0;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-duration:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-serif:ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-red-50:oklch(97.1% .013 17.38);--color-red-200:oklch(88.5% .062 18.334);--color-red-500:oklch(63.7% .237 25.331);--color-red-600:oklch(57.7% .245 27.325);--color-red-700:oklch(50.5% .213 27.518);--color-red-950:oklch(25.8% .092 26.042);--color-orange-500:oklch(70.5% .213 47.604);--color-amber-50:oklch(98.7% .022 95.277);--color-amber-100:oklch(96.2% .059 95.617);--color-amber-200:oklch(92.4% .12 95.746);--color-amber-300:oklch(87.9% .169 91.605);--color-amber-400:oklch(82.8% .189 84.429);--color-amber-500:oklch(76.9% .188 70.08);--color-amber-600:oklch(66.6% .179 58.318);--color-amber-700:oklch(55.5% .163 48.998);--color-amber-800:oklch(47.3% .137 46.201);--color-amber-900:oklch(41.4% .112 45.904);--color-amber-950:oklch(27.9% .077 45.635);--color-green-50:oklch(98.2% .018 155.826);--color-green-100:oklch(96.2% .044 156.743);--color-green-600:oklch(62.7% .194 149.214);--color-emerald-50:oklch(97.9% .021 166.113);--color-emerald-100:oklch(95% .052 163.051);--color-emerald-200:oklch(90.5% .093 164.15);--color-emerald-500:oklch(69.6% .17 162.48);--color-emerald-600:oklch(59.6% .145 163.225);--color-emerald-700:oklch(50.8% .118 165.612);--color-emerald-800:oklch(43.2% .095 166.913);--color-teal-50:oklch(98.4% .014 180.72);--color-teal-100:oklch(95.3% .051 180.801);--color-teal-200:oklch(91% .096 180.426);--color-teal-600:oklch(60% .118 184.704);--color-teal-700:oklch(51.1% .096 186.391);--color-sky-500:oklch(68.5% .169 237.323);--color-blue-50:oklch(97% .014 254.604);--color-blue-100:oklch(93.2% .032 255.585);--color-blue-500:oklch(62.3% .214 259.815);--color-blue-600:oklch(54.6% .245 262.881);--color-indigo-50:oklch(96.2% .018 272.314);--color-indigo-100:oklch(93% .034 272.788);--color-indigo-500:oklch(58.5% .233 277.117);--color-indigo-600:oklch(51.1% .262 276.966);--color-violet-50:oklch(96.9% .016 293.756);--color-violet-100:oklch(94.3% .029 294.588);--color-violet-500:oklch(60.6% .25 292.717);--color-violet-600:oklch(54.1% .281 293.009);--color-purple-50:oklch(97.7% .014 308.299);--color-purple-100:oklch(94.6% .033 307.174);--color-purple-500:oklch(62.7% .265 303.9);--color-purple-600:oklch(55.8% .288 302.321);--color-pink-500:oklch(65.6% .241 354.308);--color-rose-50:oklch(96.9% .015 12.422);--color-rose-100:oklch(94.1% .03 12.58);--color-rose-200:oklch(89.2% .058 10.001);--color-rose-500:oklch(64.5% .246 16.439);--color-rose-600:oklch(58.6% .253 17.585);--color-rose-700:oklch(51.4% .222 16.935);--color-stone-50:oklch(98.5% .001 106.423);--color-stone-100:oklch(97% .001 106.424);--color-stone-200:oklch(92.3% .003 48.717);--color-stone-300:oklch(86.9% .005 56.366);--color-stone-400:oklch(70.9% .01 56.259);--color-stone-500:oklch(55.3% .013 58.071);--color-stone-600:oklch(44.4% .011 73.639);--color-stone-700:oklch(37.4% .01 67.558);--color-stone-800:oklch(26.8% .007 34.298);--color-stone-900:oklch(21.6% .006 56.043);--color-stone-950:oklch(14.7% .004 49.25);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-xs:20rem;--container-sm:24rem;--container-md:28rem;--container-lg:32rem;--container-2xl:42rem;--container-3xl:48rem;--container-6xl:72rem;--container-7xl:80rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height: 1.5 ;--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height: 1.2 ;--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-extrabold:800;--font-weight-black:900;--tracking-tight:-.025em;--tracking-wider:.05em;--leading-tight:1.25;--leading-snug:1.375;--leading-normal:1.5;--leading-relaxed:1.625;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--drop-shadow-2xl:0 25px 25px #00000026;--animate-pulse:pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;--blur-xs:4px;--blur-sm:8px;--blur-md:12px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.invisible{visibility:hidden}.visible{visibility:visible}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.sticky{position:sticky}.inset-0{top:0;right:0;bottom:0;left:0}.top-0{top:0}.top-1{top:var(--spacing)}.top-1\\/2{top:50%}.top-2{top:calc(var(--spacing) * 2)}.top-full{top:100%}.right-0{right:0}.right-2{right:calc(var(--spacing) * 2)}.right-2\\.5{right:calc(var(--spacing) * 2.5)}.right-3{right:calc(var(--spacing) * 3)}.right-4{right:calc(var(--spacing) * 4)}.right-5{right:calc(var(--spacing) * 5)}.bottom-4{bottom:calc(var(--spacing) * 4)}.bottom-5{bottom:calc(var(--spacing) * 5)}.bottom-16{bottom:calc(var(--spacing) * 16)}.left-2{left:calc(var(--spacing) * 2)}.left-2\\.5{left:calc(var(--spacing) * 2.5)}.left-3{left:calc(var(--spacing) * 3)}.left-3\\.5{left:calc(var(--spacing) * 3.5)}.z-10{z-index:10}.z-40{z-index:40}.z-50{z-index:50}.z-\\[100\\]{z-index:100}.z-\\[9999\\]{z-index:9999}.z-\\[99999\\]{z-index:99999}.container{width:100%}@media (min-width:40rem){.container{max-width:40rem}}@media (min-width:48rem){.container{max-width:48rem}}@media (min-width:64rem){.container{max-width:64rem}}@media (min-width:80rem){.container{max-width:80rem}}@media (min-width:96rem){.container{max-width:96rem}}.mx-auto{margin-inline:auto}.mt-0{margin-top:0}.mt-0\\.5{margin-top:calc(var(--spacing) * .5)}.mt-1{margin-top:var(--spacing)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-auto{margin-top:auto}.mb-0{margin-bottom:0}.mb-0\\.5{margin-bottom:calc(var(--spacing) * .5)}.mb-1{margin-bottom:var(--spacing)}.mb-1\\.5{margin-bottom:calc(var(--spacing) * 1.5)}.mb-2{margin-bottom:calc(var(--spacing) * 2)}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.mb-3\\.5{margin-bottom:calc(var(--spacing) * 3.5)}.mb-4{margin-bottom:calc(var(--spacing) * 4)}.mb-6{margin-bottom:calc(var(--spacing) * 6)}.ml-1{margin-left:var(--spacing)}.line-clamp-1{-webkit-line-clamp:1;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.line-clamp-2{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-flex{display:inline-flex}.table{display:table}.aspect-16\\/10{aspect-ratio:16/10}.aspect-square{aspect-ratio:1}.h-1{height:var(--spacing)}.h-1\\.5{height:calc(var(--spacing) * 1.5)}.h-3{height:calc(var(--spacing) * 3)}.h-3\\.5{height:calc(var(--spacing) * 3.5)}.h-4{height:calc(var(--spacing) * 4)}.h-5{height:calc(var(--spacing) * 5)}.h-6{height:calc(var(--spacing) * 6)}.h-7{height:calc(var(--spacing) * 7)}.h-8{height:calc(var(--spacing) * 8)}.h-10{height:calc(var(--spacing) * 10)}.h-11{height:calc(var(--spacing) * 11)}.h-12{height:calc(var(--spacing) * 12)}.h-14{height:calc(var(--spacing) * 14)}.h-20{height:calc(var(--spacing) * 20)}.h-28{height:calc(var(--spacing) * 28)}.h-full{height:100%}.max-h-72{max-height:calc(var(--spacing) * 72)}.max-h-\\[75vh\\]{max-height:75vh}.max-h-\\[90vh\\]{max-height:90vh}.max-h-\\[92vh\\]{max-height:92vh}.min-h-screen{min-height:100vh}.w-1{width:var(--spacing)}.w-1\\.5{width:calc(var(--spacing) * 1.5)}.w-3{width:calc(var(--spacing) * 3)}.w-3\\.5{width:calc(var(--spacing) * 3.5)}.w-4{width:calc(var(--spacing) * 4)}.w-5{width:calc(var(--spacing) * 5)}.w-6{width:calc(var(--spacing) * 6)}.w-7{width:calc(var(--spacing) * 7)}.w-8{width:calc(var(--spacing) * 8)}.w-10{width:calc(var(--spacing) * 10)}.w-11{width:calc(var(--spacing) * 11)}.w-12{width:calc(var(--spacing) * 12)}.w-14{width:calc(var(--spacing) * 14)}.w-20{width:calc(var(--spacing) * 20)}.w-28{width:calc(var(--spacing) * 28)}.w-56{width:calc(var(--spacing) * 56)}.w-64{width:calc(var(--spacing) * 64)}.w-80{width:calc(var(--spacing) * 80)}.w-\\[85\\%\\]{width:85%}.w-full{width:100%}.max-w-2xl{max-width:var(--container-2xl)}.max-w-3xl{max-width:var(--container-3xl)}.max-w-6xl{max-width:var(--container-6xl)}.max-w-7xl{max-width:var(--container-7xl)}.max-w-full{max-width:100%}.max-w-lg{max-width:var(--container-lg)}.max-w-md{max-width:var(--container-md)}.max-w-sm{max-width:var(--container-sm)}.max-w-xs{max-width:var(--container-xs)}.min-w-0{min-width:0}.min-w-12{min-width:calc(var(--spacing) * 12)}.flex-1{flex:1}.flex-none{flex:none}.shrink-0{flex-shrink:0}.border-collapse{border-collapse:collapse}.-translate-y-1{--tw-translate-y:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.translate-y-0{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.translate-y-4{--tw-translate-y:calc(var(--spacing) * 4);translate:var(--tw-translate-x) var(--tw-translate-y)}.scale-100{--tw-scale-x:100%;--tw-scale-y:100%;--tw-scale-z:100%;scale:var(--tw-scale-x) var(--tw-scale-y)}.scale-102{--tw-scale-x:102%;--tw-scale-y:102%;--tw-scale-z:102%;scale:var(--tw-scale-x) var(--tw-scale-y)}.scale-105{--tw-scale-x:105%;--tw-scale-y:105%;--tw-scale-z:105%;scale:var(--tw-scale-x) var(--tw-scale-y)}.scale-110{--tw-scale-x:110%;--tw-scale-y:110%;--tw-scale-z:110%;scale:var(--tw-scale-x) var(--tw-scale-y)}.transform{transform:var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)}.animate-pulse{animation:var(--animate-pulse)}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.cursor-zoom-in{cursor:zoom-in}.resize{resize:both}.snap-x{scroll-snap-type:x var(--tw-scroll-snap-strictness)}.snap-mandatory{--tw-scroll-snap-strictness:mandatory}.snap-start{scroll-snap-align:start}.scrollbar-none{scrollbar-width:none}.scrollbar-thin{scrollbar-width:thin}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-0{gap:0}.gap-0\\.5{gap:calc(var(--spacing) * .5)}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-2\\.5{gap:calc(var(--spacing) * 2.5)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-3\\.5{gap:calc(var(--spacing) * 3.5)}.gap-4{gap:calc(var(--spacing) * 4)}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 1.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 1.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-3>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 3) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 3) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 5) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-2{column-gap:calc(var(--spacing) * 2)}.gap-x-3{column-gap:calc(var(--spacing) * 3)}.gap-y-0{row-gap:0}.gap-y-0\\.5{row-gap:calc(var(--spacing) * .5)}.gap-y-1{row-gap:var(--spacing)}.gap-y-1\\.5{row-gap:calc(var(--spacing) * 1.5)}:where(.divide-y>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px * var(--tw-divide-y-reverse));border-bottom-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)))}:where(.divide-stone-100>:not(:last-child)){border-color:var(--color-stone-100)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.scroll-smooth{scroll-behavior:smooth}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-y{border-block-style:var(--tw-border-style);border-block-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-\\[\\#4d3625\\]\\/20{border-color:#4d362533}.border-amber-200{border-color:var(--color-amber-200)}.border-amber-200\\/50{border-color:#fee68580}@supports (color:color-mix(in lab,red,red)){.border-amber-200\\/50{border-color:color-mix(in oklab,var(--color-amber-200) 50%,transparent)}}.border-amber-200\\/60{border-color:#fee68599}@supports (color:color-mix(in lab,red,red)){.border-amber-200\\/60{border-color:color-mix(in oklab,var(--color-amber-200) 60%,transparent)}}.border-amber-200\\/70{border-color:#fee685b3}@supports (color:color-mix(in lab,red,red)){.border-amber-200\\/70{border-color:color-mix(in oklab,var(--color-amber-200) 70%,transparent)}}.border-amber-200\\/80{border-color:#fee685cc}@supports (color:color-mix(in lab,red,red)){.border-amber-200\\/80{border-color:color-mix(in oklab,var(--color-amber-200) 80%,transparent)}}.border-amber-500{border-color:var(--color-amber-500)}.border-amber-500\\/20{border-color:#f99c0033}@supports (color:color-mix(in lab,red,red)){.border-amber-500\\/20{border-color:color-mix(in oklab,var(--color-amber-500) 20%,transparent)}}.border-amber-600{border-color:var(--color-amber-600)}.border-blue-100{border-color:var(--color-blue-100)}.border-emerald-100{border-color:var(--color-emerald-100)}.border-emerald-200{border-color:var(--color-emerald-200)}.border-emerald-200\\/60{border-color:#a4f4cf99}@supports (color:color-mix(in lab,red,red)){.border-emerald-200\\/60{border-color:color-mix(in oklab,var(--color-emerald-200) 60%,transparent)}}.border-green-100{border-color:var(--color-green-100)}.border-indigo-100{border-color:var(--color-indigo-100)}.border-purple-100{border-color:var(--color-purple-100)}.border-red-200{border-color:var(--color-red-200)}.border-rose-100{border-color:var(--color-rose-100)}.border-rose-200{border-color:var(--color-rose-200)}.border-rose-200\\/60{border-color:#ffccd399}@supports (color:color-mix(in lab,red,red)){.border-rose-200\\/60{border-color:color-mix(in oklab,var(--color-rose-200) 60%,transparent)}}.border-stone-100{border-color:var(--color-stone-100)}.border-stone-200{border-color:var(--color-stone-200)}.border-stone-200\\/50{border-color:#e7e5e480}@supports (color:color-mix(in lab,red,red)){.border-stone-200\\/50{border-color:color-mix(in oklab,var(--color-stone-200) 50%,transparent)}}.border-stone-200\\/60{border-color:#e7e5e499}@supports (color:color-mix(in lab,red,red)){.border-stone-200\\/60{border-color:color-mix(in oklab,var(--color-stone-200) 60%,transparent)}}.border-stone-200\\/70{border-color:#e7e5e4b3}@supports (color:color-mix(in lab,red,red)){.border-stone-200\\/70{border-color:color-mix(in oklab,var(--color-stone-200) 70%,transparent)}}.border-stone-200\\/80{border-color:#e7e5e4cc}@supports (color:color-mix(in lab,red,red)){.border-stone-200\\/80{border-color:color-mix(in oklab,var(--color-stone-200) 80%,transparent)}}.border-stone-200\\/90{border-color:#e7e5e4e6}@supports (color:color-mix(in lab,red,red)){.border-stone-200\\/90{border-color:color-mix(in oklab,var(--color-stone-200) 90%,transparent)}}.border-stone-300{border-color:var(--color-stone-300)}.border-stone-700{border-color:var(--color-stone-700)}.border-stone-900{border-color:var(--color-stone-900)}.border-teal-100{border-color:var(--color-teal-100)}.border-teal-200{border-color:var(--color-teal-200)}.border-teal-200\\/60{border-color:#96f7e499}@supports (color:color-mix(in lab,red,red)){.border-teal-200\\/60{border-color:color-mix(in oklab,var(--color-teal-200) 60%,transparent)}}.border-transparent{border-color:#0000}.border-violet-100{border-color:var(--color-violet-100)}.border-white{border-color:var(--color-white)}.border-white\\/10{border-color:#ffffff1a}@supports (color:color-mix(in lab,red,red)){.border-white\\/10{border-color:color-mix(in oklab,var(--color-white) 10%,transparent)}}.border-white\\/20{border-color:#fff3}@supports (color:color-mix(in lab,red,red)){.border-white\\/20{border-color:color-mix(in oklab,var(--color-white) 20%,transparent)}}.border-white\\/40{border-color:#fff6}@supports (color:color-mix(in lab,red,red)){.border-white\\/40{border-color:color-mix(in oklab,var(--color-white) 40%,transparent)}}.border-white\\/85{border-color:#ffffffd9}@supports (color:color-mix(in lab,red,red)){.border-white\\/85{border-color:color-mix(in oklab,var(--color-white) 85%,transparent)}}.bg-\\[\\#634832\\]{background-color:#634832}.bg-\\[\\#fafaf9\\]{background-color:#fafaf9}.bg-amber-50{background-color:var(--color-amber-50)}.bg-amber-50\\/40{background-color:#fffbeb66}@supports (color:color-mix(in lab,red,red)){.bg-amber-50\\/40{background-color:color-mix(in oklab,var(--color-amber-50) 40%,transparent)}}.bg-amber-50\\/80{background-color:#fffbebcc}@supports (color:color-mix(in lab,red,red)){.bg-amber-50\\/80{background-color:color-mix(in oklab,var(--color-amber-50) 80%,transparent)}}.bg-amber-50\\/90{background-color:#fffbebe6}@supports (color:color-mix(in lab,red,red)){.bg-amber-50\\/90{background-color:color-mix(in oklab,var(--color-amber-50) 90%,transparent)}}.bg-amber-100{background-color:var(--color-amber-100)}.bg-amber-500{background-color:var(--color-amber-500)}.bg-amber-500\\/10{background-color:#f99c001a}@supports (color:color-mix(in lab,red,red)){.bg-amber-500\\/10{background-color:color-mix(in oklab,var(--color-amber-500) 10%,transparent)}}.bg-amber-600{background-color:var(--color-amber-600)}.bg-black{background-color:var(--color-black)}.bg-black\\/35{background-color:#00000059}@supports (color:color-mix(in lab,red,red)){.bg-black\\/35{background-color:color-mix(in oklab,var(--color-black) 35%,transparent)}}.bg-black\\/50{background-color:#00000080}@supports (color:color-mix(in lab,red,red)){.bg-black\\/50{background-color:color-mix(in oklab,var(--color-black) 50%,transparent)}}.bg-black\\/60{background-color:#0009}@supports (color:color-mix(in lab,red,red)){.bg-black\\/60{background-color:color-mix(in oklab,var(--color-black) 60%,transparent)}}.bg-blue-50{background-color:var(--color-blue-50)}.bg-emerald-50{background-color:var(--color-emerald-50)}.bg-emerald-100{background-color:var(--color-emerald-100)}.bg-emerald-600{background-color:var(--color-emerald-600)}.bg-green-50{background-color:var(--color-green-50)}.bg-indigo-50{background-color:var(--color-indigo-50)}.bg-purple-50{background-color:var(--color-purple-50)}.bg-red-50{background-color:var(--color-red-50)}.bg-red-600{background-color:var(--color-red-600)}.bg-rose-50{background-color:var(--color-rose-50)}.bg-stone-50{background-color:var(--color-stone-50)}.bg-stone-50\\/50{background-color:#fafaf980}@supports (color:color-mix(in lab,red,red)){.bg-stone-50\\/50{background-color:color-mix(in oklab,var(--color-stone-50) 50%,transparent)}}.bg-stone-50\\/80{background-color:#fafaf9cc}@supports (color:color-mix(in lab,red,red)){.bg-stone-50\\/80{background-color:color-mix(in oklab,var(--color-stone-50) 80%,transparent)}}.bg-stone-50\\/90{background-color:#fafaf9e6}@supports (color:color-mix(in lab,red,red)){.bg-stone-50\\/90{background-color:color-mix(in oklab,var(--color-stone-50) 90%,transparent)}}.bg-stone-100{background-color:var(--color-stone-100)}.bg-stone-100\\/70{background-color:#f5f5f4b3}@supports (color:color-mix(in lab,red,red)){.bg-stone-100\\/70{background-color:color-mix(in oklab,var(--color-stone-100) 70%,transparent)}}.bg-stone-100\\/80{background-color:#f5f5f4cc}@supports (color:color-mix(in lab,red,red)){.bg-stone-100\\/80{background-color:color-mix(in oklab,var(--color-stone-100) 80%,transparent)}}.bg-stone-100\\/98{background-color:#f5f5f4fa}@supports (color:color-mix(in lab,red,red)){.bg-stone-100\\/98{background-color:color-mix(in oklab,var(--color-stone-100) 98%,transparent)}}.bg-stone-200{background-color:var(--color-stone-200)}.bg-stone-200\\/70{background-color:#e7e5e4b3}@supports (color:color-mix(in lab,red,red)){.bg-stone-200\\/70{background-color:color-mix(in oklab,var(--color-stone-200) 70%,transparent)}}.bg-stone-200\\/80{background-color:#e7e5e4cc}@supports (color:color-mix(in lab,red,red)){.bg-stone-200\\/80{background-color:color-mix(in oklab,var(--color-stone-200) 80%,transparent)}}.bg-stone-900{background-color:var(--color-stone-900)}.bg-stone-900\\/90{background-color:#1c1917e6}@supports (color:color-mix(in lab,red,red)){.bg-stone-900\\/90{background-color:color-mix(in oklab,var(--color-stone-900) 90%,transparent)}}.bg-stone-950{background-color:var(--color-stone-950)}.bg-teal-50{background-color:var(--color-teal-50)}.bg-transparent{background-color:#0000}.bg-violet-50{background-color:var(--color-violet-50)}.bg-white{background-color:var(--color-white)}.bg-white\\/5{background-color:#ffffff0d}@supports (color:color-mix(in lab,red,red)){.bg-white\\/5{background-color:color-mix(in oklab,var(--color-white) 5%,transparent)}}.bg-white\\/85{background-color:#ffffffd9}@supports (color:color-mix(in lab,red,red)){.bg-white\\/85{background-color:color-mix(in oklab,var(--color-white) 85%,transparent)}}.bg-white\\/90{background-color:#ffffffe6}@supports (color:color-mix(in lab,red,red)){.bg-white\\/90{background-color:color-mix(in oklab,var(--color-white) 90%,transparent)}}.bg-white\\/95{background-color:#fffffff2}@supports (color:color-mix(in lab,red,red)){.bg-white\\/95{background-color:color-mix(in oklab,var(--color-white) 95%,transparent)}}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.from-black{--tw-gradient-from:var(--color-black);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-black\\/60{--tw-gradient-from:#0009}@supports (color:color-mix(in lab,red,red)){.from-black\\/60{--tw-gradient-from:color-mix(in oklab, var(--color-black) 60%, transparent)}}.from-black\\/60{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.via-black{--tw-gradient-via:var(--color-black);--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-black\\/30{--tw-gradient-via:#0000004d}@supports (color:color-mix(in lab,red,red)){.via-black\\/30{--tw-gradient-via:color-mix(in oklab, var(--color-black) 30%, transparent)}}.via-black\\/30{--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-black{--tw-gradient-to:var(--color-black);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-black\\/15{--tw-gradient-to:#00000026}@supports (color:color-mix(in lab,red,red)){.to-black\\/15{--tw-gradient-to:color-mix(in oklab, var(--color-black) 15%, transparent)}}.to-black\\/15{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.fill-amber-300{fill:var(--color-amber-300)}.fill-amber-300\\/20{fill:#ffd23633}@supports (color:color-mix(in lab,red,red)){.fill-amber-300\\/20{fill:color-mix(in oklab,var(--color-amber-300) 20%,transparent)}}.fill-orange-500{fill:var(--color-orange-500)}.fill-white{fill:var(--color-white)}.object-contain{object-fit:contain}.object-cover{object-fit:cover}.p-0{padding:0}.p-0\\.5{padding:calc(var(--spacing) * .5)}.p-1{padding:var(--spacing)}.p-1\\.5{padding:calc(var(--spacing) * 1.5)}.p-2{padding:calc(var(--spacing) * 2)}.p-2\\.5{padding:calc(var(--spacing) * 2.5)}.p-3{padding:calc(var(--spacing) * 3)}.p-3\\.5{padding:calc(var(--spacing) * 3.5)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.p-8{padding:calc(var(--spacing) * 8)}.px-1{padding-inline:var(--spacing)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-3\\.5{padding-inline:calc(var(--spacing) * 3.5)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.px-6{padding-inline:calc(var(--spacing) * 6)}.py-0{padding-block:0}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-3\\.5{padding-block:calc(var(--spacing) * 3.5)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-5{padding-block:calc(var(--spacing) * 5)}.py-6{padding-block:calc(var(--spacing) * 6)}.py-16{padding-block:calc(var(--spacing) * 16)}.pt-1{padding-top:var(--spacing)}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-3\\.5{padding-top:calc(var(--spacing) * 3.5)}.pt-4{padding-top:calc(var(--spacing) * 4)}.pt-6{padding-top:calc(var(--spacing) * 6)}.pr-1{padding-right:var(--spacing)}.pr-3{padding-right:calc(var(--spacing) * 3)}.pr-4{padding-right:calc(var(--spacing) * 4)}.pr-9{padding-right:calc(var(--spacing) * 9)}.pb-1{padding-bottom:var(--spacing)}.pb-1\\.5{padding-bottom:calc(var(--spacing) * 1.5)}.pb-3{padding-bottom:calc(var(--spacing) * 3)}.pb-3\\.5{padding-bottom:calc(var(--spacing) * 3.5)}.pb-4{padding-bottom:calc(var(--spacing) * 4)}.pb-6{padding-bottom:calc(var(--spacing) * 6)}.pb-12{padding-bottom:calc(var(--spacing) * 12)}.pb-16{padding-bottom:calc(var(--spacing) * 16)}.pl-1{padding-left:var(--spacing)}.pl-4{padding-left:calc(var(--spacing) * 4)}.pl-9{padding-left:calc(var(--spacing) * 9)}.pl-10{padding-left:calc(var(--spacing) * 10)}.text-center{text-align:center}.text-left{text-align:left}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.font-serif{font-family:var(--font-serif)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[9px\\]{font-size:9px}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.leading-normal{--tw-leading:var(--leading-normal);line-height:var(--leading-normal)}.leading-relaxed{--tw-leading:var(--leading-relaxed);line-height:var(--leading-relaxed)}.leading-snug{--tw-leading:var(--leading-snug);line-height:var(--leading-snug)}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-tight{--tw-tracking:var(--tracking-tight);letter-spacing:var(--tracking-tight)}.tracking-wider{--tw-tracking:var(--tracking-wider);letter-spacing:var(--tracking-wider)}.break-words{overflow-wrap:break-word}.whitespace-normal{white-space:normal}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-line{white-space:pre-line}.text-amber-300{color:var(--color-amber-300)}.text-amber-400{color:var(--color-amber-400)}.text-amber-500{color:var(--color-amber-500)}.text-amber-600{color:var(--color-amber-600)}.text-amber-700{color:var(--color-amber-700)}.text-amber-800{color:var(--color-amber-800)}.text-amber-900{color:var(--color-amber-900)}.text-amber-900\\/90{color:#7b3306e6}@supports (color:color-mix(in lab,red,red)){.text-amber-900\\/90{color:color-mix(in oklab,var(--color-amber-900) 90%,transparent)}}.text-amber-950{color:var(--color-amber-950)}.text-blue-500{color:var(--color-blue-500)}.text-blue-600{color:var(--color-blue-600)}.text-emerald-500{color:var(--color-emerald-500)}.text-emerald-600{color:var(--color-emerald-600)}.text-emerald-700{color:var(--color-emerald-700)}.text-emerald-800{color:var(--color-emerald-800)}.text-green-600{color:var(--color-green-600)}.text-indigo-500{color:var(--color-indigo-500)}.text-indigo-600{color:var(--color-indigo-600)}.text-orange-500{color:var(--color-orange-500)}.text-pink-500{color:var(--color-pink-500)}.text-purple-500{color:var(--color-purple-500)}.text-purple-600{color:var(--color-purple-600)}.text-red-500{color:var(--color-red-500)}.text-red-600{color:var(--color-red-600)}.text-red-700{color:var(--color-red-700)}.text-rose-500{color:var(--color-rose-500)}.text-rose-600{color:var(--color-rose-600)}.text-rose-700{color:var(--color-rose-700)}.text-sky-500{color:var(--color-sky-500)}.text-stone-100{color:var(--color-stone-100)}.text-stone-100\\/95{color:#f5f5f4f2}@supports (color:color-mix(in lab,red,red)){.text-stone-100\\/95{color:color-mix(in oklab,var(--color-stone-100) 95%,transparent)}}.text-stone-300{color:var(--color-stone-300)}.text-stone-400{color:var(--color-stone-400)}.text-stone-500{color:var(--color-stone-500)}.text-stone-600{color:var(--color-stone-600)}.text-stone-700{color:var(--color-stone-700)}.text-stone-800{color:var(--color-stone-800)}.text-stone-900{color:var(--color-stone-900)}.text-teal-600{color:var(--color-teal-600)}.text-teal-700{color:var(--color-teal-700)}.text-violet-500{color:var(--color-violet-500)}.text-violet-600{color:var(--color-violet-600)}.text-white{color:var(--color-white)}.uppercase{text-transform:uppercase}.underline{text-decoration-line:underline}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-0{opacity:0}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-70{opacity:.7}.opacity-100{opacity:1}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xs{--tw-shadow:0 1px var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-md{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a), 0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-xl{--tw-shadow:0 20px 25px -5px var(--tw-shadow-color,#0000001a), 0 8px 10px -6px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-xs{--tw-shadow:0 1px 2px 0 var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-emerald-600{--tw-shadow-color:oklch(59.6% .145 163.225)}@supports (color:color-mix(in lab,red,red)){.shadow-emerald-600{--tw-shadow-color:color-mix(in oklab, var(--color-emerald-600) var(--tw-shadow-alpha), transparent)}}.shadow-emerald-600\\/25{--tw-shadow-color:#00976740}@supports (color:color-mix(in lab,red,red)){.shadow-emerald-600\\/25{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-emerald-600) 25%, transparent) var(--tw-shadow-alpha), transparent)}}.ring-amber-500{--tw-ring-color:var(--color-amber-500)}.ring-amber-500\\/40{--tw-ring-color:#f99c0066}@supports (color:color-mix(in lab,red,red)){.ring-amber-500\\/40{--tw-ring-color:color-mix(in oklab, var(--color-amber-500) 40%, transparent)}}.ring-amber-600{--tw-ring-color:var(--color-amber-600)}.ring-amber-600\\/30{--tw-ring-color:#dd74004d}@supports (color:color-mix(in lab,red,red)){.ring-amber-600\\/30{--tw-ring-color:color-mix(in oklab, var(--color-amber-600) 30%, transparent)}}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.blur-sm{--tw-blur:blur(var(--blur-sm));filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.brightness-70{--tw-brightness:brightness(70%);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.brightness-90{--tw-brightness:brightness(90%);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.drop-shadow-2xl{--tw-drop-shadow-size:drop-shadow(0 25px 25px var(--tw-drop-shadow-color,#00000026));--tw-drop-shadow:drop-shadow(var(--drop-shadow-2xl));filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.drop-shadow-\\[0_1px_3px_rgba\\(0\\,0\\,0\\,0\\.85\\)\\]{--tw-drop-shadow-size:drop-shadow(0 1px 3px var(--tw-drop-shadow-color,#000000d9));--tw-drop-shadow:var(--tw-drop-shadow-size);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.drop-shadow-\\[0_2px_4px_rgba\\(0\\,0\\,0\\,0\\.85\\)\\]{--tw-drop-shadow-size:drop-shadow(0 2px 4px var(--tw-drop-shadow-color,#000000d9));--tw-drop-shadow:var(--tw-drop-shadow-size);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.filter{filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.backdrop-blur-\\[2px\\]{--tw-backdrop-blur:blur(2px);-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-md{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-sm{--tw-backdrop-blur:blur(var(--blur-sm));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-xs{--tw-backdrop-blur:blur(var(--blur-xs));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-filter{-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.select-none{-webkit-user-select:none;user-select:none}@media (hover:hover){.group-hover\\:scale-103:is(:where(.group):hover *){--tw-scale-x:103%;--tw-scale-y:103%;--tw-scale-z:103%;scale:var(--tw-scale-x) var(--tw-scale-y)}.group-hover\\:bg-amber-100:is(:where(.group):hover *){background-color:var(--color-amber-100)}.group-hover\\:bg-blue-100:is(:where(.group):hover *){background-color:var(--color-blue-100)}.group-hover\\:bg-emerald-100:is(:where(.group):hover *){background-color:var(--color-emerald-100)}.group-hover\\:bg-green-100:is(:where(.group):hover *){background-color:var(--color-green-100)}.group-hover\\:bg-indigo-100:is(:where(.group):hover *){background-color:var(--color-indigo-100)}.group-hover\\:bg-purple-100:is(:where(.group):hover *){background-color:var(--color-purple-100)}.group-hover\\:bg-rose-100:is(:where(.group):hover *){background-color:var(--color-rose-100)}.group-hover\\:bg-stone-200:is(:where(.group):hover *){background-color:var(--color-stone-200)}.group-hover\\:bg-teal-100:is(:where(.group):hover *){background-color:var(--color-teal-100)}.group-hover\\:bg-violet-100:is(:where(.group):hover *){background-color:var(--color-violet-100)}.group-hover\\:text-stone-600:is(:where(.group):hover *){color:var(--color-stone-600)}.group-hover\\:opacity-100:is(:where(.group):hover *){opacity:1}.group-hover\\/rel\\:scale-105:is(:where(.group\\/rel):hover *){--tw-scale-x:105%;--tw-scale-y:105%;--tw-scale-z:105%;scale:var(--tw-scale-x) var(--tw-scale-y)}}.selection\\:bg-amber-200 ::selection{background-color:var(--color-amber-200)}.selection\\:bg-amber-200::selection{background-color:var(--color-amber-200)}@media (hover:hover){.hover\\:scale-105:hover{--tw-scale-x:105%;--tw-scale-y:105%;--tw-scale-z:105%;scale:var(--tw-scale-x) var(--tw-scale-y)}.hover\\:border-amber-500:hover{border-color:var(--color-amber-500)}.hover\\:border-stone-300:hover{border-color:var(--color-stone-300)}.hover\\:border-stone-400:hover{border-color:var(--color-stone-400)}.hover\\:bg-amber-50\\/20:hover{background-color:#fffbeb33}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-amber-50\\/20:hover{background-color:color-mix(in oklab,var(--color-amber-50) 20%,transparent)}}.hover\\:bg-amber-700:hover{background-color:var(--color-amber-700)}.hover\\:bg-black\\/90:hover{background-color:#000000e6}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-black\\/90:hover{background-color:color-mix(in oklab,var(--color-black) 90%,transparent)}}.hover\\:bg-emerald-200:hover{background-color:var(--color-emerald-200)}.hover\\:bg-emerald-700:hover{background-color:var(--color-emerald-700)}.hover\\:bg-red-50:hover{background-color:var(--color-red-50)}.hover\\:bg-red-700:hover{background-color:var(--color-red-700)}.hover\\:bg-stone-50:hover{background-color:var(--color-stone-50)}.hover\\:bg-stone-50\\/50:hover{background-color:#fafaf980}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-stone-50\\/50:hover{background-color:color-mix(in oklab,var(--color-stone-50) 50%,transparent)}}.hover\\:bg-stone-100:hover{background-color:var(--color-stone-100)}.hover\\:bg-stone-200:hover{background-color:var(--color-stone-200)}.hover\\:bg-stone-200\\/60:hover{background-color:#e7e5e499}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-stone-200\\/60:hover{background-color:color-mix(in oklab,var(--color-stone-200) 60%,transparent)}}.hover\\:bg-stone-300:hover{background-color:var(--color-stone-300)}.hover\\:bg-stone-800:hover{background-color:var(--color-stone-800)}.hover\\:bg-stone-900:hover{background-color:var(--color-stone-900)}.hover\\:bg-white:hover{background-color:var(--color-white)}.hover\\:text-emerald-700:hover{color:var(--color-emerald-700)}.hover\\:text-red-500:hover{color:var(--color-red-500)}.hover\\:text-red-600:hover{color:var(--color-red-600)}.hover\\:text-red-700:hover{color:var(--color-red-700)}.hover\\:text-stone-600:hover{color:var(--color-stone-600)}.hover\\:text-stone-700:hover{color:var(--color-stone-700)}.hover\\:text-stone-800:hover{color:var(--color-stone-800)}.hover\\:text-stone-900:hover{color:var(--color-stone-900)}.hover\\:text-stone-950:hover{color:var(--color-stone-950)}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-100:hover{opacity:1}.hover\\:shadow-md:hover{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a), 0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-sm:hover{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus\\:border-amber-500:focus{border-color:var(--color-amber-500)}.focus\\:border-stone-400:focus{border-color:var(--color-stone-400)}.focus\\:ring-2:focus{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus\\:ring-amber-500\\/20:focus{--tw-ring-color:#f99c0033}@supports (color:color-mix(in lab,red,red)){.focus\\:ring-amber-500\\/20:focus{--tw-ring-color:color-mix(in oklab, var(--color-amber-500) 20%, transparent)}}.focus\\:ring-stone-400\\/20:focus{--tw-ring-color:#a6a09b33}@supports (color:color-mix(in lab,red,red)){.focus\\:ring-stone-400\\/20:focus{--tw-ring-color:color-mix(in oklab, var(--color-stone-400) 20%, transparent)}}.focus\\:outline-none:focus{--tw-outline-style:none;outline-style:none}.active\\:scale-95:active{--tw-scale-x:95%;--tw-scale-y:95%;--tw-scale-z:95%;scale:var(--tw-scale-x) var(--tw-scale-y)}.active\\:scale-98:active{--tw-scale-x:98%;--tw-scale-y:98%;--tw-scale-z:98%;scale:var(--tw-scale-x) var(--tw-scale-y)}.active\\:scale-\\[0\\.99\\]:active{scale:.99}.active\\:bg-emerald-800:active{background-color:var(--color-emerald-800)}.disabled\\:opacity-40:disabled{opacity:.4}@media (min-width:40rem){.sm\\:top-2\\.5{top:calc(var(--spacing) * 2.5)}.sm\\:right-2\\.5{right:calc(var(--spacing) * 2.5)}.sm\\:right-5{right:calc(var(--spacing) * 5)}.sm\\:right-6{right:calc(var(--spacing) * 6)}.sm\\:right-auto{right:auto}.sm\\:bottom-6{bottom:calc(var(--spacing) * 6)}.sm\\:bottom-18{bottom:calc(var(--spacing) * 18)}.sm\\:left-0{left:0}.sm\\:left-2\\.5{left:calc(var(--spacing) * 2.5)}.sm\\:left-6{left:calc(var(--spacing) * 6)}.sm\\:col-span-2{grid-column:span 2/span 2}.sm\\:mb-4{margin-bottom:calc(var(--spacing) * 4)}.sm\\:flex{display:flex}.sm\\:inline{display:inline}.sm\\:h-4{height:calc(var(--spacing) * 4)}.sm\\:h-5{height:calc(var(--spacing) * 5)}.sm\\:h-6{height:calc(var(--spacing) * 6)}.sm\\:h-11{height:calc(var(--spacing) * 11)}.sm\\:h-14{height:calc(var(--spacing) * 14)}.sm\\:h-16{height:calc(var(--spacing) * 16)}.sm\\:h-24{height:calc(var(--spacing) * 24)}.sm\\:h-36{height:calc(var(--spacing) * 36)}.sm\\:w-4{width:calc(var(--spacing) * 4)}.sm\\:w-5{width:calc(var(--spacing) * 5)}.sm\\:w-6{width:calc(var(--spacing) * 6)}.sm\\:w-11{width:calc(var(--spacing) * 11)}.sm\\:w-14{width:calc(var(--spacing) * 14)}.sm\\:w-16{width:calc(var(--spacing) * 16)}.sm\\:w-24{width:calc(var(--spacing) * 24)}.sm\\:w-36{width:calc(var(--spacing) * 36)}.sm\\:w-\\[460px\\]{width:460px}.sm\\:w-auto{width:auto}.sm\\:flex-initial{flex:0 auto}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.sm\\:gap-2{gap:calc(var(--spacing) * 2)}.sm\\:gap-3{gap:calc(var(--spacing) * 3)}.sm\\:gap-4{gap:calc(var(--spacing) * 4)}.sm\\:gap-6{gap:calc(var(--spacing) * 6)}.sm\\:rounded-xl{border-radius:var(--radius-xl)}.sm\\:p-1\\.5{padding:calc(var(--spacing) * 1.5)}.sm\\:p-2{padding:calc(var(--spacing) * 2)}.sm\\:p-3{padding:calc(var(--spacing) * 3)}.sm\\:p-3\\.5{padding:calc(var(--spacing) * 3.5)}.sm\\:p-4{padding:calc(var(--spacing) * 4)}.sm\\:p-5{padding:calc(var(--spacing) * 5)}.sm\\:p-6{padding:calc(var(--spacing) * 6)}.sm\\:px-2{padding-inline:calc(var(--spacing) * 2)}.sm\\:px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.sm\\:px-3{padding-inline:calc(var(--spacing) * 3)}.sm\\:px-6{padding-inline:calc(var(--spacing) * 6)}.sm\\:py-1{padding-block:var(--spacing)}.sm\\:py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.sm\\:py-2{padding-block:calc(var(--spacing) * 2)}.sm\\:py-3{padding-block:calc(var(--spacing) * 3)}.sm\\:py-7{padding-block:calc(var(--spacing) * 7)}.sm\\:pt-3{padding-top:calc(var(--spacing) * 3)}.sm\\:pt-4{padding-top:calc(var(--spacing) * 4)}.sm\\:pb-0{padding-bottom:0}.sm\\:pb-8{padding-bottom:calc(var(--spacing) * 8)}.sm\\:text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.sm\\:text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.sm\\:text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.sm\\:text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.sm\\:text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.sm\\:text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.sm\\:text-\\[11px\\]{font-size:11px}.sm\\:whitespace-normal{white-space:normal}}@media (min-width:48rem){.md\\:inline{display:inline}.md\\:w-\\[500px\\]{width:500px}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-5{grid-template-columns:repeat(5,minmax(0,1fr))}.md\\:gap-5{gap:calc(var(--spacing) * 5)}.md\\:gap-6{gap:calc(var(--spacing) * 6)}.md\\:p-4{padding:calc(var(--spacing) * 4)}}@media (min-width:64rem){.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (min-width:80rem){.xl\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}.dark\\:border-amber-400\\/20:where(.dark,.dark *){border-color:#fcbb0033}@supports (color:color-mix(in lab,red,red)){.dark\\:border-amber-400\\/20:where(.dark,.dark *){border-color:color-mix(in oklab,var(--color-amber-400) 20%,transparent)}}.dark\\:border-amber-500:where(.dark,.dark *){border-color:var(--color-amber-500)}.dark\\:border-amber-800\\/60:where(.dark,.dark *){border-color:#953d0099}@supports (color:color-mix(in lab,red,red)){.dark\\:border-amber-800\\/60:where(.dark,.dark *){border-color:color-mix(in oklab,var(--color-amber-800) 60%,transparent)}}.dark\\:border-stone-600:where(.dark,.dark *){border-color:var(--color-stone-600)}.dark\\:border-stone-700:where(.dark,.dark *){border-color:var(--color-stone-700)}.dark\\:border-stone-700\\/60:where(.dark,.dark *){border-color:#44403b99}@supports (color:color-mix(in lab,red,red)){.dark\\:border-stone-700\\/60:where(.dark,.dark *){border-color:color-mix(in oklab,var(--color-stone-700) 60%,transparent)}}.dark\\:border-stone-700\\/80:where(.dark,.dark *){border-color:#44403bcc}@supports (color:color-mix(in lab,red,red)){.dark\\:border-stone-700\\/80:where(.dark,.dark *){border-color:color-mix(in oklab,var(--color-stone-700) 80%,transparent)}}.dark\\:border-stone-800:where(.dark,.dark *){border-color:var(--color-stone-800)}.dark\\:border-white\\/10:where(.dark,.dark *){border-color:#ffffff1a}@supports (color:color-mix(in lab,red,red)){.dark\\:border-white\\/10:where(.dark,.dark *){border-color:color-mix(in oklab,var(--color-white) 10%,transparent)}}.dark\\:border-white\\/20:where(.dark,.dark *){border-color:#fff3}@supports (color:color-mix(in lab,red,red)){.dark\\:border-white\\/20:where(.dark,.dark *){border-color:color-mix(in oklab,var(--color-white) 20%,transparent)}}.dark\\:bg-\\[\\#1c1917\\]:where(.dark,.dark *){background-color:#1c1917}.dark\\:bg-\\[\\#7d5c41\\]:where(.dark,.dark *){background-color:#7d5c41}.dark\\:bg-amber-400:where(.dark,.dark *){background-color:var(--color-amber-400)}.dark\\:bg-amber-400\\/10:where(.dark,.dark *){background-color:#fcbb001a}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-amber-400\\/10:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-amber-400) 10%,transparent)}}.dark\\:bg-amber-950\\/40:where(.dark,.dark *){background-color:#46190166}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-amber-950\\/40:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-amber-950) 40%,transparent)}}.dark\\:bg-stone-100:where(.dark,.dark *){background-color:var(--color-stone-100)}.dark\\:bg-stone-800:where(.dark,.dark *){background-color:var(--color-stone-800)}.dark\\:bg-stone-800\\/50:where(.dark,.dark *){background-color:#29252480}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-800\\/50:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-800) 50%,transparent)}}.dark\\:bg-stone-800\\/80:where(.dark,.dark *){background-color:#292524cc}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-800\\/80:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-800) 80%,transparent)}}.dark\\:bg-stone-800\\/90:where(.dark,.dark *){background-color:#292524e6}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-800\\/90:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-800) 90%,transparent)}}.dark\\:bg-stone-900:where(.dark,.dark *){background-color:var(--color-stone-900)}.dark\\:bg-stone-900\\/80:where(.dark,.dark *){background-color:#1c1917cc}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-900\\/80:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-900) 80%,transparent)}}.dark\\:bg-stone-900\\/85:where(.dark,.dark *){background-color:#1c1917d9}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-900\\/85:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-900) 85%,transparent)}}.dark\\:bg-stone-900\\/90:where(.dark,.dark *){background-color:#1c1917e6}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-900\\/90:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-900) 90%,transparent)}}.dark\\:bg-stone-900\\/95:where(.dark,.dark *){background-color:#1c1917f2}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-900\\/95:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-900) 95%,transparent)}}.dark\\:bg-stone-950\\/98:where(.dark,.dark *){background-color:#0c0a09fa}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-stone-950\\/98:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-stone-950) 98%,transparent)}}.dark\\:bg-white\\/5:where(.dark,.dark *){background-color:#ffffff0d}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-white\\/5:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-white) 5%,transparent)}}.dark\\:bg-white\\/10:where(.dark,.dark *){background-color:#ffffff1a}@supports (color:color-mix(in lab,red,red)){.dark\\:bg-white\\/10:where(.dark,.dark *){background-color:color-mix(in oklab,var(--color-white) 10%,transparent)}}.dark\\:text-amber-300:where(.dark,.dark *){color:var(--color-amber-300)}.dark\\:text-amber-400:where(.dark,.dark *){color:var(--color-amber-400)}.dark\\:text-stone-50:where(.dark,.dark *){color:var(--color-stone-50)}.dark\\:text-stone-100:where(.dark,.dark *){color:var(--color-stone-100)}.dark\\:text-stone-200:where(.dark,.dark *){color:var(--color-stone-200)}.dark\\:text-stone-300:where(.dark,.dark *){color:var(--color-stone-300)}.dark\\:text-stone-400:where(.dark,.dark *){color:var(--color-stone-400)}.dark\\:text-stone-600:where(.dark,.dark *){color:var(--color-stone-600)}.dark\\:text-stone-900:where(.dark,.dark *){color:var(--color-stone-900)}.dark\\:text-white:where(.dark,.dark *){color:var(--color-white)}.dark\\:ring-amber-500\\/30:where(.dark,.dark *){--tw-ring-color:#f99c004d}@supports (color:color-mix(in lab,red,red)){.dark\\:ring-amber-500\\/30:where(.dark,.dark *){--tw-ring-color:color-mix(in oklab, var(--color-amber-500) 30%, transparent)}}@media (hover:hover){.dark\\:hover\\:bg-red-950\\/30:where(.dark,.dark *):hover{background-color:#4608094d}@supports (color:color-mix(in lab,red,red)){.dark\\:hover\\:bg-red-950\\/30:where(.dark,.dark *):hover{background-color:color-mix(in oklab,var(--color-red-950) 30%,transparent)}}.dark\\:hover\\:bg-stone-700:where(.dark,.dark *):hover{background-color:var(--color-stone-700)}.dark\\:hover\\:bg-stone-800:where(.dark,.dark *):hover{background-color:var(--color-stone-800)}.dark\\:hover\\:bg-stone-800\\/60:where(.dark,.dark *):hover{background-color:#29252499}@supports (color:color-mix(in lab,red,red)){.dark\\:hover\\:bg-stone-800\\/60:where(.dark,.dark *):hover{background-color:color-mix(in oklab,var(--color-stone-800) 60%,transparent)}}.dark\\:hover\\:bg-stone-900:where(.dark,.dark *):hover{background-color:var(--color-stone-900)}.dark\\:hover\\:bg-white:where(.dark,.dark *):hover{background-color:var(--color-white)}.dark\\:hover\\:bg-white\\/20:where(.dark,.dark *):hover{background-color:#fff3}@supports (color:color-mix(in lab,red,red)){.dark\\:hover\\:bg-white\\/20:where(.dark,.dark *):hover{background-color:color-mix(in oklab,var(--color-white) 20%,transparent)}}.dark\\:hover\\:text-white:where(.dark,.dark *):hover{color:var(--color-white)}}}:root{--card-bg:#fff;--card-text:#1c1917;--card-border:#e7e5e4cc}html.dark,body.dark,.dark{--card-bg:#1c1917;--card-text:#fafaf9;--card-border:#383431}.aspect-card{aspect-ratio:4/3;width:100%;position:relative;overflow:hidden;box-shadow:none!important;background:0 0!important;border:none!important}.aspect-card img{width:100%;position:absolute;top:0;left:0;object-fit:contain!important;mix-blend-mode:normal!important;height:100%!important;box-shadow:none!important;background:0 0!important;border:none!important}#modal-main-image-zoom-trigger,.aspect-modal-img,.aspect-16\\/10{min-height:220px;aspect-ratio:16/10!important;width:100%!important;box-shadow:none!important;background:#fafaf9!important;border:1px solid #e7e5e4!important;position:relative!important;overflow:hidden!important}.dark #modal-main-image-zoom-trigger,html.dark #modal-main-image-zoom-trigger,.dark .aspect-modal-img,html.dark .aspect-modal-img,.dark .aspect-16\\/10,html.dark .aspect-16\\/10{background:#1c1917!important;border:1px solid #292524!important}#modal-main-image-zoom-trigger img,.aspect-modal-img img,.aspect-16\\/10 img{object-fit:contain!important;mix-blend-mode:normal!important;box-shadow:none!important;background:0 0!important;border:none!important}.modal-product-slide-img{will-change:opacity;backface-visibility:hidden;object-fit:contain!important;width:100%!important;max-width:100%!important;height:100%!important;max-height:100%!important;transition:opacity .2s ease-in-out,visibility .2s ease-in-out,transform .3s!important;position:absolute!important;top:0!important;right:0!important;bottom:0!important;left:0!important}.product-card,.btn-share-card,.btn-favorite-card,.btn-views-card,button{-webkit-tap-highlight-color:transparent!important}.product-card{background-color:var(--card-bg)!important}.product-card .aspect-card,.product-card .aspect-card img,.product-card img,.dark .product-card .aspect-card,.dark .product-card .aspect-card img,.dark .product-card img,.dark .aspect-card,.dark .aspect-card img,.dark .aspect-16\\/10 img{box-shadow:none!important;mix-blend-mode:normal!important;background:0 0!important;border:none!important}@supports not (aspect-ratio:4 / 3){.aspect-card{height:0;padding-bottom:75%}}@supports not (aspect-ratio:16 / 10){.aspect-16\\/10{height:0;padding-bottom:62.5%}}html.dark,body.dark,.dark{color-scheme:dark}.dark body,html.dark body,.dark .catalog-page-bg,html.dark .catalog-page-bg,.dark .admin-page-bg,html.dark .admin-page-bg{color:#f5f5f4!important;background-color:#0c0a09!important}.dark .bg-white,.dark .bg-white\\/95,.dark .bg-white\\/90,.dark .bg-white\\/85{background-color:#1c1917!important}.dark .bg-stone-50,.dark .bg-stone-50\\/40,.dark .bg-stone-50\\/50,.dark .bg-stone-50\\/60,.dark .bg-stone-50\\/70,.dark .bg-stone-50\\/80,.dark .bg-stone-50\\/90,.dark .bg-stone-100,.dark .bg-stone-100\\/50,.dark .bg-stone-100\\/60,.dark .bg-stone-100\\/70,.dark .bg-stone-100\\/80,.dark .bg-stone-100\\/90{background-color:#292524!important}.dark .catalog-page-bg.admin-page-bg,html.dark .catalog-page-bg.admin-page-bg{color:#f5f5f4!important;background-color:#0c0a09!important}.dark .bg-stone-200{background-color:#44403c!important}.dark .hover\\:bg-stone-50\\/50:hover,.dark .hover\\:bg-stone-100:hover,.dark .hover\\:bg-stone-200:hover,.dark .hover\\:bg-stone-200\\/60:hover{background-color:#292524!important}.dark .divide-stone-100>:not([hidden])~:not([hidden]),.dark .divide-stone-200>:not([hidden])~:not([hidden]){border-color:#292524!important}.dark .admin-page-bg input:not([type=color]),.dark .admin-page-bg textarea,.dark .admin-page-bg select{color:#fafaf9!important;background-color:#292524!important;border-color:#44403c!important}.dark .admin-page-bg form.bg-stone-50 input:not([type=color]),.dark .admin-page-bg form.bg-stone-50 textarea,.dark .admin-page-bg form.bg-stone-50 select,.dark .admin-page-bg .bg-stone-50 input:not([type=color]),.dark .admin-page-bg .bg-stone-50 textarea,.dark .admin-page-bg .bg-stone-50 select,.dark .admin-page-bg .bg-stone-50\\/80 input:not([type=color]),.dark .admin-page-bg .bg-stone-50\\/80 textarea,.dark .admin-page-bg .bg-stone-50\\/80 select{color:#fafaf9!important;background-color:#1c1917!important;border-color:#44403c!important}.dark .admin-page-bg input::placeholder,.dark .admin-page-bg textarea::placeholder{color:#78716c!important}.dark .admin-page-bg button.bg-stone-900{color:#fafaf9!important;background-color:#292524!important;border:1px solid #57534e!important}.dark .admin-page-bg button.bg-stone-900:hover{background-color:#383431!important}.dark .admin-page-bg .bg-amber-50,.dark .admin-page-bg .bg-amber-50\\/40,.dark .admin-page-bg .bg-amber-50\\/80,.dark .admin-page-bg .bg-amber-50\\/90,.dark .admin-page-bg .bg-amber-100{color:#fcd34d!important;background-color:#78350f47!important;border-color:#b4530973!important}.dark .admin-page-bg .text-amber-950,.dark .admin-page-bg .text-amber-900,.dark .admin-page-bg .text-amber-900\\/90,.dark .admin-page-bg .text-amber-800,.dark .admin-page-bg .text-amber-700{color:#fcd34d!important}.dark .admin-page-bg .bg-purple-50,.dark .admin-page-bg .bg-indigo-50,.dark .admin-page-bg .bg-blue-50,.dark .admin-page-bg .bg-rose-50,.dark .admin-page-bg .bg-emerald-50,.dark .admin-page-bg .bg-teal-50,.dark .admin-page-bg .bg-violet-50,.dark .admin-page-bg .bg-green-50{background-color:#292524!important;border-color:#383431!important}.dark .text-stone-900{color:#fafaf9!important}.dark .text-stone-800,.dark .text-stone-700{color:#e7e5e4!important}.dark .text-stone-600,.dark .text-stone-500{color:#d6d3d1!important}.dark .text-stone-400{color:#a8a29e!important}.drawer-footer-company{color:#373330!important;font-weight:600!important}.dark .drawer-footer-company,html.dark .drawer-footer-company{color:#e7e5e4!important}.catalog-page-bg,#catalog-app{min-height:100dvh}.catalog-footer{width:100%!important;padding-top:1.5rem!important;padding-bottom:calc(3rem + env(safe-area-inset-bottom,0px))!important;color:#44403c!important;background-color:#fff!important;border-top:1px solid #e7e5e4!important;flex-shrink:0!important;line-height:1.6!important;overflow:visible!important}@media (min-width:640px){.catalog-footer{padding-bottom:calc(2rem + env(safe-area-inset-bottom,0px))!important}}.dark .catalog-footer,html.dark .catalog-footer{color:#d6d3d1!important;background-color:#1c1917!important;border-top-color:#292524!important}.catalog-dropdown-menu{z-index:999!important;background-color:#fff!important;border:1px solid #d6d3d1!important;margin-top:.5rem!important;position:absolute!important;top:100%!important;overflow:hidden!important;box-shadow:0 20px 25px -5px #0000002e,0 8px 10px -6px #0000001f!important}.dark .catalog-dropdown-menu,html.dark .catalog-dropdown-menu{background-color:#1c1917!important;border:1px solid #44403c!important;box-shadow:0 20px 30px -5px #000c,0 10px 15px -5px #000000a6!important}.catalog-dropdown-header{color:#44403c!important;background-color:#f5f5f4!important;border-bottom:1px solid #e7e5e4!important}.dark .catalog-dropdown-header,html.dark .catalog-dropdown-header{color:#e7e5e4!important;background-color:#292524!important;border-bottom:1px solid #44403c!important}.catalog-dropdown-item{color:#292524!important}.catalog-dropdown-item:hover{background-color:#f5f5f4!important}.dark .catalog-dropdown-item,html.dark .catalog-dropdown-item{color:#e7e5e4!important}.dark .catalog-dropdown-item:hover,html.dark .catalog-dropdown-item:hover{background-color:#292524!important}.dark .border-stone-100,.dark .border-stone-200,.dark .border-stone-300,.dark .border-stone-200\\/50,.dark .border-stone-200\\/60,.dark .border-stone-200\\/70,.dark .border-stone-200\\/80,.dark .border-stone-200\\/90{border-color:#383431!important}.dark .aspect-card{background:0 0!important}.dark header.sticky{background-color:#1c1917f5!important;border-color:#292524!important}.dark .cat-pill-inactive,html.dark .cat-pill-inactive{color:#827b76!important;background-color:#1c1a19!important;border:1px solid #302d2b!important}.dark .cat-pill-active,html.dark .cat-pill-active{color:#d49b72!important;background-color:#211f1e!important;border:1px solid #d49b72!important}#btn-scroll-to-top,#btn-scroll-top,#btn-close-product-detail,#btn-close-zoom,.btn-views-card,.btn-share-card,.btn-favorite-card{color:#1c1917!important;background-color:#fff!important;border:1px solid #d6d3d1!important;box-shadow:0 2px 6px #00000014!important}#btn-scroll-to-top:hover,#btn-scroll-top:hover,#btn-close-product-detail:hover,#btn-close-zoom:hover,.btn-favorite-card:hover,.btn-share-card:hover{background-color:#f5f5f4!important;border-color:#a8a29e!important}#btn-scroll-to-top svg,#btn-scroll-top svg,#btn-close-product-detail svg,#btn-close-zoom svg{color:#1c1917!important;stroke:#1c1917!important}.dark #btn-scroll-to-top,.dark #btn-scroll-top,.dark #btn-close-product-detail,.dark #btn-close-zoom,.dark .btn-views-card,.dark .btn-share-card,.dark .btn-favorite-card,html.dark #btn-scroll-to-top,html.dark #btn-scroll-top,html.dark #btn-close-product-detail,html.dark #btn-close-zoom,html.dark .btn-views-card,html.dark .btn-share-card,html.dark .btn-favorite-card,.dark button[onclick*=favClick].btn-favorite-card{color:#fff!important;background-color:#1c1917!important;border:1px solid #44403c!important;box-shadow:0 2px 8px #0006!important}.dark #btn-scroll-to-top:hover,.dark #btn-scroll-top:hover,.dark #btn-close-product-detail:hover,.dark #btn-close-zoom:hover,.dark .btn-favorite-card:hover,.dark .btn-share-card:hover,html.dark #btn-scroll-to-top:hover,html.dark #btn-scroll-top:hover,html.dark #btn-close-product-detail:hover,html.dark #btn-close-zoom:hover,html.dark .btn-favorite-card:hover,html.dark .btn-share-card:hover,.dark button[onclick*=favClick].btn-favorite-card:hover{background-color:#292524!important;border-color:#57534e!important}.dark #btn-scroll-to-top svg,.dark #btn-scroll-top svg,.dark #btn-close-product-detail svg,.dark #btn-close-zoom svg,html.dark #btn-scroll-to-top svg,html.dark #btn-scroll-top svg,html.dark #btn-close-product-detail svg,html.dark #btn-close-zoom svg{color:#fff!important;stroke:#fff!important}#standalone-image-zoom-modal,#image-zoom-modal-overlay{color:#1c1917!important;background-color:#f5f5f4fa!important}.dark #standalone-image-zoom-modal,.dark #image-zoom-modal-overlay,html.dark #standalone-image-zoom-modal,html.dark #image-zoom-modal-overlay{color:#f5f5f4!important;background-color:#0c0a09fa!important}.flame-icon-solid,svg.flame-icon-solid,.flame-icon-solid path,svg.flame-icon-solid path{color:#f97316!important;fill:#f97316!important;stroke:#f97316!important}.icon-eye-neutral,.icon-eye-neutral path,.icon-eye-neutral circle,.btn-views-card svg:not(.flame-icon-solid),.btn-views-card svg:not(.flame-icon-solid) path,.btn-views-card svg:not(.flame-icon-solid) circle{color:#1c1917!important;stroke:#1c1917!important;fill:none!important}.dark .icon-eye-neutral,.dark .icon-eye-neutral path,.dark .icon-eye-neutral circle,html.dark .icon-eye-neutral,html.dark .icon-eye-neutral path,html.dark .icon-eye-neutral circle,.dark .btn-views-card svg:not(.flame-icon-solid),.dark .btn-views-card svg:not(.flame-icon-solid) path,.dark .btn-views-card svg:not(.flame-icon-solid) circle,html.dark .btn-views-card svg:not(.flame-icon-solid),html.dark .btn-views-card svg:not(.flame-icon-solid) path,html.dark .btn-views-card svg:not(.flame-icon-solid) circle{color:#fff!important;stroke:#fff!important;fill:none!important}.btn-views-card span{color:#1c1917!important}.dark .btn-views-card span,html.dark .btn-views-card span{color:#f5f5f4!important}.fav-icon-heart,.fav-icon-heart path,.btn-favorite-card svg,.btn-favorite-card svg path,button[onclick*=favClick].btn-favorite-card svg,button[onclick*=favClick].btn-favorite-card svg path{color:#1c1917!important;stroke:#1c1917!important}.dark .fav-icon-heart,.dark .fav-icon-heart path,html.dark .fav-icon-heart,html.dark .fav-icon-heart path,.dark .btn-favorite-card svg,.dark .btn-favorite-card svg path,html.dark .btn-favorite-card svg,html.dark .btn-favorite-card svg path,.dark button[onclick*=favClick].btn-favorite-card svg,.dark button[onclick*=favClick].btn-favorite-card svg path,html.dark button[onclick*=favClick].btn-favorite-card svg,html.dark button[onclick*=favClick].btn-favorite-card svg path{color:#fff!important;stroke:#fff!important}.fav-icon-heart.fav-is-empty,.fav-icon-heart.fav-is-empty path,.dark .fav-icon-heart.fav-is-empty,.dark .fav-icon-heart.fav-is-empty path,html.dark .fav-icon-heart.fav-is-empty,html.dark .fav-icon-heart.fav-is-empty path{fill:none!important}.fav-icon-heart.fav-is-active,.fav-icon-heart.fav-is-active path,.dark .fav-icon-heart.fav-is-active,.dark .fav-icon-heart.fav-is-active path,html.dark .fav-icon-heart.fav-is-active,html.dark .fav-icon-heart.fav-is-active path{fill:#ef4444!important}.icon-share-neutral,.icon-share-neutral circle,.icon-share-neutral line,.icon-share-neutral path,.btn-share-card svg,.btn-share-card svg circle,.btn-share-card svg line,.btn-share-card svg path,button[onclick*=shareProductClick].btn-share-card svg{color:#1c1917!important;stroke:#1c1917!important;fill:none!important}.dark .icon-share-neutral,.dark .icon-share-neutral circle,.dark .icon-share-neutral line,.dark .icon-share-neutral path,html.dark .icon-share-neutral,html.dark .icon-share-neutral circle,html.dark .icon-share-neutral line,html.dark .icon-share-neutral path,.dark .btn-share-card svg,.dark .btn-share-card svg circle,.dark .btn-share-card svg line,.dark .btn-share-card svg path,html.dark .btn-share-card svg,html.dark .btn-share-card svg circle,html.dark .btn-share-card svg line,html.dark .btn-share-card svg path,.dark button[onclick*=shareProductClick].btn-share-card svg,html.dark button[onclick*=shareProductClick].btn-share-card svg{color:#fff!important;stroke:#fff!important;fill:none!important}.dark #standalone-product-modal button[onclick*=favClick],.dark #product-detail-modal button[onclick*=toggleFavorite]{color:#f5f5f4!important;background-color:#292524!important;border-color:#44403c!important}.dark #standalone-product-modal button[onclick*=favClick]:hover,.dark #product-detail-modal button[onclick*=toggleFavorite]:hover{background-color:#383431!important}.dark #btn-theme-toggle,.dark #btn-header-menu{color:#f5f5f4!important;background-color:#292524e6!important;border:1px solid #44403c!important}.dark #btn-theme-toggle:hover,.dark #btn-header-menu:hover{background-color:#44403c!important}.dark input#search-input{color:#f5f5f4!important;background-color:#1c1917!important;border-color:#383431!important}.dark input#search-input::placeholder{color:#78716c!important}html.modal-scroll-locked,body.modal-scroll-locked{overscroll-behavior:none!important;overscroll-behavior-y:none!important;overflow:hidden!important}#standalone-product-modal,#standalone-modal-body,#standalone-image-zoom-modal,#zoom-img-container,#drawer-overlay,#drawer-panel,#promo-detail-modal,#standalone-info-modal,#exit-confirm-modal-overlay,#product-detail-modal-overlay,#product-detail-modal-card,#image-zoom-modal-overlay,.modal-overscroll-contain,#product-detail-modal-overlay .overflow-y-auto,#promo-detail-modal .overflow-y-auto,#standalone-info-modal .overflow-y-auto,#drawer-panel .overflow-y-auto{-webkit-overflow-scrolling:touch;overscroll-behavior:contain!important;overscroll-behavior-y:contain!important}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-scroll-snap-strictness{syntax:"*";inherits:false;initial-value:proximity}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-divide-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@keyframes pulse{50%{opacity:.5}}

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

`;function Dy(e,t=[]){const a=e.design||{primaryColor:"#8c6d58",fontFamily:"serif"},o=JSON.stringify({project:e,customBlocks:t}).replace(/<\/script>/gi,"<\\/script>");a.primaryColor;const n=a.fontFamily||"serif",r=n==="serif"?"font-serif":n==="mono"?"font-mono":"font-sans";return`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="fo-verify" content="a6374b0a-b4b5-480c-9127-f396cff2fa82" />
  <title>${My(e.name)}</title>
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
    ${zy}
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

      var GLOBAL_COUNTER_NAMESPACE = 'catalogo-madera-laser';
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
                productViews[id] = data.value;
                updateViewsDOM(id, data.value);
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
          var v = productViews[item.id] || item.views || item.viewsCount || 0;
          if (v > maxViews) maxViews = v;
        });

        products.forEach(function(item) {
          var v = productViews[item.id] || item.views || item.viewsCount || 0;
          var isTop = maxViews > 0 && v === maxViews;

          var iconEl = document.getElementById('view-icon-' + item.id);
          if (iconEl) {
            iconEl.innerHTML = isTop ? flameSvg : eyeSvg;
          }
        });
      }

      function incrementViews(productId) {
        var key = cleanKey(productId);
        productViews[productId] = (productViews[productId] || 0) + 1;
        updateViewsDOM(productId, productViews[productId]);

        var url = ABACUS_BASE_URL + '/hit/' + encodeURIComponent(GLOBAL_COUNTER_NAMESPACE) + '/' + encodeURIComponent(key);
        fetchWithBackoff(url, 1)
          .then(function(res) { return res.ok ? res.json() : null; })
          .then(function(data) {
            if (data && typeof data.value === 'number') {
              productViews[productId] = data.value;
              updateViewsDOM(productId, data.value);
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

      // Armar entradas de historial en cada gesto real del usuario (requerido por Chrome Android para no saltar estados en popstate)
      ['click', 'touchend', 'pointerup', 'keydown'].forEach(function(evtName) {
        document.addEventListener(evtName, function() {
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
              '<button type="button" id="btn-exit-confirm" onclick="confirmExit()" class="flex-1 px-4 py-2.5 text-sm font-semibold text-white rounded-xl shadow-md transition-all cursor-pointer active:scale-95" style="background-color: ' + primaryColor + '">Salir</button>',
            '</div>',
          '</div>'
        ].join('');

        document.body.appendChild(div);
        syncBodyScrollLock();
      };

      window.confirmExit = function() {
        isExitingApp = true;
        var overlay = document.getElementById('exit-confirm-modal-overlay');
        if (overlay) overlay.remove();
        try {
          window.close();
        } catch (e) {}
        try {
          if (historyGuardCount > 0) {
            history.go(-(historyGuardCount + 1));
          }
        } catch (e) {}
        setTimeout(function() {
          window.location.replace('about:blank');
        }, 120);
      };

      // Manejo jerárquico y basado en pila (navStack) del botón físico "Atrás" de Android
      window.handleAndroidBackButton = function() {
        // 1. Si el usuario está en el ZOOM de una imagen: CERRAR el zoom y volver a la vista detallada (SIN preguntar)
        var zoomModal = document.getElementById('standalone-image-zoom-modal');
        if (zoomModal) {
          window.closeImageZoomModal();
          return;
        }

        // 2. Si el modal de confirmación de SALIDA ya está visible: CERRARLO y quedarse en el catálogo
        var exitOverlay = document.getElementById('exit-confirm-modal-overlay') || document.getElementById('standalone-exit-modal');
        if (exitOverlay) {
          window.closeExitModal();
          return;
        }

        // 3. Si el usuario está en la VISTA DETALLADA de un producto: CERRAR la vista detallada y volver al catálogo (o favoritos) (SIN preguntar)
        var prodModal = document.getElementById('standalone-product-modal');
        if (prodModal || selectedProduct) {
          window.closeProductDetailModal();
          return;
        }

        // 4. Si el usuario está en una PROMOCIÓN detallada: CERRAR el modal de promoción (SIN preguntar)
        var promoModal = document.getElementById('promo-detail-modal');
        if (promoModal) {
          window.closePromoDetailModal();
          return;
        }

        // 5. Si hay un modal de INFORMACIÓN abierto (company, about, how_it_works): CERRARLO y regresar a la pantalla principal (NO al menú de opciones)
        var infoModal = document.getElementById('standalone-info-modal');
        if (infoModal) {
          window.closeInfoModal();
          return;
        }

        // 6. Si el MENÚ hamburguesa está abierto: CERRAR el menú (SIN preguntar)
        var drawer = document.getElementById('drawer-overlay');
        if (drawer) {
          window.closeMainMenu();
          return;
        }

        // 7. Si el menú desplegable de ordenamiento o cuadrícula está abierto: CERRARLO (SIN preguntar)
        if (isSortMenuOpen || isGridMenuOpen) {
          isSortMenuOpen = false;
          isGridMenuOpen = false;
          removeNavView('dropdown');
          render();
          return;
        }

        // 8. Desapilar sub-vistas/estados del catálogo en el orden exacto en que fueron abiertos (LIFO)
        while (navStack.length > 0) {
          var lastView = navStack.pop();
          if (lastView === 'favorites' && showOnlyFavorites) {
            showOnlyFavorites = false;
            openedFromMenu = false;
            render();
            return;
          }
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

        // 9. Respaldo por si algún estado secundario del catálogo sigue activo fuera de la pila:
        if (showOnlyFavorites) {
          showOnlyFavorites = false;
          openedFromMenu = false;
          render();
          return;
        }
        if (searchQuery) {
          searchQuery = '';
          var sInp = document.getElementById('search-input');
          if (sInp) sInp.value = '';
          render();
          return;
        }
        if (currentCategory !== 'TODOS') {
          currentCategory = 'TODOS';
          render();
          return;
        }
        if (currentSort !== 'default') {
          currentSort = 'default';
          render();
          return;
        }

        // 10. Si NO hay sub-vistas abiertas y el usuario está en la PANTALLA PRINCIPAL: MOSTRAR confirmación de salida
        if (typeof window.openExitModal === 'function') {
          window.openExitModal();
        }
      };

      // Inicializar estados base en el historial e interceptar popstate
      try {
        pushHistoryEntry('init_1');
        pushHistoryEntry('init_2');
        window.addEventListener('popstate', function(event) {
          if (isExitingApp) return;
          if (historyGuardCount > 0) {
            historyGuardCount--;
          }
          if (historyGuardCount < 2) {
            pushHistoryEntry('fallback');
          }
          window.handleAndroidBackButton();
        });
      } catch(e) {}

      function render() {
        var app = document.getElementById('catalog-app');
        var filtered = products.filter(function(p) {
          var matchSearch = !searchQuery ||
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
            (p.material && p.material.toLowerCase().includes(searchQuery.toLowerCase()));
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
            var countA = productViews[a.id] || a.views || a.viewsCount || 0;
            var countB = productViews[b.id] || b.views || b.viewsCount || 0;
            return countB - countA;
          });
        }

        // Banner y Logo HTML
        var bannerImage = design.bannerImage ? design.bannerImage.trim() : '';
        var hasLogo = !!logoImage;

        var bannerBgHtml = '';
        if (bannerImage) {
          var imgFilterClass = hasLogo ? 'blur-sm brightness-70 scale-105' : 'brightness-90';
          var overlayClass = hasLogo
            ? 'bg-black/35 backdrop-blur-[2px]'
            : 'bg-gradient-to-r from-black/60 via-black/30 to-black/15';
          bannerBgHtml = '<img src="' + bannerImage + '" alt="" class="absolute inset-0 w-full h-full object-cover transition-all ' + imgFilterClass + '" />' +
            '<div class="absolute inset-0 ' + overlayClass + '"></div>';
        }

        var logoHtml = '';
        if (logoImage) {
          var logoContainerClass = bannerImage
            ? 'w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden shrink-0 flex items-center justify-center bg-white/95 border-2 border-white/85 shadow-lg'
            : 'w-11 h-11 rounded-xl overflow-hidden bg-stone-100 border border-stone-200/90 shrink-0 shadow-2xs flex items-center justify-center';
          logoHtml = '<div class="' + logoContainerClass + '"><img src="' + logoImage + '" class="w-full h-full object-contain p-0.5" alt="" /></div>';
        }

        var titleHtml = (project.name && project.name.trim())
          ? '<h1 class="text-lg sm:text-2xl font-bold tracking-tight truncate leading-tight transition-colors ' + (bannerImage ? 'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]' : 'text-stone-900') + '">' + escapeHtml(project.name) + '</h1>'
          : '';

        var subtitleHtml = (subtitle && subtitle.trim())
          ? '<p class="text-xs sm:text-sm truncate leading-normal mt-0.5 transition-colors ' + (bannerImage ? 'text-stone-100/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]' : 'text-stone-600 dark:text-stone-300 font-medium') + '">' + escapeHtml(subtitle) + '</p>'
          : '';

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
            var badgeHtml = (promo.badge && promo.badge.trim())
              ? '<span class="px-2 py-0.5 bg-amber-100 text-amber-900 rounded-md text-[10px] font-bold uppercase">' + escapeHtml(promo.badge) + '</span>'
              : '';
            var titleHtml = (promo.title && promo.title.trim())
              ? '<h3 class="font-bold text-sm sm:text-base text-stone-900 truncate">' + escapeHtml(promo.title) + '</h3>'
              : '';
            var contentHtml = (promo.content && promo.content.trim())
              ? '<p class="text-xs text-stone-600 line-clamp-2 leading-relaxed">' + escapeHtml(promo.content) + '</p>'
              : '';

            var cardWidthClass = validPromos.length === 1
              ? 'w-full'
              : 'w-[85%] sm:w-[460px] md:w-[500px] shrink-0 snap-start';

            return '<div onclick="openPromoDetail(\\'' + promo.id + '\\')" class="bg-white rounded-2xl p-4 border border-stone-200/70 shadow-xs flex items-center gap-4 relative overflow-hidden cursor-pointer hover:border-stone-300 hover:shadow-md transition-all active:scale-[0.99] ' + cardWidthClass + '" title="Ver detalle de la promoción">' +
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

        var html = [
          '<header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs">',
            '<div class="relative overflow-hidden transition-all ' + (bannerImage ? 'py-5 sm:py-7 px-4 sm:px-6' : 'py-3.5 px-4 sm:px-6') + '">',
              bannerBgHtml,
              '<div class="max-w-7xl mx-auto flex items-center justify-between gap-4 relative z-10">',
                '<div class="flex items-center gap-3.5 min-w-0">',
                  logoHtml,
                  '<div class="min-w-0">',
                    titleHtml,
                    subtitleHtml,
                  '</div>',
                '</div>',
                '<div class="flex items-center gap-1.5 sm:gap-2 shrink-0">',
                  '<!-- AJUSTE 4: Botón Modo Claro / Oscuro (Sol / Luna) al lado del menú hamburguesa -->',
                  '<button type="button" id="btn-theme-toggle" onclick="toggleTheme()" class="p-2 rounded-xl transition-colors cursor-pointer ' + (bannerImage ? 'bg-white/85 hover:bg-white text-stone-800 shadow-sm' : 'text-stone-700 hover:bg-stone-100') + '" title="' + (currentTheme === 'dark' ? 'Modo oscuro activado (clic para cambiar a claro)' : 'Modo claro activado (clic para cambiar a oscuro)') + '" aria-label="' + (currentTheme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro') + '">',
                    (currentTheme === 'dark'
                      ? '<svg class="w-6 h-6 text-amber-300 fill-amber-300/20" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
                      : '<svg class="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
                    ),
                  '</button>',
                  '<button type="button" id="btn-header-menu" onclick="openMainMenu(event)" class="p-2 rounded-xl transition-colors cursor-pointer ' + (bannerImage ? 'bg-white/85 hover:bg-white text-stone-800 shadow-sm' : 'text-stone-700 hover:bg-stone-100') + '" aria-label="Abrir Menú">',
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
                  var v = productViews[item.id] || item.views || item.viewsCount || 0;
                  if (v > maxViews) maxViews = v;
                });

                return filtered.map(function(p) {
                  var isFav = favorites.indexOf(p.id) >= 0;
                  var views = productViews[p.id] || 0;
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

        var badgeHtml = promo.badge && promo.badge.trim()
          ? '<span class="px-2.5 py-1 bg-amber-100 text-amber-900 rounded-md text-xs font-bold uppercase tracking-wider">' + escapeHtml(promo.badge) + '</span>'
          : '<span class="px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200/60 rounded-md text-xs font-bold uppercase tracking-wider">Promoción Especial</span>';

        var imgHtml = promo.image && promo.image.trim()
          ? '<div class="w-full rounded-2xl overflow-hidden bg-stone-50 border border-stone-200/60 flex items-center justify-center max-h-72 mb-4"><img src="' + promo.image + '" alt="' + escapeHtml(promo.title || '') + '" class="w-full max-h-72 object-contain" /></div>'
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
              '<h2 class="text-xl sm:text-2xl font-bold text-stone-900 leading-snug">' + escapeHtml(promo.title || 'Detalle de la Promoción') + '</h2>',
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
        selectedProduct = p;
        currentImgIndex = 0;
        window.currentImgIndex = 0;
        var pImgs = getProductImagesList(p);
        if (pImgs.length > 0) {
          preloadProductImages(pImgs);
        }
        pushNavView('detail');
        incrementViews(p.id);
        renderProductModal();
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

      function renderProductModal() {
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
        var views = productViews[p.id] || 1;
        var isFav = favorites.indexOf(p.id) >= 0;

        // Top viewed calculation
        var maxViews = 0;
        products.forEach(function(item) {
          var v = productViews[item.id] || item.views || item.viewsCount || 0;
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
          var candViews = productViews[cand.id] || cand.views || cand.viewsCount || 0;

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
        } else {
          var newBody = div.querySelector('#standalone-modal-body');
          if (newBody && prevScrollTop > 0) {
            newBody.scrollTop = prevScrollTop;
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
    })();
  <\/script>
</body>
</html>`}function My(e){return e?e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function zm(e,t,a="text/html;charset=utf-8"){try{const o=new Blob([t],{type:a}),n=URL.createObjectURL(o),r=document.createElement("a");r.href=n,r.download=e,document.body.appendChild(r),r.click(),setTimeout(()=>{document.body.removeChild(r),URL.revokeObjectURL(n)},200)}catch(o){console.error("Error downloading file:",o)}}function Ty({project:e,customBlocks:t,onOpenImport:a,onImportText:o,isOpen:n,onToggle:r}){var te,D;const[i,s]=j.useState(!0),c=n!==void 0?!n:i,d=j.useRef(null),[g,b]=j.useState(!1),[m,h]=j.useState(!1),[y,k]=j.useState(!1),[S,p]=j.useState(null),[f,v]=j.useState(null),x=j.useRef(null);j.useEffect(()=>{c||wt(d.current,30)},[c]);const C=()=>{r?r():s(!i)},B=()=>{const F=Dy(e,t);zm("index.html",F,"text/html;charset=utf-8"),b(!0),setTimeout(()=>b(!1),3e3)},A=()=>{const F=b1(e,t),M=(e.name||"catalogo").replace(/[^a-zA-Z0-9_-]/g,"_").toLowerCase();zm(`${M}_backup.json`,F,"application/json;charset=utf-8"),h(!0),setTimeout(()=>h(!1),3e3)},U=()=>{p(null),x.current&&(x.current.value="",x.current.click())},Y=F=>{var N;const M=(N=F.target.files)==null?void 0:N[0];if(!M)return;p(null);const H=new FileReader;H.onload=L=>{var G;const O=(G=L.target)==null?void 0:G.result;try{const J=v1(O||"");v({fileName:M.name,extractedJson:J.extractedJson,project:J.project,customBlocks:J.customBlocks})}catch(J){p(J.message||"El archivo HTML no contiene datos válidos del catálogo")}},H.onerror=()=>{p("El archivo HTML no contiene datos válidos del catálogo")},H.readAsText(M,"UTF-8"),F.target.value=""},V=()=>{!f||!o||(o(f.extractedJson),v(null),p(null),k(!0),setTimeout(()=>k(!1),3500))};return l.jsxs("div",{ref:d,className:"bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden",children:[l.jsxs("button",{type:"button",onClick:C,className:"w-full flex items-center justify-between text-left group cursor-pointer gap-3",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[l.jsx("div",{className:"p-2.5 bg-amber-50 border border-amber-200/60 rounded-xl text-amber-700 group-hover:bg-amber-100 transition-colors shrink-0",children:l.jsx(Nm,{className:"w-5 h-5"})}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[l.jsx("h3",{className:"font-bold text-stone-900 text-base",children:"Exportación"}),l.jsx("span",{className:"px-2 py-0.5 bg-amber-50 border border-amber-200/60 text-amber-800 rounded-full text-xs font-semibold",children:"HTML Autónomo"})]}),l.jsx("p",{className:"text-xs text-stone-500 truncate sm:whitespace-normal",children:"Descarga del catálogo web autónomo y copias de seguridad"})]})]}),l.jsx("div",{className:"p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0",children:c?l.jsx(ia,{className:"w-5 h-5"}):l.jsx(sa,{className:"w-5 h-5"})})]}),!c&&l.jsxs("div",{className:"mt-5 pt-4 border-t border-stone-100 space-y-4 animate-fadeIn",children:[l.jsxs("div",{className:"p-4 bg-stone-50/80 rounded-xl border border-stone-200/70",children:[l.jsx("h4",{className:"text-xs font-bold text-stone-800 uppercase tracking-wider mb-1",children:"Catálogo Web Independiente"}),l.jsx("p",{className:"text-xs text-stone-600 leading-relaxed",children:"Genera un archivo .html único, ligero y 100% autónomo con todos tus productos, imágenes y el contador de vistas sincronizado en tiempo real vía API. No requiere servidores ni bases de datos."})]}),l.jsxs("div",{className:"flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1",children:[l.jsxs("button",{type:"button",id:"btn-export-html",onClick:B,className:"flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer transform active:scale-98",children:[g?l.jsx(er,{className:"w-4 h-4 text-white"}):l.jsx(Nm,{className:"w-4 h-4"}),l.jsx("span",{children:g?"¡Catálogo Exportado!":"Exportar Catálogo HTML"})]}),l.jsxs("button",{type:"button",id:"btn-export-json",onClick:A,className:"flex items-center justify-center gap-2 px-4 py-3 bg-stone-100 hover:bg-stone-200 border border-stone-200 text-stone-800 rounded-xl text-xs font-bold transition-colors cursor-pointer",children:[m?l.jsx(er,{className:"w-4 h-4 text-emerald-600"}):l.jsx(kg,{className:"w-4 h-4 text-stone-600"}),l.jsx("span",{children:m?"¡JSON Guardado!":"Copia de Seguridad JSON"})]}),a&&l.jsxs("button",{type:"button",id:"btn-restore-json",onClick:a,className:"flex items-center justify-center gap-2 px-4 py-3 bg-stone-100 hover:bg-stone-200 border border-stone-200 text-stone-700 rounded-xl text-xs font-bold transition-colors cursor-pointer",title:"Restaurar copia de seguridad JSON",children:[l.jsx(fi,{className:"w-4 h-4 text-stone-600"}),l.jsx("span",{children:"Restaurar Copia JSON"})]}),l.jsxs("button",{type:"button",id:"btn-import-html",onClick:U,className:"flex items-center justify-center gap-2 px-4 py-3 bg-stone-100 hover:bg-stone-200 border border-stone-200 text-stone-700 rounded-xl text-xs font-bold transition-colors cursor-pointer",title:"Importar catálogo desde un archivo HTML exportado previamente",children:[y?l.jsx(er,{className:"w-4 h-4 text-emerald-600"}):l.jsx(Cm,{className:"w-4 h-4 text-stone-600"}),l.jsx("span",{children:y?"¡HTML Restaurado!":"Importar HTML"})]}),l.jsx("input",{ref:x,type:"file",id:"input-import-html-file",accept:".html,.htm,text/html",onChange:Y,className:"hidden"})]}),S&&l.jsxs("div",{id:"html-import-error-banner",className:"p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-center justify-between gap-2 text-xs text-red-700 animate-fadeIn",children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx(pg,{className:"w-4 h-4 shrink-0 text-red-600"}),l.jsx("span",{className:"font-semibold",children:S})]}),l.jsx("button",{type:"button",onClick:()=>p(null),className:"p-1 text-red-500 hover:text-red-700 rounded-lg cursor-pointer",children:l.jsx(xt,{className:"w-4 h-4"})})]}),y&&l.jsxs("div",{id:"html-import-success-banner",className:"p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-xs text-emerald-800 font-semibold animate-fadeIn",children:[l.jsx(er,{className:"w-4 h-4 shrink-0 text-emerald-600"}),l.jsx("span",{children:"¡Catálogo restaurado correctamente desde el archivo HTML! Todos los productos, categorías, etiquetas, promociones y ajustes se han cargado."})]})]}),f&&l.jsx("div",{id:"modal-confirm-html-restore",className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn",children:l.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-stone-200 flex flex-col space-y-4",children:[l.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-stone-100",children:[l.jsxs("div",{className:"flex items-center gap-2.5",children:[l.jsx("div",{className:"p-2 bg-amber-50 border border-amber-200/70 rounded-xl text-amber-700",children:l.jsx(Cm,{className:"w-5 h-5"})}),l.jsx("h3",{className:"text-base font-bold text-stone-900",children:"Confirmar restauración desde HTML"})]}),l.jsx("button",{type:"button",onClick:()=>v(null),className:"p-1 rounded-lg text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors cursor-pointer",children:l.jsx(xt,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"space-y-3 text-xs text-stone-600 leading-relaxed",children:[l.jsxs("p",{children:["¿Estás seguro de que deseas restaurar el catálogo desde el archivo"," ",l.jsx("strong",{className:"text-stone-900",children:f.fileName}),"?"]}),l.jsxs("div",{className:"p-3.5 bg-stone-50 rounded-xl border border-stone-200/80 space-y-1.5",children:[l.jsxs("div",{className:"flex justify-between",children:[l.jsx("span",{className:"text-stone-500",children:"Nombre del catálogo:"}),l.jsx("span",{className:"font-bold text-stone-900",children:f.project.name||"Sin nombre"})]}),l.jsxs("div",{className:"flex justify-between",children:[l.jsx("span",{className:"text-stone-500",children:"Productos incluidos:"}),l.jsx("span",{className:"font-bold text-stone-900",children:((te=f.project.products)==null?void 0:te.length)||0})]}),l.jsxs("div",{className:"flex justify-between",children:[l.jsx("span",{className:"text-stone-500",children:"Categorías:"}),l.jsx("span",{className:"font-bold text-stone-900",children:Math.max(0,(f.project.categories||[]).filter(F=>F!=="TODOS").length)})]}),l.jsxs("div",{className:"flex justify-between",children:[l.jsx("span",{className:"text-stone-500",children:"Promociones / Bloques:"}),l.jsx("span",{className:"font-bold text-stone-900",children:((D=f.customBlocks)==null?void 0:D.length)||0})]})]}),l.jsx("p",{className:"text-[11px] text-amber-800 bg-amber-50/90 border border-amber-200/70 rounded-xl p-2.5",children:"Al confirmar, los datos actuales del gestor se reemplazarán por los datos extraídos del archivo HTML."})]}),l.jsxs("div",{className:"flex justify-end gap-2 pt-3 border-t border-stone-100",children:[l.jsx("button",{type:"button",id:"btn-cancel-html-restore",onClick:()=>v(null),className:"px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer",children:"Cancelar"}),l.jsx("button",{type:"button",id:"btn-confirm-html-restore",onClick:V,className:"px-4 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-xl shadow-sm transition-colors cursor-pointer",children:"Confirmar y Restaurar"})]})]})})]})}function Oy({isOpen:e,onClose:t,onImportText:a}){const[o,n]=j.useState(""),[r,i]=j.useState(null);if(!e)return null;const s=d=>{var m;const g=(m=d.target.files)==null?void 0:m[0];if(!g)return;i(null);const b=new FileReader;b.onload=h=>{var k;const y=(k=h.target)==null?void 0:k.result;y&&n(y)},b.onerror=()=>i("Error al leer el archivo seleccionado."),b.readAsText(g)},c=()=>{if(!o.trim()){i("Por favor pega el contenido JSON o sube un archivo.");return}try{Xd(o),a(o),n(""),i(null),t()}catch(d){i(d.message||"El texto no es un respaldo JSON válido. Revisa el formato e inténtalo nuevamente.")}};return l.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn",children:l.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 border border-stone-100 flex flex-col max-h-[90vh]",children:[l.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-stone-100",children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx(kg,{className:"w-5 h-5 text-amber-600"}),l.jsx("h3",{className:"text-lg font-bold text-stone-900",children:"Restaurar Catálogo desde JSON"})]}),l.jsx("button",{onClick:t,className:"p-1 rounded-lg text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors",children:l.jsx(xt,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"mt-4 space-y-4 flex-1 overflow-y-auto",children:[l.jsx("p",{className:"text-xs text-stone-500 leading-relaxed",children:"Carga tu archivo de respaldo JSON (100% offline) para recuperar automáticamente la información de empresa, mensajes de WhatsApp, datos del catálogo, menú de opciones, productos con sus imágenes, categorías, etiquetas, promociones y diseño."}),l.jsx("div",{children:l.jsxs("label",{className:"flex flex-col items-center justify-center border-2 border-dashed border-stone-300 hover:border-amber-500 rounded-xl p-4 cursor-pointer transition-colors bg-stone-50/50 hover:bg-amber-50/20",children:[l.jsx(fi,{className:"w-6 h-6 text-stone-400 mb-1"}),l.jsx("span",{className:"text-xs font-semibold text-stone-700",children:"Seleccionar archivo .json"}),l.jsx("span",{className:"text-[11px] text-stone-400",children:"o arrástralo aquí"}),l.jsx("input",{type:"file",accept:".json,.html",onChange:s,className:"hidden"})]})}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-medium text-stone-700 mb-1",children:"O pega el texto JSON directamente:"}),l.jsx("textarea",{rows:6,value:o,onChange:d=>{n(d.target.value),i(null)},placeholder:'{"version": "26.0", "project": { ... }}',className:"w-full text-xs font-mono p-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"})]}),r&&l.jsxs("div",{className:"p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2 text-xs text-red-600",children:[l.jsx(pg,{className:"w-4 h-4 shrink-0 mt-0.5"}),l.jsx("span",{children:r})]})]}),l.jsxs("div",{className:"flex justify-end gap-2 pt-4 border-t border-stone-100 mt-4",children:[l.jsx("button",{type:"button",onClick:t,className:"px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-100 rounded-xl transition-colors",children:"Cancelar"}),l.jsx("button",{type:"button",onClick:c,className:"px-4 py-2 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-xl shadow-sm transition-colors cursor-pointer",children:"Restaurar Catálogo"})]})]})})}function Dm(e){var g,b,m,h,y;const t=new Map(Rt.map(k=>[k.id,k])),a=e.menuOptions&&e.menuOptions.length>0?e.menuOptions.map(k=>{const S=t.get(k.id);return{...S,...k,label:k.label!==void 0?k.label:(S==null?void 0:S.label)||"",iconName:k.iconName||(S==null?void 0:S.iconName)||"Info",visible:k.visible!==void 0?k.visible:(S==null?void 0:S.visible)??!0,color:k.color||(S==null?void 0:S.color)||(k.id==="favorites"||k.id==="share"?"neutral":void 0),steps:k.steps&&k.steps.length>0?k.steps:S==null?void 0:S.steps}}):Rt,o=a.find(k=>k.id==="whatsapp"),n=((g=e.messages)==null?void 0:g.contactWhatsapp)!==void 0?e.messages.contactWhatsapp:(o==null?void 0:o.content)!==void 0?o.content:ze.contactWhatsapp||"Hola, me interesa ver más detalles de tu catálogo.",r=a.map(k=>k.id==="whatsapp"?{...k,content:n}:k),i=(b=e.messages)==null?void 0:b.shareProduct,s=i===void 0||i.includes("Te comparto *{nombre}* ({precio}) del catálogo *{nombre_catalogo}*"),c={shareCatalog:((m=e.messages)==null?void 0:m.shareCatalog)!==void 0?e.messages.shareCatalog:ze.shareCatalog,shareProduct:s?ze.shareProduct:i,consultProduct:((h=e.messages)==null?void 0:h.consultProduct)!==void 0?e.messages.consultProduct:ze.consultProduct,contactWhatsapp:n},d=((y=e.design)==null?void 0:y.subtitle)!==void 0?e.design.subtitle:e.subtitle!==void 0?e.subtitle:"";return{...e,subtitle:d,design:{...No[0].design,...e.design,subtitle:d},contact:{...No[0].contact,...e.contact},menuOptions:r,messages:c}}function _y(){var te,D,F;const[e,t]=j.useState(No),[a,o]=j.useState(No[0].id),[n,r]=j.useState([]),[i,s]=j.useState("preview"),[c,d]=j.useState(null),[g,b]=j.useState(!1),[m,h]=j.useState(!1),y=M=>{d(H=>H===M?null:M)};j.useEffect(()=>{async function M(){try{const H=await p1();H&&H.length>0&&t(H.map(Dm));const N=await g1();N&&r(N);const L=await m1();L&&o(L)}catch(H){console.warn("Init error:",H)}finally{h(!0)}}M()},[]),j.useEffect(()=>{m&&f1(e)},[e,m]),j.useEffect(()=>{m&&h1(n)},[n,m]),j.useEffect(()=>{!m||!a||u1(a)},[a,m]);const k=e.find(M=>M.id===a)||e[0]||No[0],S=M=>{t(H=>H.map(N=>N.id===k.id?M(N):N))},p=M=>{S(H=>({...H,products:typeof M=="function"?M(H.products):M}))},f=M=>{S(H=>({...H,categories:typeof M=="function"?M(H.categories||["TODOS"]):M}))},v=M=>{S(H=>({...H,tags:typeof M=="function"?M(H.tags||[]):M}))},x=M=>{S(H=>{const N=typeof M=="function"?M(H.design):M;return{...H,subtitle:N.subtitle!==void 0?N.subtitle:H.subtitle,design:N}})},C=M=>{S(H=>({...H,contact:typeof M=="function"?M(H.contact):M}))},B=M=>{S(H=>({...H,description:M}))},A=M=>{S(H=>{var G,J,R,Z;const N=typeof M=="function"?M(H.menuOptions||[]):M,L=N.find(mt=>mt.id==="whatsapp"),O={shareCatalog:((G=H.messages)==null?void 0:G.shareCatalog)||ze.shareCatalog,shareProduct:((J=H.messages)==null?void 0:J.shareProduct)||ze.shareProduct,consultProduct:((R=H.messages)==null?void 0:R.consultProduct)||ze.consultProduct,contactWhatsapp:L&&L.content!==void 0?L.content:((Z=H.messages)==null?void 0:Z.contactWhatsapp)||ze.contactWhatsapp};return{...H,menuOptions:N,messages:O}})},U=M=>{S(H=>{const N=H.messages||ze,L=typeof M=="function"?M(N):M,O=(H.menuOptions||Rt).map(G=>G.id==="whatsapp"&&L.contactWhatsapp!==void 0?{...G,content:L.contactWhatsapp}:G);return{...H,messages:L,menuOptions:O}})};j.useEffect(()=>{if(typeof window>"u")return;localStorage.getItem("cat_theme")==="dark"?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark")},[i]);const Y=M=>{try{const{project:H,customBlocks:N}=Xd(M),L=H.id||`proj-${Date.now()}`,O=Array.isArray(N)?N:Array.isArray(H.customBlocks)?H.customBlocks:[],G=Dm({...H,id:L,customBlocks:O});t(J=>{const R=J.filter(Z=>Z.id!==L);return[G,...R]}),o(L),r(O)}catch(H){alert(H.message||"Error al importar archivo JSON")}};if(i==="preview")return l.jsxs("div",{className:"relative min-h-screen",children:[l.jsx(gy,{project:k,customBlocks:n,onOpenAdmin:()=>s("admin")}),l.jsx("div",{className:"fixed bottom-4 right-4 z-40",children:l.jsxs("button",{type:"button",id:"floating-btn-admin",onClick:()=>s("admin"),className:"flex items-center gap-2 px-4 py-2.5 bg-stone-900/90 hover:bg-stone-900 text-white rounded-full text-xs font-bold shadow-xl backdrop-blur-sm transition-all hover:scale-105 cursor-pointer border border-stone-700",children:[l.jsx(hr,{className:"w-4 h-4 text-amber-400"}),l.jsx("span",{children:"Panel de Gestión"})]})})]});const V=typeof window<"u"&&(document.documentElement.classList.contains("dark")||localStorage.getItem("cat_theme")==="dark");return l.jsxs("div",{className:`catalog-page-bg admin-page-bg min-h-screen transition-colors duration-200 pb-16 font-sans ${V?"dark bg-stone-950 text-stone-100":"bg-stone-100/80 text-stone-900"}`,children:[l.jsx("header",{className:"sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/90 shadow-2xs",children:l.jsxs("div",{className:"max-w-6xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4",children:[l.jsxs("div",{className:"flex items-center gap-2 sm:gap-3 min-w-0",children:[l.jsx("div",{className:"p-1.5 sm:p-2 bg-stone-900 text-amber-400 rounded-lg sm:rounded-xl shadow-xs shrink-0",children:l.jsx(hr,{className:"w-4 h-4 sm:w-5 sm:h-5"})}),l.jsxs("div",{className:"min-w-0",children:[l.jsx("h1",{className:"text-sm sm:text-lg font-bold text-stone-900 leading-tight whitespace-nowrap",children:"Gestor del Catálogo"}),l.jsx("p",{className:"text-[11px] sm:text-xs text-stone-500 font-medium leading-normal mt-0.5 whitespace-nowrap",children:"Versión 29.0 (Estable)"})]})]}),l.jsx("div",{className:"flex items-center gap-2 shrink-0",children:l.jsxs("button",{type:"button",id:"btn-return-preview",onClick:()=>s("preview"),className:"flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-semibold shadow-xs transition-all cursor-pointer whitespace-nowrap",children:[l.jsx(di,{className:"w-3.5 h-3.5 text-amber-400"}),l.jsx("span",{children:"Ver Catálogo"})]})})]})}),l.jsx("main",{className:"max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-4",children:l.jsxs("div",{className:"space-y-4",children:[l.jsx(xy,{design:k.design,setDesign:x,catalogName:k.name,onUpdateCatalogName:M=>S(H=>({...H,name:M})),isOpen:c==="design",onToggle:()=>y("design")}),l.jsx(ky,{customBlocks:n,setCustomBlocks:r,isOpen:c==="blocks",onToggle:()=>y("blocks")}),l.jsx(yy,{categories:k.categories||["TODOS"],setCategories:f,products:k.products,setProducts:p,isOpen:c==="categories",onToggle:()=>y("categories")}),l.jsx(wy,{tags:k.tags||[],setTags:v,products:k.products,setProducts:p,isOpen:c==="tags",onToggle:()=>y("tags")}),l.jsx(vy,{products:k.products,setProducts:p,categories:k.categories||["TODOS"],tags:k.tags||[],primaryColor:(te=k.design)==null?void 0:te.primaryColor,isOpen:c==="products",onToggle:()=>y("products")}),l.jsx(Sy,{menuOptions:k.menuOptions||[],setMenuOptions:A,contact:k.contact,setContact:C,catalogDescription:k.description||"",onUpdateCatalogDescription:B,shareCatalogMessage:((D=k.messages)==null?void 0:D.shareCatalog)!==void 0?k.messages.shareCatalog:ze.shareCatalog,onUpdateShareCatalogMessage:M=>U(H=>({...H,shareCatalog:M})),contactWhatsappMessage:((F=k.messages)==null?void 0:F.contactWhatsapp)!==void 0?k.messages.contactWhatsapp:ze.contactWhatsapp||"Hola, me interesa ver más detalles de tu catálogo.",onUpdateContactWhatsappMessage:M=>U(H=>({...H,contactWhatsapp:M})),isOpen:c==="optionsMenu",onToggle:()=>y("optionsMenu")}),l.jsx(Ey,{messages:k.messages||ze,setMessages:U,contact:k.contact,setContact:C,isOpen:c==="messages",onToggle:()=>y("messages")}),l.jsx(Ay,{isOpen:c==="versions",onToggle:()=>y("versions")}),l.jsx(Ty,{project:k,customBlocks:n,onOpenImport:()=>b(!0),onImportText:Y,isOpen:c==="export",onToggle:()=>y("export")})]})}),l.jsx(Oy,{isOpen:g,onClose:()=>b(!1),onImportText:Y})]})}i1.createRoot(document.getElementById("root")).render(l.jsx(J2.StrictMode,{children:l.jsx(_y,{})}));
