function yf(e,t){for(var n=0;n<t.length;n++){const r=t[n];if(typeof r!="string"&&!Array.isArray(r)){for(const i in r)if(i!=="default"&&!(i in e)){const s=Object.getOwnPropertyDescriptor(r,i);s&&Object.defineProperty(e,i,s.get?s:{enumerable:!0,get:()=>r[i]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=n(i);fetch(i.href,s)}})();function vf(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var od={exports:{}},Ls={},ad={exports:{}},H={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yi=Symbol.for("react.element"),kf=Symbol.for("react.portal"),Sf=Symbol.for("react.fragment"),wf=Symbol.for("react.strict_mode"),xf=Symbol.for("react.profiler"),Af=Symbol.for("react.provider"),bf=Symbol.for("react.context"),Cf=Symbol.for("react.forward_ref"),jf=Symbol.for("react.suspense"),Gf=Symbol.for("react.memo"),Df=Symbol.for("react.lazy"),yu=Symbol.iterator;function Ef(e){return e===null||typeof e!="object"?null:(e=yu&&e[yu]||e["@@iterator"],typeof e=="function"?e:null)}var ud={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},cd=Object.assign,dd={};function pr(e,t,n){this.props=e,this.context=t,this.refs=dd,this.updater=n||ud}pr.prototype.isReactComponent={};pr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};pr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function hd(){}hd.prototype=pr.prototype;function ta(e,t,n){this.props=e,this.context=t,this.refs=dd,this.updater=n||ud}var na=ta.prototype=new hd;na.constructor=ta;cd(na,pr.prototype);na.isPureReactComponent=!0;var vu=Array.isArray,md=Object.prototype.hasOwnProperty,ra={current:null},fd={key:!0,ref:!0,__self:!0,__source:!0};function pd(e,t,n){var r,i={},s=null,o=null;if(t!=null)for(r in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(s=""+t.key),t)md.call(t,r)&&!fd.hasOwnProperty(r)&&(i[r]=t[r]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var u=Array(a),c=0;c<a;c++)u[c]=arguments[c+2];i.children=u}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)i[r]===void 0&&(i[r]=a[r]);return{$$typeof:yi,type:e,key:s,ref:o,props:i,_owner:ra.current}}function _f(e,t){return{$$typeof:yi,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function ia(e){return typeof e=="object"&&e!==null&&e.$$typeof===yi}function Nf(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var ku=/\/+/g;function hl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Nf(""+e.key):t.toString(36)}function Qi(e,t,n,r,i){var s=typeof e;(s==="undefined"||s==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case yi:case kf:o=!0}}if(o)return o=e,i=i(o),e=r===""?"."+hl(o,0):r,vu(i)?(n="",e!=null&&(n=e.replace(ku,"$&/")+"/"),Qi(i,t,n,"",function(c){return c})):i!=null&&(ia(i)&&(i=_f(i,n+(!i.key||o&&o.key===i.key?"":(""+i.key).replace(ku,"$&/")+"/")+e)),t.push(i)),1;if(o=0,r=r===""?".":r+":",vu(e))for(var a=0;a<e.length;a++){s=e[a];var u=r+hl(s,a);o+=Qi(s,t,n,u,i)}else if(u=Ef(e),typeof u=="function")for(e=u.call(e),a=0;!(s=e.next()).done;)s=s.value,u=r+hl(s,a++),o+=Qi(s,t,n,u,i);else if(s==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function ji(e,t,n){if(e==null)return e;var r=[],i=0;return Qi(e,r,"","",function(s){return t.call(n,s,i++)}),r}function Tf(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Be={current:null},Ki={transition:null},Ff={ReactCurrentDispatcher:Be,ReactCurrentBatchConfig:Ki,ReactCurrentOwner:ra};function gd(){throw Error("act(...) is not supported in production builds of React.")}H.Children={map:ji,forEach:function(e,t,n){ji(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ji(e,function(){t++}),t},toArray:function(e){return ji(e,function(t){return t})||[]},only:function(e){if(!ia(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};H.Component=pr;H.Fragment=Sf;H.Profiler=xf;H.PureComponent=ta;H.StrictMode=wf;H.Suspense=jf;H.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ff;H.act=gd;H.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=cd({},e.props),i=e.key,s=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(s=t.ref,o=ra.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(u in t)md.call(t,u)&&!fd.hasOwnProperty(u)&&(r[u]=t[u]===void 0&&a!==void 0?a[u]:t[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){a=Array(u);for(var c=0;c<u;c++)a[c]=arguments[c+2];r.children=a}return{$$typeof:yi,type:e.type,key:i,ref:s,props:r,_owner:o}};H.createContext=function(e){return e={$$typeof:bf,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Af,_context:e},e.Consumer=e};H.createElement=pd;H.createFactory=function(e){var t=pd.bind(null,e);return t.type=e,t};H.createRef=function(){return{current:null}};H.forwardRef=function(e){return{$$typeof:Cf,render:e}};H.isValidElement=ia;H.lazy=function(e){return{$$typeof:Df,_payload:{_status:-1,_result:e},_init:Tf}};H.memo=function(e,t){return{$$typeof:Gf,type:e,compare:t===void 0?null:t}};H.startTransition=function(e){var t=Ki.transition;Ki.transition={};try{e()}finally{Ki.transition=t}};H.unstable_act=gd;H.useCallback=function(e,t){return Be.current.useCallback(e,t)};H.useContext=function(e){return Be.current.useContext(e)};H.useDebugValue=function(){};H.useDeferredValue=function(e){return Be.current.useDeferredValue(e)};H.useEffect=function(e,t){return Be.current.useEffect(e,t)};H.useId=function(){return Be.current.useId()};H.useImperativeHandle=function(e,t,n){return Be.current.useImperativeHandle(e,t,n)};H.useInsertionEffect=function(e,t){return Be.current.useInsertionEffect(e,t)};H.useLayoutEffect=function(e,t){return Be.current.useLayoutEffect(e,t)};H.useMemo=function(e,t){return Be.current.useMemo(e,t)};H.useReducer=function(e,t,n){return Be.current.useReducer(e,t,n)};H.useRef=function(e){return Be.current.useRef(e)};H.useState=function(e){return Be.current.useState(e)};H.useSyncExternalStore=function(e,t,n){return Be.current.useSyncExternalStore(e,t,n)};H.useTransition=function(){return Be.current.useTransition()};H.version="18.3.1";ad.exports=H;var v=ad.exports;const zf=vf(v),Bf=yf({__proto__:null,default:zf},[v]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mf=v,Of=Symbol.for("react.element"),Pf=Symbol.for("react.fragment"),Rf=Object.prototype.hasOwnProperty,Lf=Mf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,If={key:!0,ref:!0,__self:!0,__source:!0};function yd(e,t,n){var r,i={},s=null,o=null;n!==void 0&&(s=""+n),t.key!==void 0&&(s=""+t.key),t.ref!==void 0&&(o=t.ref);for(r in t)Rf.call(t,r)&&!If.hasOwnProperty(r)&&(i[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);return{$$typeof:Of,type:e,key:s,ref:o,props:i,_owner:Lf.current}}Ls.Fragment=Pf;Ls.jsx=yd;Ls.jsxs=yd;od.exports=Ls;var l=od.exports,vd={exports:{}},Je={},kd={exports:{}},Sd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(F,A){var z=F.length;F.push(A);e:for(;0<z;){var N=z-1>>>1,O=F[N];if(0<i(O,A))F[N]=A,F[z]=O,z=N;else break e}}function n(F){return F.length===0?null:F[0]}function r(F){if(F.length===0)return null;var A=F[0],z=F.pop();if(z!==A){F[0]=z;e:for(var N=0,O=F.length,J=O>>>1;N<J;){var R=2*(N+1)-1,Q=F[R],q=R+1,Oe=F[q];if(0>i(Q,z))q<O&&0>i(Oe,Q)?(F[N]=Oe,F[q]=z,N=q):(F[N]=Q,F[R]=z,N=R);else if(q<O&&0>i(Oe,z))F[N]=Oe,F[q]=z,N=q;else break e}}return A}function i(F,A){var z=F.sortIndex-A.sortIndex;return z!==0?z:F.id-A.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;e.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();e.unstable_now=function(){return o.now()-a}}var u=[],c=[],m=1,f=null,p=3,y=!1,k=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,h=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(F){for(var A=n(c);A!==null;){if(A.callback===null)r(c);else if(A.startTime<=F)r(c),A.sortIndex=A.expirationTime,t(u,A);else break;A=n(c)}}function w(F){if(S=!1,g(F),!k)if(n(u)!==null)k=!0,ge(b);else{var A=n(c);A!==null&&me(w,A.startTime-F)}}function b(F,A){k=!1,S&&(S=!1,d(D),D=-1),y=!0;var z=p;try{for(g(A),f=n(u);f!==null&&(!(f.expirationTime>A)||F&&!M());){var N=f.callback;if(typeof N=="function"){f.callback=null,p=f.priorityLevel;var O=N(f.expirationTime<=A);A=e.unstable_now(),typeof O=="function"?f.callback=O:f===n(u)&&r(u),g(A)}else r(u);f=n(u)}if(f!==null)var J=!0;else{var R=n(c);R!==null&&me(w,R.startTime-A),J=!1}return J}finally{f=null,p=z,y=!1}}var E=!1,j=null,D=-1,T=5,G=-1;function M(){return!(e.unstable_now()-G<T)}function $(){if(j!==null){var F=e.unstable_now();G=F;var A=!0;try{A=j(!0,F)}finally{A?I():(E=!1,j=null)}}else E=!1}var I;if(typeof h=="function")I=function(){h($)};else if(typeof MessageChannel<"u"){var X=new MessageChannel,Z=X.port2;X.port1.onmessage=$,I=function(){Z.postMessage(null)}}else I=function(){x($,0)};function ge(F){j=F,E||(E=!0,I())}function me(F,A){D=x(function(){F(e.unstable_now())},A)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(F){F.callback=null},e.unstable_continueExecution=function(){k||y||(k=!0,ge(b))},e.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<F?Math.floor(1e3/F):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_getFirstCallbackNode=function(){return n(u)},e.unstable_next=function(F){switch(p){case 1:case 2:case 3:var A=3;break;default:A=p}var z=p;p=A;try{return F()}finally{p=z}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(F,A){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var z=p;p=F;try{return A()}finally{p=z}},e.unstable_scheduleCallback=function(F,A,z){var N=e.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?N+z:N):z=N,F){case 1:var O=-1;break;case 2:O=250;break;case 5:O=1073741823;break;case 4:O=1e4;break;default:O=5e3}return O=z+O,F={id:m++,callback:A,priorityLevel:F,startTime:z,expirationTime:O,sortIndex:-1},z>N?(F.sortIndex=z,t(c,F),n(u)===null&&F===n(c)&&(S?(d(D),D=-1):S=!0,me(w,z-N))):(F.sortIndex=O,t(u,F),k||y||(k=!0,ge(b))),F},e.unstable_shouldYield=M,e.unstable_wrapCallback=function(F){var A=p;return function(){var z=p;p=A;try{return F.apply(this,arguments)}finally{p=z}}}})(Sd);kd.exports=Sd;var $f=kd.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hf=v,Ze=$f;function _(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var wd=new Set,Jr={};function _n(e,t){ir(e,t),ir(e+"Capture",t)}function ir(e,t){for(Jr[e]=t,e=0;e<t.length;e++)wd.add(t[e])}var Tt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xl=Object.prototype.hasOwnProperty,Wf=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Su={},wu={};function Vf(e){return Xl.call(wu,e)?!0:Xl.call(Su,e)?!1:Wf.test(e)?wu[e]=!0:(Su[e]=!0,!1)}function Uf(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Qf(e,t,n,r){if(t===null||typeof t>"u"||Uf(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Me(e,t,n,r,i,s,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=s,this.removeEmptyString=o}var je={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){je[e]=new Me(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];je[t]=new Me(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){je[e]=new Me(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){je[e]=new Me(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){je[e]=new Me(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){je[e]=new Me(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){je[e]=new Me(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){je[e]=new Me(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){je[e]=new Me(e,5,!1,e.toLowerCase(),null,!1,!1)});var sa=/[\-:]([a-z])/g;function la(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(sa,la);je[t]=new Me(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(sa,la);je[t]=new Me(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(sa,la);je[t]=new Me(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){je[e]=new Me(e,1,!1,e.toLowerCase(),null,!1,!1)});je.xlinkHref=new Me("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){je[e]=new Me(e,1,!1,e.toLowerCase(),null,!0,!0)});function oa(e,t,n,r){var i=je.hasOwnProperty(t)?je[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Qf(t,n,i,r)&&(n=null),r||i===null?Vf(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Mt=Hf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Gi=Symbol.for("react.element"),Pn=Symbol.for("react.portal"),Rn=Symbol.for("react.fragment"),aa=Symbol.for("react.strict_mode"),ql=Symbol.for("react.profiler"),xd=Symbol.for("react.provider"),Ad=Symbol.for("react.context"),ua=Symbol.for("react.forward_ref"),eo=Symbol.for("react.suspense"),to=Symbol.for("react.suspense_list"),ca=Symbol.for("react.memo"),Lt=Symbol.for("react.lazy"),bd=Symbol.for("react.offscreen"),xu=Symbol.iterator;function xr(e){return e===null||typeof e!="object"?null:(e=xu&&e[xu]||e["@@iterator"],typeof e=="function"?e:null)}var oe=Object.assign,ml;function Mr(e){if(ml===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);ml=t&&t[1]||""}return`
`+ml+e}var fl=!1;function pl(e,t){if(!e||fl)return"";fl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var i=c.stack.split(`
`),s=r.stack.split(`
`),o=i.length-1,a=s.length-1;1<=o&&0<=a&&i[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(i[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||i[o]!==s[a]){var u=`
`+i[o].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=o&&0<=a);break}}}finally{fl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Mr(e):""}function Kf(e){switch(e.tag){case 5:return Mr(e.type);case 16:return Mr("Lazy");case 13:return Mr("Suspense");case 19:return Mr("SuspenseList");case 0:case 2:case 15:return e=pl(e.type,!1),e;case 11:return e=pl(e.type.render,!1),e;case 1:return e=pl(e.type,!0),e;default:return""}}function no(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Rn:return"Fragment";case Pn:return"Portal";case ql:return"Profiler";case aa:return"StrictMode";case eo:return"Suspense";case to:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Ad:return(e.displayName||"Context")+".Consumer";case xd:return(e._context.displayName||"Context")+".Provider";case ua:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ca:return t=e.displayName||null,t!==null?t:no(e.type)||"Memo";case Lt:t=e._payload,e=e._init;try{return no(e(t))}catch{}}return null}function Zf(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return no(t);case 8:return t===aa?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function rn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Cd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Jf(e){var t=Cd(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(o){r=""+o,s.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Di(e){e._valueTracker||(e._valueTracker=Jf(e))}function jd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Cd(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function us(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ro(e,t){var n=t.checked;return oe({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Au(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=rn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Gd(e,t){t=t.checked,t!=null&&oa(e,"checked",t,!1)}function io(e,t){Gd(e,t);var n=rn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?so(e,t.type,n):t.hasOwnProperty("defaultValue")&&so(e,t.type,rn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function bu(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function so(e,t,n){(t!=="number"||us(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Or=Array.isArray;function Jn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+rn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function lo(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(_(91));return oe({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Cu(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(_(92));if(Or(n)){if(1<n.length)throw Error(_(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:rn(n)}}function Dd(e,t){var n=rn(t.value),r=rn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function ju(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Ed(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function oo(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Ed(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ei,_d=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ei=Ei||document.createElement("div"),Ei.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ei.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Yr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Lr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Yf=["Webkit","ms","Moz","O"];Object.keys(Lr).forEach(function(e){Yf.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Lr[t]=Lr[e]})});function Nd(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Lr.hasOwnProperty(e)&&Lr[e]?(""+t).trim():t+"px"}function Td(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=Nd(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var Xf=oe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ao(e,t){if(t){if(Xf[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(_(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(_(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(_(61))}if(t.style!=null&&typeof t.style!="object")throw Error(_(62))}}function uo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var co=null;function da(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ho=null,Yn=null,Xn=null;function Gu(e){if(e=Si(e)){if(typeof ho!="function")throw Error(_(280));var t=e.stateNode;t&&(t=Vs(t),ho(e.stateNode,e.type,t))}}function Fd(e){Yn?Xn?Xn.push(e):Xn=[e]:Yn=e}function zd(){if(Yn){var e=Yn,t=Xn;if(Xn=Yn=null,Gu(e),t)for(e=0;e<t.length;e++)Gu(t[e])}}function Bd(e,t){return e(t)}function Md(){}var gl=!1;function Od(e,t,n){if(gl)return e(t,n);gl=!0;try{return Bd(e,t,n)}finally{gl=!1,(Yn!==null||Xn!==null)&&(Md(),zd())}}function Xr(e,t){var n=e.stateNode;if(n===null)return null;var r=Vs(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(_(231,t,typeof n));return n}var mo=!1;if(Tt)try{var Ar={};Object.defineProperty(Ar,"passive",{get:function(){mo=!0}}),window.addEventListener("test",Ar,Ar),window.removeEventListener("test",Ar,Ar)}catch{mo=!1}function qf(e,t,n,r,i,s,o,a,u){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(m){this.onError(m)}}var Ir=!1,cs=null,ds=!1,fo=null,ep={onError:function(e){Ir=!0,cs=e}};function tp(e,t,n,r,i,s,o,a,u){Ir=!1,cs=null,qf.apply(ep,arguments)}function np(e,t,n,r,i,s,o,a,u){if(tp.apply(this,arguments),Ir){if(Ir){var c=cs;Ir=!1,cs=null}else throw Error(_(198));ds||(ds=!0,fo=c)}}function Nn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Pd(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Du(e){if(Nn(e)!==e)throw Error(_(188))}function rp(e){var t=e.alternate;if(!t){if(t=Nn(e),t===null)throw Error(_(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var s=i.alternate;if(s===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===n)return Du(i),e;if(s===r)return Du(i),t;s=s.sibling}throw Error(_(188))}if(n.return!==r.return)n=i,r=s;else{for(var o=!1,a=i.child;a;){if(a===n){o=!0,n=i,r=s;break}if(a===r){o=!0,r=i,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,r=i;break}if(a===r){o=!0,r=s,n=i;break}a=a.sibling}if(!o)throw Error(_(189))}}if(n.alternate!==r)throw Error(_(190))}if(n.tag!==3)throw Error(_(188));return n.stateNode.current===n?e:t}function Rd(e){return e=rp(e),e!==null?Ld(e):null}function Ld(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ld(e);if(t!==null)return t;e=e.sibling}return null}var Id=Ze.unstable_scheduleCallback,Eu=Ze.unstable_cancelCallback,ip=Ze.unstable_shouldYield,sp=Ze.unstable_requestPaint,de=Ze.unstable_now,lp=Ze.unstable_getCurrentPriorityLevel,ha=Ze.unstable_ImmediatePriority,$d=Ze.unstable_UserBlockingPriority,hs=Ze.unstable_NormalPriority,op=Ze.unstable_LowPriority,Hd=Ze.unstable_IdlePriority,Is=null,St=null;function ap(e){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(Is,e,void 0,(e.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:dp,up=Math.log,cp=Math.LN2;function dp(e){return e>>>=0,e===0?32:31-(up(e)/cp|0)|0}var _i=64,Ni=4194304;function Pr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function ms(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,s=e.pingedLanes,o=n&268435455;if(o!==0){var a=o&~i;a!==0?r=Pr(a):(s&=o,s!==0&&(r=Pr(s)))}else o=n&~i,o!==0?r=Pr(o):s!==0&&(r=Pr(s));if(r===0)return 0;if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,s=t&-t,i>=s||i===16&&(s&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-ht(t),i=1<<n,r|=e[n],t&=~i;return r}function hp(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function mp(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,s=e.pendingLanes;0<s;){var o=31-ht(s),a=1<<o,u=i[o];u===-1?(!(a&n)||a&r)&&(i[o]=hp(a,t)):u<=t&&(e.expiredLanes|=a),s&=~a}}function po(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Wd(){var e=_i;return _i<<=1,!(_i&4194240)&&(_i=64),e}function yl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function vi(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ht(t),e[t]=n}function fp(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-ht(n),s=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~s}}function ma(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ht(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var Y=0;function Vd(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Ud,fa,Qd,Kd,Zd,go=!1,Ti=[],Kt=null,Zt=null,Jt=null,qr=new Map,ei=new Map,$t=[],pp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _u(e,t){switch(e){case"focusin":case"focusout":Kt=null;break;case"dragenter":case"dragleave":Zt=null;break;case"mouseover":case"mouseout":Jt=null;break;case"pointerover":case"pointerout":qr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ei.delete(t.pointerId)}}function br(e,t,n,r,i,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:s,targetContainers:[i]},t!==null&&(t=Si(t),t!==null&&fa(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function gp(e,t,n,r,i){switch(t){case"focusin":return Kt=br(Kt,e,t,n,r,i),!0;case"dragenter":return Zt=br(Zt,e,t,n,r,i),!0;case"mouseover":return Jt=br(Jt,e,t,n,r,i),!0;case"pointerover":var s=i.pointerId;return qr.set(s,br(qr.get(s)||null,e,t,n,r,i)),!0;case"gotpointercapture":return s=i.pointerId,ei.set(s,br(ei.get(s)||null,e,t,n,r,i)),!0}return!1}function Jd(e){var t=vn(e.target);if(t!==null){var n=Nn(t);if(n!==null){if(t=n.tag,t===13){if(t=Pd(n),t!==null){e.blockedOn=t,Zd(e.priority,function(){Qd(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Zi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=yo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);co=r,n.target.dispatchEvent(r),co=null}else return t=Si(n),t!==null&&fa(t),e.blockedOn=n,!1;t.shift()}return!0}function Nu(e,t,n){Zi(e)&&n.delete(t)}function yp(){go=!1,Kt!==null&&Zi(Kt)&&(Kt=null),Zt!==null&&Zi(Zt)&&(Zt=null),Jt!==null&&Zi(Jt)&&(Jt=null),qr.forEach(Nu),ei.forEach(Nu)}function Cr(e,t){e.blockedOn===t&&(e.blockedOn=null,go||(go=!0,Ze.unstable_scheduleCallback(Ze.unstable_NormalPriority,yp)))}function ti(e){function t(i){return Cr(i,e)}if(0<Ti.length){Cr(Ti[0],e);for(var n=1;n<Ti.length;n++){var r=Ti[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Kt!==null&&Cr(Kt,e),Zt!==null&&Cr(Zt,e),Jt!==null&&Cr(Jt,e),qr.forEach(t),ei.forEach(t),n=0;n<$t.length;n++)r=$t[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<$t.length&&(n=$t[0],n.blockedOn===null);)Jd(n),n.blockedOn===null&&$t.shift()}var qn=Mt.ReactCurrentBatchConfig,fs=!0;function vp(e,t,n,r){var i=Y,s=qn.transition;qn.transition=null;try{Y=1,pa(e,t,n,r)}finally{Y=i,qn.transition=s}}function kp(e,t,n,r){var i=Y,s=qn.transition;qn.transition=null;try{Y=4,pa(e,t,n,r)}finally{Y=i,qn.transition=s}}function pa(e,t,n,r){if(fs){var i=yo(e,t,n,r);if(i===null)Gl(e,t,r,ps,n),_u(e,r);else if(gp(i,e,t,n,r))r.stopPropagation();else if(_u(e,r),t&4&&-1<pp.indexOf(e)){for(;i!==null;){var s=Si(i);if(s!==null&&Ud(s),s=yo(e,t,n,r),s===null&&Gl(e,t,r,ps,n),s===i)break;i=s}i!==null&&r.stopPropagation()}else Gl(e,t,r,null,n)}}var ps=null;function yo(e,t,n,r){if(ps=null,e=da(r),e=vn(e),e!==null)if(t=Nn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Pd(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return ps=e,null}function Yd(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(lp()){case ha:return 1;case $d:return 4;case hs:case op:return 16;case Hd:return 536870912;default:return 16}default:return 16}}var Wt=null,ga=null,Ji=null;function Xd(){if(Ji)return Ji;var e,t=ga,n=t.length,r,i="value"in Wt?Wt.value:Wt.textContent,s=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[s-r];r++);return Ji=i.slice(e,1<r?1-r:void 0)}function Yi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Fi(){return!0}function Tu(){return!1}function Ye(e){function t(n,r,i,s,o){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Fi:Tu,this.isPropagationStopped=Tu,this}return oe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Fi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Fi)},persist:function(){},isPersistent:Fi}),t}var gr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ya=Ye(gr),ki=oe({},gr,{view:0,detail:0}),Sp=Ye(ki),vl,kl,jr,$s=oe({},ki,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:va,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==jr&&(jr&&e.type==="mousemove"?(vl=e.screenX-jr.screenX,kl=e.screenY-jr.screenY):kl=vl=0,jr=e),vl)},movementY:function(e){return"movementY"in e?e.movementY:kl}}),Fu=Ye($s),wp=oe({},$s,{dataTransfer:0}),xp=Ye(wp),Ap=oe({},ki,{relatedTarget:0}),Sl=Ye(Ap),bp=oe({},gr,{animationName:0,elapsedTime:0,pseudoElement:0}),Cp=Ye(bp),jp=oe({},gr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Gp=Ye(jp),Dp=oe({},gr,{data:0}),zu=Ye(Dp),Ep={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_p={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Np={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Tp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Np[e])?!!t[e]:!1}function va(){return Tp}var Fp=oe({},ki,{key:function(e){if(e.key){var t=Ep[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Yi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?_p[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:va,charCode:function(e){return e.type==="keypress"?Yi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Yi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),zp=Ye(Fp),Bp=oe({},$s,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bu=Ye(Bp),Mp=oe({},ki,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:va}),Op=Ye(Mp),Pp=oe({},gr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Rp=Ye(Pp),Lp=oe({},$s,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ip=Ye(Lp),$p=[9,13,27,32],ka=Tt&&"CompositionEvent"in window,$r=null;Tt&&"documentMode"in document&&($r=document.documentMode);var Hp=Tt&&"TextEvent"in window&&!$r,qd=Tt&&(!ka||$r&&8<$r&&11>=$r),Mu=" ",Ou=!1;function eh(e,t){switch(e){case"keyup":return $p.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function th(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ln=!1;function Wp(e,t){switch(e){case"compositionend":return th(t);case"keypress":return t.which!==32?null:(Ou=!0,Mu);case"textInput":return e=t.data,e===Mu&&Ou?null:e;default:return null}}function Vp(e,t){if(Ln)return e==="compositionend"||!ka&&eh(e,t)?(e=Xd(),Ji=ga=Wt=null,Ln=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return qd&&t.locale!=="ko"?null:t.data;default:return null}}var Up={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Pu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Up[e.type]:t==="textarea"}function nh(e,t,n,r){Fd(r),t=gs(t,"onChange"),0<t.length&&(n=new ya("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Hr=null,ni=null;function Qp(e){mh(e,0)}function Hs(e){var t=Hn(e);if(jd(t))return e}function Kp(e,t){if(e==="change")return t}var rh=!1;if(Tt){var wl;if(Tt){var xl="oninput"in document;if(!xl){var Ru=document.createElement("div");Ru.setAttribute("oninput","return;"),xl=typeof Ru.oninput=="function"}wl=xl}else wl=!1;rh=wl&&(!document.documentMode||9<document.documentMode)}function Lu(){Hr&&(Hr.detachEvent("onpropertychange",ih),ni=Hr=null)}function ih(e){if(e.propertyName==="value"&&Hs(ni)){var t=[];nh(t,ni,e,da(e)),Od(Qp,t)}}function Zp(e,t,n){e==="focusin"?(Lu(),Hr=t,ni=n,Hr.attachEvent("onpropertychange",ih)):e==="focusout"&&Lu()}function Jp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Hs(ni)}function Yp(e,t){if(e==="click")return Hs(t)}function Xp(e,t){if(e==="input"||e==="change")return Hs(t)}function qp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ft=typeof Object.is=="function"?Object.is:qp;function ri(e,t){if(ft(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Xl.call(t,i)||!ft(e[i],t[i]))return!1}return!0}function Iu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $u(e,t){var n=Iu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Iu(n)}}function sh(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?sh(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function lh(){for(var e=window,t=us();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=us(e.document)}return t}function Sa(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function eg(e){var t=lh(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&sh(n.ownerDocument.documentElement,n)){if(r!==null&&Sa(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,s=Math.min(r.start,i);r=r.end===void 0?s:Math.min(r.end,i),!e.extend&&s>r&&(i=r,r=s,s=i),i=$u(n,s);var o=$u(n,r);i&&o&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),s>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var tg=Tt&&"documentMode"in document&&11>=document.documentMode,In=null,vo=null,Wr=null,ko=!1;function Hu(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ko||In==null||In!==us(r)||(r=In,"selectionStart"in r&&Sa(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Wr&&ri(Wr,r)||(Wr=r,r=gs(vo,"onSelect"),0<r.length&&(t=new ya("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=In)))}function zi(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var $n={animationend:zi("Animation","AnimationEnd"),animationiteration:zi("Animation","AnimationIteration"),animationstart:zi("Animation","AnimationStart"),transitionend:zi("Transition","TransitionEnd")},Al={},oh={};Tt&&(oh=document.createElement("div").style,"AnimationEvent"in window||(delete $n.animationend.animation,delete $n.animationiteration.animation,delete $n.animationstart.animation),"TransitionEvent"in window||delete $n.transitionend.transition);function Ws(e){if(Al[e])return Al[e];if(!$n[e])return e;var t=$n[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in oh)return Al[e]=t[n];return e}var ah=Ws("animationend"),uh=Ws("animationiteration"),ch=Ws("animationstart"),dh=Ws("transitionend"),hh=new Map,Wu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function an(e,t){hh.set(e,t),_n(t,[e])}for(var bl=0;bl<Wu.length;bl++){var Cl=Wu[bl],ng=Cl.toLowerCase(),rg=Cl[0].toUpperCase()+Cl.slice(1);an(ng,"on"+rg)}an(ah,"onAnimationEnd");an(uh,"onAnimationIteration");an(ch,"onAnimationStart");an("dblclick","onDoubleClick");an("focusin","onFocus");an("focusout","onBlur");an(dh,"onTransitionEnd");ir("onMouseEnter",["mouseout","mouseover"]);ir("onMouseLeave",["mouseout","mouseover"]);ir("onPointerEnter",["pointerout","pointerover"]);ir("onPointerLeave",["pointerout","pointerover"]);_n("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));_n("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));_n("onBeforeInput",["compositionend","keypress","textInput","paste"]);_n("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));_n("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));_n("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Rr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ig=new Set("cancel close invalid load scroll toggle".split(" ").concat(Rr));function Vu(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,np(r,t,void 0,e),e.currentTarget=null}function mh(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var s=void 0;if(t)for(var o=r.length-1;0<=o;o--){var a=r[o],u=a.instance,c=a.currentTarget;if(a=a.listener,u!==s&&i.isPropagationStopped())break e;Vu(i,a,c),s=u}else for(o=0;o<r.length;o++){if(a=r[o],u=a.instance,c=a.currentTarget,a=a.listener,u!==s&&i.isPropagationStopped())break e;Vu(i,a,c),s=u}}}if(ds)throw e=fo,ds=!1,fo=null,e}function ne(e,t){var n=t[bo];n===void 0&&(n=t[bo]=new Set);var r=e+"__bubble";n.has(r)||(fh(t,e,2,!1),n.add(r))}function jl(e,t,n){var r=0;t&&(r|=4),fh(n,e,r,t)}var Bi="_reactListening"+Math.random().toString(36).slice(2);function ii(e){if(!e[Bi]){e[Bi]=!0,wd.forEach(function(n){n!=="selectionchange"&&(ig.has(n)||jl(n,!1,e),jl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Bi]||(t[Bi]=!0,jl("selectionchange",!1,t))}}function fh(e,t,n,r){switch(Yd(t)){case 1:var i=vp;break;case 4:i=kp;break;default:i=pa}n=i.bind(null,t,n,e),i=void 0,!mo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Gl(e,t,n,r,i){var s=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===i||a.nodeType===8&&a.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var u=o.tag;if((u===3||u===4)&&(u=o.stateNode.containerInfo,u===i||u.nodeType===8&&u.parentNode===i))return;o=o.return}for(;a!==null;){if(o=vn(a),o===null)return;if(u=o.tag,u===5||u===6){r=s=o;continue e}a=a.parentNode}}r=r.return}Od(function(){var c=s,m=da(n),f=[];e:{var p=hh.get(e);if(p!==void 0){var y=ya,k=e;switch(e){case"keypress":if(Yi(n)===0)break e;case"keydown":case"keyup":y=zp;break;case"focusin":k="focus",y=Sl;break;case"focusout":k="blur",y=Sl;break;case"beforeblur":case"afterblur":y=Sl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Fu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=xp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=Op;break;case ah:case uh:case ch:y=Cp;break;case dh:y=Rp;break;case"scroll":y=Sp;break;case"wheel":y=Ip;break;case"copy":case"cut":case"paste":y=Gp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Bu}var S=(t&4)!==0,x=!S&&e==="scroll",d=S?p!==null?p+"Capture":null:p;S=[];for(var h=c,g;h!==null;){g=h;var w=g.stateNode;if(g.tag===5&&w!==null&&(g=w,d!==null&&(w=Xr(h,d),w!=null&&S.push(si(h,w,g)))),x)break;h=h.return}0<S.length&&(p=new y(p,k,null,n,m),f.push({event:p,listeners:S}))}}if(!(t&7)){e:{if(p=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",p&&n!==co&&(k=n.relatedTarget||n.fromElement)&&(vn(k)||k[Ft]))break e;if((y||p)&&(p=m.window===m?m:(p=m.ownerDocument)?p.defaultView||p.parentWindow:window,y?(k=n.relatedTarget||n.toElement,y=c,k=k?vn(k):null,k!==null&&(x=Nn(k),k!==x||k.tag!==5&&k.tag!==6)&&(k=null)):(y=null,k=c),y!==k)){if(S=Fu,w="onMouseLeave",d="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(S=Bu,w="onPointerLeave",d="onPointerEnter",h="pointer"),x=y==null?p:Hn(y),g=k==null?p:Hn(k),p=new S(w,h+"leave",y,n,m),p.target=x,p.relatedTarget=g,w=null,vn(m)===c&&(S=new S(d,h+"enter",k,n,m),S.target=g,S.relatedTarget=x,w=S),x=w,y&&k)t:{for(S=y,d=k,h=0,g=S;g;g=Mn(g))h++;for(g=0,w=d;w;w=Mn(w))g++;for(;0<h-g;)S=Mn(S),h--;for(;0<g-h;)d=Mn(d),g--;for(;h--;){if(S===d||d!==null&&S===d.alternate)break t;S=Mn(S),d=Mn(d)}S=null}else S=null;y!==null&&Uu(f,p,y,S,!1),k!==null&&x!==null&&Uu(f,x,k,S,!0)}}e:{if(p=c?Hn(c):window,y=p.nodeName&&p.nodeName.toLowerCase(),y==="select"||y==="input"&&p.type==="file")var b=Kp;else if(Pu(p))if(rh)b=Xp;else{b=Jp;var E=Zp}else(y=p.nodeName)&&y.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(b=Yp);if(b&&(b=b(e,c))){nh(f,b,n,m);break e}E&&E(e,p,c),e==="focusout"&&(E=p._wrapperState)&&E.controlled&&p.type==="number"&&so(p,"number",p.value)}switch(E=c?Hn(c):window,e){case"focusin":(Pu(E)||E.contentEditable==="true")&&(In=E,vo=c,Wr=null);break;case"focusout":Wr=vo=In=null;break;case"mousedown":ko=!0;break;case"contextmenu":case"mouseup":case"dragend":ko=!1,Hu(f,n,m);break;case"selectionchange":if(tg)break;case"keydown":case"keyup":Hu(f,n,m)}var j;if(ka)e:{switch(e){case"compositionstart":var D="onCompositionStart";break e;case"compositionend":D="onCompositionEnd";break e;case"compositionupdate":D="onCompositionUpdate";break e}D=void 0}else Ln?eh(e,n)&&(D="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(D="onCompositionStart");D&&(qd&&n.locale!=="ko"&&(Ln||D!=="onCompositionStart"?D==="onCompositionEnd"&&Ln&&(j=Xd()):(Wt=m,ga="value"in Wt?Wt.value:Wt.textContent,Ln=!0)),E=gs(c,D),0<E.length&&(D=new zu(D,e,null,n,m),f.push({event:D,listeners:E}),j?D.data=j:(j=th(n),j!==null&&(D.data=j)))),(j=Hp?Wp(e,n):Vp(e,n))&&(c=gs(c,"onBeforeInput"),0<c.length&&(m=new zu("onBeforeInput","beforeinput",null,n,m),f.push({event:m,listeners:c}),m.data=j))}mh(f,t)})}function si(e,t,n){return{instance:e,listener:t,currentTarget:n}}function gs(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,s=i.stateNode;i.tag===5&&s!==null&&(i=s,s=Xr(e,n),s!=null&&r.unshift(si(e,s,i)),s=Xr(e,t),s!=null&&r.push(si(e,s,i))),e=e.return}return r}function Mn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Uu(e,t,n,r,i){for(var s=t._reactName,o=[];n!==null&&n!==r;){var a=n,u=a.alternate,c=a.stateNode;if(u!==null&&u===r)break;a.tag===5&&c!==null&&(a=c,i?(u=Xr(n,s),u!=null&&o.unshift(si(n,u,a))):i||(u=Xr(n,s),u!=null&&o.push(si(n,u,a)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var sg=/\r\n?/g,lg=/\u0000|\uFFFD/g;function Qu(e){return(typeof e=="string"?e:""+e).replace(sg,`
`).replace(lg,"")}function Mi(e,t,n){if(t=Qu(t),Qu(e)!==t&&n)throw Error(_(425))}function ys(){}var So=null,wo=null;function xo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ao=typeof setTimeout=="function"?setTimeout:void 0,og=typeof clearTimeout=="function"?clearTimeout:void 0,Ku=typeof Promise=="function"?Promise:void 0,ag=typeof queueMicrotask=="function"?queueMicrotask:typeof Ku<"u"?function(e){return Ku.resolve(null).then(e).catch(ug)}:Ao;function ug(e){setTimeout(function(){throw e})}function Dl(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),ti(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);ti(t)}function Yt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Zu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var yr=Math.random().toString(36).slice(2),vt="__reactFiber$"+yr,li="__reactProps$"+yr,Ft="__reactContainer$"+yr,bo="__reactEvents$"+yr,cg="__reactListeners$"+yr,dg="__reactHandles$"+yr;function vn(e){var t=e[vt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ft]||n[vt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Zu(e);e!==null;){if(n=e[vt])return n;e=Zu(e)}return t}e=n,n=e.parentNode}return null}function Si(e){return e=e[vt]||e[Ft],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Hn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(_(33))}function Vs(e){return e[li]||null}var Co=[],Wn=-1;function un(e){return{current:e}}function re(e){0>Wn||(e.current=Co[Wn],Co[Wn]=null,Wn--)}function te(e,t){Wn++,Co[Wn]=e.current,e.current=t}var sn={},Ne=un(sn),$e=un(!1),bn=sn;function sr(e,t){var n=e.type.contextTypes;if(!n)return sn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},s;for(s in n)i[s]=t[s];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function He(e){return e=e.childContextTypes,e!=null}function vs(){re($e),re(Ne)}function Ju(e,t,n){if(Ne.current!==sn)throw Error(_(168));te(Ne,t),te($e,n)}function ph(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(_(108,Zf(e)||"Unknown",i));return oe({},n,r)}function ks(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||sn,bn=Ne.current,te(Ne,e),te($e,$e.current),!0}function Yu(e,t,n){var r=e.stateNode;if(!r)throw Error(_(169));n?(e=ph(e,t,bn),r.__reactInternalMemoizedMergedChildContext=e,re($e),re(Ne),te(Ne,e)):re($e),te($e,n)}var Dt=null,Us=!1,El=!1;function gh(e){Dt===null?Dt=[e]:Dt.push(e)}function hg(e){Us=!0,gh(e)}function cn(){if(!El&&Dt!==null){El=!0;var e=0,t=Y;try{var n=Dt;for(Y=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Dt=null,Us=!1}catch(i){throw Dt!==null&&(Dt=Dt.slice(e+1)),Id(ha,cn),i}finally{Y=t,El=!1}}return null}var Vn=[],Un=0,Ss=null,ws=0,qe=[],et=0,Cn=null,Et=1,_t="";function pn(e,t){Vn[Un++]=ws,Vn[Un++]=Ss,Ss=e,ws=t}function yh(e,t,n){qe[et++]=Et,qe[et++]=_t,qe[et++]=Cn,Cn=e;var r=Et;e=_t;var i=32-ht(r)-1;r&=~(1<<i),n+=1;var s=32-ht(t)+i;if(30<s){var o=i-i%5;s=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Et=1<<32-ht(t)+i|n<<i|r,_t=s+e}else Et=1<<s|n<<i|r,_t=e}function wa(e){e.return!==null&&(pn(e,1),yh(e,1,0))}function xa(e){for(;e===Ss;)Ss=Vn[--Un],Vn[Un]=null,ws=Vn[--Un],Vn[Un]=null;for(;e===Cn;)Cn=qe[--et],qe[et]=null,_t=qe[--et],qe[et]=null,Et=qe[--et],qe[et]=null}var Ke=null,Qe=null,ie=!1,ct=null;function vh(e,t){var n=tt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Xu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ke=e,Qe=Yt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ke=e,Qe=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Cn!==null?{id:Et,overflow:_t}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=tt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ke=e,Qe=null,!0):!1;default:return!1}}function jo(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Go(e){if(ie){var t=Qe;if(t){var n=t;if(!Xu(e,t)){if(jo(e))throw Error(_(418));t=Yt(n.nextSibling);var r=Ke;t&&Xu(e,t)?vh(r,n):(e.flags=e.flags&-4097|2,ie=!1,Ke=e)}}else{if(jo(e))throw Error(_(418));e.flags=e.flags&-4097|2,ie=!1,Ke=e}}}function qu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ke=e}function Oi(e){if(e!==Ke)return!1;if(!ie)return qu(e),ie=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!xo(e.type,e.memoizedProps)),t&&(t=Qe)){if(jo(e))throw kh(),Error(_(418));for(;t;)vh(e,t),t=Yt(t.nextSibling)}if(qu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Qe=Yt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Qe=null}}else Qe=Ke?Yt(e.stateNode.nextSibling):null;return!0}function kh(){for(var e=Qe;e;)e=Yt(e.nextSibling)}function lr(){Qe=Ke=null,ie=!1}function Aa(e){ct===null?ct=[e]:ct.push(e)}var mg=Mt.ReactCurrentBatchConfig;function Gr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(_(309));var r=n.stateNode}if(!r)throw Error(_(147,e));var i=r,s=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===s?t.ref:(t=function(o){var a=i.refs;o===null?delete a[s]:a[s]=o},t._stringRef=s,t)}if(typeof e!="string")throw Error(_(284));if(!n._owner)throw Error(_(290,e))}return e}function Pi(e,t){throw e=Object.prototype.toString.call(t),Error(_(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function ec(e){var t=e._init;return t(e._payload)}function Sh(e){function t(d,h){if(e){var g=d.deletions;g===null?(d.deletions=[h],d.flags|=16):g.push(h)}}function n(d,h){if(!e)return null;for(;h!==null;)t(d,h),h=h.sibling;return null}function r(d,h){for(d=new Map;h!==null;)h.key!==null?d.set(h.key,h):d.set(h.index,h),h=h.sibling;return d}function i(d,h){return d=tn(d,h),d.index=0,d.sibling=null,d}function s(d,h,g){return d.index=g,e?(g=d.alternate,g!==null?(g=g.index,g<h?(d.flags|=2,h):g):(d.flags|=2,h)):(d.flags|=1048576,h)}function o(d){return e&&d.alternate===null&&(d.flags|=2),d}function a(d,h,g,w){return h===null||h.tag!==6?(h=Ml(g,d.mode,w),h.return=d,h):(h=i(h,g),h.return=d,h)}function u(d,h,g,w){var b=g.type;return b===Rn?m(d,h,g.props.children,w,g.key):h!==null&&(h.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Lt&&ec(b)===h.type)?(w=i(h,g.props),w.ref=Gr(d,h,g),w.return=d,w):(w=is(g.type,g.key,g.props,null,d.mode,w),w.ref=Gr(d,h,g),w.return=d,w)}function c(d,h,g,w){return h===null||h.tag!==4||h.stateNode.containerInfo!==g.containerInfo||h.stateNode.implementation!==g.implementation?(h=Ol(g,d.mode,w),h.return=d,h):(h=i(h,g.children||[]),h.return=d,h)}function m(d,h,g,w,b){return h===null||h.tag!==7?(h=An(g,d.mode,w,b),h.return=d,h):(h=i(h,g),h.return=d,h)}function f(d,h,g){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Ml(""+h,d.mode,g),h.return=d,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Gi:return g=is(h.type,h.key,h.props,null,d.mode,g),g.ref=Gr(d,null,h),g.return=d,g;case Pn:return h=Ol(h,d.mode,g),h.return=d,h;case Lt:var w=h._init;return f(d,w(h._payload),g)}if(Or(h)||xr(h))return h=An(h,d.mode,g,null),h.return=d,h;Pi(d,h)}return null}function p(d,h,g,w){var b=h!==null?h.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return b!==null?null:a(d,h,""+g,w);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Gi:return g.key===b?u(d,h,g,w):null;case Pn:return g.key===b?c(d,h,g,w):null;case Lt:return b=g._init,p(d,h,b(g._payload),w)}if(Or(g)||xr(g))return b!==null?null:m(d,h,g,w,null);Pi(d,g)}return null}function y(d,h,g,w,b){if(typeof w=="string"&&w!==""||typeof w=="number")return d=d.get(g)||null,a(h,d,""+w,b);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case Gi:return d=d.get(w.key===null?g:w.key)||null,u(h,d,w,b);case Pn:return d=d.get(w.key===null?g:w.key)||null,c(h,d,w,b);case Lt:var E=w._init;return y(d,h,g,E(w._payload),b)}if(Or(w)||xr(w))return d=d.get(g)||null,m(h,d,w,b,null);Pi(h,w)}return null}function k(d,h,g,w){for(var b=null,E=null,j=h,D=h=0,T=null;j!==null&&D<g.length;D++){j.index>D?(T=j,j=null):T=j.sibling;var G=p(d,j,g[D],w);if(G===null){j===null&&(j=T);break}e&&j&&G.alternate===null&&t(d,j),h=s(G,h,D),E===null?b=G:E.sibling=G,E=G,j=T}if(D===g.length)return n(d,j),ie&&pn(d,D),b;if(j===null){for(;D<g.length;D++)j=f(d,g[D],w),j!==null&&(h=s(j,h,D),E===null?b=j:E.sibling=j,E=j);return ie&&pn(d,D),b}for(j=r(d,j);D<g.length;D++)T=y(j,d,D,g[D],w),T!==null&&(e&&T.alternate!==null&&j.delete(T.key===null?D:T.key),h=s(T,h,D),E===null?b=T:E.sibling=T,E=T);return e&&j.forEach(function(M){return t(d,M)}),ie&&pn(d,D),b}function S(d,h,g,w){var b=xr(g);if(typeof b!="function")throw Error(_(150));if(g=b.call(g),g==null)throw Error(_(151));for(var E=b=null,j=h,D=h=0,T=null,G=g.next();j!==null&&!G.done;D++,G=g.next()){j.index>D?(T=j,j=null):T=j.sibling;var M=p(d,j,G.value,w);if(M===null){j===null&&(j=T);break}e&&j&&M.alternate===null&&t(d,j),h=s(M,h,D),E===null?b=M:E.sibling=M,E=M,j=T}if(G.done)return n(d,j),ie&&pn(d,D),b;if(j===null){for(;!G.done;D++,G=g.next())G=f(d,G.value,w),G!==null&&(h=s(G,h,D),E===null?b=G:E.sibling=G,E=G);return ie&&pn(d,D),b}for(j=r(d,j);!G.done;D++,G=g.next())G=y(j,d,D,G.value,w),G!==null&&(e&&G.alternate!==null&&j.delete(G.key===null?D:G.key),h=s(G,h,D),E===null?b=G:E.sibling=G,E=G);return e&&j.forEach(function($){return t(d,$)}),ie&&pn(d,D),b}function x(d,h,g,w){if(typeof g=="object"&&g!==null&&g.type===Rn&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Gi:e:{for(var b=g.key,E=h;E!==null;){if(E.key===b){if(b=g.type,b===Rn){if(E.tag===7){n(d,E.sibling),h=i(E,g.props.children),h.return=d,d=h;break e}}else if(E.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Lt&&ec(b)===E.type){n(d,E.sibling),h=i(E,g.props),h.ref=Gr(d,E,g),h.return=d,d=h;break e}n(d,E);break}else t(d,E);E=E.sibling}g.type===Rn?(h=An(g.props.children,d.mode,w,g.key),h.return=d,d=h):(w=is(g.type,g.key,g.props,null,d.mode,w),w.ref=Gr(d,h,g),w.return=d,d=w)}return o(d);case Pn:e:{for(E=g.key;h!==null;){if(h.key===E)if(h.tag===4&&h.stateNode.containerInfo===g.containerInfo&&h.stateNode.implementation===g.implementation){n(d,h.sibling),h=i(h,g.children||[]),h.return=d,d=h;break e}else{n(d,h);break}else t(d,h);h=h.sibling}h=Ol(g,d.mode,w),h.return=d,d=h}return o(d);case Lt:return E=g._init,x(d,h,E(g._payload),w)}if(Or(g))return k(d,h,g,w);if(xr(g))return S(d,h,g,w);Pi(d,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,h!==null&&h.tag===6?(n(d,h.sibling),h=i(h,g),h.return=d,d=h):(n(d,h),h=Ml(g,d.mode,w),h.return=d,d=h),o(d)):n(d,h)}return x}var or=Sh(!0),wh=Sh(!1),xs=un(null),As=null,Qn=null,ba=null;function Ca(){ba=Qn=As=null}function ja(e){var t=xs.current;re(xs),e._currentValue=t}function Do(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function er(e,t){As=e,ba=Qn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Le=!0),e.firstContext=null)}function rt(e){var t=e._currentValue;if(ba!==e)if(e={context:e,memoizedValue:t,next:null},Qn===null){if(As===null)throw Error(_(308));Qn=e,As.dependencies={lanes:0,firstContext:e}}else Qn=Qn.next=e;return t}var kn=null;function Ga(e){kn===null?kn=[e]:kn.push(e)}function xh(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,Ga(t)):(n.next=i.next,i.next=n),t.interleaved=n,zt(e,r)}function zt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var It=!1;function Da(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ah(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Nt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Xt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,V&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,zt(e,n)}return i=r.interleaved,i===null?(t.next=t,Ga(r)):(t.next=i.next,i.next=t),r.interleaved=t,zt(e,n)}function Xi(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ma(e,n)}}function tc(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?i=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?i=s=t:s=s.next=t}else i=s=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function bs(e,t,n,r){var i=e.updateQueue;It=!1;var s=i.firstBaseUpdate,o=i.lastBaseUpdate,a=i.shared.pending;if(a!==null){i.shared.pending=null;var u=a,c=u.next;u.next=null,o===null?s=c:o.next=c,o=u;var m=e.alternate;m!==null&&(m=m.updateQueue,a=m.lastBaseUpdate,a!==o&&(a===null?m.firstBaseUpdate=c:a.next=c,m.lastBaseUpdate=u))}if(s!==null){var f=i.baseState;o=0,m=c=u=null,a=s;do{var p=a.lane,y=a.eventTime;if((r&p)===p){m!==null&&(m=m.next={eventTime:y,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var k=e,S=a;switch(p=t,y=n,S.tag){case 1:if(k=S.payload,typeof k=="function"){f=k.call(y,f,p);break e}f=k;break e;case 3:k.flags=k.flags&-65537|128;case 0:if(k=S.payload,p=typeof k=="function"?k.call(y,f,p):k,p==null)break e;f=oe({},f,p);break e;case 2:It=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,p=i.effects,p===null?i.effects=[a]:p.push(a))}else y={eventTime:y,lane:p,tag:a.tag,payload:a.payload,callback:a.callback,next:null},m===null?(c=m=y,u=f):m=m.next=y,o|=p;if(a=a.next,a===null){if(a=i.shared.pending,a===null)break;p=a,a=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(!0);if(m===null&&(u=f),i.baseState=u,i.firstBaseUpdate=c,i.lastBaseUpdate=m,t=i.shared.interleaved,t!==null){i=t;do o|=i.lane,i=i.next;while(i!==t)}else s===null&&(i.shared.lanes=0);Gn|=o,e.lanes=o,e.memoizedState=f}}function nc(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(_(191,i));i.call(r)}}}var wi={},wt=un(wi),oi=un(wi),ai=un(wi);function Sn(e){if(e===wi)throw Error(_(174));return e}function Ea(e,t){switch(te(ai,t),te(oi,e),te(wt,wi),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:oo(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=oo(t,e)}re(wt),te(wt,t)}function ar(){re(wt),re(oi),re(ai)}function bh(e){Sn(ai.current);var t=Sn(wt.current),n=oo(t,e.type);t!==n&&(te(oi,e),te(wt,n))}function _a(e){oi.current===e&&(re(wt),re(oi))}var se=un(0);function Cs(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var _l=[];function Na(){for(var e=0;e<_l.length;e++)_l[e]._workInProgressVersionPrimary=null;_l.length=0}var qi=Mt.ReactCurrentDispatcher,Nl=Mt.ReactCurrentBatchConfig,jn=0,le=null,fe=null,Se=null,js=!1,Vr=!1,ui=0,fg=0;function Ge(){throw Error(_(321))}function Ta(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ft(e[n],t[n]))return!1;return!0}function Fa(e,t,n,r,i,s){if(jn=s,le=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,qi.current=e===null||e.memoizedState===null?vg:kg,e=n(r,i),Vr){s=0;do{if(Vr=!1,ui=0,25<=s)throw Error(_(301));s+=1,Se=fe=null,t.updateQueue=null,qi.current=Sg,e=n(r,i)}while(Vr)}if(qi.current=Gs,t=fe!==null&&fe.next!==null,jn=0,Se=fe=le=null,js=!1,t)throw Error(_(300));return e}function za(){var e=ui!==0;return ui=0,e}function yt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Se===null?le.memoizedState=Se=e:Se=Se.next=e,Se}function it(){if(fe===null){var e=le.alternate;e=e!==null?e.memoizedState:null}else e=fe.next;var t=Se===null?le.memoizedState:Se.next;if(t!==null)Se=t,fe=e;else{if(e===null)throw Error(_(310));fe=e,e={memoizedState:fe.memoizedState,baseState:fe.baseState,baseQueue:fe.baseQueue,queue:fe.queue,next:null},Se===null?le.memoizedState=Se=e:Se=Se.next=e}return Se}function ci(e,t){return typeof t=="function"?t(e):t}function Tl(e){var t=it(),n=t.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=e;var r=fe,i=r.baseQueue,s=n.pending;if(s!==null){if(i!==null){var o=i.next;i.next=s.next,s.next=o}r.baseQueue=i=s,n.pending=null}if(i!==null){s=i.next,r=r.baseState;var a=o=null,u=null,c=s;do{var m=c.lane;if((jn&m)===m)u!==null&&(u=u.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var f={lane:m,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};u===null?(a=u=f,o=r):u=u.next=f,le.lanes|=m,Gn|=m}c=c.next}while(c!==null&&c!==s);u===null?o=r:u.next=a,ft(r,t.memoizedState)||(Le=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=u,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do s=i.lane,le.lanes|=s,Gn|=s,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Fl(e){var t=it(),n=t.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,s=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do s=e(s,o.action),o=o.next;while(o!==i);ft(s,t.memoizedState)||(Le=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),n.lastRenderedState=s}return[s,r]}function Ch(){}function jh(e,t){var n=le,r=it(),i=t(),s=!ft(r.memoizedState,i);if(s&&(r.memoizedState=i,Le=!0),r=r.queue,Ba(Eh.bind(null,n,r,e),[e]),r.getSnapshot!==t||s||Se!==null&&Se.memoizedState.tag&1){if(n.flags|=2048,di(9,Dh.bind(null,n,r,i,t),void 0,null),xe===null)throw Error(_(349));jn&30||Gh(n,t,i)}return i}function Gh(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=le.updateQueue,t===null?(t={lastEffect:null,stores:null},le.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Dh(e,t,n,r){t.value=n,t.getSnapshot=r,_h(t)&&Nh(e)}function Eh(e,t,n){return n(function(){_h(t)&&Nh(e)})}function _h(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ft(e,n)}catch{return!0}}function Nh(e){var t=zt(e,1);t!==null&&mt(t,e,1,-1)}function rc(e){var t=yt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ci,lastRenderedState:e},t.queue=e,e=e.dispatch=yg.bind(null,le,e),[t.memoizedState,e]}function di(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=le.updateQueue,t===null?(t={lastEffect:null,stores:null},le.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Th(){return it().memoizedState}function es(e,t,n,r){var i=yt();le.flags|=e,i.memoizedState=di(1|t,n,void 0,r===void 0?null:r)}function Qs(e,t,n,r){var i=it();r=r===void 0?null:r;var s=void 0;if(fe!==null){var o=fe.memoizedState;if(s=o.destroy,r!==null&&Ta(r,o.deps)){i.memoizedState=di(t,n,s,r);return}}le.flags|=e,i.memoizedState=di(1|t,n,s,r)}function ic(e,t){return es(8390656,8,e,t)}function Ba(e,t){return Qs(2048,8,e,t)}function Fh(e,t){return Qs(4,2,e,t)}function zh(e,t){return Qs(4,4,e,t)}function Bh(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Mh(e,t,n){return n=n!=null?n.concat([e]):null,Qs(4,4,Bh.bind(null,t,e),n)}function Ma(){}function Oh(e,t){var n=it();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ta(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ph(e,t){var n=it();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ta(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Rh(e,t,n){return jn&21?(ft(n,t)||(n=Wd(),le.lanes|=n,Gn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Le=!0),e.memoizedState=n)}function pg(e,t){var n=Y;Y=n!==0&&4>n?n:4,e(!0);var r=Nl.transition;Nl.transition={};try{e(!1),t()}finally{Y=n,Nl.transition=r}}function Lh(){return it().memoizedState}function gg(e,t,n){var r=en(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Ih(e))$h(t,n);else if(n=xh(e,t,n,r),n!==null){var i=Fe();mt(n,e,r,i),Hh(n,t,r)}}function yg(e,t,n){var r=en(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ih(e))$h(t,i);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var o=t.lastRenderedState,a=s(o,n);if(i.hasEagerState=!0,i.eagerState=a,ft(a,o)){var u=t.interleaved;u===null?(i.next=i,Ga(t)):(i.next=u.next,u.next=i),t.interleaved=i;return}}catch{}finally{}n=xh(e,t,i,r),n!==null&&(i=Fe(),mt(n,e,r,i),Hh(n,t,r))}}function Ih(e){var t=e.alternate;return e===le||t!==null&&t===le}function $h(e,t){Vr=js=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Hh(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ma(e,n)}}var Gs={readContext:rt,useCallback:Ge,useContext:Ge,useEffect:Ge,useImperativeHandle:Ge,useInsertionEffect:Ge,useLayoutEffect:Ge,useMemo:Ge,useReducer:Ge,useRef:Ge,useState:Ge,useDebugValue:Ge,useDeferredValue:Ge,useTransition:Ge,useMutableSource:Ge,useSyncExternalStore:Ge,useId:Ge,unstable_isNewReconciler:!1},vg={readContext:rt,useCallback:function(e,t){return yt().memoizedState=[e,t===void 0?null:t],e},useContext:rt,useEffect:ic,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,es(4194308,4,Bh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return es(4194308,4,e,t)},useInsertionEffect:function(e,t){return es(4,2,e,t)},useMemo:function(e,t){var n=yt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=yt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=gg.bind(null,le,e),[r.memoizedState,e]},useRef:function(e){var t=yt();return e={current:e},t.memoizedState=e},useState:rc,useDebugValue:Ma,useDeferredValue:function(e){return yt().memoizedState=e},useTransition:function(){var e=rc(!1),t=e[0];return e=pg.bind(null,e[1]),yt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=le,i=yt();if(ie){if(n===void 0)throw Error(_(407));n=n()}else{if(n=t(),xe===null)throw Error(_(349));jn&30||Gh(r,t,n)}i.memoizedState=n;var s={value:n,getSnapshot:t};return i.queue=s,ic(Eh.bind(null,r,s,e),[e]),r.flags|=2048,di(9,Dh.bind(null,r,s,n,t),void 0,null),n},useId:function(){var e=yt(),t=xe.identifierPrefix;if(ie){var n=_t,r=Et;n=(r&~(1<<32-ht(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=ui++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=fg++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},kg={readContext:rt,useCallback:Oh,useContext:rt,useEffect:Ba,useImperativeHandle:Mh,useInsertionEffect:Fh,useLayoutEffect:zh,useMemo:Ph,useReducer:Tl,useRef:Th,useState:function(){return Tl(ci)},useDebugValue:Ma,useDeferredValue:function(e){var t=it();return Rh(t,fe.memoizedState,e)},useTransition:function(){var e=Tl(ci)[0],t=it().memoizedState;return[e,t]},useMutableSource:Ch,useSyncExternalStore:jh,useId:Lh,unstable_isNewReconciler:!1},Sg={readContext:rt,useCallback:Oh,useContext:rt,useEffect:Ba,useImperativeHandle:Mh,useInsertionEffect:Fh,useLayoutEffect:zh,useMemo:Ph,useReducer:Fl,useRef:Th,useState:function(){return Fl(ci)},useDebugValue:Ma,useDeferredValue:function(e){var t=it();return fe===null?t.memoizedState=e:Rh(t,fe.memoizedState,e)},useTransition:function(){var e=Fl(ci)[0],t=it().memoizedState;return[e,t]},useMutableSource:Ch,useSyncExternalStore:jh,useId:Lh,unstable_isNewReconciler:!1};function at(e,t){if(e&&e.defaultProps){t=oe({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Eo(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:oe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ks={isMounted:function(e){return(e=e._reactInternals)?Nn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Fe(),i=en(e),s=Nt(r,i);s.payload=t,n!=null&&(s.callback=n),t=Xt(e,s,i),t!==null&&(mt(t,e,i,r),Xi(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Fe(),i=en(e),s=Nt(r,i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Xt(e,s,i),t!==null&&(mt(t,e,i,r),Xi(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Fe(),r=en(e),i=Nt(n,r);i.tag=2,t!=null&&(i.callback=t),t=Xt(e,i,r),t!==null&&(mt(t,e,r,n),Xi(t,e,r))}};function sc(e,t,n,r,i,s,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,s,o):t.prototype&&t.prototype.isPureReactComponent?!ri(n,r)||!ri(i,s):!0}function Wh(e,t,n){var r=!1,i=sn,s=t.contextType;return typeof s=="object"&&s!==null?s=rt(s):(i=He(t)?bn:Ne.current,r=t.contextTypes,s=(r=r!=null)?sr(e,i):sn),t=new t(n,s),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Ks,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=s),t}function lc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ks.enqueueReplaceState(t,t.state,null)}function _o(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},Da(e);var s=t.contextType;typeof s=="object"&&s!==null?i.context=rt(s):(s=He(t)?bn:Ne.current,i.context=sr(e,s)),i.state=e.memoizedState,s=t.getDerivedStateFromProps,typeof s=="function"&&(Eo(e,t,s,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&Ks.enqueueReplaceState(i,i.state,null),bs(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function ur(e,t){try{var n="",r=t;do n+=Kf(r),r=r.return;while(r);var i=n}catch(s){i=`
Error generating stack: `+s.message+`
`+s.stack}return{value:e,source:t,stack:i,digest:null}}function zl(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function No(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var wg=typeof WeakMap=="function"?WeakMap:Map;function Vh(e,t,n){n=Nt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Es||(Es=!0,Io=r),No(e,t)},n}function Uh(e,t,n){n=Nt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){No(e,t)}}var s=e.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){No(e,t),typeof r!="function"&&(qt===null?qt=new Set([this]):qt.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function oc(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new wg;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=Bg.bind(null,e,t,n),t.then(e,e))}function ac(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function uc(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Nt(-1,1),t.tag=2,Xt(n,t,1))),n.lanes|=1),e)}var xg=Mt.ReactCurrentOwner,Le=!1;function Te(e,t,n,r){t.child=e===null?wh(t,null,n,r):or(t,e.child,n,r)}function cc(e,t,n,r,i){n=n.render;var s=t.ref;return er(t,i),r=Fa(e,t,n,r,s,i),n=za(),e!==null&&!Le?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Bt(e,t,i)):(ie&&n&&wa(t),t.flags|=1,Te(e,t,r,i),t.child)}function dc(e,t,n,r,i){if(e===null){var s=n.type;return typeof s=="function"&&!Wa(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=s,Qh(e,t,s,r,i)):(e=is(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!(e.lanes&i)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:ri,n(o,r)&&e.ref===t.ref)return Bt(e,t,i)}return t.flags|=1,e=tn(s,r),e.ref=t.ref,e.return=t,t.child=e}function Qh(e,t,n,r,i){if(e!==null){var s=e.memoizedProps;if(ri(s,r)&&e.ref===t.ref)if(Le=!1,t.pendingProps=r=s,(e.lanes&i)!==0)e.flags&131072&&(Le=!0);else return t.lanes=e.lanes,Bt(e,t,i)}return To(e,t,n,r,i)}function Kh(e,t,n){var r=t.pendingProps,i=r.children,s=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},te(Zn,Ve),Ve|=n;else{if(!(n&1073741824))return e=s!==null?s.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,te(Zn,Ve),Ve|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=s!==null?s.baseLanes:n,te(Zn,Ve),Ve|=r}else s!==null?(r=s.baseLanes|n,t.memoizedState=null):r=n,te(Zn,Ve),Ve|=r;return Te(e,t,i,n),t.child}function Zh(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function To(e,t,n,r,i){var s=He(n)?bn:Ne.current;return s=sr(t,s),er(t,i),n=Fa(e,t,n,r,s,i),r=za(),e!==null&&!Le?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Bt(e,t,i)):(ie&&r&&wa(t),t.flags|=1,Te(e,t,n,i),t.child)}function hc(e,t,n,r,i){if(He(n)){var s=!0;ks(t)}else s=!1;if(er(t,i),t.stateNode===null)ts(e,t),Wh(t,n,r),_o(t,n,r,i),r=!0;else if(e===null){var o=t.stateNode,a=t.memoizedProps;o.props=a;var u=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=rt(c):(c=He(n)?bn:Ne.current,c=sr(t,c));var m=n.getDerivedStateFromProps,f=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||u!==c)&&lc(t,o,r,c),It=!1;var p=t.memoizedState;o.state=p,bs(t,r,o,i),u=t.memoizedState,a!==r||p!==u||$e.current||It?(typeof m=="function"&&(Eo(t,n,m,r),u=t.memoizedState),(a=It||sc(t,n,a,r,p,u,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),o.props=r,o.state=u,o.context=c,r=a):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,Ah(e,t),a=t.memoizedProps,c=t.type===t.elementType?a:at(t.type,a),o.props=c,f=t.pendingProps,p=o.context,u=n.contextType,typeof u=="object"&&u!==null?u=rt(u):(u=He(n)?bn:Ne.current,u=sr(t,u));var y=n.getDerivedStateFromProps;(m=typeof y=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||p!==u)&&lc(t,o,r,u),It=!1,p=t.memoizedState,o.state=p,bs(t,r,o,i);var k=t.memoizedState;a!==f||p!==k||$e.current||It?(typeof y=="function"&&(Eo(t,n,y,r),k=t.memoizedState),(c=It||sc(t,n,c,r,p,k,u)||!1)?(m||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,k,u),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,k,u)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=k),o.props=r,o.state=k,o.context=u,r=c):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),r=!1)}return Fo(e,t,n,r,s,i)}function Fo(e,t,n,r,i,s){Zh(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return i&&Yu(t,n,!1),Bt(e,t,s);r=t.stateNode,xg.current=t;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=or(t,e.child,null,s),t.child=or(t,null,a,s)):Te(e,t,a,s),t.memoizedState=r.state,i&&Yu(t,n,!0),t.child}function Jh(e){var t=e.stateNode;t.pendingContext?Ju(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ju(e,t.context,!1),Ea(e,t.containerInfo)}function mc(e,t,n,r,i){return lr(),Aa(i),t.flags|=256,Te(e,t,n,r),t.child}var zo={dehydrated:null,treeContext:null,retryLane:0};function Bo(e){return{baseLanes:e,cachePool:null,transitions:null}}function Yh(e,t,n){var r=t.pendingProps,i=se.current,s=!1,o=(t.flags&128)!==0,a;if((a=o)||(a=e!==null&&e.memoizedState===null?!1:(i&2)!==0),a?(s=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),te(se,i&1),e===null)return Go(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=r.children,e=r.fallback,s?(r=t.mode,s=t.child,o={mode:"hidden",children:o},!(r&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Ys(o,r,0,null),e=An(e,r,n,null),s.return=t,e.return=t,s.sibling=e,t.child=s,t.child.memoizedState=Bo(n),t.memoizedState=zo,e):Oa(t,o));if(i=e.memoizedState,i!==null&&(a=i.dehydrated,a!==null))return Ag(e,t,o,r,a,i,n);if(s){s=r.fallback,o=t.mode,i=e.child,a=i.sibling;var u={mode:"hidden",children:r.children};return!(o&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=u,t.deletions=null):(r=tn(i,u),r.subtreeFlags=i.subtreeFlags&14680064),a!==null?s=tn(a,s):(s=An(s,o,n,null),s.flags|=2),s.return=t,r.return=t,r.sibling=s,t.child=r,r=s,s=t.child,o=e.child.memoizedState,o=o===null?Bo(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=e.childLanes&~n,t.memoizedState=zo,r}return s=e.child,e=s.sibling,r=tn(s,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Oa(e,t){return t=Ys({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Ri(e,t,n,r){return r!==null&&Aa(r),or(t,e.child,null,n),e=Oa(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ag(e,t,n,r,i,s,o){if(n)return t.flags&256?(t.flags&=-257,r=zl(Error(_(422))),Ri(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(s=r.fallback,i=t.mode,r=Ys({mode:"visible",children:r.children},i,0,null),s=An(s,i,o,null),s.flags|=2,r.return=t,s.return=t,r.sibling=s,t.child=r,t.mode&1&&or(t,e.child,null,o),t.child.memoizedState=Bo(o),t.memoizedState=zo,s);if(!(t.mode&1))return Ri(e,t,o,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var a=r.dgst;return r=a,s=Error(_(419)),r=zl(s,r,void 0),Ri(e,t,o,r)}if(a=(o&e.childLanes)!==0,Le||a){if(r=xe,r!==null){switch(o&-o){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|o)?0:i,i!==0&&i!==s.retryLane&&(s.retryLane=i,zt(e,i),mt(r,e,i,-1))}return Ha(),r=zl(Error(_(421))),Ri(e,t,o,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=Mg.bind(null,e),i._reactRetry=t,null):(e=s.treeContext,Qe=Yt(i.nextSibling),Ke=t,ie=!0,ct=null,e!==null&&(qe[et++]=Et,qe[et++]=_t,qe[et++]=Cn,Et=e.id,_t=e.overflow,Cn=t),t=Oa(t,r.children),t.flags|=4096,t)}function fc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Do(e.return,t,n)}function Bl(e,t,n,r,i){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=r,s.tail=n,s.tailMode=i)}function Xh(e,t,n){var r=t.pendingProps,i=r.revealOrder,s=r.tail;if(Te(e,t,r.children,n),r=se.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&fc(e,n,t);else if(e.tag===19)fc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(te(se,r),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&Cs(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Bl(t,!1,i,n,s);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Cs(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Bl(t,!0,n,null,s);break;case"together":Bl(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ts(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Bt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(_(153));if(t.child!==null){for(e=t.child,n=tn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=tn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function bg(e,t,n){switch(t.tag){case 3:Jh(t),lr();break;case 5:bh(t);break;case 1:He(t.type)&&ks(t);break;case 4:Ea(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;te(xs,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(te(se,se.current&1),t.flags|=128,null):n&t.child.childLanes?Yh(e,t,n):(te(se,se.current&1),e=Bt(e,t,n),e!==null?e.sibling:null);te(se,se.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Xh(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),te(se,se.current),r)break;return null;case 22:case 23:return t.lanes=0,Kh(e,t,n)}return Bt(e,t,n)}var qh,Mo,em,tm;qh=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Mo=function(){};em=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,Sn(wt.current);var s=null;switch(n){case"input":i=ro(e,i),r=ro(e,r),s=[];break;case"select":i=oe({},i,{value:void 0}),r=oe({},r,{value:void 0}),s=[];break;case"textarea":i=lo(e,i),r=lo(e,r),s=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ys)}ao(n,r);var o;n=null;for(c in i)if(!r.hasOwnProperty(c)&&i.hasOwnProperty(c)&&i[c]!=null)if(c==="style"){var a=i[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Jr.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in r){var u=r[c];if(a=i!=null?i[c]:void 0,r.hasOwnProperty(c)&&u!==a&&(u!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||u&&u.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in u)u.hasOwnProperty(o)&&a[o]!==u[o]&&(n||(n={}),n[o]=u[o])}else n||(s||(s=[]),s.push(c,n)),n=u;else c==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,a=a?a.__html:void 0,u!=null&&a!==u&&(s=s||[]).push(c,u)):c==="children"?typeof u!="string"&&typeof u!="number"||(s=s||[]).push(c,""+u):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Jr.hasOwnProperty(c)?(u!=null&&c==="onScroll"&&ne("scroll",e),s||a===u||(s=[])):(s=s||[]).push(c,u))}n&&(s=s||[]).push("style",n);var c=s;(t.updateQueue=c)&&(t.flags|=4)}};tm=function(e,t,n,r){n!==r&&(t.flags|=4)};function Dr(e,t){if(!ie)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function De(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Cg(e,t,n){var r=t.pendingProps;switch(xa(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return De(t),null;case 1:return He(t.type)&&vs(),De(t),null;case 3:return r=t.stateNode,ar(),re($e),re(Ne),Na(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Oi(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ct!==null&&(Wo(ct),ct=null))),Mo(e,t),De(t),null;case 5:_a(t);var i=Sn(ai.current);if(n=t.type,e!==null&&t.stateNode!=null)em(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(_(166));return De(t),null}if(e=Sn(wt.current),Oi(t)){r=t.stateNode,n=t.type;var s=t.memoizedProps;switch(r[vt]=t,r[li]=s,e=(t.mode&1)!==0,n){case"dialog":ne("cancel",r),ne("close",r);break;case"iframe":case"object":case"embed":ne("load",r);break;case"video":case"audio":for(i=0;i<Rr.length;i++)ne(Rr[i],r);break;case"source":ne("error",r);break;case"img":case"image":case"link":ne("error",r),ne("load",r);break;case"details":ne("toggle",r);break;case"input":Au(r,s),ne("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!s.multiple},ne("invalid",r);break;case"textarea":Cu(r,s),ne("invalid",r)}ao(n,s),i=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?r.textContent!==a&&(s.suppressHydrationWarning!==!0&&Mi(r.textContent,a,e),i=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Mi(r.textContent,a,e),i=["children",""+a]):Jr.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&ne("scroll",r)}switch(n){case"input":Di(r),bu(r,s,!0);break;case"textarea":Di(r),ju(r);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(r.onclick=ys)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ed(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[vt]=t,e[li]=r,qh(e,t,!1,!1),t.stateNode=e;e:{switch(o=uo(n,r),n){case"dialog":ne("cancel",e),ne("close",e),i=r;break;case"iframe":case"object":case"embed":ne("load",e),i=r;break;case"video":case"audio":for(i=0;i<Rr.length;i++)ne(Rr[i],e);i=r;break;case"source":ne("error",e),i=r;break;case"img":case"image":case"link":ne("error",e),ne("load",e),i=r;break;case"details":ne("toggle",e),i=r;break;case"input":Au(e,r),i=ro(e,r),ne("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=oe({},r,{value:void 0}),ne("invalid",e);break;case"textarea":Cu(e,r),i=lo(e,r),ne("invalid",e);break;default:i=r}ao(n,i),a=i;for(s in a)if(a.hasOwnProperty(s)){var u=a[s];s==="style"?Td(e,u):s==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&_d(e,u)):s==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&Yr(e,u):typeof u=="number"&&Yr(e,""+u):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Jr.hasOwnProperty(s)?u!=null&&s==="onScroll"&&ne("scroll",e):u!=null&&oa(e,s,u,o))}switch(n){case"input":Di(e),bu(e,r,!1);break;case"textarea":Di(e),ju(e);break;case"option":r.value!=null&&e.setAttribute("value",""+rn(r.value));break;case"select":e.multiple=!!r.multiple,s=r.value,s!=null?Jn(e,!!r.multiple,s,!1):r.defaultValue!=null&&Jn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=ys)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return De(t),null;case 6:if(e&&t.stateNode!=null)tm(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(_(166));if(n=Sn(ai.current),Sn(wt.current),Oi(t)){if(r=t.stateNode,n=t.memoizedProps,r[vt]=t,(s=r.nodeValue!==n)&&(e=Ke,e!==null))switch(e.tag){case 3:Mi(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Mi(r.nodeValue,n,(e.mode&1)!==0)}s&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[vt]=t,t.stateNode=r}return De(t),null;case 13:if(re(se),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ie&&Qe!==null&&t.mode&1&&!(t.flags&128))kh(),lr(),t.flags|=98560,s=!1;else if(s=Oi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!s)throw Error(_(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(_(317));s[vt]=t}else lr(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;De(t),s=!1}else ct!==null&&(Wo(ct),ct=null),s=!0;if(!s)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||se.current&1?pe===0&&(pe=3):Ha())),t.updateQueue!==null&&(t.flags|=4),De(t),null);case 4:return ar(),Mo(e,t),e===null&&ii(t.stateNode.containerInfo),De(t),null;case 10:return ja(t.type._context),De(t),null;case 17:return He(t.type)&&vs(),De(t),null;case 19:if(re(se),s=t.memoizedState,s===null)return De(t),null;if(r=(t.flags&128)!==0,o=s.rendering,o===null)if(r)Dr(s,!1);else{if(pe!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Cs(e),o!==null){for(t.flags|=128,Dr(s,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)s=n,e=r,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=e,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,e=o.dependencies,s.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return te(se,se.current&1|2),t.child}e=e.sibling}s.tail!==null&&de()>cr&&(t.flags|=128,r=!0,Dr(s,!1),t.lanes=4194304)}else{if(!r)if(e=Cs(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Dr(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!ie)return De(t),null}else 2*de()-s.renderingStartTime>cr&&n!==1073741824&&(t.flags|=128,r=!0,Dr(s,!1),t.lanes=4194304);s.isBackwards?(o.sibling=t.child,t.child=o):(n=s.last,n!==null?n.sibling=o:t.child=o,s.last=o)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=de(),t.sibling=null,n=se.current,te(se,r?n&1|2:n&1),t):(De(t),null);case 22:case 23:return $a(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?Ve&1073741824&&(De(t),t.subtreeFlags&6&&(t.flags|=8192)):De(t),null;case 24:return null;case 25:return null}throw Error(_(156,t.tag))}function jg(e,t){switch(xa(t),t.tag){case 1:return He(t.type)&&vs(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ar(),re($e),re(Ne),Na(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return _a(t),null;case 13:if(re(se),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(_(340));lr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return re(se),null;case 4:return ar(),null;case 10:return ja(t.type._context),null;case 22:case 23:return $a(),null;case 24:return null;default:return null}}var Li=!1,Ee=!1,Gg=typeof WeakSet=="function"?WeakSet:Set,B=null;function Kn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ue(e,t,r)}else n.current=null}function Oo(e,t,n){try{n()}catch(r){ue(e,t,r)}}var pc=!1;function Dg(e,t){if(So=fs,e=lh(),Sa(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,s=r.focusNode;r=r.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,u=-1,c=0,m=0,f=e,p=null;t:for(;;){for(var y;f!==n||i!==0&&f.nodeType!==3||(a=o+i),f!==s||r!==0&&f.nodeType!==3||(u=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(y=f.firstChild)!==null;)p=f,f=y;for(;;){if(f===e)break t;if(p===n&&++c===i&&(a=o),p===s&&++m===r&&(u=o),(y=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=y}n=a===-1||u===-1?null:{start:a,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(wo={focusedElem:e,selectionRange:n},fs=!1,B=t;B!==null;)if(t=B,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,B=e;else for(;B!==null;){t=B;try{var k=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(k!==null){var S=k.memoizedProps,x=k.memoizedState,d=t.stateNode,h=d.getSnapshotBeforeUpdate(t.elementType===t.type?S:at(t.type,S),x);d.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var g=t.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_(163))}}catch(w){ue(t,t.return,w)}if(e=t.sibling,e!==null){e.return=t.return,B=e;break}B=t.return}return k=pc,pc=!1,k}function Ur(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var s=i.destroy;i.destroy=void 0,s!==void 0&&Oo(t,n,s)}i=i.next}while(i!==r)}}function Zs(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Po(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function nm(e){var t=e.alternate;t!==null&&(e.alternate=null,nm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[vt],delete t[li],delete t[bo],delete t[cg],delete t[dg])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function rm(e){return e.tag===5||e.tag===3||e.tag===4}function gc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||rm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ro(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ys));else if(r!==4&&(e=e.child,e!==null))for(Ro(e,t,n),e=e.sibling;e!==null;)Ro(e,t,n),e=e.sibling}function Lo(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Lo(e,t,n),e=e.sibling;e!==null;)Lo(e,t,n),e=e.sibling}var be=null,ut=!1;function Pt(e,t,n){for(n=n.child;n!==null;)im(e,t,n),n=n.sibling}function im(e,t,n){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(Is,n)}catch{}switch(n.tag){case 5:Ee||Kn(n,t);case 6:var r=be,i=ut;be=null,Pt(e,t,n),be=r,ut=i,be!==null&&(ut?(e=be,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):be.removeChild(n.stateNode));break;case 18:be!==null&&(ut?(e=be,n=n.stateNode,e.nodeType===8?Dl(e.parentNode,n):e.nodeType===1&&Dl(e,n),ti(e)):Dl(be,n.stateNode));break;case 4:r=be,i=ut,be=n.stateNode.containerInfo,ut=!0,Pt(e,t,n),be=r,ut=i;break;case 0:case 11:case 14:case 15:if(!Ee&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var s=i,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Oo(n,t,o),i=i.next}while(i!==r)}Pt(e,t,n);break;case 1:if(!Ee&&(Kn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){ue(n,t,a)}Pt(e,t,n);break;case 21:Pt(e,t,n);break;case 22:n.mode&1?(Ee=(r=Ee)||n.memoizedState!==null,Pt(e,t,n),Ee=r):Pt(e,t,n);break;default:Pt(e,t,n)}}function yc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Gg),t.forEach(function(r){var i=Og.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function ot(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var s=e,o=t,a=o;e:for(;a!==null;){switch(a.tag){case 5:be=a.stateNode,ut=!1;break e;case 3:be=a.stateNode.containerInfo,ut=!0;break e;case 4:be=a.stateNode.containerInfo,ut=!0;break e}a=a.return}if(be===null)throw Error(_(160));im(s,o,i),be=null,ut=!1;var u=i.alternate;u!==null&&(u.return=null),i.return=null}catch(c){ue(i,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)sm(t,e),t=t.sibling}function sm(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ot(t,e),gt(e),r&4){try{Ur(3,e,e.return),Zs(3,e)}catch(S){ue(e,e.return,S)}try{Ur(5,e,e.return)}catch(S){ue(e,e.return,S)}}break;case 1:ot(t,e),gt(e),r&512&&n!==null&&Kn(n,n.return);break;case 5:if(ot(t,e),gt(e),r&512&&n!==null&&Kn(n,n.return),e.flags&32){var i=e.stateNode;try{Yr(i,"")}catch(S){ue(e,e.return,S)}}if(r&4&&(i=e.stateNode,i!=null)){var s=e.memoizedProps,o=n!==null?n.memoizedProps:s,a=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Gd(i,s),uo(a,o);var c=uo(a,s);for(o=0;o<u.length;o+=2){var m=u[o],f=u[o+1];m==="style"?Td(i,f):m==="dangerouslySetInnerHTML"?_d(i,f):m==="children"?Yr(i,f):oa(i,m,f,c)}switch(a){case"input":io(i,s);break;case"textarea":Dd(i,s);break;case"select":var p=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!s.multiple;var y=s.value;y!=null?Jn(i,!!s.multiple,y,!1):p!==!!s.multiple&&(s.defaultValue!=null?Jn(i,!!s.multiple,s.defaultValue,!0):Jn(i,!!s.multiple,s.multiple?[]:"",!1))}i[li]=s}catch(S){ue(e,e.return,S)}}break;case 6:if(ot(t,e),gt(e),r&4){if(e.stateNode===null)throw Error(_(162));i=e.stateNode,s=e.memoizedProps;try{i.nodeValue=s}catch(S){ue(e,e.return,S)}}break;case 3:if(ot(t,e),gt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{ti(t.containerInfo)}catch(S){ue(e,e.return,S)}break;case 4:ot(t,e),gt(e);break;case 13:ot(t,e),gt(e),i=e.child,i.flags&8192&&(s=i.memoizedState!==null,i.stateNode.isHidden=s,!s||i.alternate!==null&&i.alternate.memoizedState!==null||(La=de())),r&4&&yc(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(Ee=(c=Ee)||m,ot(t,e),Ee=c):ot(t,e),gt(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!m&&e.mode&1)for(B=e,m=e.child;m!==null;){for(f=B=m;B!==null;){switch(p=B,y=p.child,p.tag){case 0:case 11:case 14:case 15:Ur(4,p,p.return);break;case 1:Kn(p,p.return);var k=p.stateNode;if(typeof k.componentWillUnmount=="function"){r=p,n=p.return;try{t=r,k.props=t.memoizedProps,k.state=t.memoizedState,k.componentWillUnmount()}catch(S){ue(r,n,S)}}break;case 5:Kn(p,p.return);break;case 22:if(p.memoizedState!==null){kc(f);continue}}y!==null?(y.return=p,B=y):kc(f)}m=m.sibling}e:for(m=null,f=e;;){if(f.tag===5){if(m===null){m=f;try{i=f.stateNode,c?(s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,u=f.memoizedProps.style,o=u!=null&&u.hasOwnProperty("display")?u.display:null,a.style.display=Nd("display",o))}catch(S){ue(e,e.return,S)}}}else if(f.tag===6){if(m===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(S){ue(e,e.return,S)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break e;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;m===f&&(m=null),f=f.return}m===f&&(m=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:ot(t,e),gt(e),r&4&&yc(e);break;case 21:break;default:ot(t,e),gt(e)}}function gt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(rm(n)){var r=n;break e}n=n.return}throw Error(_(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Yr(i,""),r.flags&=-33);var s=gc(e);Lo(e,s,i);break;case 3:case 4:var o=r.stateNode.containerInfo,a=gc(e);Ro(e,a,o);break;default:throw Error(_(161))}}catch(u){ue(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Eg(e,t,n){B=e,lm(e)}function lm(e,t,n){for(var r=(e.mode&1)!==0;B!==null;){var i=B,s=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||Li;if(!o){var a=i.alternate,u=a!==null&&a.memoizedState!==null||Ee;a=Li;var c=Ee;if(Li=o,(Ee=u)&&!c)for(B=i;B!==null;)o=B,u=o.child,o.tag===22&&o.memoizedState!==null?Sc(i):u!==null?(u.return=o,B=u):Sc(i);for(;s!==null;)B=s,lm(s),s=s.sibling;B=i,Li=a,Ee=c}vc(e)}else i.subtreeFlags&8772&&s!==null?(s.return=i,B=s):vc(e)}}function vc(e){for(;B!==null;){var t=B;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Ee||Zs(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Ee)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:at(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var s=t.updateQueue;s!==null&&nc(t,s,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}nc(t,o,n)}break;case 5:var a=t.stateNode;if(n===null&&t.flags&4){n=a;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var m=c.memoizedState;if(m!==null){var f=m.dehydrated;f!==null&&ti(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_(163))}Ee||t.flags&512&&Po(t)}catch(p){ue(t,t.return,p)}}if(t===e){B=null;break}if(n=t.sibling,n!==null){n.return=t.return,B=n;break}B=t.return}}function kc(e){for(;B!==null;){var t=B;if(t===e){B=null;break}var n=t.sibling;if(n!==null){n.return=t.return,B=n;break}B=t.return}}function Sc(e){for(;B!==null;){var t=B;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Zs(4,t)}catch(u){ue(t,n,u)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(u){ue(t,i,u)}}var s=t.return;try{Po(t)}catch(u){ue(t,s,u)}break;case 5:var o=t.return;try{Po(t)}catch(u){ue(t,o,u)}}}catch(u){ue(t,t.return,u)}if(t===e){B=null;break}var a=t.sibling;if(a!==null){a.return=t.return,B=a;break}B=t.return}}var _g=Math.ceil,Ds=Mt.ReactCurrentDispatcher,Pa=Mt.ReactCurrentOwner,nt=Mt.ReactCurrentBatchConfig,V=0,xe=null,he=null,Ce=0,Ve=0,Zn=un(0),pe=0,hi=null,Gn=0,Js=0,Ra=0,Qr=null,Re=null,La=0,cr=1/0,Gt=null,Es=!1,Io=null,qt=null,Ii=!1,Vt=null,_s=0,Kr=0,$o=null,ns=-1,rs=0;function Fe(){return V&6?de():ns!==-1?ns:ns=de()}function en(e){return e.mode&1?V&2&&Ce!==0?Ce&-Ce:mg.transition!==null?(rs===0&&(rs=Wd()),rs):(e=Y,e!==0||(e=window.event,e=e===void 0?16:Yd(e.type)),e):1}function mt(e,t,n,r){if(50<Kr)throw Kr=0,$o=null,Error(_(185));vi(e,n,r),(!(V&2)||e!==xe)&&(e===xe&&(!(V&2)&&(Js|=n),pe===4&&Ht(e,Ce)),We(e,r),n===1&&V===0&&!(t.mode&1)&&(cr=de()+500,Us&&cn()))}function We(e,t){var n=e.callbackNode;mp(e,t);var r=ms(e,e===xe?Ce:0);if(r===0)n!==null&&Eu(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Eu(n),t===1)e.tag===0?hg(wc.bind(null,e)):gh(wc.bind(null,e)),ag(function(){!(V&6)&&cn()}),n=null;else{switch(Vd(r)){case 1:n=ha;break;case 4:n=$d;break;case 16:n=hs;break;case 536870912:n=Hd;break;default:n=hs}n=fm(n,om.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function om(e,t){if(ns=-1,rs=0,V&6)throw Error(_(327));var n=e.callbackNode;if(tr()&&e.callbackNode!==n)return null;var r=ms(e,e===xe?Ce:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=Ns(e,r);else{t=r;var i=V;V|=2;var s=um();(xe!==e||Ce!==t)&&(Gt=null,cr=de()+500,xn(e,t));do try{Fg();break}catch(a){am(e,a)}while(!0);Ca(),Ds.current=s,V=i,he!==null?t=0:(xe=null,Ce=0,t=pe)}if(t!==0){if(t===2&&(i=po(e),i!==0&&(r=i,t=Ho(e,i))),t===1)throw n=hi,xn(e,0),Ht(e,r),We(e,de()),n;if(t===6)Ht(e,r);else{if(i=e.current.alternate,!(r&30)&&!Ng(i)&&(t=Ns(e,r),t===2&&(s=po(e),s!==0&&(r=s,t=Ho(e,s))),t===1))throw n=hi,xn(e,0),Ht(e,r),We(e,de()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(_(345));case 2:gn(e,Re,Gt);break;case 3:if(Ht(e,r),(r&130023424)===r&&(t=La+500-de(),10<t)){if(ms(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){Fe(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Ao(gn.bind(null,e,Re,Gt),t);break}gn(e,Re,Gt);break;case 4:if(Ht(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var o=31-ht(r);s=1<<o,o=t[o],o>i&&(i=o),r&=~s}if(r=i,r=de()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*_g(r/1960))-r,10<r){e.timeoutHandle=Ao(gn.bind(null,e,Re,Gt),r);break}gn(e,Re,Gt);break;case 5:gn(e,Re,Gt);break;default:throw Error(_(329))}}}return We(e,de()),e.callbackNode===n?om.bind(null,e):null}function Ho(e,t){var n=Qr;return e.current.memoizedState.isDehydrated&&(xn(e,t).flags|=256),e=Ns(e,t),e!==2&&(t=Re,Re=n,t!==null&&Wo(t)),e}function Wo(e){Re===null?Re=e:Re.push.apply(Re,e)}function Ng(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],s=i.getSnapshot;i=i.value;try{if(!ft(s(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ht(e,t){for(t&=~Ra,t&=~Js,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-ht(t),r=1<<n;e[n]=-1,t&=~r}}function wc(e){if(V&6)throw Error(_(327));tr();var t=ms(e,0);if(!(t&1))return We(e,de()),null;var n=Ns(e,t);if(e.tag!==0&&n===2){var r=po(e);r!==0&&(t=r,n=Ho(e,r))}if(n===1)throw n=hi,xn(e,0),Ht(e,t),We(e,de()),n;if(n===6)throw Error(_(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,gn(e,Re,Gt),We(e,de()),null}function Ia(e,t){var n=V;V|=1;try{return e(t)}finally{V=n,V===0&&(cr=de()+500,Us&&cn())}}function Dn(e){Vt!==null&&Vt.tag===0&&!(V&6)&&tr();var t=V;V|=1;var n=nt.transition,r=Y;try{if(nt.transition=null,Y=1,e)return e()}finally{Y=r,nt.transition=n,V=t,!(V&6)&&cn()}}function $a(){Ve=Zn.current,re(Zn)}function xn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,og(n)),he!==null)for(n=he.return;n!==null;){var r=n;switch(xa(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&vs();break;case 3:ar(),re($e),re(Ne),Na();break;case 5:_a(r);break;case 4:ar();break;case 13:re(se);break;case 19:re(se);break;case 10:ja(r.type._context);break;case 22:case 23:$a()}n=n.return}if(xe=e,he=e=tn(e.current,null),Ce=Ve=t,pe=0,hi=null,Ra=Js=Gn=0,Re=Qr=null,kn!==null){for(t=0;t<kn.length;t++)if(n=kn[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,s=n.pending;if(s!==null){var o=s.next;s.next=i,r.next=o}n.pending=r}kn=null}return e}function am(e,t){do{var n=he;try{if(Ca(),qi.current=Gs,js){for(var r=le.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}js=!1}if(jn=0,Se=fe=le=null,Vr=!1,ui=0,Pa.current=null,n===null||n.return===null){pe=1,hi=t,he=null;break}e:{var s=e,o=n.return,a=n,u=t;if(t=Ce,a.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var c=u,m=a,f=m.tag;if(!(m.mode&1)&&(f===0||f===11||f===15)){var p=m.alternate;p?(m.updateQueue=p.updateQueue,m.memoizedState=p.memoizedState,m.lanes=p.lanes):(m.updateQueue=null,m.memoizedState=null)}var y=ac(o);if(y!==null){y.flags&=-257,uc(y,o,a,s,t),y.mode&1&&oc(s,c,t),t=y,u=c;var k=t.updateQueue;if(k===null){var S=new Set;S.add(u),t.updateQueue=S}else k.add(u);break e}else{if(!(t&1)){oc(s,c,t),Ha();break e}u=Error(_(426))}}else if(ie&&a.mode&1){var x=ac(o);if(x!==null){!(x.flags&65536)&&(x.flags|=256),uc(x,o,a,s,t),Aa(ur(u,a));break e}}s=u=ur(u,a),pe!==4&&(pe=2),Qr===null?Qr=[s]:Qr.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,t&=-t,s.lanes|=t;var d=Vh(s,u,t);tc(s,d);break e;case 1:a=u;var h=s.type,g=s.stateNode;if(!(s.flags&128)&&(typeof h.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(qt===null||!qt.has(g)))){s.flags|=65536,t&=-t,s.lanes|=t;var w=Uh(s,a,t);tc(s,w);break e}}s=s.return}while(s!==null)}dm(n)}catch(b){t=b,he===n&&n!==null&&(he=n=n.return);continue}break}while(!0)}function um(){var e=Ds.current;return Ds.current=Gs,e===null?Gs:e}function Ha(){(pe===0||pe===3||pe===2)&&(pe=4),xe===null||!(Gn&268435455)&&!(Js&268435455)||Ht(xe,Ce)}function Ns(e,t){var n=V;V|=2;var r=um();(xe!==e||Ce!==t)&&(Gt=null,xn(e,t));do try{Tg();break}catch(i){am(e,i)}while(!0);if(Ca(),V=n,Ds.current=r,he!==null)throw Error(_(261));return xe=null,Ce=0,pe}function Tg(){for(;he!==null;)cm(he)}function Fg(){for(;he!==null&&!ip();)cm(he)}function cm(e){var t=mm(e.alternate,e,Ve);e.memoizedProps=e.pendingProps,t===null?dm(e):he=t,Pa.current=null}function dm(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=jg(n,t),n!==null){n.flags&=32767,he=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{pe=6,he=null;return}}else if(n=Cg(n,t,Ve),n!==null){he=n;return}if(t=t.sibling,t!==null){he=t;return}he=t=e}while(t!==null);pe===0&&(pe=5)}function gn(e,t,n){var r=Y,i=nt.transition;try{nt.transition=null,Y=1,zg(e,t,n,r)}finally{nt.transition=i,Y=r}return null}function zg(e,t,n,r){do tr();while(Vt!==null);if(V&6)throw Error(_(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(_(177));e.callbackNode=null,e.callbackPriority=0;var s=n.lanes|n.childLanes;if(fp(e,s),e===xe&&(he=xe=null,Ce=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Ii||(Ii=!0,fm(hs,function(){return tr(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=nt.transition,nt.transition=null;var o=Y;Y=1;var a=V;V|=4,Pa.current=null,Dg(e,n),sm(n,e),eg(wo),fs=!!So,wo=So=null,e.current=n,Eg(n),sp(),V=a,Y=o,nt.transition=s}else e.current=n;if(Ii&&(Ii=!1,Vt=e,_s=i),s=e.pendingLanes,s===0&&(qt=null),ap(n.stateNode),We(e,de()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(Es)throw Es=!1,e=Io,Io=null,e;return _s&1&&e.tag!==0&&tr(),s=e.pendingLanes,s&1?e===$o?Kr++:(Kr=0,$o=e):Kr=0,cn(),null}function tr(){if(Vt!==null){var e=Vd(_s),t=nt.transition,n=Y;try{if(nt.transition=null,Y=16>e?16:e,Vt===null)var r=!1;else{if(e=Vt,Vt=null,_s=0,V&6)throw Error(_(331));var i=V;for(V|=4,B=e.current;B!==null;){var s=B,o=s.child;if(B.flags&16){var a=s.deletions;if(a!==null){for(var u=0;u<a.length;u++){var c=a[u];for(B=c;B!==null;){var m=B;switch(m.tag){case 0:case 11:case 15:Ur(8,m,s)}var f=m.child;if(f!==null)f.return=m,B=f;else for(;B!==null;){m=B;var p=m.sibling,y=m.return;if(nm(m),m===c){B=null;break}if(p!==null){p.return=y,B=p;break}B=y}}}var k=s.alternate;if(k!==null){var S=k.child;if(S!==null){k.child=null;do{var x=S.sibling;S.sibling=null,S=x}while(S!==null)}}B=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,B=o;else e:for(;B!==null;){if(s=B,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ur(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,B=d;break e}B=s.return}}var h=e.current;for(B=h;B!==null;){o=B;var g=o.child;if(o.subtreeFlags&2064&&g!==null)g.return=o,B=g;else e:for(o=h;B!==null;){if(a=B,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Zs(9,a)}}catch(b){ue(a,a.return,b)}if(a===o){B=null;break e}var w=a.sibling;if(w!==null){w.return=a.return,B=w;break e}B=a.return}}if(V=i,cn(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(Is,e)}catch{}r=!0}return r}finally{Y=n,nt.transition=t}}return!1}function xc(e,t,n){t=ur(n,t),t=Vh(e,t,1),e=Xt(e,t,1),t=Fe(),e!==null&&(vi(e,1,t),We(e,t))}function ue(e,t,n){if(e.tag===3)xc(e,e,n);else for(;t!==null;){if(t.tag===3){xc(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(qt===null||!qt.has(r))){e=ur(n,e),e=Uh(t,e,1),t=Xt(t,e,1),e=Fe(),t!==null&&(vi(t,1,e),We(t,e));break}}t=t.return}}function Bg(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Fe(),e.pingedLanes|=e.suspendedLanes&n,xe===e&&(Ce&n)===n&&(pe===4||pe===3&&(Ce&130023424)===Ce&&500>de()-La?xn(e,0):Ra|=n),We(e,t)}function hm(e,t){t===0&&(e.mode&1?(t=Ni,Ni<<=1,!(Ni&130023424)&&(Ni=4194304)):t=1);var n=Fe();e=zt(e,t),e!==null&&(vi(e,t,n),We(e,n))}function Mg(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),hm(e,n)}function Og(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(_(314))}r!==null&&r.delete(t),hm(e,n)}var mm;mm=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||$e.current)Le=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return Le=!1,bg(e,t,n);Le=!!(e.flags&131072)}else Le=!1,ie&&t.flags&1048576&&yh(t,ws,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;ts(e,t),e=t.pendingProps;var i=sr(t,Ne.current);er(t,n),i=Fa(null,t,r,e,i,n);var s=za();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,He(r)?(s=!0,ks(t)):s=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Da(t),i.updater=Ks,t.stateNode=i,i._reactInternals=t,_o(t,r,e,n),t=Fo(null,t,r,!0,s,n)):(t.tag=0,ie&&s&&wa(t),Te(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(ts(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=Rg(r),e=at(r,e),i){case 0:t=To(null,t,r,e,n);break e;case 1:t=hc(null,t,r,e,n);break e;case 11:t=cc(null,t,r,e,n);break e;case 14:t=dc(null,t,r,at(r.type,e),n);break e}throw Error(_(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:at(r,i),To(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:at(r,i),hc(e,t,r,i,n);case 3:e:{if(Jh(t),e===null)throw Error(_(387));r=t.pendingProps,s=t.memoizedState,i=s.element,Ah(e,t),bs(t,r,null,n);var o=t.memoizedState;if(r=o.element,s.isDehydrated)if(s={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){i=ur(Error(_(423)),t),t=mc(e,t,r,n,i);break e}else if(r!==i){i=ur(Error(_(424)),t),t=mc(e,t,r,n,i);break e}else for(Qe=Yt(t.stateNode.containerInfo.firstChild),Ke=t,ie=!0,ct=null,n=wh(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(lr(),r===i){t=Bt(e,t,n);break e}Te(e,t,r,n)}t=t.child}return t;case 5:return bh(t),e===null&&Go(t),r=t.type,i=t.pendingProps,s=e!==null?e.memoizedProps:null,o=i.children,xo(r,i)?o=null:s!==null&&xo(r,s)&&(t.flags|=32),Zh(e,t),Te(e,t,o,n),t.child;case 6:return e===null&&Go(t),null;case 13:return Yh(e,t,n);case 4:return Ea(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=or(t,null,r,n):Te(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:at(r,i),cc(e,t,r,i,n);case 7:return Te(e,t,t.pendingProps,n),t.child;case 8:return Te(e,t,t.pendingProps.children,n),t.child;case 12:return Te(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,s=t.memoizedProps,o=i.value,te(xs,r._currentValue),r._currentValue=o,s!==null)if(ft(s.value,o)){if(s.children===i.children&&!$e.current){t=Bt(e,t,n);break e}}else for(s=t.child,s!==null&&(s.return=t);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var u=a.firstContext;u!==null;){if(u.context===r){if(s.tag===1){u=Nt(-1,n&-n),u.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var m=c.pending;m===null?u.next=u:(u.next=m.next,m.next=u),c.pending=u}}s.lanes|=n,u=s.alternate,u!==null&&(u.lanes|=n),Do(s.return,n,t),a.lanes|=n;break}u=u.next}}else if(s.tag===10)o=s.type===t.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(_(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Do(o,n,t),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===t){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Te(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,er(t,n),i=rt(i),r=r(i),t.flags|=1,Te(e,t,r,n),t.child;case 14:return r=t.type,i=at(r,t.pendingProps),i=at(r.type,i),dc(e,t,r,i,n);case 15:return Qh(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:at(r,i),ts(e,t),t.tag=1,He(r)?(e=!0,ks(t)):e=!1,er(t,n),Wh(t,r,i),_o(t,r,i,n),Fo(null,t,r,!0,e,n);case 19:return Xh(e,t,n);case 22:return Kh(e,t,n)}throw Error(_(156,t.tag))};function fm(e,t){return Id(e,t)}function Pg(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function tt(e,t,n,r){return new Pg(e,t,n,r)}function Wa(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Rg(e){if(typeof e=="function")return Wa(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ua)return 11;if(e===ca)return 14}return 2}function tn(e,t){var n=e.alternate;return n===null?(n=tt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function is(e,t,n,r,i,s){var o=2;if(r=e,typeof e=="function")Wa(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Rn:return An(n.children,i,s,t);case aa:o=8,i|=8;break;case ql:return e=tt(12,n,t,i|2),e.elementType=ql,e.lanes=s,e;case eo:return e=tt(13,n,t,i),e.elementType=eo,e.lanes=s,e;case to:return e=tt(19,n,t,i),e.elementType=to,e.lanes=s,e;case bd:return Ys(n,i,s,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case xd:o=10;break e;case Ad:o=9;break e;case ua:o=11;break e;case ca:o=14;break e;case Lt:o=16,r=null;break e}throw Error(_(130,e==null?e:typeof e,""))}return t=tt(o,n,t,i),t.elementType=e,t.type=r,t.lanes=s,t}function An(e,t,n,r){return e=tt(7,e,r,t),e.lanes=n,e}function Ys(e,t,n,r){return e=tt(22,e,r,t),e.elementType=bd,e.lanes=n,e.stateNode={isHidden:!1},e}function Ml(e,t,n){return e=tt(6,e,null,t),e.lanes=n,e}function Ol(e,t,n){return t=tt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Lg(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=yl(0),this.expirationTimes=yl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yl(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Va(e,t,n,r,i,s,o,a,u){return e=new Lg(e,t,n,a,u),t===1?(t=1,s===!0&&(t|=8)):t=0,s=tt(3,null,null,t),e.current=s,s.stateNode=e,s.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Da(s),e}function Ig(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Pn,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function pm(e){if(!e)return sn;e=e._reactInternals;e:{if(Nn(e)!==e||e.tag!==1)throw Error(_(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(He(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(_(171))}if(e.tag===1){var n=e.type;if(He(n))return ph(e,n,t)}return t}function gm(e,t,n,r,i,s,o,a,u){return e=Va(n,r,!0,e,i,s,o,a,u),e.context=pm(null),n=e.current,r=Fe(),i=en(n),s=Nt(r,i),s.callback=t??null,Xt(n,s,i),e.current.lanes=i,vi(e,i,r),We(e,r),e}function Xs(e,t,n,r){var i=t.current,s=Fe(),o=en(i);return n=pm(n),t.context===null?t.context=n:t.pendingContext=n,t=Nt(s,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Xt(i,t,o),e!==null&&(mt(e,i,o,s),Xi(e,i,o)),o}function Ts(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Ac(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ua(e,t){Ac(e,t),(e=e.alternate)&&Ac(e,t)}function $g(){return null}var ym=typeof reportError=="function"?reportError:function(e){console.error(e)};function Qa(e){this._internalRoot=e}qs.prototype.render=Qa.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(_(409));Xs(e,t,null,null)};qs.prototype.unmount=Qa.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Dn(function(){Xs(null,e,null,null)}),t[Ft]=null}};function qs(e){this._internalRoot=e}qs.prototype.unstable_scheduleHydration=function(e){if(e){var t=Kd();e={blockedOn:null,target:e,priority:t};for(var n=0;n<$t.length&&t!==0&&t<$t[n].priority;n++);$t.splice(n,0,e),n===0&&Jd(e)}};function Ka(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function el(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function bc(){}function Hg(e,t,n,r,i){if(i){if(typeof r=="function"){var s=r;r=function(){var c=Ts(o);s.call(c)}}var o=gm(t,r,e,0,null,!1,!1,"",bc);return e._reactRootContainer=o,e[Ft]=o.current,ii(e.nodeType===8?e.parentNode:e),Dn(),o}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var a=r;r=function(){var c=Ts(u);a.call(c)}}var u=Va(e,0,!1,null,null,!1,!1,"",bc);return e._reactRootContainer=u,e[Ft]=u.current,ii(e.nodeType===8?e.parentNode:e),Dn(function(){Xs(t,u,n,r)}),u}function tl(e,t,n,r,i){var s=n._reactRootContainer;if(s){var o=s;if(typeof i=="function"){var a=i;i=function(){var u=Ts(o);a.call(u)}}Xs(t,o,e,i)}else o=Hg(n,t,e,i,r);return Ts(o)}Ud=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Pr(t.pendingLanes);n!==0&&(ma(t,n|1),We(t,de()),!(V&6)&&(cr=de()+500,cn()))}break;case 13:Dn(function(){var r=zt(e,1);if(r!==null){var i=Fe();mt(r,e,1,i)}}),Ua(e,1)}};fa=function(e){if(e.tag===13){var t=zt(e,134217728);if(t!==null){var n=Fe();mt(t,e,134217728,n)}Ua(e,134217728)}};Qd=function(e){if(e.tag===13){var t=en(e),n=zt(e,t);if(n!==null){var r=Fe();mt(n,e,t,r)}Ua(e,t)}};Kd=function(){return Y};Zd=function(e,t){var n=Y;try{return Y=e,t()}finally{Y=n}};ho=function(e,t,n){switch(t){case"input":if(io(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=Vs(r);if(!i)throw Error(_(90));jd(r),io(r,i)}}}break;case"textarea":Dd(e,n);break;case"select":t=n.value,t!=null&&Jn(e,!!n.multiple,t,!1)}};Bd=Ia;Md=Dn;var Wg={usingClientEntryPoint:!1,Events:[Si,Hn,Vs,Fd,zd,Ia]},Er={findFiberByHostInstance:vn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Vg={bundleType:Er.bundleType,version:Er.version,rendererPackageName:Er.rendererPackageName,rendererConfig:Er.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Mt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Rd(e),e===null?null:e.stateNode},findFiberByHostInstance:Er.findFiberByHostInstance||$g,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $i=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$i.isDisabled&&$i.supportsFiber)try{Is=$i.inject(Vg),St=$i}catch{}}Je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Wg;Je.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ka(t))throw Error(_(200));return Ig(e,t,null,n)};Je.createRoot=function(e,t){if(!Ka(e))throw Error(_(299));var n=!1,r="",i=ym;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Va(e,1,!1,null,null,n,!1,r,i),e[Ft]=t.current,ii(e.nodeType===8?e.parentNode:e),new Qa(t)};Je.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(_(188)):(e=Object.keys(e).join(","),Error(_(268,e)));return e=Rd(t),e=e===null?null:e.stateNode,e};Je.flushSync=function(e){return Dn(e)};Je.hydrate=function(e,t,n){if(!el(t))throw Error(_(200));return tl(null,e,t,!0,n)};Je.hydrateRoot=function(e,t,n){if(!Ka(e))throw Error(_(405));var r=n!=null&&n.hydratedSources||null,i=!1,s="",o=ym;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=gm(t,null,e,1,n??null,i,!1,s,o),e[Ft]=t.current,ii(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new qs(t)};Je.render=function(e,t,n){if(!el(t))throw Error(_(200));return tl(null,e,t,!1,n)};Je.unmountComponentAtNode=function(e){if(!el(e))throw Error(_(40));return e._reactRootContainer?(Dn(function(){tl(null,null,e,!1,function(){e._reactRootContainer=null,e[Ft]=null})}),!0):!1};Je.unstable_batchedUpdates=Ia;Je.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!el(n))throw Error(_(200));if(e==null||e._reactInternals===void 0)throw Error(_(38));return tl(e,t,n,!1,r)};Je.version="18.3.1-next-f1338f8080-20240426";function vm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(vm)}catch(e){console.error(e)}}vm(),vd.exports=Je;var Ug=vd.exports,km,Cc=Ug;km=Cc.createRoot,Cc.hydrateRoot;/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function mi(){return mi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},mi.apply(null,arguments)}var Ut;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(Ut||(Ut={}));const jc="popstate";function Qg(e){e===void 0&&(e={});function t(i,s){let{pathname:o="/",search:a="",hash:u=""}=Tn(i.location.hash.substr(1));return!o.startsWith("/")&&!o.startsWith(".")&&(o="/"+o),Vo("",{pathname:o,search:a,hash:u},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function n(i,s){let o=i.document.querySelector("base"),a="";if(o&&o.getAttribute("href")){let u=i.location.href,c=u.indexOf("#");a=c===-1?u:u.slice(0,c)}return a+"#"+(typeof s=="string"?s:Fs(s))}function r(i,s){Za(i.pathname.charAt(0)==="/","relative pathnames are not supported in hash history.push("+JSON.stringify(s)+")")}return Zg(t,n,r,e)}function ce(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Za(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function Kg(){return Math.random().toString(36).substr(2,8)}function Gc(e,t){return{usr:e.state,key:e.key,idx:t}}function Vo(e,t,n,r){return n===void 0&&(n=null),mi({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?Tn(t):t,{state:n,key:t&&t.key||r||Kg()})}function Fs(e){let{pathname:t="/",search:n="",hash:r=""}=e;return n&&n!=="?"&&(t+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(t+=r.charAt(0)==="#"?r:"#"+r),t}function Tn(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function Zg(e,t,n,r){r===void 0&&(r={});let{window:i=document.defaultView,v5Compat:s=!1}=r,o=i.history,a=Ut.Pop,u=null,c=m();c==null&&(c=0,o.replaceState(mi({},o.state,{idx:c}),""));function m(){return(o.state||{idx:null}).idx}function f(){a=Ut.Pop;let x=m(),d=x==null?null:x-c;c=x,u&&u({action:a,location:S.location,delta:d})}function p(x,d){a=Ut.Push;let h=Vo(S.location,x,d);n&&n(h,x),c=m()+1;let g=Gc(h,c),w=S.createHref(h);try{o.pushState(g,"",w)}catch(b){if(b instanceof DOMException&&b.name==="DataCloneError")throw b;i.location.assign(w)}s&&u&&u({action:a,location:S.location,delta:1})}function y(x,d){a=Ut.Replace;let h=Vo(S.location,x,d);n&&n(h,x),c=m();let g=Gc(h,c),w=S.createHref(h);o.replaceState(g,"",w),s&&u&&u({action:a,location:S.location,delta:0})}function k(x){let d=i.location.origin!=="null"?i.location.origin:i.location.href,h=typeof x=="string"?x:Fs(x);return h=h.replace(/ $/,"%20"),ce(d,"No window.location.(origin|href) available to create URL for href: "+h),new URL(h,d)}let S={get action(){return a},get location(){return e(i,o)},listen(x){if(u)throw new Error("A history only accepts one active listener");return i.addEventListener(jc,f),u=x,()=>{i.removeEventListener(jc,f),u=null}},createHref(x){return t(i,x)},createURL:k,encodeLocation(x){let d=k(x);return{pathname:d.pathname,search:d.search,hash:d.hash}},push:p,replace:y,go(x){return o.go(x)}};return S}var Dc;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(Dc||(Dc={}));function Jg(e,t,n){return n===void 0&&(n="/"),Yg(e,t,n)}function Yg(e,t,n,r){let i=typeof t=="string"?Tn(t):t,s=dr(i.pathname||"/",n);if(s==null)return null;let o=Sm(e);Xg(o);let a=null,u=u0(s);for(let c=0;a==null&&c<o.length;++c)a=o0(o[c],u);return a}function Sm(e,t,n,r){t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r="");let i=(s,o,a)=>{let u={relativePath:a===void 0?s.path||"":a,caseSensitive:s.caseSensitive===!0,childrenIndex:o,route:s};u.relativePath.startsWith("/")&&(ce(u.relativePath.startsWith(r),'Absolute route path "'+u.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),u.relativePath=u.relativePath.slice(r.length));let c=nn([r,u.relativePath]),m=n.concat(u);s.children&&s.children.length>0&&(ce(s.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+c+'".')),Sm(s.children,t,m,c)),!(s.path==null&&!s.index)&&t.push({path:c,score:s0(c,s.index),routesMeta:m})};return e.forEach((s,o)=>{var a;if(s.path===""||!((a=s.path)!=null&&a.includes("?")))i(s,o);else for(let u of wm(s.path))i(s,o,u)}),t}function wm(e){let t=e.split("/");if(t.length===0)return[];let[n,...r]=t,i=n.endsWith("?"),s=n.replace(/\?$/,"");if(r.length===0)return i?[s,""]:[s];let o=wm(r.join("/")),a=[];return a.push(...o.map(u=>u===""?s:[s,u].join("/"))),i&&a.push(...o),a.map(u=>e.startsWith("/")&&u===""?"/":u)}function Xg(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:l0(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const qg=/^:[\w-]+$/,e0=3,t0=2,n0=1,r0=10,i0=-2,Ec=e=>e==="*";function s0(e,t){let n=e.split("/"),r=n.length;return n.some(Ec)&&(r+=i0),t&&(r+=t0),n.filter(i=>!Ec(i)).reduce((i,s)=>i+(qg.test(s)?e0:s===""?n0:r0),r)}function l0(e,t){return e.length===t.length&&e.slice(0,-1).every((r,i)=>r===t[i])?e[e.length-1]-t[t.length-1]:0}function o0(e,t,n){let{routesMeta:r}=e,i={},s="/",o=[];for(let a=0;a<r.length;++a){let u=r[a],c=a===r.length-1,m=s==="/"?t:t.slice(s.length)||"/",f=Uo({path:u.relativePath,caseSensitive:u.caseSensitive,end:c},m),p=u.route;if(!f)return null;Object.assign(i,f.params),o.push({params:i,pathname:nn([s,f.pathname]),pathnameBase:h0(nn([s,f.pathnameBase])),route:p}),f.pathnameBase!=="/"&&(s=nn([s,f.pathnameBase]))}return o}function Uo(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=a0(e.path,e.caseSensitive,e.end),i=t.match(n);if(!i)return null;let s=i[0],o=s.replace(/(.)\/+$/,"$1"),a=i.slice(1);return{params:r.reduce((c,m,f)=>{let{paramName:p,isOptional:y}=m;if(p==="*"){let S=a[f]||"";o=s.slice(0,s.length-S.length).replace(/(.)\/+$/,"$1")}const k=a[f];return y&&!k?c[p]=void 0:c[p]=(k||"").replace(/%2F/g,"/"),c},{}),pathname:s,pathnameBase:o,pattern:e}}function a0(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),Za(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],i="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,u)=>(r.push({paramName:a,isOptional:u!=null}),u?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),i+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?i+="\\/*$":e!==""&&e!=="/"&&(i+="(?:(?=\\/|$))"),[new RegExp(i,t?void 0:"i"),r]}function u0(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Za(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function dr(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&r!=="/"?null:e.slice(n)||"/"}function c0(e,t){t===void 0&&(t="/");let{pathname:n,search:r="",hash:i=""}=typeof e=="string"?Tn(e):e,s;return n?(n=bm(n),n.startsWith("/")?s=_c(n.substring(1),"/"):s=_c(n,t)):s=t,{pathname:s,search:m0(r),hash:f0(i)}}function _c(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(i=>{i===".."?n.length>1&&n.pop():i!=="."&&n.push(i)}),n.length>1?n.join("/"):"/"}function Pl(e,t,n,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function d0(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function xm(e,t){let n=d0(e);return t?n.map((r,i)=>i===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function Am(e,t,n,r){r===void 0&&(r=!1);let i;typeof e=="string"?i=Tn(e):(i=mi({},e),ce(!i.pathname||!i.pathname.includes("?"),Pl("?","pathname","search",i)),ce(!i.pathname||!i.pathname.includes("#"),Pl("#","pathname","hash",i)),ce(!i.search||!i.search.includes("#"),Pl("#","search","hash",i)));let s=e===""||i.pathname==="",o=s?"/":i.pathname,a;if(o==null)a=n;else{let f=t.length-1;if(!r&&o.startsWith("..")){let p=o.split("/");for(;p[0]==="..";)p.shift(),f-=1;i.pathname=p.join("/")}a=f>=0?t[f]:"/"}let u=c0(i,a),c=o&&o!=="/"&&o.endsWith("/"),m=(s||o===".")&&n.endsWith("/");return!u.pathname.endsWith("/")&&(c||m)&&(u.pathname+="/"),u}const bm=e=>e.replace(/\/\/+/g,"/"),nn=e=>bm(e.join("/")),h0=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),m0=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,f0=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function p0(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const Cm=["post","put","patch","delete"];new Set(Cm);const g0=["get",...Cm];new Set(g0);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function fi(){return fi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},fi.apply(null,arguments)}const nl=v.createContext(null),jm=v.createContext(null),dn=v.createContext(null),rl=v.createContext(null),hn=v.createContext({outlet:null,matches:[],isDataRoute:!1}),Gm=v.createContext(null);function y0(e,t){let{relative:n}=t===void 0?{}:t;xi()||ce(!1);let{basename:r,navigator:i}=v.useContext(dn),{hash:s,pathname:o,search:a}=il(e,{relative:n}),u=o;return r!=="/"&&(u=o==="/"?r:nn([r,o])),i.createHref({pathname:u,search:a,hash:s})}function xi(){return v.useContext(rl)!=null}function bt(){return xi()||ce(!1),v.useContext(rl).location}function Dm(e){v.useContext(dn).static||v.useLayoutEffect(e)}function mn(){let{isDataRoute:e}=v.useContext(hn);return e?_0():v0()}function v0(){xi()||ce(!1);let e=v.useContext(nl),{basename:t,future:n,navigator:r}=v.useContext(dn),{matches:i}=v.useContext(hn),{pathname:s}=bt(),o=JSON.stringify(xm(i,n.v7_relativeSplatPath)),a=v.useRef(!1);return Dm(()=>{a.current=!0}),v.useCallback(function(c,m){if(m===void 0&&(m={}),!a.current)return;if(typeof c=="number"){r.go(c);return}let f=Am(c,JSON.parse(o),s,m.relative==="path");e==null&&t!=="/"&&(f.pathname=f.pathname==="/"?t:nn([t,f.pathname])),(m.replace?r.replace:r.push)(f,m.state,m)},[t,r,o,s,e])}function Ai(){let{matches:e}=v.useContext(hn),t=e[e.length-1];return t?t.params:{}}function il(e,t){let{relative:n}=t===void 0?{}:t,{future:r}=v.useContext(dn),{matches:i}=v.useContext(hn),{pathname:s}=bt(),o=JSON.stringify(xm(i,r.v7_relativeSplatPath));return v.useMemo(()=>Am(e,JSON.parse(o),s,n==="path"),[e,o,s,n])}function k0(e,t){return S0(e,t)}function S0(e,t,n,r){xi()||ce(!1);let{navigator:i}=v.useContext(dn),{matches:s}=v.useContext(hn),o=s[s.length-1],a=o?o.params:{};o&&o.pathname;let u=o?o.pathnameBase:"/";o&&o.route;let c=bt(),m;if(t){var f;let x=typeof t=="string"?Tn(t):t;u==="/"||(f=x.pathname)!=null&&f.startsWith(u)||ce(!1),m=x}else m=c;let p=m.pathname||"/",y=p;if(u!=="/"){let x=u.replace(/^\//,"").split("/");y="/"+p.replace(/^\//,"").split("/").slice(x.length).join("/")}let k=Jg(e,{pathname:y}),S=C0(k&&k.map(x=>Object.assign({},x,{params:Object.assign({},a,x.params),pathname:nn([u,i.encodeLocation?i.encodeLocation(x.pathname).pathname:x.pathname]),pathnameBase:x.pathnameBase==="/"?u:nn([u,i.encodeLocation?i.encodeLocation(x.pathnameBase).pathname:x.pathnameBase])})),s,n,r);return t&&S?v.createElement(rl.Provider,{value:{location:fi({pathname:"/",search:"",hash:"",state:null,key:"default"},m),navigationType:Ut.Pop}},S):S}function w0(){let e=E0(),t=p0(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,i={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return v.createElement(v.Fragment,null,v.createElement("h2",null,"Unexpected Application Error!"),v.createElement("h3",{style:{fontStyle:"italic"}},t),n?v.createElement("pre",{style:i},n):null,null)}const x0=v.createElement(w0,null);class A0 extends v.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,n){return n.location!==t.location||n.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:n.error,location:n.location,revalidation:t.revalidation||n.revalidation}}componentDidCatch(t,n){console.error("React Router caught the following error during render",t,n)}render(){return this.state.error!==void 0?v.createElement(hn.Provider,{value:this.props.routeContext},v.createElement(Gm.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function b0(e){let{routeContext:t,match:n,children:r}=e,i=v.useContext(nl);return i&&i.static&&i.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(i.staticContext._deepestRenderedBoundaryId=n.route.id),v.createElement(hn.Provider,{value:t},r)}function C0(e,t,n,r){var i;if(t===void 0&&(t=[]),n===void 0&&(n=null),r===void 0&&(r=null),e==null){var s;if(!n)return null;if(n.errors)e=n.matches;else if((s=r)!=null&&s.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let o=e,a=(i=n)==null?void 0:i.errors;if(a!=null){let m=o.findIndex(f=>f.route.id&&(a==null?void 0:a[f.route.id])!==void 0);m>=0||ce(!1),o=o.slice(0,Math.min(o.length,m+1))}let u=!1,c=-1;if(n&&r&&r.v7_partialHydration)for(let m=0;m<o.length;m++){let f=o[m];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(c=m),f.route.id){let{loaderData:p,errors:y}=n,k=f.route.loader&&p[f.route.id]===void 0&&(!y||y[f.route.id]===void 0);if(f.route.lazy||k){u=!0,c>=0?o=o.slice(0,c+1):o=[o[0]];break}}}return o.reduceRight((m,f,p)=>{let y,k=!1,S=null,x=null;n&&(y=a&&f.route.id?a[f.route.id]:void 0,S=f.route.errorElement||x0,u&&(c<0&&p===0?(N0("route-fallback"),k=!0,x=null):c===p&&(k=!0,x=f.route.hydrateFallbackElement||null)));let d=t.concat(o.slice(0,p+1)),h=()=>{let g;return y?g=S:k?g=x:f.route.Component?g=v.createElement(f.route.Component,null):f.route.element?g=f.route.element:g=m,v.createElement(b0,{match:f,routeContext:{outlet:m,matches:d,isDataRoute:n!=null},children:g})};return n&&(f.route.ErrorBoundary||f.route.errorElement||p===0)?v.createElement(A0,{location:n.location,revalidation:n.revalidation,component:S,error:y,children:h(),routeContext:{outlet:null,matches:d,isDataRoute:!0}}):h()},null)}var Em=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(Em||{}),_m=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(_m||{});function j0(e){let t=v.useContext(nl);return t||ce(!1),t}function G0(e){let t=v.useContext(jm);return t||ce(!1),t}function D0(e){let t=v.useContext(hn);return t||ce(!1),t}function Nm(e){let t=D0(),n=t.matches[t.matches.length-1];return n.route.id||ce(!1),n.route.id}function E0(){var e;let t=v.useContext(Gm),n=G0(),r=Nm();return t!==void 0?t:(e=n.errors)==null?void 0:e[r]}function _0(){let{router:e}=j0(Em.UseNavigateStable),t=Nm(_m.UseNavigateStable),n=v.useRef(!1);return Dm(()=>{n.current=!0}),v.useCallback(function(i,s){s===void 0&&(s={}),n.current&&(typeof i=="number"?e.navigate(i):e.navigate(i,fi({fromRouteId:t},s)))},[e,t])}const Nc={};function N0(e,t,n){Nc[e]||(Nc[e]=!0)}function T0(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function ke(e){ce(!1)}function F0(e){let{basename:t="/",children:n=null,location:r,navigationType:i=Ut.Pop,navigator:s,static:o=!1,future:a}=e;xi()&&ce(!1);let u=t.replace(/^\/*/,"/"),c=v.useMemo(()=>({basename:u,navigator:s,static:o,future:fi({v7_relativeSplatPath:!1},a)}),[u,a,s,o]);typeof r=="string"&&(r=Tn(r));let{pathname:m="/",search:f="",hash:p="",state:y=null,key:k="default"}=r,S=v.useMemo(()=>{let x=dr(m,u);return x==null?null:{location:{pathname:x,search:f,hash:p,state:y,key:k},navigationType:i}},[u,m,f,p,y,k,i]);return S==null?null:v.createElement(dn.Provider,{value:c},v.createElement(rl.Provider,{children:n,value:S}))}function z0(e){let{children:t,location:n}=e;return k0(Qo(t),n)}new Promise(()=>{});function Qo(e,t){t===void 0&&(t=[]);let n=[];return v.Children.forEach(e,(r,i)=>{if(!v.isValidElement(r))return;let s=[...t,i];if(r.type===v.Fragment){n.push.apply(n,Qo(r.props.children,s));return}r.type!==ke&&ce(!1),!r.props.index||!r.props.children||ce(!1);let o={id:r.props.id||s.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=Qo(r.props.children,s)),n.push(o)}),n}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function zs(){return zs=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},zs.apply(null,arguments)}function Tm(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function B0(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function M0(e,t){return e.button===0&&(!t||t==="_self")&&!B0(e)}function Ko(e){return e===void 0&&(e=""),new URLSearchParams(typeof e=="string"||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let r=e[n];return t.concat(Array.isArray(r)?r.map(i=>[n,i]):[[n,r]])},[]))}function O0(e,t){let n=Ko(e);return t&&t.forEach((r,i)=>{n.has(i)||t.getAll(i).forEach(s=>{n.append(i,s)})}),n}const P0=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],R0=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],L0="6";try{window.__reactRouterVersion=L0}catch{}const I0=v.createContext({isTransitioning:!1}),$0="startTransition",Tc=Bf[$0];function H0(e){let{basename:t,children:n,future:r,window:i}=e,s=v.useRef();s.current==null&&(s.current=Qg({window:i,v5Compat:!0}));let o=s.current,[a,u]=v.useState({action:o.action,location:o.location}),{v7_startTransition:c}=r||{},m=v.useCallback(f=>{c&&Tc?Tc(()=>u(f)):u(f)},[u,c]);return v.useLayoutEffect(()=>o.listen(m),[o,m]),v.useEffect(()=>T0(r),[r]),v.createElement(F0,{basename:t,children:n,location:a.location,navigationType:a.action,navigator:o,future:r})}const W0=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",V0=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,P=v.forwardRef(function(t,n){let{onClick:r,relative:i,reloadDocument:s,replace:o,state:a,target:u,to:c,preventScrollReset:m,viewTransition:f}=t,p=Tm(t,P0),{basename:y}=v.useContext(dn),k,S=!1;if(typeof c=="string"&&V0.test(c)&&(k=c,W0))try{let g=new URL(window.location.href),w=c.startsWith("//")?new URL(g.protocol+c):new URL(c),b=dr(w.pathname,y);w.origin===g.origin&&b!=null?c=b+w.search+w.hash:S=!0}catch{}let x=y0(c,{relative:i}),d=Q0(c,{replace:o,state:a,target:u,preventScrollReset:m,relative:i,viewTransition:f});function h(g){r&&r(g),g.defaultPrevented||d(g)}return v.createElement("a",zs({},p,{href:k||x,onClick:S||s?r:h,ref:n,target:u}))}),Zo=v.forwardRef(function(t,n){let{"aria-current":r="page",caseSensitive:i=!1,className:s="",end:o=!1,style:a,to:u,viewTransition:c,children:m}=t,f=Tm(t,R0),p=il(u,{relative:f.relative}),y=bt(),k=v.useContext(jm),{navigator:S,basename:x}=v.useContext(dn),d=k!=null&&K0(p)&&c===!0,h=S.encodeLocation?S.encodeLocation(p).pathname:p.pathname,g=y.pathname,w=k&&k.navigation&&k.navigation.location?k.navigation.location.pathname:null;i||(g=g.toLowerCase(),w=w?w.toLowerCase():null,h=h.toLowerCase()),w&&x&&(w=dr(w,x)||w);const b=h!=="/"&&h.endsWith("/")?h.length-1:h.length;let E=g===h||!o&&g.startsWith(h)&&g.charAt(b)==="/",j=w!=null&&(w===h||!o&&w.startsWith(h)&&w.charAt(h.length)==="/"),D={isActive:E,isPending:j,isTransitioning:d},T=E?r:void 0,G;typeof s=="function"?G=s(D):G=[s,E?"active":null,j?"pending":null,d?"transitioning":null].filter(Boolean).join(" ");let M=typeof a=="function"?a(D):a;return v.createElement(P,zs({},f,{"aria-current":T,className:G,ref:n,style:M,to:u,viewTransition:c}),typeof m=="function"?m(D):m)});var Jo;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(Jo||(Jo={}));var Fc;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(Fc||(Fc={}));function U0(e){let t=v.useContext(nl);return t||ce(!1),t}function Q0(e,t){let{target:n,replace:r,state:i,preventScrollReset:s,relative:o,viewTransition:a}=t===void 0?{}:t,u=mn(),c=bt(),m=il(e,{relative:o});return v.useCallback(f=>{if(M0(f,n)){f.preventDefault();let p=r!==void 0?r:Fs(c)===Fs(m);u(e,{replace:p,state:i,preventScrollReset:s,relative:o,viewTransition:a})}},[c,u,m,r,i,n,e,s,o,a])}function Ja(e){let t=v.useRef(Ko(e)),n=v.useRef(!1),r=bt(),i=v.useMemo(()=>O0(r.search,n.current?null:t.current),[r.search]),s=mn(),o=v.useCallback((a,u)=>{const c=Ko(typeof a=="function"?a(i):a);n.current=!0,s("?"+c,u)},[s,i]);return[i,o]}function K0(e,t){t===void 0&&(t={});let n=v.useContext(I0);n==null&&ce(!1);let{basename:r}=U0(Jo.useViewTransitionState),i=il(e,{relative:t.relative});if(!n.isTransitioning)return!1;let s=dr(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=dr(n.nextLocation.pathname,r)||n.nextLocation.pathname;return Uo(i.pathname,o)!=null||Uo(i.pathname,s)!=null}const sl=["Pop","Rock","Folk","Country","Soul & Blues","Gospel","Volkslied","Weihnachten","Klassik"],Z0={"Singer-Songwriter":"Pop",Reggae:"Pop",Indie:"Rock","Irish & Celtic":"Folk",Shanty:"Folk",Soul:"Soul & Blues",Blues:"Soul & Blues","Gospel & Spiritual":"Gospel",Kinderlied:"Volkslied",Etüde:"Klassik","Flamenco & Spanisch":"Klassik"};function J0(e){if(!e)return;const t=e.map(n=>sl.includes(n)?n:Z0[n]).filter(n=>!!n);return[...new Set(t)]}const we=["beginner","intermediate","advanced"],At={beginner:"Einsteiger",intermediate:"Fortgeschritten",advanced:"Profi"},ln={chords:"Akkorde",tab:"Fingerstyle"};function st({level:e,compact:t}){const n=we.indexOf(e)+1;return l.jsxs("span",{className:`diff diff-${e}`,title:At[e],children:[l.jsx("span",{className:"diff-bars","aria-hidden":!0,children:[1,2,3].map(r=>l.jsx("i",{className:r<=n?"on":""},r))}),!t&&l.jsx("span",{className:"diff-label",children:At[e]})]})}const Y0={id:"a-horse-with-no-name",title:"A Horse with No Name",artist:"America (Text/Musik: Dewey Bunnell)",difficulty:"beginner",type:"chords",chordsOnly:!0,genre:["Folk","Rock"],album:"America",year:1971,key:"Em",timeSignature:"4/4",tempo:123,notes:"Nur zwei Griffe im Wechsel, je ein Takt: Em und D6add9/F# (wichtig ist der F#-Bass im 2. Bund der tiefen E-Saite, dazu viele leere Saiten). Anschlag in Sechzehnteln ↓ ↓ ↑ ↑ ↓ ↑ ↓ ↑, die Kunst liegt im gleichmäßigen, hypnotischen Groove.",source:`# Ein Akkord pro Takt – der ganze Song
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑ ↓ ↑

{c: Intro}
[Em] [D6add9/F#] [Em] [D6add9/F#]

{c: Strophe}
[Em] [D6add9/F#] [Em] [D6add9/F#]
# 4× spielen

{c: Refrain}
[Em] [D6add9/F#] [Em] [D6add9/F#]
# 4× spielen

{c: Instrumental}
[Em] [D6add9/F#] [Em] [D6add9/F#]
# 4× spielen

{c: Weitere Strophen / Refrains}
# wie oben

{c: Outro}
[Em] [D6add9/F#]
# wiederholen und ausblenden`},X0=Object.freeze(Object.defineProperty({__proto__:null,default:Y0},Symbol.toStringTag,{value:"Module"})),q0={id:"alle-jahre-wieder",title:"Alle Jahre wieder",artist:"Wilhelm Hey (Text, 1837) · Friedrich Silcher (Musik, 1842)",difficulty:"beginner",type:"chords",key:"G",timeSignature:"4/4",tempo:76,genre:["Weihnachten","Volkslied"],album:"Volksweise",year:1842,vocalRange:["D4","D5"],notes:"Sanftes Zupfen: Bass – G – H – G pro halbe Note. Nur G, C, D, D7 – ideal für Einsteiger. Herausforderung: gleichmäßiger, ruhiger Puls ohne Eile.",source:`# Picking: Bass – G – H – G

{c: Strophe 1}
[G]Alle Jahre [C]wieder
[D7]Kommt das Christus[G]kind
[G]Auf die Erde [C]nieder,
[G]Wo wir [D7]Menschen [G]sind.

{c: Strophe 2}
[G]Kehrt mit seinem [C]Segen
[D7]Ein in jedes [G]Haus,
[G]Geht auf allen [C]Wegen
[G]Mit uns [D7]ein und [G]aus.

{c: Strophe 3}
[G]Ist auch mir zur [C]Seite
[D7]Still und uner[G]kannt,
[G]Dass es treu mich [C]leite
[G]An der [D7]lieben [G]Hand.`},e1=Object.freeze(Object.defineProperty({__proto__:null,default:q0},Symbol.toStringTag,{value:"Module"})),t1={id:"am-brunnen-vor-dem-tore",title:"Am Brunnen vor dem Tore (Der Lindenbaum)",artist:"Wilhelm Müller (Text) · Franz Schubert (1827), Volksliedfassung nach Friedrich Silcher",difficulty:"intermediate",type:"chords",key:"D",timeSignature:"3/4",tempo:84,genre:["Volkslied","Klassik"],album:"Winterreise (1827)",year:1827,vocalRange:["A3","D5"],notes:"Ruhiges Zupfen im Dreiertakt: Bass – G – H/e (oder Walzer-Anschlag Bass – Ab – Ab). Griffe D, A7, G, Em, E7. Herausforderung: der Zwischendominant-Akkord E7 → A7 und die lange, gebundene Gesangslinie.",source:`# Picking: Bass – G – H/e im Dreiertakt

{c: Strophe 1}
Am [D]Brunnen vor dem [A7]Tore,
Da [D]steht ein [G]Linden[D]baum; [A7]
Ich [D]träumt in seinem [A7]Schatten
So [D]manchen [G]süßen [D]Traum.
Ich [D]schnitt in seine [Em]Rinde
So [E7]manches liebe [A7]Wort;
Es [D]zog in Freud und [G]Leide
Zu [D]ihm mich [A7]immer [D]fort.

{c: Strophe 2}
Ich [D]musst auch heute [A7]wandern
Vor[D]bei in [G]tiefer [D]Nacht, [A7]
Da [D]hab ich noch im [A7]Dunkel
Die [D]Augen [G]zuge[D]macht.
Und [D]seine Zweige [Em]rauschten,
Als [E7]riefen sie mir [A7]zu:
Komm [D]her zu mir, Ge[G]selle,
Hier [D]findst du [A7]deine [D]Ruh!

{c: Strophe 3}
Die [D]kalten Winde [A7]bliesen
Mir [D]grad ins [G]Ange[D]sicht, [A7]
Der [D]Hut flog mir vom [A7]Kopfe,
Ich [D]wendete [G]mich [D]nicht.
Nun [D]bin ich manche [Em]Stunde
Ent[E7]fernt von jenem [A7]Ort,
Und [D]immer hör ich's [G]rauschen:
Du [D]fändest [A7]Ruhe [D]dort!`},n1=Object.freeze(Object.defineProperty({__proto__:null,default:t1},Symbol.toStringTag,{value:"Module"})),r1={id:"amazing-grace-fingerstyle",title:"Amazing Grace",artist:"John Newton (Text, 1779) · Traditionell",difficulty:"intermediate",type:"tab",genre:["Gospel"],album:"Olney Hymns (1779)",year:1779,group:"amazing-grace",version:"Fingerstyle-Solo",key:"G",timeSignature:"3/4",tempo:72,tuning:"E A D G H E (Standard)",notes:"Eigenes Arrangement: Melodie eine Oktave tiefer, Bass mit dem Daumen auf Zählzeit 1. Halbe Noten lang klingen lassen.",source:`
[Strophe – Melodie mit Daumenbass]

       G             G7            C
e|---|-------------|-------------|-------------|
B|---|---------0---|-0-----------|-------------|
G|---|-0---------0-|---------2---|-0-----------|
D|-0-|-------------|-------------|---------2---|
A|---|-------------|-------------|-3-----------|
E|---|-3-----------|-3-----------|-------------|

   G             G             Em            D
e|-------------|-------------|-------------|-------------|
B|-------------|---------0---|-0-----------|-3-----------|
G|-------------|-0---------0-|---------2---|-------------|
D|-0-------0---|-------------|-------------|-0-----------|
A|-------------|-------------|-------------|-------------|
E|-3-----------|-3-----------|-0-----------|-------------|

   D7            G             G7            C
e|-------------|-------------|-------------|-------------|
B|-1-------0---|-3-------0-3-|-0-----------|-------------|
G|-------------|-------------|---------0---|-------------|
D|-0-----------|-------------|-------------|-0-------2---|
A|-------------|-------------|-------------|-3-----------|
E|-------------|-3-----------|-3-----------|-------------|

   G             G             Em            D7
e|-------------|-------------|-------------|-------------|
B|-------------|-------------|---------0---|-0-----------|
G|-0-----------|-------------|-0---------0-|---------2---|
D|---------2-0-|---------0---|-------------|-0-----------|
A|-------------|-------------|-------------|-------------|
E|-3-----------|-3-----------|-0-----------|-------------|

   G
e|-3-----------|
B|-0-----------|
G|-0-----------|
D|-0-----------|
A|-2-----------|
E|-3-----------|
`},i1=Object.freeze(Object.defineProperty({__proto__:null,default:r1},Symbol.toStringTag,{value:"Module"})),s1={id:"amazing-grace-jazz",title:"Amazing Grace",artist:"John Newton (Text, 1779) · Traditionell",difficulty:"advanced",type:"chords",genre:["Gospel"],album:"Olney Hymns (1779)",year:1779,vocalRange:["D4","D5"],key:"G",timeSignature:"3/4",tempo:72,group:"amazing-grace",version:"Jazz-Reharmonisierung",notes:"Ruhiger Jazz-Walzer: Daumen auf Zählzeit 1, Finger zupfen die Akkordtöne auf 2 und 3. Die Herausforderung sind die schnellen Durchgangsakkorde (B7, E7, A7, Cm6) und saubere Septakkord-Griffe ohne Leersaiten.",source:`# Daumen: Grundton auf 1 · Finger (i-m-a): Akkord auf 2 und 3
# Akkorde in Klammern am Zeilenende sind Durchgangsakkorde (je eine Zählzeit)

{c: Intro}
[Gmaj7] [Em7] [Am7] [D7sus4] [D7]

{c: Strophe 1}
A[D7]mazing [Gmaj7]grace, how [G7]sweet the [Cmaj7]sound, [Cm6]
That [Gmaj7]saved a [Em7]wretch like [A7]me! [Am7] [D7]
I [Gmaj7]once was [B7]lost, but [Em7]now am [A7]found,
Was [Am7]blind, but [D7sus4]now I [G6]see. [E7] [Am7] [D7]

{c: Strophe 2}
'Twas [Gmaj7]grace that [G7]taught my [Cmaj7]heart to [Cm6]fear,
And [Bm7]grace my [E7]fears re[Am7]lieved; [D7sus4] [D7]
How [Gmaj7]precious [B7]did that [Em7]grace ap[A7]pear
The [Am7]hour I [D7]first be[Gmaj7]lieved.

{c: Schluss}
[Cmaj7] [Cm6] [Gmaj7] [E7] [Am7] [D7sus4] [D7] [Gmaj7]`},l1=Object.freeze(Object.defineProperty({__proto__:null,default:s1},Symbol.toStringTag,{value:"Module"})),o1={id:"amazing-grace",title:"Amazing Grace",artist:"John Newton (Text, 1779) · Traditionell",difficulty:"beginner",type:"chords",genre:["Gospel"],album:"Olney Hymns (1779)",year:1779,vocalRange:["D4","D5"],key:"G",timeSignature:"3/4",tempo:80,group:"amazing-grace",version:"Akkorde & Gesang",notes:"Walzer-Anschlag: Bass – Akkord – Akkord (Zählzeit 1 – 2 – 3). Nur vier Griffe: G, G7, C, D (+ Em).",source:`{c: Strophe 1}
A[G]mazing [G7]grace, how [C]sweet the [G]sound
That [G]saved a [Em]wretch like [D]me! [D7]
I [G]once was [G7]lost, but [C]now am [G]found,
Was [Em]blind, but [D7]now I [G]see.

{c: Strophe 2}
'Twas [G]grace that [G7]taught my [C]heart to [G]fear,
And [G]grace my [Em]fears re[D]lieved; [D7]
How [G]precious [G7]did that [C]grace ap[G]pear
The [Em]hour I [D7]first be[G]lieved.

{c: Strophe 3}
Through [G]many [G7]dangers, [C]toils and [G]snares,
I [G]have al[Em]ready [D]come; [D7]
'Tis [G]grace hath [G7]brought me [C]safe thus [G]far,
And [Em]grace will [D7]lead me [G]home.

{c: Strophe 4}
When [G]we've been [G7]there ten [C]thousand [G]years,
Bright [G]shining [Em]as the [D]sun, [D7]
We've [G]no less [G7]days to [C]sing God's [G]praise
Than [Em]when we'd [D7]first be[G]gun.`},a1=Object.freeze(Object.defineProperty({__proto__:null,default:o1},Symbol.toStringTag,{value:"Module"})),u1={id:"arpeggio-etuede-c",title:"Arpeggio-Etüde in C",artist:"FreeStrummer-Studie (im klassischen Stil)",difficulty:"intermediate",type:"tab",genre:["Klassik"],album:"FreeStrummer-Studien",key:"C",timeSignature:"4/4",tempo:80,tuning:"E A D G H E (Standard)",notes:"Eigene Übung für die rechte Hand: p spielt den Bass, i/m/a die G-, H- und e-Saite. Langsam beginnen, Akkorde ganz greifen und klingen lassen.",source:`
[Muster: p – i – m – a – m – i – m – a]

   C                 Am                Dm                G7
e|-------0-------0-|-------0-------0-|-------1-------1-|-------1-------1-|
B|-----1---1---1---|-----1---1---1---|-----3---3---3---|-----0---0---0---|
G|---0-------0-----|---2-------2-----|---2-------2-----|---0-------0-----|
D|-----------------|-----------------|-0---------------|-----------------|
A|-3---------------|-0---------------|-----------------|-----------------|
E|-----------------|-----------------|-----------------|-3---------------|

   C                 F                 G7                C
e|-------0-------0-|-------1-------1-|-------1-------1-|-------0-------0-|
B|-----1---1---1---|-----1---1---1---|-----0---0---0---|-----1---1---1---|
G|---0-------0-----|---2-------2-----|---0-------0-----|---0-------0-----|
D|-----------------|-3---------------|-----------------|-----------------|
A|-3---------------|-----------------|-----------------|-3---------------|
E|-----------------|-----------------|-3---------------|-----------------|

   Em                Am                Dm                G
e|-------0-------0-|-------0-------0-|-------1-------1-|-------3-------3-|
B|-----0---0---0---|-----1---1---1---|-----3---3---3---|-----0---0---0---|
G|---0-------0-----|---2-------2-----|---2-------2-----|---0-------0-----|
D|-----------------|-----------------|-0---------------|-----------------|
A|-----------------|-0---------------|-----------------|-----------------|
E|-0---------------|-----------------|-----------------|-3---------------|

   F                 G7                C
e|-------1-------1-|-------1-------1-|-0-------|
B|-----1---1---1---|-----0---0---0---|-1-------|
G|---2-------2-----|---0-------0-----|-0-------|
D|-3---------------|-----------------|-2-------|
A|-----------------|-----------------|-3-------|
E|-----------------|-3---------------|---------|
`},c1=Object.freeze(Object.defineProperty({__proto__:null,default:u1},Symbol.toStringTag,{value:"Module"})),d1={id:"auld-lang-syne",title:"Auld Lang Syne",artist:"Robert Burns (Text, 1788) · Traditionell",difficulty:"beginner",type:"chords",genre:["Folk"],album:"Scots Musical Museum (1796)",year:1788,vocalRange:["D4","E5"],key:"G",timeSignature:"4/4",tempo:88,notes:"Ruhiger Anschlag: Bass – Ab – Auf – Ab – Auf. Neu ist nur der Wechsel Em → C → D7 am Ende jeder Zeile.",source:`# Anschlag: Bass auf 1, dann Ab Auf Ab Auf

{c: Strophe 1}
Should [G]auld acquaintance [D7]be forgot,
And [G]never brought to [C]mind?
Should [G]auld acquaintance [D7]be forgot,
And [Em]auld [C]lang [D7]syne? [G]

{soc}
For [G]auld lang syne, my [D7]dear,
For [G]auld lang [C]syne,
We'll [G]tak a cup o' [D7]kindness yet,
For [Em]auld [C]lang [D7]syne. [G]
{eoc}

{c: Strophe 2}
And [G]there's a hand, my [D7]trusty fiere!
And [G]gie's a hand o' [C]thine!
And we'll [G]tak a right gude-[D7]willie waught,
For [Em]auld [C]lang [D7]syne. [G]

{soc}
For [G]auld lang syne, my [D7]dear,
For [G]auld lang [C]syne,
We'll [G]tak a cup o' [D7]kindness yet,
For [Em]auld [C]lang [D7]syne. [G]
{eoc}`},h1=Object.freeze(Object.defineProperty({__proto__:null,default:d1},Symbol.toStringTag,{value:"Module"})),m1={id:"bad-moon-rising",title:"Bad Moon Rising",artist:"Creedence Clearwater Revival (Text/Musik: John Fogerty)",difficulty:"beginner",type:"chords",chordsOnly:!0,genre:["Rock","Country"],album:"Green River",year:1969,key:"D",timeSignature:"4/4",tempo:179,notes:"Schneller Achtel-Anschlag ↓ ↑ ↓ ↑ mit kräftiger Eins; nur drei Akkorde – D, A und G. Knifflig ist das Tempo: A und G stehen jeweils nur einen halben Takt, also früh umgreifen.",source:`# D jeweils einen Takt, A und G je einen halben Takt
# Anschlag: ↓ ↑ ↓ ↑ (Country-Rock-Shuffle)

{c: Intro}
[D] [A] [G] [D]
# 2× spielen

{c: Strophe}
[D] [A] [G] [D]
[D] [A] [G] [D]
[D] [A] [G] [D]
[D] [A] [G] [D]

{c: Refrain}
[G] [G] [D] [D]
[A] [G] [D] [D]

{c: Strophe 2 / Refrain}
# wie oben

{c: Solo}
[D] [A] [G] [D]
# 2× spielen, dann Refrain

{c: Strophe 3 / Refrain}
# wie oben, Refrain 2× spielen

{c: Outro}
[A] [G] [D]`},f1=Object.freeze(Object.defineProperty({__proto__:null,default:m1},Symbol.toStringTag,{value:"Module"})),p1={id:"boulevard-of-broken-dreams",title:"Boulevard of Broken Dreams",artist:"Green Day (Text: Billie Joe Armstrong, Musik: Green Day)",difficulty:"intermediate",type:"chords",chordsOnly:!0,genre:["Rock"],album:"American Idiot",year:2004,key:"Em",capo:1,timeSignature:"4/4",tempo:83,notes:"Mit Kapo im 1. Bund klingen Em, G, D und A in der Originaltonart Fm. Strophen mit gedämpftem Achtel-Anschlag, Refrain mit vollem ↓ ↓ ↑ ↑ ↓ ↑ – schwierig ist der Wechsel in die Refrain-Folge C – G – D – Em und die Dynamik.",source:`# Kapo 1 · ein Akkord pro Takt
# Anschlag: Strophe gedämpfte Achtel, Refrain ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[Em] [G] [D] [A]
# 2× spielen

{c: Strophe}
[Em] [G] [D] [A]
# 4× spielen

{c: Refrain}
[C] [G] [D] [Em]
# 2× spielen

{c: Zwischenspiel}
[Em] [G] [D] [A]
# 2× spielen

{c: Strophe 2 / Refrain}
# wie oben

{c: Bridge}
[C] [G] [D] [Em]
# 2× spielen

{c: Solo}
[Em] [G] [D] [A]
# 4× spielen

{c: Strophe 3 / Refrain}
# wie oben

{c: Outro}
[Em] [G] [D] [A]
# wiederholen, auf [Em] enden`},g1=Object.freeze(Object.defineProperty({__proto__:null,default:p1},Symbol.toStringTag,{value:"Module"})),y1={id:"brown-eyed-girl",title:"Brown Eyed Girl",artist:"Van Morrison",difficulty:"beginner",type:"chords",vocalRange:["D3","E4"],chordsOnly:!0,genre:["Rock","Pop"],album:"Blowin' Your Mind! (1967)",year:1967,key:"G",timeSignature:"4/4",tempo:150,notes:"Fröhlicher Achtel-Anschlag ↓ ↓ ↑ ↑ ↓ ↑ im flotten Tempo, ein Akkord pro Takt. Knifflig sind nur die schnellen Wechsel im Refrain und der kurze D7-Stopp vor dem Mitsingteil.",source:`# Ein Akkord pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[G] [C] [G] [D]
# 2× spielen

{c: Strophe}
[G] [C] [G] [D]
[G] [C] [G] [D]
[G] [C] [G] [D]
[G] [C] [G] [D]

{c: Refrain}
[C] [D] [G] [Em]
[C] [D] [G] [D]
[G] [C] [G] [D]

{c: Strophe 2 / Refrain}
# wie oben

{c: Mitsingteil}
[D7] [D7]
[G] [C] [G] [D]
[G] [C] [G] [D]

{c: Strophe 3 / Refrain}
# wie oben

{c: Outro}
[G] [C] [G] [D]
# wiederholen, auf [G] enden`},v1=Object.freeze(Object.defineProperty({__proto__:null,default:y1},Symbol.toStringTag,{value:"Module"})),k1={id:"clementine",title:"Oh My Darling, Clementine",artist:"Traditionell (USA, 19. Jh.)",difficulty:"beginner",type:"chords",genre:["Folk","Country"],album:"Volksweise (USA)",year:1884,vocalRange:["D4","D5"],key:"G",timeSignature:"3/4",tempo:100,notes:"Walzer-Anschlag: Bass – Ab – Ab (1 – 2 – 3). Nur G und D7 – ideal, um den Wechsel zwischen zwei Griffen zu festigen.",source:`# Anschlag: Bass auf 1, Akkord auf 2 und 3

{c: Strophe 1}
In a [G]cavern, in a canyon,
Exca[G]vating for a [D7]mine,
Dwelt a [D7]miner, forty-[G]niner,
And his [D7]daughter Clemen[G]tine.

{soc}
Oh my [G]darling, oh my darling,
Oh my [G]darling Clemen[D7]tine!
You are [D7]lost and gone for[G]ever,
Dreadful [D7]sorry, Clemen[G]tine.
{eoc}

{c: Strophe 2}
Light she [G]was and like a fairy,
And her [G]shoes were number [D7]nine,
Herring [D7]boxes, without [G]topses,
Sandals [D7]were for Clemen[G]tine.

{soc}
Oh my [G]darling, oh my darling,
Oh my [G]darling Clemen[D7]tine!
You are [D7]lost and gone for[G]ever,
Dreadful [D7]sorry, Clemen[G]tine.
{eoc}

{c: Strophe 3}
Drove she [G]ducklings to the water
Ev'ry [G]morning just at [D7]nine,
Hit her [D7]foot against a [G]splinter,
Fell in[D7]to the foaming [G]brine.

{soc}
Oh my [G]darling, oh my darling,
Oh my [G]darling Clemen[D7]tine!
You are [D7]lost and gone for[G]ever,
Dreadful [D7]sorry, Clemen[G]tine.
{eoc}`},S1=Object.freeze(Object.defineProperty({__proto__:null,default:k1},Symbol.toStringTag,{value:"Module"})),w1={id:"counting-stars-einfach",title:"Counting Stars",artist:"OneRepublic (Text/Musik: Ryan Tedder)",difficulty:"beginner",type:"chords",chordsOnly:!0,genre:["Pop"],album:"Native",year:2013,key:"Am",capo:4,timeSignature:"4/4",tempo:110,group:"counting-stars",version:"Einfache Akkorde",notes:"Mit Kapo im 4. Bund klingen Am, C, G und Fmaj7 in der Originaltonart C#m. Zum Einstieg reicht ↓ ↓ ↑ ↑ ↓ ↑ pro Takt; Fmaj7 statt F erspart den Barré.",source:`# Kapo 4 · ein Akkord pro Takt – Schleife über den ganzen Song
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Strophe}
[Am] [C] [G] [Fmaj7]
# 2× spielen

{c: Pre-Chorus}
[Am] [C] [G] [Fmaj7]
# 2× spielen

{c: Refrain}
[Am] [C] [G] [Fmaj7]
# 4× spielen

{c: Bridge / Outro}
[Am] [C] [G] [Fmaj7]
# wiederholen, auf [Am] enden`},x1=Object.freeze(Object.defineProperty({__proto__:null,default:w1},Symbol.toStringTag,{value:"Module"})),A1={id:"counting-stars",title:"Counting Stars",artist:"OneRepublic (Text/Musik: Ryan Tedder)",difficulty:"intermediate",type:"chords",chordsOnly:!0,genre:["Pop"],album:"Native",year:2013,key:"C#m",timeSignature:"4/4",tempo:122,group:"counting-stars",version:"Original-Akkorde",notes:"Originaltonart C#m ohne Kapo, durchgehend die Schleife C#m – E – B – A, ein Akkord pro Takt. Treibender Sechzehntel-Anschlag ↓ ↓ ↑ ↑ ↓ ↑ ↓ ↑; anstrengend sind die vier Barrégriffe im schnellen Tempo.",source:`# Ein Akkord pro Takt – Schleife über den ganzen Song
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑ ↓ ↑

{c: Intro}
[C#m] [E] [B] [A]
# 2× spielen

{c: Strophe}
[C#m] [E] [B] [A]
# 2× spielen, nur Achtel-Abschläge

{c: Pre-Chorus}
[C#m] [E] [B] [A]
# 2× spielen

{c: Refrain}
[C#m] [E] [B] [A]
# 4× spielen, voll anschlagen

{c: Strophe 2 / Pre-Chorus / Refrain}
# wie oben

{c: Bridge}
[C#m] [E] [B] [A]
# 4× spielen, langsam steigern

{c: Refrain / Outro}
[C#m] [E] [B] [A]
# wiederholen, auf [C#m] enden`},b1=Object.freeze(Object.defineProperty({__proto__:null,default:A1},Symbol.toStringTag,{value:"Module"})),C1={id:"creep",title:"Creep",artist:"Radiohead",difficulty:"intermediate",type:"chords",vocalRange:["B2","B4"],chordsOnly:!0,genre:["Rock"],album:"Pablo Honey",year:1993,key:"G",timeSignature:"4/4",tempo:92,notes:"Der ganze Song besteht aus der Schleife G – B – C – Cm, je ein Takt; Strophen gezupft oder leise, Refrain mit vollem ↓ ↓ ↑ ↑ ↓ ↑. Die Herausforderung sind die Barrégriffe B (2. Bund) und Cm (3. Bund) sowie der Wechsel von C nach Cm.",source:`# Ein Akkord pro Takt – Schleife über den ganzen Song
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[G] [B] [C] [Cm]

{c: Strophe}
[G] [B] [C] [Cm]
# 2× spielen, leise

{c: Refrain}
[G] [B] [C] [Cm]
# 2× spielen, laut und verzerrt

{c: Strophe 2 / Refrain}
# wie oben

{c: Bridge}
[G] [B] [C] [Cm]
# 2× spielen, sehr kraftvoll

{c: Outro}
[G] [B] [C] [Cm]
# leise, auf [G] enden`},j1=Object.freeze(Object.defineProperty({__proto__:null,default:C1},Symbol.toStringTag,{value:"Module"})),G1={id:"danny-boy",title:"Danny Boy",artist:"Frederic Weatherly (Text, 1913) · Londonderry Air (traditionell)",difficulty:"intermediate",type:"chords",genre:["Folk"],album:"Londonderry Air (Petrie Collection, 1855)",year:1913,vocalRange:["G3","C5"],key:"C",timeSignature:"4/4",tempo:66,notes:"Langsames Fingerpicking: Daumen auf 1 und 3, dazu Finger auf G – H – e. Herausforderung sind die Zwischendominanten (E7, A7, D7) und die Umkehrungen C/E und C/G mit klarem Bass.",source:`# Picking pro Halbtakt: Daumen (Bass) – G – H – e
# C/E: C-Griff mit e-Basssaite leer · C/G: C-Griff, Ringfinger auf der tiefen E-Saite (3. Bund)

{c: Strophe 1}
Oh, Danny [C]boy, the [C7]pipes, the [F]pipes are [Fm]call[C]ing
From [C/E]glen to [Am]glen, and [D7]down the mountain [G]side. [G7]
The summer's [C]gone, and [C7]all the [F]roses [Fm]fall[C]ing,
It's [C/G]you, it's [Am]you must [D7]go and [G7]I must [C]bide. [G7]

But come ye [C]back when [F]summer's [G]in the [C]mea[Am]dow,
Or when the [C]valley's [F]hushed and [E7]white with [Am]snow, [G7]
It's I'll be [C]here in [C7]sunshine [F]or in [Fm]sha[C]dow,
Oh, Danny [C/G]boy, oh [A7]Danny [Dm7]boy, I [G7]love you [C]so!

{c: Strophe 2}
But when ye [C]come, and [C7]all the [F]flowers are [Fm]dy[C]ing,
If [C/E]I am [Am]dead, as [D7]dead I well may [G]be, [G7]
Ye'll come and [C]find the [C7]place where [F]I am [Fm]ly[C]ing,
And [C/G]kneel and [Am]say an [D7]Ave [G7]there for [C]me. [G7]

And I shall [C]hear, though [F]soft you [G]tread a[C]bove [Am]me,
And all my [C]grave will [F]warmer, [E7]sweeter [Am]be, [G7]
For you will [C]bend and [C7]tell me [F]that you [Fm]love [C]me,
And I shall [C/G]sleep in [A7]peace un[Dm7]til you [G7]come to [C]me.`},D1=Object.freeze(Object.defineProperty({__proto__:null,default:G1},Symbol.toStringTag,{value:"Module"})),E1={id:"das-wandern-ist-des-muellers-lust",title:"Das Wandern ist des Müllers Lust",artist:"Wilhelm Müller (Text, 1821) · Carl Friedrich Zöllner (Musik, 1844)",difficulty:"beginner",type:"chords",key:"G",timeSignature:"4/4",tempo:108,genre:["Volkslied"],album:"Die schöne Müllerin (Gedichte, 1821)",year:1844,vocalRange:["D4","D5"],notes:"Fröhlicher Wanderschritt: Wechselbass Bass – Ab – Bass – Ab. Griffe G, C, D7. Herausforderung: der Kehrvers das Wandern, das Wandern – gleichmäßig weiterlaufen, ohne zu beschleunigen.",source:`# Wechselbass: Bass – Ab – Bass – Ab

{c: Strophe 1}
Das [G]Wandern ist des [D7]Müllers [G]Lust,
Das [D7]Wan[G]dern!
Das [G]muss ein schlechter [C]Müller sein,
Dem [G]niemals fiel das [D7]Wandern ein,
Das [G]Wandern, das [C]Wandern, das [D7]Wan[G]dern.

{c: Strophe 2}
Vom [G]Wasser haben [D7]wir's ge[G]lernt,
Vom [D7]Was[G]ser!
Das [G]hat nicht Ruh bei [C]Tag und Nacht,
Ist [G]stets auf Wander[D7]schaft bedacht,
Das [G]Wasser, das [C]Wasser, das [D7]Was[G]ser.

{c: Strophe 3}
Das [G]sehn wir auch den [D7]Rädern [G]ab,
Den [D7]Rä[G]dern!
Die [G]gar nicht gerne [C]stille stehn,
Die [G]sich mein Tag nicht [D7]müde drehn,
Die [G]Räder, die [C]Räder, die [D7]Rä[G]der.

{c: Strophe 4}
Die [G]Steine selbst, so [D7]schwer sie [G]sind,
Die [D7]Stei[G]ne!
Sie [G]tanzen mit den [C]muntern Reihn
Und [G]wollen gar noch [D7]schneller sein,
Die [G]Steine, die [C]Steine, die [D7]Stei[G]ne.`},_1=Object.freeze(Object.defineProperty({__proto__:null,default:E1},Symbol.toStringTag,{value:"Module"})),N1={id:"der-mond-ist-aufgegangen",title:"Der Mond ist aufgegangen",artist:"Matthias Claudius (Text, 1779) · Johann Abraham Peter Schulz (Musik, 1790)",difficulty:"beginner",type:"chords",key:"G",timeSignature:"4/4",tempo:66,genre:["Volkslied"],album:"Lieder im Volkston (1790)",year:1790,vocalRange:["D4","D5"],notes:"Abendlied – sehr ruhig zupfen: Bass – G – H – e – H – G. Griffe G, C, D, D7, Em, Am. Herausforderung: weiche Übergänge und gleichmäßige Lautstärke beim Zupfen.",source:`# Picking: Bass – G – H – e – H – G

{c: Strophe 1}
Der [G]Mond ist [C]aufge[G]gangen,
Die [Em]goldnen [Am]Sternlein [D]prangen
Am [G]Himmel [D7]hell und [G]klar;
Der [G]Wald steht [C]schwarz und [G]schweiget,
Und [Em]aus den [Am]Wiesen [D]steiget
Der [G]weiße [C]Nebel [D7]wunder[G]bar.

{c: Strophe 2}
Wie [G]ist die [C]Welt so [G]stille
Und [Em]in der [Am]Dämmrung [D]Hülle
So [G]traulich [D7]und so [G]hold!
Als [G]eine [C]stille [G]Kammer,
Wo [Em]ihr des [Am]Tages [D]Jammer
Ver[G]schlafen [C]und ver[D7]gessen [G]sollt.

{c: Strophe 3}
Seht [G]ihr den [C]Mond dort [G]stehen?
Er [Em]ist nur [Am]halb zu [D]sehen
Und [G]ist doch [D7]rund und [G]schön.
So [G]sind wohl [C]manche [G]Sachen,
Die [Em]wir ge[Am]trost be[D]lachen,
Weil [G]unsre [C]Augen [D7]sie nicht [G]sehn.

{c: Strophe 7}
So [G]legt euch [C]denn, ihr [G]Brüder,
In [Em]Gottes [Am]Namen [D]nieder;
Kalt [G]ist der [D7]Abend[G]hauch.
Ver[G]schon uns, [C]Gott, mit [G]Strafen
Und [Em]lass uns [Am]ruhig [D]schlafen
Und [G]unsern [C]kranken [D7]Nachbar [G]auch!`},T1=Object.freeze(Object.defineProperty({__proto__:null,default:N1},Symbol.toStringTag,{value:"Module"})),F1={id:"die-gedanken-sind-frei",title:"Die Gedanken sind frei",artist:"Volkslied (Deutschland, um 1780/1810)",difficulty:"beginner",type:"chords",genre:["Volkslied"],album:"Lieder der Brienzer Mädchen (um 1810)",year:1810,vocalRange:["D4","E5"],key:"G",timeSignature:"3/4",tempo:120,notes:"Walzer-Anschlag: Bass – Ab – Ab (1 – 2 – 3). Nur G, C, D und D7 – die Wechsel kommen schnell, also früh umgreifen.",source:`# Anschlag: Bass auf 1, Akkord auf 2 und 3

{c: Strophe 1}
Die Ge[G]danken sind [D7]frei,
wer [G]kann sie er[D]ra[G]ten?
Sie [G]fliegen vor[D7]bei
wie [G]nächtliche [D]Schat[G]ten.
Kein [C]Mensch kann sie [G]wissen,
kein [D7]Jäger er[G]schießen
mit [C]Pulver und [G]Blei:
Die Ge[D7]danken sind [G]frei!

{c: Strophe 2}
Ich [G]denke, was ich [D7]will
und [G]was mich be[D]glü[G]cket,
doch [G]alles in der [D7]Still'
und [G]wie es sich [D]schi[G]cket.
Mein [C]Wunsch und Be[G]gehren
kann [D7]niemand ver[G]wehren,
es [C]bleibet da[G]bei:
Die Ge[D7]danken sind [G]frei!`},z1=Object.freeze(Object.defineProperty({__proto__:null,default:F1},Symbol.toStringTag,{value:"Module"})),B1={id:"down-by-the-riverside",title:"Down by the Riverside",artist:"Spiritual (USA, 19. Jh.)",difficulty:"beginner",type:"chords",key:"G",timeSignature:"4/4",tempo:110,genre:["Gospel","Folk"],album:"Plantation Melodies (1918)",year:1918,vocalRange:["D4","D5"],notes:"Fröhlicher Swing-Anschlag: Ab – Ab Auf – Auf Ab Auf, leicht geswingt. Griffe G, D7, C. Herausforderung: im Refrain den Rhythmus durchhalten, während die Melodie vorwärts drängt – gut zum Mitklatschen auf 2 und 4.",source:`# Leicht geswingt, Klatschen auf 2 und 4

{c: Strophe 1}
Gonna [G]lay down my burden,
Down by the riverside,
[D7]Down by the riverside,
[G]Down by the riverside.
Gonna [G]lay down my burden,
Down by the riverside,
And [D7]study war no [G]more.

{soc}
I ain't gonna [C]study war no more,
I ain't gonna [G]study war no more,
I ain't gonna [D7]study war no [G]more. [G7]
I ain't gonna [C]study war no more,
I ain't gonna [G]study war no more,
I ain't gonna [D7]study war no [G]more.
{eoc}

{c: Strophe 2}
Gonna [G]lay down my sword and shield,
Down by the riverside,
[D7]Down by the riverside,
[G]Down by the riverside.
Gonna [G]lay down my sword and shield,
Down by the riverside,
And [D7]study war no [G]more.

{c: Strophe 3}
Gonna [G]put on my long white robe,
Down by the riverside,
[D7]Down by the riverside,
[G]Down by the riverside.
Gonna [G]put on my long white robe,
Down by the riverside,
And [D7]study war no [G]more.`},M1=Object.freeze(Object.defineProperty({__proto__:null,default:B1},Symbol.toStringTag,{value:"Module"})),O1={id:"drunken-sailor",title:"Drunken Sailor",artist:"Seemannslied (traditionell)",difficulty:"beginner",type:"chords",genre:["Folk"],album:"Volksweise (Seemannslied)",year:1839,vocalRange:["C4","A4"],key:"Dm",timeSignature:"2/4",tempo:108,notes:"Kräftiger Wechselschlag: Ab – Ab – Auf pro Zählzeit, mit Betonung auf der 1. Nur Dm und C – der Wechsel muss im Tempo sitzen.",source:`# Anschlag pro Takt: Ab – Ab Auf (Betonung auf 1)

{c: Strophe 1}
[Dm]What shall we do with a drunken sailor,
[C]What shall we do with a drunken sailor,
[Dm]What shall we do with a drunken sailor,
[C]Earl-y in the [Dm]morning?

{soc}
[Dm]Way hay and up she rises,
[C]Way hay and up she rises,
[Dm]Way hay and up she rises,
[C]Earl-y in the [Dm]morning.
{eoc}

{c: Strophe 2}
[Dm]Put him in the long boat till he's sober,
[C]Put him in the long boat till he's sober,
[Dm]Put him in the long boat till he's sober,
[C]Earl-y in the [Dm]morning.

{soc}
[Dm]Way hay and up she rises,
[C]Way hay and up she rises,
[Dm]Way hay and up she rises,
[C]Earl-y in the [Dm]morning.
{eoc}

{c: Strophe 3}
[Dm]Shave his belly with a rusty razor,
[C]Shave his belly with a rusty razor,
[Dm]Shave his belly with a rusty razor,
[C]Earl-y in the [Dm]morning.

{soc}
[Dm]Way hay and up she rises,
[C]Way hay and up she rises,
[Dm]Way hay and up she rises,
[C]Earl-y in the [Dm]morning.
{eoc}`},P1=Object.freeze(Object.defineProperty({__proto__:null,default:O1},Symbol.toStringTag,{value:"Module"})),R1={id:"ein-maennlein-steht-im-walde",title:"Ein Männlein steht im Walde",artist:"August Heinrich Hoffmann von Fallersleben (Text, 1843) · Volksweise",difficulty:"beginner",type:"chords",key:"D",timeSignature:"4/4",tempo:100,genre:["Volkslied"],album:"Volksweise",year:1843,vocalRange:["D4","D5"],notes:"Einfacher Anschlag: Ab – Ab – Ab Auf – Ab. Nur D, G und A7. Herausforderung: die Rätselfrage am Ende jeder Strophe ruhig ausklingen lassen – die Antwort ist die Hagebutte.",source:`# Anschlag pro Takt: Ab – Ab – Ab Auf – Ab

{c: Strophe 1}
Ein [D]Männlein steht im [A7]Walde
Ganz [D]still und stumm,
Es [D]hat von lauter [A7]Purpur
Ein [D]Mäntlein um.
Sagt, [G]wer mag das [D]Männlein sein,
Das da [A7]steht im Wald al[D]lein
Mit dem [G]purpur[D]roten [A7]Mäntel[D]ein?

{c: Strophe 2}
Das [D]Männlein steht im [A7]Walde
Auf [D]einem Bein
Und [D]hat auf seinem [A7]Haupte
Schwarz [D]Käpplein klein.
Sagt, [G]wer mag das [D]Männlein sein,
Das da [A7]steht im Wald al[D]lein
Mit dem [G]kleinen [D]schwarzen [A7]Käppe[D]lein?`},L1=Object.freeze(Object.defineProperty({__proto__:null,default:R1},Symbol.toStringTag,{value:"Module"})),I1={id:"etuede-a-moll",title:"Etüde in a-Moll (Barré-Arpeggien)",artist:"FreeStrummer-Studie (im klassischen Stil)",difficulty:"advanced",type:"tab",genre:["Klassik"],album:"FreeStrummer-Studien",key:"Am",timeSignature:"3/4",tempo:90,tuning:"E A D G H E (Standard)",notes:"Eigene Übung mit Barré-Griffen in der 5., 3. und 1. Lage. Sechzehntel gleichmäßig, Bass jeweils zur Takthälfte wechseln. Ziel-Tempo: ♩ = 90.",source:`
[Muster: p – i – m – a – m – i (2× pro Takt, Bass wechselt)]

   Am                        Dm                        G
e|-------5-----------5-----|-------5-----------5-----|-------3-----------3-----|
B|-----5---5-------5---5---|-----6---6-------6---6---|-----3---3-------3---3---|
G|---5-------5---5-------5-|---7-------7---7-------7-|---4-------4---4-------4-|
D|-------------7-----------|-------------7-----------|-------------5-----------|
A|-------------------------|-5-----------------------|-------------------------|
E|-5-----------------------|-------------------------|-3-----------------------|

   C                         F                         Bm7b5
e|-------3-----------3-----|-------1-----------1-----|-------1-----------1-----|
B|-----5---5-------5---5---|-----1---1-------1---1---|-----3---3-------3---3---|
G|---5-------5---5-------5-|---2-------2---2-------2-|---2-------2---2-------2-|
D|-------------5-----------|-------------3-----------|-------------3-----------|
A|-3-----------------------|-------------------------|-2-----------------------|
E|-------------------------|-1-----------------------|-------------------------|

   E7                        Am                        Am
e|-------0-----------0-----|-------0-----------0-----|-------5-----------5-----|
B|-----3---3-------3---3---|-----1---1-------1---1---|-----5---5-------5---5---|
G|---1-------1---1-------1-|---2-------2---2-------2-|---5-------5---5-------5-|
D|-------------2-----------|-------------2-----------|-------------7-----------|
A|-------------------------|-0-----------------------|-------------------------|
E|-0-----------------------|-------------------------|-5-----------------------|

   Dm                        G                         C
e|-------5-----------5-----|-------3-----------3-----|-------3-----------3-----|
B|-----6---6-------6---6---|-----3---3-------3---3---|-----5---5-------5---5---|
G|---7-------7---7-------7-|---4-------4---4-------4-|---5-------5---5-------5-|
D|-------------7-----------|-------------5-----------|-------------5-----------|
A|-5-----------------------|-------------------------|-3-----------------------|
E|-------------------------|-3-----------------------|-------------------------|

   F                         Dm                        E7
e|-------1-----------1-----|-------1-----------1-----|-------0-----------0-----|
B|-----1---1-------1---1---|-----3---3-------3---3---|-----3---3-------3---3---|
G|---2-------2---2-------2-|---2-------2---2-------2-|---1-------1---1-------1-|
D|-------------3-----------|-0-----------------------|-------------2-----------|
A|-------------------------|-------------0-----------|-------------------------|
E|-1-----------------------|-------------------------|-0-----------------------|

   Am
e|-0-------|
B|-1-------|
G|-2-------|
D|-2-------|
A|-0-------|
E|---------|
`},$1=Object.freeze(Object.defineProperty({__proto__:null,default:I1},Symbol.toStringTag,{value:"Module"})),H1={id:"fuer-elise",title:"Für Elise (Thema)",artist:"Ludwig van Beethoven (um 1810)",difficulty:"intermediate",type:"tab",genre:["Klassik"],album:"Bagatelle WoO 59 (um 1810)",year:1810,key:"Am",timeSignature:"3/8",tempo:120,tuning:"E A D G H E (Standard)",notes:"Eigenes Arrangement des bekannten Themas. Melodie in der 7.–12. Lage, Begleitung als gebrochener Akkord. Takt als 3/8 zählen (Tempo = Achtel).",source:`
[Thema – 3/8, Sechzehntel]

           Am                Am            E
e|-12-11-|-12-11-12-7-10-8-|-5-------0-5-|-7-----0-4-7-|
B|-------|-----------------|-------1-----|-------------|
G|-------|-----------------|-----2-------|-----1-------|
D|-------|-----------------|---2---------|---2---------|
A|-------|-----------------|-0-----------|-------------|
E|-------|-----------------|-------------|-0-----------|

   Am              Am                Am            E
e|-8-----0-12-11-|-12-11-12-7-10-8-|-5-------0-5-|-7-----0-8-7-|
B|---------------|-----------------|-------1-----|-------------|
G|-----2---------|-----------------|-----2-------|-----1-------|
D|---2-----------|-----------------|---2---------|---2---------|
A|-0-------------|-----------------|-0-----------|-------------|
E|---------------|-----------------|-------------|-0-----------|

   Am
e|-5-----------|
B|-------------|
G|-----2-------|
D|---2---------|
A|-0-----------|
E|-------------|
`},W1=Object.freeze(Object.defineProperty({__proto__:null,default:H1},Symbol.toStringTag,{value:"Module"})),V1={id:"go-tell-it-on-the-mountain",title:"Go Tell It on the Mountain",artist:"Spiritual (USA) · John Wesley Work Jr. (Strophen, 1907)",difficulty:"beginner",type:"chords",key:"G",timeSignature:"4/4",tempo:100,genre:["Gospel","Weihnachten"],album:"Folk Songs of the American Negro (1907)",year:1907,vocalRange:["D4","D5"],notes:"Kräftiger Anschlag mit Betonung auf 2 und 4: Ab – Ab Auf – Auf Ab Auf. Griffe G, C, D, Em. Herausforderung: der schnelle Wechsel C → G → D in der letzten Refrainzeile.",source:`# Anschlag pro Takt: Ab – Ab Auf – Auf Ab Auf

{soc}
Go, [G]tell it on the [C]mountain,
[G]Over the hills and [Em]every[D]where;
Go, [G]tell it on the [C]mountain
That [G]Jesus [D]Christ is [G]born.
{eoc}

{c: Strophe 1}
While [G]shepherds kept their [C]watching
O'er [G]silent flocks by [D]night,
Be[G]hold throughout the [C]heavens
There [G]shone a [D]holy [G]light.

{c: Strophe 2}
The [G]shepherds feared and [C]trembled
When [G]lo! above the [D]earth
Rang [G]out the angel [C]chorus
That [G]hailed our [D]Saviour's [G]birth.

{c: Strophe 3}
Down [G]in a lowly [C]manger
The [G]humble Christ was [D]born,
And [G]God sent us sal[C]vation
That [G]blessed [D]Christmas [G]morn.`},U1=Object.freeze(Object.defineProperty({__proto__:null,default:V1},Symbol.toStringTag,{value:"Module"})),Q1={id:"greensleeves-akkorde",title:"Greensleeves",artist:"Traditionell (England, 16. Jh.)",difficulty:"beginner",type:"chords",genre:["Folk"],album:"A Handful of Pleasant Delights (1584)",year:1580,vocalRange:["E4","F5"],key:"Am",timeSignature:"3/4",tempo:84,group:"greensleeves",version:"Akkorde & Gesang",notes:"Walzer-Anschlag: Bass – Ab – Ab (Zählzeit 1 – 2 – 3). Die Herausforderung ist der Wechsel von Am zu E/E7 am Zeilenende.",source:`# Anschlag: Bass auf 1, Akkord auf 2 und 3

{c: Strophe 1}
A[Am]las, my [C]love, you [G]do me [Em]wrong,
To [Am]cast me off dis[E]courteous[E7]ly,
For [Am]I have [C]loved you [G]well and [Em]long,
De[Am]lighting [E7]in your [Am]company.

{soc}
[C]Greensleeves was [G]all my [Em]joy,
[Am]Greensleeves was [E]my de[E7]light,
[C]Greensleeves was my [G]heart of [Em]gold,
And [Am]who but my [E7]lady [Am]Greensleeves.
{eoc}

{c: Strophe 2}
I [Am]have been [C]ready [G]at your [Em]hand,
To [Am]grant whatever [E]you would [E7]crave;
I [Am]have both [C]wagered [G]life and [Em]land,
Your [Am]love and good[E7]will for to [Am]have.

{soc}
[C]Greensleeves was [G]all my [Em]joy,
[Am]Greensleeves was [E]my de[E7]light,
[C]Greensleeves was my [G]heart of [Em]gold,
And [Am]who but my [E7]lady [Am]Greensleeves.
{eoc}`},K1=Object.freeze(Object.defineProperty({__proto__:null,default:Q1},Symbol.toStringTag,{value:"Module"})),Z1={id:"greensleeves",title:"Greensleeves",artist:"Traditionell (England, 16. Jh.)",difficulty:"intermediate",type:"tab",genre:["Folk","Klassik"],album:"A Handful of Pleasant Delights (1584)",year:1580,key:"Am",timeSignature:"3/4",tempo:84,group:"greensleeves",version:"Solo mit Bass",tuning:"E A D G H E (Standard)",notes:"Eigenes Arrangement: Melodie mit Bass auf Zählzeit 1. Bass mit dem Daumen (p), Melodie mit i und m im Wechsel. Ruhig und fließend spielen.",source:`
[Teil A]

       Am            C             G
e|---|-------------|-0-----1-0---|-------------|
B|---|-1-------3---|-------------|-3-------0---|
G|-2-|-------------|-------------|-------------|
D|---|-------------|-------------|-------------|
A|---|-0-----------|-3-----------|-------------|
E|---|-------------|-------------|-3-----------|

   Em            Am            E             E
e|-------------|-------------|-------------|-------------|
B|---------0---|-1-----------|-------------|-0-----------|
G|-0-----2-----|---------2---|-2-----1-2---|---------1---|
D|-------------|-------------|-------------|-------------|
A|-------------|-0-----------|-------------|-------------|
E|-0-----------|-------------|-0-----------|-0-----------|

   E
e|-------------|
B|-------------|
G|---------2---|
D|-2-----------|
A|-------------|
E|-0-----------|

[Teil A – Schluss]

   Am            C             G             Em
e|-------------|-0-----1-0---|-------------|-------------|
B|-1-------3---|-------------|-3-------0---|---------0---|
G|-------------|-------------|-------------|-0-----2-----|
D|-------------|-------------|-------------|-------------|
A|-0-----------|-3-----------|-------------|-------------|
E|-------------|-------------|-3-----------|-0-----------|

   Am            E             Am            Am
e|-------------|-------------|-------------|-0-----------|
B|-1-----0-----|-------------|-------------|-1-----------|
G|---------2---|-1-------1---|-2-----------|-2-----------|
D|-------------|-------4-----|-------------|-2-----------|
A|-0-----------|-------------|-0-----------|-0-----------|
E|-------------|-0-----------|-------------|-------------|
`},J1=Object.freeze(Object.defineProperty({__proto__:null,default:Z1},Symbol.toStringTag,{value:"Module"})),Y1={id:"hallelujah",title:"Hallelujah",artist:"Leonard Cohen",difficulty:"intermediate",type:"chords",vocalRange:["E3","A4"],chordsOnly:!0,genre:["Pop","Folk"],album:"Various Positions",year:1984,key:"C",timeSignature:"6/8",tempo:56,notes:"Im 6/8-Takt: pro Takt ↓ ↓ ↑ ↓ ↓ ↑ oder ein gezupftes Arpeggio Bass – G – H – e – H – G. Schwierig ist der F-Barré und das E7 vor dem Am, das genau auf der Phrase sitzen muss.",source:`# 6/8 · ein Akkord pro Takt (zwei Zählzeiten-Gruppen à drei Achtel)
# Picking: Bass – G – H – e – H – G

{c: Intro}
[C] [Am] [C] [Am]

{c: Strophe}
[C] [Am] [C] [Am]
[F] [G] [C] [G]
[C] [F] [G] [Am] [F]
[G] [E7] [Am] [Am]

{c: Refrain}
[F] [F] [Am] [Am]
[F] [F] [C] [G] [C]

{c: Zwischenspiel}
[C] [Am] [C] [Am]

{c: Weitere Strophen}
# jede Strophe + Refrain wie oben

{c: Outro}
[F] [F] [Am] [Am]
[F] [F] [C] [G] [C]
# letzten Refrain langsamer werden lassen`},X1=Object.freeze(Object.defineProperty({__proto__:null,default:Y1},Symbol.toStringTag,{value:"Module"})),q1={id:"have-you-ever-seen-the-rain",title:"Have You Ever Seen the Rain",artist:"Creedence Clearwater Revival (Text/Musik: John Fogerty)",difficulty:"beginner",type:"chords",chordsOnly:!0,genre:["Rock","Country"],album:"Pendulum",year:1970,key:"C",timeSignature:"4/4",tempo:116,notes:"Gerader Achtel-Anschlag ↓ ↓ ↑ ↑ ↓ ↑, in den Strophen bleibt C lange liegen. Knifflig ist der absteigende Bass im Refrain (C – C/B – Am – Am/G) und der F-Barré, ersatzweise Fmaj7.",source:`# Ein Akkord pro Takt, wo zwei stehen: je zwei Schläge
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[Am] [F] [C] [G]
[C] [C]

{c: Strophe}
[C] [C] [C] [C]
[G] [G] [C] [C]
[C] [C] [C] [C]
[G] [G] [C] [C]

{c: Refrain}
[F] [G] [C] [C/B] [Am] [Am/G]
[F] [G] [C] [C]
# 2× spielen

{c: Strophe 2 / Refrain}
# wie oben

{c: Outro}
[F] [G] [C] [C/B] [Am] [Am/G]
[F] [G] [C]`},ey=Object.freeze(Object.defineProperty({__proto__:null,default:q1},Symbol.toStringTag,{value:"Module"})),ty={id:"hey-jude-einfach",title:"Hey Jude",artist:"The Beatles (Text/Musik: Lennon/McCartney)",difficulty:"beginner",type:"chords",chordsOnly:!0,genre:["Pop","Rock"],album:"Single",year:1968,key:"D",capo:3,timeSignature:"4/4",tempo:70,group:"hey-jude",version:"Einfache Akkorde",notes:"Mit Kapo im 3. Bund klingen die offenen D-Griffe in der Originaltonart F – ganz ohne Barré. Anschlag ↓ ↓ ↑ ↑ ↓ ↑; in der Bridge statt G/F# einfach G weiterspielen, wenn der Bass-Wechsel noch zu schwer ist.",source:`# Kapo 3
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Strophe}
[D] [A] [A7] [D]
[G] [D] [A7] [D]
# 2× spielen

{c: Bridge}
[D7] [G] [G/F#] [Em] [A7] [D]
[D7] [G] [G/F#] [Em] [A7] [D]
[A7]

{c: Strophe}
[D] [A] [A7] [D]
[G] [D] [A7] [D]

{c: Bridge / Strophe}
# wie oben

{c: Outro}
[D] [C] [G] [D]
# sehr oft wiederholen, dann ausblenden`},ny=Object.freeze(Object.defineProperty({__proto__:null,default:ty},Symbol.toStringTag,{value:"Module"})),ry={id:"hey-jude",title:"Hey Jude",artist:"The Beatles (Text/Musik: Lennon/McCartney)",difficulty:"intermediate",type:"chords",chordsOnly:!0,genre:["Pop","Rock"],album:"Single",year:1968,key:"F",timeSignature:"4/4",tempo:74,group:"hey-jude",version:"Original-Akkorde",notes:"Originaltonart F mit F-, Bb- und Gm-Barré; ruhiger Anschlag ↓ ↓ ↑ ↑ ↓ ↑, im langen Schlussteil kräftiger. Schwierig sind die Barré-Wechsel in der Bridge mit dem absteigenden Bass Bb – Bb/A – Gm.",source:`# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Strophe}
[F] [C] [C7] [F]
[Bb] [F] [C7] [F]
# 2× spielen

{c: Bridge}
[F7] [Bb] [Bb/A] [Gm] [C7] [F]
[F7] [Bb] [Bb/A] [Gm] [C7] [F]
[C7]

{c: Strophe 3}
[F] [C] [C7] [F]
[Bb] [F] [C7] [F]

{c: Bridge 2}
[F7] [Bb] [Bb/A] [Gm] [C7] [F]
[F7] [Bb] [Bb/A] [Gm] [C7] [F]
[C7]

{c: Strophe 4}
[F] [C] [C7] [F]
[Bb] [F] [C7] [F]

{c: Outro}
[F] [Eb] [Bb] [F]
# sehr oft wiederholen, immer kräftiger, dann ausblenden`},iy=Object.freeze(Object.defineProperty({__proto__:null,default:ry},Symbol.toStringTag,{value:"Module"})),sy={id:"hey-there-delilah",title:"Hey There Delilah",artist:"Plain White T's (Text/Musik: Tom Higgenson)",difficulty:"intermediate",type:"chords",vocalRange:["D3","F#4"],chordsOnly:!0,genre:["Pop","Rock"],album:"All That We Needed",year:2005,key:"D",timeSignature:"4/4",tempo:104,notes:"Wird gezupft: Daumen auf den Bass, Finger im gleichmäßigen Muster auf G-, H- und e-Saite, durchgehend in Achteln. Schwierig sind die Barrégriffe F#m und Bm im fließenden Picking ohne Unterbrechung.",source:`# Picking: Bass – G – H – e – H – G – H – G pro Takt

{c: Intro}
[D] [F#m] [D] [F#m]

{c: Strophe}
[D] [F#m] [D] [F#m]
[Bm] [G] [A] [Bm]
[G] [A] [A] [Bm]
[G] [A] [A]

{c: Refrain}
[D] [Bm] [D] [Bm]
[D]

{c: Strophe 2 / Refrain}
# wie oben

{c: Bridge}
[G] [A] [D] [Bm]
[G] [A] [D] [Bm]
[G] [A] [A]

{c: Strophe 3}
# wie Strophe 1

{c: Refrain / Outro}
[D] [Bm] [D] [Bm]
# 2× spielen, auf [D] enden`},ly=Object.freeze(Object.defineProperty({__proto__:null,default:sy},Symbol.toStringTag,{value:"Module"})),oy={id:"home-on-the-range",title:"Home on the Range",artist:"Brewster M. Higley (Text) · Daniel E. Kelley (Musik), 1872",difficulty:"intermediate",type:"chords",key:"G",timeSignature:"3/4",tempo:96,genre:["Folk","Country"],album:"Smith County Pioneer (1873)",year:1873,vocalRange:["D4","D5"],notes:"Walzer-Anschlag: Bass – Ab – Ab (Zählzeit 1 – 2 – 3), gerne mit Wechselbass. Griffe G, G7, C, Cm, D7, A7. Herausforderung: der Mollsubdominant-Akkord Cm (Barré im 3. Bund) und das ruhige Tempo sauber halten.",source:`# Walzer: Bass – Ab – Ab

{c: Strophe 1}
Oh, [G]give me a home where the [G7]buffalo [C]roam, [Cm]
Where the [G]deer and the antelope [A7]play, [D7]
Where [G]seldom is heard a dis[G7]couraging [C]word, [Cm]
And the [G]skies are not [D7]cloudy all [G]day.

{soc}
[D7]Home, [G]home on the range,
Where the deer and the antelope [D7]play,
Where [G]seldom is heard a dis[G7]couraging [C]word, [Cm]
And the [G]skies are not [D7]cloudy all [G]day.
{eoc}

{c: Strophe 2}
How [G]often at night when the [G7]heavens are [C]bright [Cm]
With the [G]light from the glittering [A7]stars, [D7]
Have I [G]stood here amazed and [G7]asked as I [C]gazed [Cm]
If their [G]glory ex[D7]ceeds that of [G]ours.

{c: Strophe 3}
Where the [G]air is so pure, the [G7]zephyrs so [C]free, [Cm]
The [G]breezes so balmy and [A7]light, [D7]
That I [G]would not exchange my [G7]home on the [C]range [Cm]
For [G]all of the [D7]cities so [G]bright.`},ay=Object.freeze(Object.defineProperty({__proto__:null,default:oy},Symbol.toStringTag,{value:"Module"})),uy={id:"hotel-california-einfach",title:"Hotel California",artist:"Eagles (Text/Musik: Don Felder, Don Henley, Glenn Frey)",difficulty:"beginner",type:"chords",chordsOnly:!0,genre:["Rock"],album:"Hotel California",year:1976,key:"Am",capo:7,timeSignature:"4/4",tempo:70,group:"hotel-california",version:"Einfache Akkorde",notes:"Mit Kapo im 7. Bund klingen die offenen Griffe Am, E, G, D, Fmaj7, C, Dm in der Originaltonart Bm. Einfacher Anschlag ↓ ↓ ↑ ↑ ↓ ↑ pro Akkord; Fmaj7 ersetzt hier den F-Barré.",source:`# Kapo 7 · ein Akkord pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Strophe}
[Am] [E] [G] [D]
[Fmaj7] [C] [Dm] [E]
# 2× spielen

{c: Refrain}
[Fmaj7] [C] [E] [Am]
[Fmaj7] [C] [Dm] [E]
# 2× spielen

{c: Solo / Outro}
[Am] [E] [G] [D]
[Fmaj7] [C] [Dm] [E]
# wiederholen`},cy=Object.freeze(Object.defineProperty({__proto__:null,default:uy},Symbol.toStringTag,{value:"Module"})),dy={id:"hotel-california",title:"Hotel California",artist:"Eagles (Text/Musik: Don Felder, Don Henley, Glenn Frey)",difficulty:"advanced",type:"chords",chordsOnly:!0,genre:["Rock"],album:"Hotel California",year:1976,key:"Bm",timeSignature:"4/4",tempo:74,group:"hotel-california",version:"Original-Akkorde",notes:"Originaltonart Bm ohne Kapo – fast alles Barrégriffe (Bm, F#, Em-Lage, G, D), ein Akkord pro Takt. Lockerer Sechzehntel-Anschlag mit Reggae-artigem Offbeat-Gefühl; die Herausforderung sind die vielen Barré-Wechsel im ruhigen Tempo.",source:`# Ein Akkord pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑ (locker, Offbeat betonen)

{c: Intro}
[Bm] [F#] [A] [E]
[G] [D] [Em] [F#]
# 2× spielen

{c: Strophe}
[Bm] [F#] [A] [E]
[G] [D] [Em] [F#]
# 2× spielen

{c: Refrain}
[G] [D] [F#] [Bm]
[G] [D] [Em] [F#]
# 2× spielen

{c: Strophe 2 / Refrain}
# wie oben (Strophe 2× durchspielen)

{c: Strophe 3}
[Bm] [F#] [A] [E]
[G] [D] [Em] [F#]
# 2× spielen

{c: Solo / Outro}
[Bm] [F#] [A] [E]
[G] [D] [Em] [F#]
# mehrmals wiederholen, ausblenden`},hy=Object.freeze(Object.defineProperty({__proto__:null,default:dy},Symbol.toStringTag,{value:"Module"})),my={id:"house-of-the-rising-sun-einfach",title:"House of the Rising Sun",artist:"Traditionell (USA)",difficulty:"beginner",type:"chords",genre:["Folk","Soul & Blues"],album:"Volksweise (USA)",vocalRange:["E4","E5"],key:"Am",timeSignature:"6/8",tempo:76,group:"house-of-the-rising-sun",version:"Einfache Akkorde",notes:"Einfacher Anschlag im 6/8-Takt: Ab – Ab – Auf, Ab – Ab – Auf pro Akkord. Statt F-Barré wird Fmaj7 gegriffen; schwierigster Wechsel ist D → Fmaj7.",source:`# Anschlag pro Akkord: 1 2 3 4 5 6 = Ab Ab Auf Ab Ab Auf
# Fmaj7 = F ohne Barré (Zeigefinger nur auf der H-Saite, e-Saite leer)

{c: Strophe 1}
There [Am]is a [C]house in [D]New Or[Fmaj7]leans
They [Am]call the [C]Rising [E]Sun,
And it's [Am]been the [C]ruin of [D]many a poor [Fmaj7]girl,
And [Am]me, oh [E]Lord, I'm [Am]one. [E]

{c: Strophe 2}
Go [Am]tell my [C]baby [D]sister [Fmaj7]
Never [Am]do like [C]I have [E]done,
To [Am]shun that [C]house in [D]New Or[Fmaj7]leans
They [Am]call the [E]Rising [Am]Sun. [E]

{c: Zwischenspiel}
[Am] [C] [D] [Fmaj7] [Am] [E] [Am] [E]

{c: Strophe 3 (wie Strophe 1)}
There [Am]is a [C]house in [D]New Or[Fmaj7]leans
They [Am]call the [C]Rising [E]Sun,
And it's [Am]been the [C]ruin of [D]many a poor [Fmaj7]girl,
And [Am]me, oh [E]Lord, I'm [Am]one.`},fy=Object.freeze(Object.defineProperty({__proto__:null,default:my},Symbol.toStringTag,{value:"Module"})),py={id:"house-of-the-rising-sun-fingerstyle",title:"House of the Rising Sun",artist:"Traditionell (USA)",difficulty:"advanced",type:"tab",genre:["Folk","Soul & Blues"],album:"Volksweise (USA)",group:"house-of-the-rising-sun",version:"Fingerstyle-Solo",key:"Am",timeSignature:"6/8",tempo:112,tuning:"E A D G H E (Standard)",notes:"Eigenes Arrangement: erst die Begleitung mit Basslauf, dann eine Solo-Variation mit Melodie auf der e-Saite über dem Arpeggio. F als volles Barré.",source:`
[Begleitung – p i m a m i, Basslauf zum C]

   Am            C             D             F
e|-------0-----|-------0-----|-------2-----|-------1-----|
B|-----1---1---|-----1---1---|-----3---3---|-----1---1---|
G|---2-------2-|---0-------0-|---2-------2-|---2-------2-|
D|-------------|-------------|-0-----------|-------------|
A|-0---------2-|-3-----------|-------------|-------------|
E|-------------|-------------|-------------|-1-----------|

   Am            C             E             E7
e|-------0-----|-------0-----|-------0-----|-------0-----|
B|-----1---1---|-----1---1---|-----0---0---|-----3---3---|
G|---2-------2-|---0-------0-|---1-------1-|---1-------1-|
D|-------------|-------------|-------------|-------------|
A|-0---------2-|-3-----------|-------------|-------------|
E|-------------|-------------|-0-----------|-0-----------|

   Am            C             D             F
e|-------0-----|-------0-----|-------2-----|-------1-----|
B|-----1---1---|-----1---1---|-----3---3---|-----1---1---|
G|---2-------2-|---0-------0-|---2-------2-|---2-------2-|
D|-------------|-------------|-0-----------|-------------|
A|-0---------2-|-3-----------|-------------|-------------|
E|-------------|-------------|-------------|-1-----------|

   Am            E             Am            E7
e|-------0-----|-------0-----|-------0-----|-------0-----|
B|-----1---1---|-----0---0---|-----1---1---|-----3---3---|
G|---2-------2-|---1-------1-|---2-------2-|---1-------1-|
D|-------------|-------------|-------------|-------------|
A|-0-----------|-------------|-0-----------|-------------|
E|-------------|-0-----------|-------------|-0-----------|

[Solo-Variation – Melodie mit a auf der e-Saite]

   Am            C             D             F
e|-5-----3-----|-3-----0-----|-2-----5-----|-1-----3-----|
B|-----1---1---|-----1---1---|-----3---3---|-----1---1---|
G|---2-------2-|---0-------0-|---2-------2-|---2-------2-|
D|-------------|-------------|-0-----------|-------------|
A|-0-----------|-3-----------|-------------|-------------|
E|-------------|-------------|-------------|-1-----------|

   Am            C             E             E
e|-0-----5-----|-3-----7-----|-4-----7-----|-0-----4-----|
B|-----1---1---|-----1---1---|-----0---0---|-----0---0---|
G|---2-------2-|---0-------0-|---1-------1-|---1-------1-|
D|-------------|-------------|-------------|-------------|
A|-0-----------|-3-----------|-------------|-------------|
E|-------------|-------------|-0-----------|-0-----------|

   Am            C             D             F
e|-5-----8-----|-7-----3-----|-5-----2-----|-5-----1-----|
B|-----1---1---|-----1---1---|-----3---3---|-----1---1---|
G|---2-------2-|---0-------0-|---2-------2-|---2-------2-|
D|-------------|-------------|-0-----------|-------------|
A|-0-----------|-3-----------|-------------|-------------|
E|-------------|-------------|-------------|-1-----------|

   Am            E             Am            E7
e|-0-----3-----|-4-----0-----|-5-----0-----|-0-----4-----|
B|-----1---1---|-----0---0---|-----1---1---|-----3---3---|
G|---2-------2-|---1-------1-|---2-------2-|---1-------1-|
D|-------------|-------------|-------------|-------------|
A|-0-----------|-------------|-0-----------|-------------|
E|-------------|-0-----------|-------------|-0-----------|

[Schluss]

   Am
e|-0-----------|
B|-1-----------|
G|-2-----------|
D|-2-----------|
A|-0-----------|
E|-------------|
`},gy=Object.freeze(Object.defineProperty({__proto__:null,default:py},Symbol.toStringTag,{value:"Module"})),yy={id:"house-of-the-rising-sun",title:"House of the Rising Sun",artist:"Traditionell (USA)",difficulty:"intermediate",type:"chords",genre:["Folk","Soul & Blues"],album:"Volksweise (USA)",vocalRange:["E4","E5"],key:"Am",timeSignature:"6/8",tempo:112,group:"house-of-the-rising-sun",version:"Akkorde & Arpeggio",notes:"Arpeggio im 6/8-Takt: Bass – G – H – e – H – G pro Akkord. Die Herausforderung ist der schnelle Wechsel zum F-Barré.",source:`# Picking pro Akkord: Bass – G – H – e – H – G

{c: Strophe 1}
There [Am]is a [C]house in [D]New Or[F]leans
They [Am]call the [C]Rising [E]Sun, [E7]
And it's [Am]been the [C]ruin of [D]many a poor [F]girl,
And [Am]me, oh [E]Lord, I'm [Am]one. [E]

{c: Strophe 2}
Go [Am]tell my [C]baby [D]sister [F]
Never [Am]do like [C]I have [E]done, [E7]
To [Am]shun that [C]house in [D]New Or[F]leans
They [Am]call the [E]Rising [Am]Sun. [E]

{c: Zwischenspiel}
[Am] [C] [D] [F] [Am] [E] [Am] [E]

{c: Strophe 3 (wie Strophe 1)}
There [Am]is a [C]house in [D]New Or[F]leans
They [Am]call the [C]Rising [E]Sun, [E7]
And it's [Am]been the [C]ruin of [D]many a poor [F]girl,
And [Am]me, oh [E]Lord, I'm [Am]one.`},vy=Object.freeze(Object.defineProperty({__proto__:null,default:yy},Symbol.toStringTag,{value:"Module"})),ky={id:"im-yours",title:"I'm Yours",artist:"Jason Mraz",difficulty:"beginner",type:"chords",vocalRange:["G2","E4"],chordsOnly:!0,genre:["Pop"],album:"We Sing. We Dance. We Steal Things.",year:2008,key:"G",capo:4,timeSignature:"4/4",tempo:151,notes:"Mit Kapo im 4. Bund klingen G, D, Em und C in der Originaltonart B; fast der ganze Song ist diese eine Schleife, ein Akkord pro Takt. Der typische Reggae-Shuffle ↓ x ↓ ↑ x ↑ ↓ ↑ (x = Dämpfer) ist die eigentliche Herausforderung.",source:`# Kapo 4 · ein Akkord pro Takt
# Anschlag (Shuffle): ↓ x ↓ ↑ x ↑ ↓ ↑  (x = Dämpfer)

{c: Intro}
[G] [D] [Em] [C]
# 2× spielen

{c: Strophe}
[G] [D] [Em] [C]
# 4× spielen
[D] [D7]

{c: Refrain}
[G] [D] [Em] [C]
# 4× spielen

{c: Strophe 2 / Refrain}
# wie oben

{c: Bridge}
[G] [D] [Em] [C]
# 4× spielen, leiser

{c: Strophe 3 / Refrain}
# wie oben

{c: Outro}
[G] [D] [Em] [C]
# wiederholen, auf [G] enden`},Sy=Object.freeze(Object.defineProperty({__proto__:null,default:ky},Symbol.toStringTag,{value:"Module"})),wy={id:"imagine",title:"Imagine",artist:"John Lennon",difficulty:"beginner",type:"chords",vocalRange:["C3","E4"],chordsOnly:!0,genre:["Pop"],album:"Imagine",year:1971,key:"C",timeSignature:"4/4",tempo:75,notes:"Ruhige Viertel ↓ ↓ ↓ ↓ oder ein Klavier-ähnliches Picking; C und Cmaj7 teilen sich je einen halben Takt. Knifflig ist der F-Griff (Fmaj7 geht auch) und das E7 im Refrain.",source:`# Anschlag: ruhige Viertel ↓ ↓ ↓ ↓

{c: Intro}
[C] [Cmaj7] [F]
[C] [Cmaj7] [F]

{c: Strophe}
[C] [Cmaj7] [F]
[C] [Cmaj7] [F]
[C] [Cmaj7] [F]
[C] [Cmaj7] [F]

{c: Pre-Chorus}
[F] [Am] [Dm] [F]
[G] [G] [G7]

{c: Refrain}
[F] [G] [C] [E7]
[F] [G] [C] [E7]
[F] [G] [C] [E7]
[F] [G] [C]

{c: Strophe 2 / Pre-Chorus / Refrain}
# wie oben

{c: Strophe 3 / Pre-Chorus / Refrain}
# wie oben, letzter Refrain endet auf [C]`},xy=Object.freeze(Object.defineProperty({__proto__:null,default:wy},Symbol.toStringTag,{value:"Module"})),Ay={id:"jingle-bells",title:"Jingle Bells",artist:"James Lord Pierpont (1857)",difficulty:"beginner",type:"chords",key:"G",timeSignature:"4/4",tempo:120,genre:["Weihnachten","Volkslied"],album:"One Horse Open Sleigh (1857)",year:1857,vocalRange:["D4","D5"],notes:"Flotter Anschlag: Ab – Ab Auf – Auf Ab Auf oder Wechselbass. Griffe G, C, Am, D7. Herausforderung: im Refrain die schnellen Wechsel G → C → G → D7 im Tempo halten.",source:`# Anschlag pro Takt: Ab – Ab Auf – Auf Ab Auf

{c: Strophe 1}
[G]Dashing through the snow
In a one-horse open [C]sleigh,
[Am]O'er the fields we [D7]go,
Laughing all the [G]way;
[G]Bells on bob-tail ring,
Making spirits [C]bright;
What [Am]fun it is to [D7]ride and sing
A sleighing song to[G]night! [D7]

{soc}
Oh, [G]jingle bells, jingle bells,
Jingle all the way!
[C]Oh, what fun it [G]is to ride
In a [A7]one-horse open [D7]sleigh, hey!
[G]Jingle bells, jingle bells,
Jingle all the way!
[C]Oh, what fun it [G]is to ride
In a [D7]one-horse open [G]sleigh!
{eoc}

{c: Strophe 2}
[G]A day or two ago
I thought I'd take a [C]ride,
And [Am]soon Miss Fanny [D7]Bright
Was seated by my [G]side;
The [G]horse was lean and lank,
Misfortune seemed his [C]lot,
He [Am]got into a [D7]drifted bank,
And we, we got up[G]sot. [D7]`},by=Object.freeze(Object.defineProperty({__proto__:null,default:Ay},Symbol.toStringTag,{value:"Module"})),Cy={id:"joy-to-the-world",title:"Joy to the World",artist:"Isaac Watts (Text, 1719) · Lowell Mason (Musik, 1839)",difficulty:"intermediate",type:"chords",key:"D",timeSignature:"2/4",tempo:100,genre:["Weihnachten","Gospel"],album:"The Psalms of David Imitated (1719)",year:1839,vocalRange:["D4","D5"],notes:"Festlicher Anschlag: kräftiger Abschlag auf jeden Schlag, in den Wiederholungen etwas leiser. Griffe D, G, A, A7, Em. Herausforderung: schnelle Akkordwechsel in der ersten Zeile (fast ein Akkord pro Silbe) und die Wiederholungszeilen am Strophenende.",source:`# Kräftiger Abschlag auf jeden Schlag

{c: Strophe 1}
[D]Joy to the [G]world! [A]the Lord is [D]come;
Let earth re[G]ceive her [A]King; [D]
Let every heart prepare Him room,
And heaven and nature sing,
And [A7]heaven and nature [D]sing,
And [G]heaven, and [D]heaven, and [A7]nature [D]sing.

{c: Strophe 2}
[D]Joy to the [G]earth! [A]the Saviour [D]reigns;
Let men their [G]songs em[A]ploy; [D]
While fields and floods, rocks, hills and plains
Repeat the sounding joy,
Re[A7]peat the sounding [D]joy,
Re[G]peat, re[D]peat the [A7]sounding [D]joy.

{c: Strophe 3}
[D]No more let [G]sins [A]and sorrows [D]grow,
Nor thorns in[G]fest the [A]ground; [D]
He comes to make His blessings flow
Far as the curse is found,
Far [A7]as the curse is [D]found,
Far [G]as, far [D]as the [A7]curse is [D]found.

{c: Strophe 4}
[D]He rules the [G]world [A]with truth and [D]grace,
And makes the [G]nations [A]prove [D]
The glories of His righteousness,
And wonders of His love,
And [A7]wonders of His [D]love,
And [G]wonders, [D]wonders [A7]of His [D]love.`},jy=Object.freeze(Object.defineProperty({__proto__:null,default:Cy},Symbol.toStringTag,{value:"Module"})),Gy={id:"kanon-in-d",title:"Kanon in D",artist:"Johann Pachelbel (um 1680)",difficulty:"intermediate",type:"chords",genre:["Klassik"],album:"Kanon und Gigue in D-Dur",year:1680,key:"D",timeSignature:"4/4",tempo:60,notes:"Instrumental: zwei Akkorde pro Takt, gezupft als Arpeggio Bass – G – H – e. Herausforderung sind Bm und F#m (Barré) sowie die Durchgangsbässe A/C#, F#m/A und D/F#.",source:`# Instrumental – zwei Akkorde pro Takt (je zwei Zählzeiten)
# Picking pro Akkord: Bass (Daumen) – G (i) – H (m) – e (a)

{c: Grundmuster}
[D] [A] [Bm] [F#m] [G] [D] [G] [A]
[D] [A] [Bm] [F#m] [G] [D] [G] [A]

{c: Variation mit Durchgangsbässen}
# Bass läuft stufenweise abwärts: D – C# – H – A – G – F# – G – A
# A/C#: A-Griff, C# mit dem Daumen oder Ringfinger auf der A-Saite (4. Bund)
# F#m/A: F#m ohne Barré, leere A-Saite als Bass · D/F#: F# auf der tiefen E-Saite (2. Bund)
[D] [A/C#] [Bm] [F#m/A] [G] [D/F#] [G] [A]
[D] [A/C#] [Bm] [F#m/A] [G] [D/F#] [G] [A]

{c: Variation mit Achtel-Picking}
# Jetzt Achtel: Bass – G – H – e – H – G – H – G pro Akkord (doppeltes Tempo im Gefühl)
[D] [A/C#] [Bm] [F#m/A] [G] [D/F#] [G] [A]
[D] [A] [Bm] [F#m] [G] [D] [G] [A]

{c: Schluss}
# Langsamer werden, letzter Akkord als langsames Arpeggio ausklingen lassen
[G] [D/F#] [Em] [A] [D]`},Dy=Object.freeze(Object.defineProperty({__proto__:null,default:Gy},Symbol.toStringTag,{value:"Module"})),Ey={id:"knockin-on-heavens-door",title:"Knockin' on Heaven's Door",artist:"Bob Dylan",difficulty:"beginner",type:"chords",vocalRange:["B2","D4"],chordsOnly:!0,genre:["Rock","Folk"],album:"Pat Garrett & Billy the Kid",year:1973,key:"G",timeSignature:"4/4",tempo:69,notes:"Nur vier Akkorde, je zwei pro Takt bzw. ein ganzer Takt pro Akkord; Anschlag ↓ ↓ ↑ ↑ ↓ ↑. Einziger Stolperstein ist der Wechsel zwischen Am7 und C – auf saubere Bässe achten.",source:`# Ein Akkord pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[G] [D] [Am7] [Am7]
[G] [D] [C] [C]

{c: Strophe}
[G] [D] [Am7] [Am7]
[G] [D] [C] [C]
# 2× spielen

{c: Refrain}
[G] [D] [Am7] [Am7]
[G] [D] [C] [C]
# 4× spielen

{c: Strophe 2 / Refrain}
# wie oben

{c: Outro}
[G] [D] [C] [C]
# ausklingen lassen auf [G]`},_y=Object.freeze(Object.defineProperty({__proto__:null,default:Ey},Symbol.toStringTag,{value:"Module"})),Ny={id:"kommt-ein-vogel",title:"Kommt ein Vogel geflogen",artist:"Volkslied (Deutschland, 19. Jh.)",difficulty:"beginner",type:"chords",genre:["Volkslied"],album:"Volksweise (Deutschland)",vocalRange:["C4","A4"],key:"C",timeSignature:"3/4",tempo:104,notes:"Walzer: Bass – Akkord – Akkord. Einsteigerfreundlich mit C, C7, F und G7.",source:`{c: Strophe 1}
[C]Kommt ein Vogel ge[G7]flogen,
setzt sich nieder auf mein' [C]Fuß,
hat ein [C7]Zettel im [F]Schnabel,
von der [C]Mutter [G7]einen [C]Gruß.

{c: Strophe 2}
[C]Lieber Vogel, flieg [G7]weiter,
nimm ein' Gruß mit und ein' [C]Kuss,
denn ich [C7]kann dich nicht be[F]gleiten,
weil ich [C]hier [G7]bleiben [C]muss.`},Ty=Object.freeze(Object.defineProperty({__proto__:null,default:Ny},Symbol.toStringTag,{value:"Module"})),Fy={id:"la-folia",title:"La Folía – Thema & Variationen",artist:"Traditionell (Iberien, 17. Jh.)",difficulty:"advanced",type:"tab",genre:["Klassik"],album:"Folía (Bassmodell, 17. Jh.)",year:1670,key:"Dm",timeSignature:"3/4",tempo:72,tuning:"E A D G H E (Standard)",notes:"Eigenes Arrangement über das berühmte Folía-Bassmodell. Thema im Sarabanden-Rhythmus, dann Variationen in Achteln und Triolen. Den Übergang zwischen den Variationen ohne Pause spielen.",source:`
[Thema – Sarabanden-Rhythmus, Betonung auf Zählzeit 2]

   Dm            A             Dm            C
e|-1---1-----0-|-0---------0-|-1---1-----3-|-3---0-----3-|
B|-3-----------|-----2-------|-3-----------|-1-----------|
G|-2-----------|-2-----------|-2-----------|-0-----------|
D|-0-----------|-2-----------|-0-----------|-2-----------|
A|-------------|-0-----------|-------------|-3-----------|
E|-------------|-------------|-------------|-------------|

   F             C             Dm            A
e|-1---3-----5-|-3---1-----0-|-1---0-----1-|-0-----------|
B|-1-----------|-1-----------|-3-----------|-------------|
G|-2-----------|-0-----------|-2-----------|-2-----------|
D|-3-----------|-2-----------|-0-----------|-2-----------|
A|-------------|-3-----------|-------------|-0-----------|
E|-1-----------|-------------|-------------|-------------|

   Dm            A             Dm            C
e|-1---1-----0-|-0---------0-|-1---1-----3-|-3---0-----3-|
B|-3-----------|-----2-------|-3-----------|-1-----------|
G|-2-----------|-2-----------|-2-----------|-0-----------|
D|-0-----------|-2-----------|-0-----------|-2-----------|
A|-------------|-0-----------|-------------|-3-----------|
E|-------------|-------------|-------------|-------------|

   F             C             Dm A          Dm
e|-1---3-----5-|-3---1-----0-|-1---0-------|-1-----------|
B|-1-----------|-1-----------|-3-------2---|-3-----------|
G|-2-----------|-0-----------|-2-------2---|-2-----------|
D|-3-----------|-2-----------|-0-------2---|-0-----------|
A|-------------|-3-----------|---------0---|-------------|
E|-1-----------|-------------|-------------|-------------|

[Variation 1 – Achtel-Arpeggien]

   Dm            A             Dm            C
e|-------1-----|-------0-----|-------1-----|-------0-----|
B|-----3---3---|-----2---2---|-----3---3---|-----1---1---|
G|---2-------2-|---2-------2-|---2-------2-|---0-------0-|
D|-0-----------|-------------|-0-----------|-------------|
A|-------------|-0-----------|-------------|-3-----------|
E|-------------|-------------|-------------|-------------|

   F             C             Dm            A
e|-------1-----|-------0-----|-------1-----|-------0-----|
B|-----1---1---|-----1---1---|-----3---3---|-----2---2---|
G|---2-------2-|---0-------0-|---2-------2-|---2-------2-|
D|-3-----------|-------------|-0-----------|-------------|
A|-------------|-3-----------|-------------|-0-----------|
E|-------------|-------------|-------------|-------------|

   Dm            A             Dm            C
e|-------1-----|-------0-----|-------1-----|-------0-----|
B|-----3---3---|-----2---2---|-----3---3---|-----1---1---|
G|---2-------2-|---2-------2-|---2-------2-|---0-------0-|
D|-0-----------|-------------|-0-----------|-------------|
A|-------------|-0-----------|-------------|-3-----------|
E|-------------|-------------|-------------|-------------|

   F             C             Dm            A
e|-------1-----|-------0-----|-------1-----|-------0-----|
B|-----1---1---|-----1---1---|-----3---3---|-----2---2---|
G|---2-------2-|---0-------0-|---2-------2-|---2-------2-|
D|-3-----------|-------------|-0-----------|-------------|
A|-------------|-3-----------|-------------|-0-----------|
E|-------------|-------------|-------------|-------------|

[Variation 2 – Triolen]

   Dm                  A                   Dm                  C
e|-------1-----1-----|-------0-----0-----|-------1-----1-----|-------0-----0-----|
B|-----3---3-----3---|-----2---2-----2---|-----3---3-----3---|-----1---1-----1---|
G|---2-------2-----2-|---2-------2-----2-|---2-------2-----2-|---0-------0-----0-|
D|-0-----------------|-------------------|-0-----------------|-------------------|
A|-------------------|-0-----------------|-------------------|-3-----------------|
E|-------------------|-------------------|-------------------|-------------------|

   F                   C                   Dm                  A
e|-------1-----1-----|-------0-----0-----|-------1-----1-----|-------0-----0-----|
B|-----1---1-----1---|-----1---1-----1---|-----3---3-----3---|-----2---2-----2---|
G|---2-------2-----2-|---0-------0-----0-|---2-------2-----2-|---2-------2-----2-|
D|-3-----------------|-------------------|-0-----------------|-------------------|
A|-------------------|-3-----------------|-------------------|-0-----------------|
E|-------------------|-------------------|-------------------|-------------------|

   Dm                  A                   Dm                  C
e|-------1-----1-----|-------0-----0-----|-------1-----1-----|-------0-----0-----|
B|-----3---3-----3---|-----2---2-----2---|-----3---3-----3---|-----1---1-----1---|
G|---2-------2-----2-|---2-------2-----2-|---2-------2-----2-|---0-------0-----0-|
D|-0-----------------|-------------------|-0-----------------|-------------------|
A|-------------------|-0-----------------|-------------------|-3-----------------|
E|-------------------|-------------------|-------------------|-------------------|

   F                   C                   Dm                  Dm
e|-------1-----1-----|-------0-----0-----|-------1-----1-----|-1-----|
B|-----1---1-----1---|-----1---1-----1---|-----3---3-----3---|-3-----|
G|---2-------2-----2-|---0-------0-----0-|---2-------2-----2-|-2-----|
D|-3-----------------|-------------------|-0-----------------|-0-----|
A|-------------------|-3-----------------|-------------------|-0-----|
E|-------------------|-------------------|-------------------|-------|
`},zy=Object.freeze(Object.defineProperty({__proto__:null,default:Fy},Symbol.toStringTag,{value:"Module"})),By={id:"leave-her-johnny",title:"Leave Her, Johnny",artist:"Traditionell (Seemannslied, 19. Jh.)",difficulty:"beginner",type:"chords",key:"G",timeSignature:"4/4",tempo:80,genre:["Folk"],album:"Volksweise",year:1880,vocalRange:["D4","D5"],notes:"Schwerer, schleppender Shanty-Anschlag: Ab auf 1 und 3, leiser Auf dazwischen. Griffe G, C, D, Em. Herausforderung: Ruf und Antwort – Vorsänger singt die Zeilen, alle singen leave her mit.",source:`# Ruf (Vorsänger) und Antwort (alle)

{c: Strophe 1}
Oh, the [G]times are hard and the [C]wages [G]low,
[Em]Leave her, [D]Johnny, [G]leave her;
I'll [G]pack my bag and [C]go be[G]low,
It's [Em]time for [D]us to [G]leave her.

{soc}
[G]Leave her, Johnny, [C]leave [G]her!
Oh, [Em]leave her, [D]Johnny, [G]leave her!
For the [G]voyage is done and the [C]winds don't [G]blow,
And it's [Em]time for [D]us to [G]leave her.
{eoc}

{c: Strophe 2}
Oh, I [G]thought I heard the [C]Old Man [G]say,
[Em]Leave her, [D]Johnny, [G]leave her;
To[G]morrow ye will [C]get your [G]pay,
And it's [Em]time for [D]us to [G]leave her.

{c: Strophe 3}
Oh, the [G]rats have gone and [C]we the [G]crew,
[Em]Leave her, [D]Johnny, [G]leave her;
It's [G]time, by God, that [C]we went [G]too,
It's [Em]time for [D]us to [G]leave her.`},My=Object.freeze(Object.defineProperty({__proto__:null,default:By},Symbol.toStringTag,{value:"Module"})),Oy={id:"leaving-on-a-jet-plane",title:"Leaving on a Jet Plane",artist:"Peter, Paul and Mary (Text/Musik: John Denver)",difficulty:"beginner",type:"chords",vocalRange:["B3","D5"],chordsOnly:!0,genre:["Folk","Pop"],album:"Album 1700",year:1967,key:"G",timeSignature:"4/4",tempo:76,notes:"Nur drei Akkorde – G, C und D – mit ruhigem Folk-Anschlag ↓ ↓ ↑ ↑ ↓ ↑ oder Wechselbass-Picking. Ideal zum Üben des G–C-Wechsels; Ring- und kleiner Finger können bei beiden Griffen auf der H-Saite (3. Bund) liegen bleiben.",source:`# Ein Akkord pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[G] [C] [G] [C]

{c: Strophe}
[G] [C] [G] [C]
[G] [C] [D] [D]
[G] [C] [G] [C]
[G] [C] [D] [D]

{c: Refrain}
[G] [C] [G] [C]
[G] [C] [D] [D]
[G] [C] [G] [C]
[G] [C] [D] [D]

{c: Strophe 2 / Refrain}
# wie oben

{c: Strophe 3 / Refrain}
# wie oben, letzten Refrain 2× spielen

{c: Outro}
[G] [C] [D] [G]`},Py=Object.freeze(Object.defineProperty({__proto__:null,default:Oy},Symbol.toStringTag,{value:"Module"})),Ry={id:"let-it-be",title:"Let It Be",artist:"The Beatles (Text/Musik: Lennon/McCartney)",difficulty:"beginner",type:"chords",vocalRange:["G3","G4"],chordsOnly:!0,genre:["Pop","Rock"],album:"Let It Be",year:1970,key:"C",timeSignature:"4/4",tempo:72,notes:"Ruhiger Viertel-Anschlag ↓ ↓ ↓ ↓ oder ↓ ↓ ↑ ↑ ↓ ↑, zwei Akkorde pro Takt. Knifflig ist nur der schnelle Wechsel von F nach C – wer den F-Barré noch nicht kann, nimmt Fmaj7.",source:`# Zwei Akkorde pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[C] [G] [Am] [F]
[C] [G] [F] [C]

{c: Strophe}
[C] [G] [Am] [F]
[C] [G] [F] [C]
[C] [G] [Am] [F]
[C] [G] [F] [C]

{c: Refrain}
[Am] [G] [F] [C]
[C] [G] [F] [C]

{c: Zwischenspiel}
[F] [C] [G] [F] [C]

{c: Solo}
[C] [G] [Am] [F]
[C] [G] [F] [C]
# 2× spielen

{c: Strophe / Refrain}
# wie oben, Refrain am Ende 2× spielen

{c: Outro}
[F] [C] [G] [F] [C]`},Ly=Object.freeze(Object.defineProperty({__proto__:null,default:Ry},Symbol.toStringTag,{value:"Module"})),Iy={id:"loch-lomond",title:"Loch Lomond",artist:"Traditionell (Schottland)",difficulty:"beginner",type:"chords",key:"G",timeSignature:"4/4",tempo:84,genre:["Folk"],album:"Vocal Melodies of Scotland (1841)",year:1841,vocalRange:["D4","E5"],notes:"Sanfter Anschlag: Ab – Ab Auf – Auf Ab Auf, oder Bass-Zupfen. Griffe G, C, D, D7, Em. Herausforderung: der Refrain steigt hoch – auf Atmung achten und die Viertel-Auftakte sauber setzen.",source:`# Anschlag pro Takt: Ab – Ab Auf – Auf Ab Auf

{c: Strophe 1}
By yon [G]bonnie banks and by [Em]yon bonnie [C]braes,
Where the [G]sun shines bright on Loch [D]Lomond, [D7]
Where [G]me and my true love were [Em]ever wont to [C]gae
On the [G]bonnie, bonnie [D7]banks o' Loch [G]Lomond.

{soc}
O ye'll [G]tak' the high road, and [Em]I'll tak' the low [C]road,
And [G]I'll be in Scotland a[D]fore ye, [D7]
But [G]me and my true love will [Em]never meet a[C]gain
On the [G]bonnie, bonnie [D7]banks o' Loch [G]Lomond.
{eoc}

{c: Strophe 2}
'Twas [G]there that we parted in [Em]yon shady [C]glen,
On the [G]steep, steep side o' Ben [D]Lomon', [D7]
Where in [G]purple hue the Hieland [Em]hills we [C]view,
And the [G]moon coming [D7]out in the [G]gloaming.

{c: Strophe 3}
The wee [G]birdies sing and the [Em]wild flowers [C]spring,
And in [G]sunshine the waters are [D]sleeping, [D7]
But the [G]broken heart it kens nae [Em]second spring a[C]gain,
Though the [G]waefu' may [D7]cease frae their [G]greeting.`},$y=Object.freeze(Object.defineProperty({__proto__:null,default:Iy},Symbol.toStringTag,{value:"Module"})),Hy={id:"malaguena-etuede",title:"Malagueña-Etüde",artist:"FreeStrummer-Studie (im traditionellen Flamenco-Stil)",difficulty:"advanced",type:"tab",genre:["Klassik"],album:"FreeStrummer-Studien",key:"E (phrygisch)",timeSignature:"3/4",tempo:132,tuning:"E A D G H E (Standard)",notes:"Eigene Komposition über die typische Kadenz Am – G – F – E. Teil A: Daumenmelodie, dazwischen i und m auf der leeren e-Saite. Teil B: Rasgueado (Fächerschlag) und Picado-Läufe mit Wechselschlag i–m. Zweimal spielen, beim zweiten Mal schneller.",source:`
[Teil A – Daumenmelodie, i/m auf leerer e-Saite]

   E                   E                   Am                  E
e|---0-0---0-0---0-0-|---0-0---0-0---0-0-|---0-0---0-0---0-0-|---0-0---0-0---0-0-|
B|-------------------|-------------------|-------------------|-------------------|
G|-------------------|-------------------|-------------------|-------------------|
D|-------------------|-------------------|-------------------|-------------------|
A|-------------------|-------------------|-0-----------------|-------------------|
E|-0-----1-----0-----|-3-----1-----0-----|-------3-----1-----|-0-----------------|

   Am                  F                   E                   E
e|---0-0---0-0---0-0-|---0-0---0-0---0-0-|---0-0---0-0---0-0-|-0-----|
B|-------------------|-------------------|-------------------|-0-----|
G|-------------------|-------------------|-------------------|-1-----|
D|-------------------|-------------------|-------------------|-2-----|
A|-3-----2-----0-----|-------------------|-2-----------------|-2-----|
E|-------------------|-3-----1-----0-----|-------3-----1-----|-0-----|

[Teil B – Rasgueado und Picado]

   Am      G       F       E
e|-0-0-0-|-3-3-3-|-1-1-1-|-0-0-0-|
B|-1-1-1-|-0-0-0-|-1-1-1-|-0-0-0-|
G|-2-2-2-|-0-0-0-|-2-2-2-|-1-1-1-|
D|-2-2-2-|-0-0-0-|-3-3-3-|-2-2-2-|
A|-0-0-0-|-2-2-2-|-3-3-3-|-2-2-2-|
E|-------|-3-3-3-|-1-1-1-|-0-0-0-|

                                             E
e|-8-7-5-4-1-0-|-------------|-------------|-0-----|
B|-------------|-3-1-0-------|---------0-1-|-0-----|
G|-------------|-------2-1---|-----1-2-----|-1-----|
D|-------------|-----------3-|-2-3---------|-2-----|
A|-------------|-------------|-------------|-2-----|
E|-------------|-------------|-------------|-0-----|
`},Wy=Object.freeze(Object.defineProperty({__proto__:null,default:Hy},Symbol.toStringTag,{value:"Module"})),Vy={id:"menuett-in-g",title:"Menuett in G",artist:"Christian Petzold (BWV Anh. 114, um 1725)",difficulty:"intermediate",type:"tab",genre:["Klassik"],album:"Notenbüchlein für Anna Magdalena Bach (1725)",year:1725,key:"G",timeSignature:"3/4",tempo:100,tuning:"E A D G H E (Standard)",notes:"Eigenes Arrangement eine Oktave tiefer als im Notenbüchlein für Anna Magdalena Bach, mit Bass auf Zählzeit 1. Achtel gleichmäßig und leicht.",source:`
[Teil A]

   G             G             C             G
e|-------------|-------------|-0-------0-2-|-3-----------|
B|-3-------0-1-|-3-----------|-----1-3-----|-------------|
G|-----0-2-----|-----0---0---|-------------|-----0---0---|
D|-------------|-------------|-------------|-------------|
A|-------------|-2-----------|-3-----------|-2-----------|
E|-3-----------|-------------|-------------|-------------|

   Am            G             D             D
e|-------------|-------------|-------------|-------------|
B|-1---3-1-0---|-0---1-0-----|---------0---|-------------|
G|-----------2-|---------2-0-|-----0-2---0-|-2-----------|
D|-------------|-------------|-4-----------|-0-----------|
A|-0-----------|-------------|-5-----------|-------------|
E|-------------|-3-----------|-------------|-------------|

   G             G             C             G
e|-------------|-------------|-0-------0-2-|-3-----------|
B|-3-------0-1-|-3-----------|-----1-3-----|-------------|
G|-----0-2-----|-----0---0---|-------------|-----0---0---|
D|-------------|-------------|-------------|-------------|
A|-------------|-2-----------|-3-----------|-2-----------|
E|-3-----------|-------------|-------------|-------------|

   Am            G             D             G
e|-------------|-------------|-------------|-------------|
B|-1---3-1-0---|-0---1-0-----|-----0-------|-------------|
G|-----------2-|---------2-0-|-2-----2-0---|-0-----------|
D|-------------|-------------|-0---------4-|-------------|
A|-0-----------|-------------|-------------|-------------|
E|-------------|-3-----------|-------------|-3-----------|
`},Uy=Object.freeze(Object.defineProperty({__proto__:null,default:Vy},Symbol.toStringTag,{value:"Module"})),Qy={id:"michael-row-the-boat-ashore",title:"Michael, Row the Boat Ashore",artist:"Spiritual (USA, Sea Islands, 19. Jh.)",difficulty:"beginner",type:"chords",key:"D",timeSignature:"4/4",tempo:84,genre:["Gospel","Folk"],album:"Slave Songs of the United States (1867)",year:1867,vocalRange:["D4","B4"],notes:"Ruhiger Wechselschlag: Ab – Ab Auf – Auf Ab Auf. Nur D, G und A – ideal für erste Akkordwechsel. Herausforderung: den Wechsel zu G mitten in der Zeile pünktlich auf der betonten Silbe treffen.",source:`# Anschlag pro Takt: Ab – Ab Auf – Auf Ab Auf

{soc}
[D]Michael, row the boat a[G]shore, Halle[D]lujah!
[D]Michael, row the [A]boat a[D]shore, [A]Halle[D]lujah!
{eoc}

{c: Strophe 1}
[D]Michael's boat is a gospel [G]boat, Halle[D]lujah!
[D]Michael's boat is a [A]gospel [D]boat, [A]Halle[D]lujah!

{c: Strophe 2}
[D]Jordan's river is chilly and [G]cold, Halle[D]lujah!
[D]Chills the body but [A]not the [D]soul, [A]Halle[D]lujah!

{c: Strophe 3}
[D]Jordan's river is deep and [G]wide, Halle[D]lujah!
[D]Milk and honey on the [A]other [D]side, [A]Halle[D]lujah!`},Ky=Object.freeze(Object.defineProperty({__proto__:null,default:Qy},Symbol.toStringTag,{value:"Module"})),Zy={id:"molly-malone",title:"Molly Malone (Cockles and Mussels)",artist:"Traditionell (Irland) · James Yorkston (1883)",difficulty:"beginner",type:"chords",key:"G",timeSignature:"3/4",tempo:108,genre:["Folk"],album:"Volksweise",year:1883,vocalRange:["D4","E5"],notes:"Walzer-Anschlag: Bass – Ab – Ab. Griffe G, Em, Am, D7. Herausforderung: der Wechsel Am → D7 auf alive, alive, oh im richtigen Dreiertakt – nicht hetzen.",source:`# Walzer: Bass – Ab – Ab

{c: Strophe 1}
In [G]Dublin's fair [Em]city, where [Am]girls are so [D7]pretty,
I [G]first set my [Em]eyes on sweet [A7]Molly Ma[D7]lone,
As she [G]wheeled her wheel[Em]barrow through [Am]streets broad and [D7]narrow,
Crying, [G]"Cockles and [Em]mussels, a[D7]live, alive, [G]oh!"

{soc}
A[G]live, alive, [Em]oh, a[Am]live, alive, [D7]oh,
Crying, [G]"Cockles and [Em]mussels, a[D7]live, alive, [G]oh!"
{eoc}

{c: Strophe 2}
She [G]was a fish[Em]monger, but [Am]sure 'twas no [D7]wonder,
For [G]so were her [Em]father and [A7]mother be[D7]fore,
And they [G]each wheeled their [Em]barrow through [Am]streets broad and [D7]narrow,
Crying, [G]"Cockles and [Em]mussels, a[D7]live, alive, [G]oh!"

{c: Strophe 3}
She [G]died of a [Em]fever, and [Am]no one could [D7]save her,
And [G]that was the [Em]end of sweet [A7]Molly Ma[D7]lone.
Now her [G]ghost wheels her [Em]barrow through [Am]streets broad and [D7]narrow,
Crying, [G]"Cockles and [Em]mussels, a[D7]live, alive, [G]oh!"`},Jy=Object.freeze(Object.defineProperty({__proto__:null,default:Zy},Symbol.toStringTag,{value:"Module"})),Yy={id:"muss-i-denn",title:"Muss i denn zum Städtele hinaus",artist:"Heinrich Wagner (Text, 1824) · Friedrich Silcher (1827) · Volkslied",difficulty:"intermediate",type:"chords",key:"G",timeSignature:"2/4",tempo:88,genre:["Volkslied"],album:"Volksweise",year:1827,vocalRange:["D4","E5"],notes:"Marschartiger Wechselbass: Bass – Akkord – Quinte – Akkord. Griffe G, D7, C, Am. Herausforderung: der schwäbische Text mit den vielen Wiederholungen und der Mittelteil, der nach C ausweicht.",source:`# Wechselbass: Grundton – Akkord – Quinte – Akkord

{c: Strophe 1}
Muss i [G]denn, muss i denn
Zum [D7]Städtele hinaus, Städtele [G]hinaus,
Und du, mein Schatz, bleibst [D7]hier?
Wenn i [D7]komm, wenn i komm,
Wenn i [G]wiedrum komm, wiedrum [C]komm,
Kehr i [G]ei, mein Schatz, [D7]bei [G]dir.
Kann i [C]glei net allweil [G]bei dir sei,
Han i [D7]doch mei Freud an [G]dir;
Wenn i [D7]komm, wenn i komm,
Wenn i [G]wiedrum komm, wiedrum [C]komm,
Kehr i [G]ei, mein Schatz, [D7]bei [G]dir.

{c: Strophe 2}
Übers [G]Jahr, übers Jahr,
Wenn me [D7]Träubele schneid't, Träubele [G]schneid't,
Stell i hier mi wiedrum [D7]ei;
Bin i [D7]dann, bin i dann
Dein [G]Schätzele noch, Schätzele [C]noch,
So [G]soll die Hochzeit [D7]sei. [G]
Übers [C]Jahr, do ist mei [G]Zeit vorbei,
Do [D7]g'hör i mein und [G]dein;
Bin i [D7]dann, bin i dann
Dein [G]Schätzele noch, Schätzele [C]noch,
So [G]soll die Hochzeit [D7]sei. [G]`},Xy=Object.freeze(Object.defineProperty({__proto__:null,default:Yy},Symbol.toStringTag,{value:"Module"})),qy={id:"no-woman-no-cry",title:"No Woman, No Cry",artist:"Bob Marley & The Wailers",difficulty:"beginner",type:"chords",vocalRange:["E3","E4"],chordsOnly:!0,genre:["Pop"],album:"Live!",year:1975,key:"C",timeSignature:"4/4",tempo:78,notes:"Fast der ganze Song ist die Folge C – G – Am – F, je zwei Schläge pro Akkord. Reggae-Anschlag: nur kurze Offbeat-Upstrokes (x ↑ x ↑), danach sofort abdämpfen – das ist die eigentliche Übung.",source:`# Zwei Akkorde pro Takt
# Anschlag (Reggae-Offbeat): x ↑ x ↑  – Akkord kurz anreißen und abdämpfen

{c: Intro}
[C] [G] [Am] [F]
[C] [F] [C] [G]

{c: Refrain}
[C] [G] [Am] [F]
[C] [F] [C] [G]
# 2× spielen

{c: Strophe}
[C] [G] [Am] [F]
[C] [G] [Am] [F]
[C] [G] [Am] [F]
[C] [F] [C] [G]

{c: Mitsingteil}
[C] [G] [Am] [F]
# 4× spielen

{c: Refrain / Strophe 2}
# wie oben

{c: Outro}
[C] [G] [Am] [F]
[C] [F] [C] [G]
# Refrain 2×, auf [C] enden`},e2=Object.freeze(Object.defineProperty({__proto__:null,default:qy},Symbol.toStringTag,{value:"Module"})),t2={id:"nobody-knows-the-trouble",title:"Nobody Knows the Trouble I've Seen",artist:"Spiritual (USA, 19. Jh.)",difficulty:"intermediate",type:"chords",key:"G",timeSignature:"4/4",tempo:72,genre:["Gospel","Soul & Blues"],album:"Slave Songs of the United States (1867)",year:1867,vocalRange:["D4","D5"],notes:"Langsam und getragen: Daumen schlägt den Bass auf 1 und 3, Finger zupfen die Akkorde auf 2 und 4. Griffe G, G7, C, Cm, Em, Am, D7. Herausforderung: der chromatische Weg C → Cm → G und das ausdrucksvolle, leicht verzögerte Timing.",source:`# Bass auf 1 und 3, Akkord auf 2 und 4

{soc}
[G]Nobody knows the [C]trouble I've [G]seen,
[Em]Nobody knows but [A7]Je[D7]sus;
[G]Nobody knows the [C]trouble I've [G]seen, [Em]
[Am]Glory, [D7]halle[G]lujah! [G7]
{eoc}

{c: Strophe 1}
[C]Sometimes I'm up, [Cm]sometimes I'm [G]down,
Oh, [Em]yes, [Am]Lord; [D7]
[G]Sometimes I'm almost [Em]to the [Am]ground,
Oh, [D7]yes, [G]Lord. [G7]

{c: Strophe 2}
[C]Although you see me [Cm]going 'long [G]so,
Oh, [Em]yes, [Am]Lord; [D7]
[G]I have my trials [Em]here be[Am]low,
Oh, [D7]yes, [G]Lord. [G7]`},n2=Object.freeze(Object.defineProperty({__proto__:null,default:t2},Symbol.toStringTag,{value:"Module"})),r2={id:"o-tannenbaum",title:"O Tannenbaum",artist:"Ernst Anschütz (Text, 1824) · Volksweise",difficulty:"beginner",type:"chords",key:"G",timeSignature:"3/4",tempo:92,genre:["Weihnachten","Volkslied"],album:"Volksweise",year:1824,vocalRange:["D4","E5"],notes:"Ruhiger Walzer: Bass – Ab – Ab oder Zupfen Bass – G – H – e. Griffe G, C, D, D7, Am. Herausforderung: die Mittelzeilen gehen nach C und Am – den Bass dort bewusst anschlagen.",source:`# Walzer: Bass – Ab – Ab

{c: Strophe 1}
O [G]Tannenbaum, o [D7]Tannen[G]baum,
Wie [G]treu sind [Am]deine [D7]Blät[G]ter!
Du [G]grünst nicht nur zur [C]Sommer[Am]zeit,
Nein, [D]auch im Winter, [D7]wenn es [G]schneit.
O [G]Tannenbaum, o [D7]Tannen[G]baum,
Wie [G]treu sind [Am]deine [D7]Blät[G]ter!

{c: Strophe 2}
O [G]Tannenbaum, o [D7]Tannen[G]baum,
Du [G]kannst mir [Am]sehr ge[D7]fal[G]len!
Wie [G]oft hat nicht zur [C]Weihnachts[Am]zeit
Ein [D]Baum von dir mich [D7]hoch er[G]freut!
O [G]Tannenbaum, o [D7]Tannen[G]baum,
Du [G]kannst mir [Am]sehr ge[D7]fal[G]len!

{c: Strophe 3}
O [G]Tannenbaum, o [D7]Tannen[G]baum,
Dein [G]Kleid will [Am]mich was [D7]leh[G]ren:
Die [G]Hoffnung und Be[C]ständig[Am]keit
Gibt [D]Trost und Kraft zu [D7]jeder [G]Zeit.
O [G]Tannenbaum, o [D7]Tannen[G]baum,
Dein [G]Kleid will [Am]mich was [D7]leh[G]ren!`},i2=Object.freeze(Object.defineProperty({__proto__:null,default:r2},Symbol.toStringTag,{value:"Module"})),s2={id:"ode-an-die-freude-mit-bass",title:"Ode an die Freude",artist:"Ludwig van Beethoven (1824)",difficulty:"intermediate",type:"tab",genre:["Klassik"],album:"9. Sinfonie, 4. Satz (1824)",year:1824,group:"ode-an-die-freude",version:"Melodie mit Wechselbass",key:"C",timeSignature:"4/4",tempo:96,tuning:"E A D G H E (Standard)",notes:"Eigenes Arrangement: Melodie wie in der Einsteiger-Version, dazu Wechselbass mit dem Daumen auf Zählzeit 1 und 3.",source:`
[Teil A – Bass auf Zählzeit 1 und 3]

   C         G         C         G
e|-0-0-1-3-|-3-1-0---|-------0-|-0-------|
B|---------|-------3-|-1-1-3---|---3-3---|
G|---------|---------|---------|---------|
D|-----2---|-----0---|-----2---|-----0---|
A|-3-------|---------|-3-------|---------|
E|---------|-3-------|---------|-3-------|

   C         G         C         G C
e|-0-0-1-3-|-3-1-0---|-------0-|---------|
B|---------|-------3-|-1-1-3---|-3-1-1---|
G|---------|---------|---------|---------|
D|-----2---|-----0---|-----2---|---------|
A|-3-------|---------|-3-------|-----3---|
E|---------|-3-------|---------|-3-------|

[Teil B]

   G         G C         G C         C G
e|-----0---|---0-1-0---|---0-1-0---|---------|
B|-3-3---1-|-3-------1-|-3-------3-|-1-3-----|
G|---------|-----------|-----------|-----0---|
D|-----0---|-----------|-----------|---------|
A|---------|-------3---|-------3---|-3-------|
E|-3-------|-3---------|-3---------|-----3---|

   C         G         C         G C
e|-0-0-1-3-|-3-1-0---|-------0-|---------|
B|---------|-------3-|-1-1-3---|-3-1-1---|
G|---------|---------|---------|---------|
D|-----2---|-----0---|-----2---|---------|
A|-3-------|---------|-3-------|-----3---|
E|---------|-3-------|---------|-3-------|

   C
e|-0-------|
B|-1-------|
G|-0-------|
D|-2-------|
A|-3-------|
E|---------|
`},l2=Object.freeze(Object.defineProperty({__proto__:null,default:s2},Symbol.toStringTag,{value:"Module"})),o2={id:"ode-an-die-freude",title:"Ode an die Freude",artist:"Ludwig van Beethoven (1824)",difficulty:"beginner",type:"tab",genre:["Klassik"],album:"9. Sinfonie, 4. Satz (1824)",year:1824,key:"C",timeSignature:"4/4",tempo:92,group:"ode-an-die-freude",version:"Melodie",tuning:"E A D G H E (Standard)",notes:"Reine Melodie in der ersten Lage – ideal für die ersten Töne. Jede Spalte ist eine Viertelnote; eng stehende Zahlen in Teil B sind Achtel. Die Akkorde darüber kann eine zweite Gitarre begleiten.",source:`
[Teil A]

   C         G         C         G
e|-0-0-1-3-|-3-1-0---|-------0-|-0-------|
B|---------|-------3-|-1-1-3---|---3-3---|
G|---------|---------|---------|---------|
D|---------|---------|---------|---------|
A|---------|---------|---------|---------|
E|---------|---------|---------|---------|

   C         G         C         G C
e|-0-0-1-3-|-3-1-0---|-------0-|---------|
B|---------|-------3-|-1-1-3---|-3-1-1---|
G|---------|---------|---------|---------|
D|---------|---------|---------|---------|
A|---------|---------|---------|---------|
E|---------|---------|---------|---------|

[Teil B]

   G         G C         G C         C G
e|-----0---|---0-1-0---|---0-1-0---|---------|
B|-3-3---1-|-3-------1-|-3-------3-|-1-3-----|
G|---------|-----------|-----------|-----0---|
D|---------|-----------|-----------|---------|
A|---------|-----------|-----------|---------|
E|---------|-----------|-----------|---------|

   C         G         C         G C
e|-0-0-1-3-|-3-1-0---|-------0-|---------|
B|---------|-------3-|-1-1-3---|-3-1-1---|
G|---------|---------|---------|---------|
D|---------|---------|---------|---------|
A|---------|---------|---------|---------|
E|---------|---------|---------|---------|
`},a2=Object.freeze(Object.defineProperty({__proto__:null,default:o2},Symbol.toStringTag,{value:"Module"})),u2={id:"oh-susanna",title:"Oh! Susanna",artist:"Stephen Foster (1848)",difficulty:"beginner",type:"chords",genre:["Folk","Country"],album:"Notenausgabe Stephen Foster (1848)",year:1848,vocalRange:["C4","A4"],key:"C",timeSignature:"2/4",tempo:120,notes:"Fröhlicher Wechselschlag: Bass – Schlag – Bass – Schlag. Nur C, F und G7.",source:`{c: Strophe 1}
I [C]come from Alabama with my [G7]banjo on my knee,
I'm [C]going to Louisiana, my [G7]true love for to [C]see.
It rained all night the day I left, the [G7]weather it was dry,
The [C]sun so hot I froze to death; Su[G7]sanna, don't you [C]cry.

{soc}
[F]Oh, Su[F]sanna, [C]oh, don't you cry for [G7]me,
For I [C]come from Alabama with my [G7]banjo on my [C]knee.
{eoc}

{c: Strophe 2}
I [C]had a dream the other night when [G7]everything was still;
I [C]thought I saw Susanna a-[G7]coming down the [C]hill.
The buckwheat cake was in her mouth, the [G7]tear was in her eye;
Says [C]I, I'm coming from the south, Su[G7]sanna, don't you [C]cry.

{soc}
[F]Oh, Su[F]sanna, [C]oh, don't you cry for [G7]me,
For I [C]come from Alabama with my [G7]banjo on my [C]knee.
{eoc}`},c2=Object.freeze(Object.defineProperty({__proto__:null,default:u2},Symbol.toStringTag,{value:"Module"})),d2={id:"red-river-valley",title:"Red River Valley",artist:"Traditionell (Kanada/USA)",difficulty:"beginner",type:"chords",genre:["Folk","Country"],album:"Volksweise (Kanada/USA)",vocalRange:["D4","D5"],key:"G",timeSignature:"4/4",tempo:96,notes:"Country-Anschlag: Bass – Ab – Wechselbass – Ab Auf. G, C und D7 – auf den sauberen Wechsel C → D7 achten.",source:`# Anschlag pro Takt: Bass – Ab – Wechselbass – Ab Auf

{c: Strophe 1}
From this [G]valley they say you are going,
We will [G]miss your bright eyes and sweet [D7]smile,
For they [G]say you are taking the [C]sunshine
That has [D7]brightened our pathway a [G]while.

{soc}
Come and [G]sit by my side if you love me,
Do not [G]hasten to bid me a[D7]dieu,
But re[G]member the Red River [C]Valley,
And the [D7]one who has loved you so [G]true.
{eoc}

{c: Strophe 2}
Won't you [G]think of the valley you're leaving?
Oh how [G]lonely, how sad it will [D7]be.
Oh, think [G]of the fond heart you're [C]breaking,
And the [D7]grief you are causing to [G]me.

{soc}
Come and [G]sit by my side if you love me,
Do not [G]hasten to bid me a[D7]dieu,
But re[G]member the Red River [C]Valley,
And the [D7]one who has loved you so [G]true.
{eoc}`},h2=Object.freeze(Object.defineProperty({__proto__:null,default:d2},Symbol.toStringTag,{value:"Module"})),m2={id:"romanze-einfach",title:"Romanze (Spanische Romanze)",artist:"Anonym (19. Jh.)",difficulty:"beginner",type:"tab",genre:["Klassik"],album:"Romance Anónimo (19. Jh.)",group:"romanze",version:"Nur Melodie",key:"Em",timeSignature:"3/4",tempo:80,tuning:"E A D G H E (Standard)",notes:"Vereinfachte Version: nur die Melodie auf der e-Saite, dazu der leere Bass auf Zählzeit 1. Gute Übung für Lagenwechsel.",source:`
[Melodie auf der e-Saite, Bass nur auf Zählzeit 1]

   Em      Em      Em      Em
e|-7-7-7-|-7-5-3-|-3-2-0-|-0-3-7-|
B|-------|-------|-------|-------|
G|-------|-------|-------|-------|
D|-------|-------|-------|-------|
A|-------|-------|-------|-------|
E|-0-----|-0-----|-0-----|-0-----|

   Em         Em        Am      Am
e|-12-12-12-|-12-10-8-|-8-7-5-|-5-7-8-|
B|----------|---------|-------|-------|
G|----------|---------|-------|-------|
D|----------|---------|-------|-------|
A|----------|---------|-0-----|-0-----|
E|-0--------|-0-------|-------|-------|

   B7      Em       Em      Em
e|-7-8-7-|-10-8-7-|-7-5-3-|-3-2-0-|
B|-------|--------|-------|-------|
G|-------|--------|-------|-------|
D|-------|--------|-------|-------|
A|-------|--------|-------|-------|
E|-------|-0------|-0-----|-0-----|

   B7      B7      Em      Em
e|-2-2-2-|-5-3-2-|-0-0-0-|-0-----|
B|-------|-------|-------|-0-----|
G|-------|-------|-------|-0-----|
D|-------|-------|-------|-------|
A|-2-----|-2-----|-------|-------|
E|-------|-------|-0-----|-0-----|
`},f2=Object.freeze(Object.defineProperty({__proto__:null,default:m2},Symbol.toStringTag,{value:"Module"})),p2={id:"romanze",title:"Romanze (Spanische Romanze)",artist:"Anonym (19. Jh.)",difficulty:"intermediate",type:"tab",genre:["Klassik"],album:"Romance Anónimo (19. Jh.)",key:"Em",timeSignature:"3/4",tempo:76,group:"romanze",version:"Arpeggio-Satz (A-Teil)",tuning:"E A D G H E (Standard)",notes:"Eigenes, vereinfachtes Arrangement des A-Teils. Triolen-Arpeggio: Melodie mit a (Ringfinger), dann m und i auf H- und G-Saite. Die Melodie soll deutlich lauter klingen als die Begleitung.",source:`
[A-Teil, e-Moll]

   Em                  Em                  Em                  Em
e|-7-----7-----7-----|-7-----5-----3-----|-3-----2-----0-----|-0-----3-----7-----|
B|---0-----0-----0---|---0-----0-----0---|---0-----0-----0---|---0-----0-----0---|
G|-----0-----0-----0-|-----0-----0-----0-|-----0-----0-----0-|-----0-----0-----0-|
D|-------------------|-------------------|-------------------|-------------------|
A|-------------------|-------------------|-------------------|-------------------|
E|-0-----------------|-0-----------------|-0-----------------|-0-----------------|

   Em                     Em                    Am                  Am
e|-12-----12-----12-----|-12-----10-----8-----|-8-----7-----5-----|-5-----7-----8-----|
B|----0------0------0---|----0------0-----0---|---5-----5-----5---|---5-----5-----5---|
G|------0------0------0-|------0------0-----0-|-----5-----5-----5-|-----5-----5-----5-|
D|----------------------|---------------------|-------------------|-------------------|
A|----------------------|---------------------|-0-----------------|-0-----------------|
E|-0--------------------|-0-------------------|-------------------|-------------------|

   B7                  Em                   Em                  Em
e|-7-----8-----7-----|-10-----8-----7-----|-7-----5-----3-----|-3-----2-----0-----|
B|---7-----7-----7---|----0-----0-----0---|---0-----0-----0---|---0-----0-----0---|
G|-----8-----8-----8-|------0-----0-----0-|-----0-----0-----0-|-----0-----0-----0-|
D|-------------------|--------------------|-------------------|-------------------|
A|-------------------|--------------------|-------------------|-------------------|
E|-7-----------------|-0------------------|-0-----------------|-0-----------------|

   B7                  B7                  Em                  Em
e|-2-----2-----2-----|-5-----3-----2-----|-0-----0-----0-----|-0-----|
B|---0-----0-----0---|---0-----0-----0---|---0-----0-----0---|-0-----|
G|-----2-----2-----2-|-----2-----2-----2-|-----0-----0-----0-|-0-----|
D|-------------------|-------------------|-------------------|-------|
A|-2-----------------|-2-----------------|-------------------|-------|
E|-------------------|-------------------|-0-----------------|-0-----|
`},g2=Object.freeze(Object.defineProperty({__proto__:null,default:p2},Symbol.toStringTag,{value:"Module"})),y2={id:"scarborough-fair",title:"Scarborough Fair",artist:"Traditionell (England)",difficulty:"intermediate",type:"chords",genre:["Folk"],album:"Volksweise (England)",vocalRange:["G4","A5"],key:"Am",timeSignature:"3/4",tempo:88,notes:"Dorische Ballade: Das D-Dur in a-Moll gibt den typischen Klang. Arpeggio Bass – G – H – e – H – G, eher langsam.",source:`{c: Strophe 1}
[Am]Are you going to [G]Scarborough [Am]Fair?
[C]Parsley, [Am]sage, [C]rosemary [D]and [Am]thyme;
Re[Am]member [C]me to one who lives [G]there, [D]
[Am]She once was a [G]true love of [Am]mine.

{c: Strophe 2}
[Am]Tell her to make me a [G]cambric [Am]shirt,
[C]Parsley, [Am]sage, [C]rosemary [D]and [Am]thyme;
With[Am]out no [C]seams nor needle[G]work, [D]
[Am]Then she'll be a [G]true love of [Am]mine.

{c: Strophe 3}
[Am]Tell her to find me an [G]acre of [Am]land,
[C]Parsley, [Am]sage, [C]rosemary [D]and [Am]thyme;
Be[Am]tween the [C]salt water and the sea [G]strand, [D]
[Am]Then she'll be a [G]true love of [Am]mine.`},v2=Object.freeze(Object.defineProperty({__proto__:null,default:y2},Symbol.toStringTag,{value:"Module"})),k2={id:"shape-of-you-einfach",title:"Shape of You",artist:"Ed Sheeran",difficulty:"beginner",type:"chords",chordsOnly:!0,genre:["Pop"],album:"÷",year:2017,key:"Am",capo:4,timeSignature:"4/4",tempo:90,group:"shape-of-you",version:"Einfache Akkorde",notes:"Mit Kapo im 4. Bund klingen Am, Dm, Fmaj7 und G in der Originaltonart C#m. Zuerst einfach ↓ ↓ ↑ ↑ ↓ ↑ pro Takt, später den perkussiven Dämpfer auf 2 und 4 dazunehmen.",source:`# Kapo 4 · ein Akkord pro Takt – Schleife über den ganzen Song
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Strophe}
[Am] [Dm] [Fmaj7] [G]
# 4× spielen

{c: Pre-Chorus}
[Am] [Dm] [Fmaj7] [G]
# 2× spielen

{c: Refrain}
[Am] [Dm] [Fmaj7] [G]
# 4× spielen

{c: Bridge / Outro}
[Am] [Dm] [Fmaj7] [G]
# wiederholen, auf [Am] enden`},S2=Object.freeze(Object.defineProperty({__proto__:null,default:k2},Symbol.toStringTag,{value:"Module"})),w2={id:"shape-of-you",title:"Shape of You",artist:"Ed Sheeran",difficulty:"intermediate",type:"chords",chordsOnly:!0,genre:["Pop"],album:"÷",year:2017,key:"C#m",timeSignature:"4/4",tempo:96,group:"shape-of-you",version:"Original-Akkorde",notes:"Originaltonart C#m ohne Kapo: C#m, F#m, A und B – ein Akkord pro Takt, die ganze Zeit dieselbe Schleife. Perkussiver Sechzehntel-Anschlag mit Dämpfer (Handballen-Klatsch auf 2 und 4); schwierig sind die Barrégriffe im tanzbaren Tempo.",source:`# Ein Akkord pro Takt – Schleife über den ganzen Song
# Anschlag: ↓ x ↑ ↓ x ↑ (x = Dämpfer/Perkussion)

{c: Intro}
[C#m] [F#m] [A] [B]
# 2× spielen

{c: Strophe}
[C#m] [F#m] [A] [B]
# 4× spielen

{c: Pre-Chorus}
[C#m] [F#m] [A] [B]
# 2× spielen

{c: Refrain}
[C#m] [F#m] [A] [B]
# 4× spielen

{c: Post-Chorus}
[C#m] [F#m] [A] [B]
# 2× spielen

{c: Strophe 2 / Pre-Chorus / Refrain}
# wie oben

{c: Bridge}
[C#m] [F#m] [A] [B]
# 4× spielen, zurückhaltend

{c: Refrain / Outro}
[C#m] [F#m] [A] [B]
# wiederholen, auf [C#m] enden`},x2=Object.freeze(Object.defineProperty({__proto__:null,default:w2},Symbol.toStringTag,{value:"Module"})),A2={id:"shell-be-coming-round-the-mountain",title:"She'll Be Coming 'Round the Mountain",artist:"Traditionell (USA, um 1900)",difficulty:"beginner",type:"chords",key:"G",timeSignature:"4/4",tempo:120,genre:["Folk","Volkslied"],album:"The American Songbag (1927)",year:1927,vocalRange:["D4","D5"],notes:"Flotter Country-Anschlag: Bass – Ab – Bass – Ab (Wechselbass). Nur G, D7 und C. Herausforderung: das Tempo halten und die Wechsel genau auf dem Zeilenende vorbereiten.",source:`# Wechselbass: Grundton – Akkord – Quinte – Akkord

{c: Strophe 1}
She'll be [G]coming round the mountain when she comes,
She'll be coming round the mountain when she [D7]comes,
She'll be [G]coming round the mountain,
She'll be [C]coming round the mountain,
She'll be [D7]coming round the mountain when she [G]comes.

{c: Strophe 2}
She'll be [G]driving six white horses when she comes,
She'll be driving six white horses when she [D7]comes,
She'll be [G]driving six white horses,
She'll be [C]driving six white horses,
She'll be [D7]driving six white horses when she [G]comes.

{c: Strophe 3}
Oh, we'll [G]all go out to meet her when she comes,
Oh, we'll all go out to meet her when she [D7]comes,
Oh, we'll [G]all go out to meet her,
Oh, we'll [C]all go out to meet her,
Oh, we'll [D7]all go out to meet her when she [G]comes.`},b2=Object.freeze(Object.defineProperty({__proto__:null,default:A2},Symbol.toStringTag,{value:"Module"})),C2={id:"shenandoah",title:"Shenandoah",artist:"Traditionell (USA, 19. Jh.)",difficulty:"intermediate",type:"chords",genre:["Folk"],album:"Volksweise (USA)",vocalRange:["D4","E5"],key:"D",timeSignature:"4/4",tempo:66,notes:"Ruhiges Fingerpicking: Daumen im Wechselbass, Finger zupfen G – H – e. Herausforderung sind Bm (Barré) und die Basslinie D – D/F# – G.",source:`# Picking: Daumen auf 1 und 3, Finger auf 2 und 4
# D/F#: D-Griff, Daumen greift F# auf der tiefen E-Saite (2. Bund)

{c: Strophe 1}
Oh Shenan[D]doah, I [G]long to [D]see you,
A[Bm]way, you [G]rolling [D]ri[A7]ver.
Oh Shenan[D]doah, I [G]long to [D/F#]see [Em]you,
A[A7]way, I'm [D]bound a[Bm]way
'Cross the [Em]wide [A7]Mis[D]souri.

{c: Strophe 2}
Oh Shenan[D]doah, I [G]love your [D]daughter,
A[Bm]way, you [G]rolling [D]ri[A7]ver.
For her I'd [D]cross your [G]roaming [D/F#]wa[Em]ters,
A[A7]way, I'm [D]bound a[Bm]way
'Cross the [Em]wide [A7]Mis[D]souri.

{c: Schluss}
[D] [G] [D/F#] [Em] [A7] [D]`},j2=Object.freeze(Object.defineProperty({__proto__:null,default:C2},Symbol.toStringTag,{value:"Module"})),G2={id:"skye-boat-song",title:"Skye Boat Song",artist:"Sir Harold Boulton (Text, 1884) · Traditionell (Schottland)",difficulty:"intermediate",type:"chords",key:"G",timeSignature:"3/4",tempo:88,genre:["Folk"],album:"Songs of the North (1884)",year:1884,vocalRange:["D4","E5"],notes:"Wiegendes Arpeggio: Bass – G – H – e – H – G (wie eine Ruderbewegung). Refrain in G-Dur, Strophen in e-Moll. Herausforderung: der Wechsel zwischen Dur-Refrain und Moll-Strophe mit Am, Em und B7.",source:`# Picking pro Takt: Bass – G – H – e – H – G

{soc}
[G]Speed, bonnie [C]boat, like a [G]bird on the wing,
[Em]Onward! the [Am]sailors [D]cry;
[G]Carry the [C]lad that's [G]born to be King
[Em]Over the [D]sea to [G]Skye.
{eoc}

{c: Strophe 1}
[Em]Loud the winds howl, [Am]loud the waves roar,
[Em]Thunderclaps [C]rend the [B7]air;
[Em]Baffled, our foes [Am]stand by the shore,
[Em]Follow they [B7]will not [Em]dare.

{c: Strophe 2}
[Em]Though the waves leap, [Am]soft shall ye sleep,
[Em]Ocean's a [C]royal [B7]bed.
[Em]Rocked in the deep, [Am]Flora will keep
[Em]Watch by your [B7]weary [Em]head.

{c: Strophe 3}
[Em]Many's the lad [Am]fought on that day,
[Em]Well the clay[C]more could [B7]wield,
[Em]When the night came, [Am]silently lay
[Em]Dead on Cul[B7]loden's [Em]field.

{c: Strophe 4}
[Em]Burned are our homes, [Am]exile and death
[Em]Scatter the [C]loyal [B7]men;
[Em]Yet ere the sword [Am]cool in the sheath
[Em]Charlie will [B7]come a[Em]gain.`},D2=Object.freeze(Object.defineProperty({__proto__:null,default:G2},Symbol.toStringTag,{value:"Module"})),E2={id:"someone-like-you",title:"Someone Like You",artist:"Adele (Text/Musik: Adele Adkins, Dan Wilson)",difficulty:"intermediate",type:"chords",vocalRange:["F#3","D5"],chordsOnly:!0,genre:["Pop"],album:"21",year:2011,key:"G",capo:2,timeSignature:"4/4",tempo:67,notes:"Mit Kapo im 2. Bund und G-Griffen (klingt in A); das Klavier-Arpeggio lässt sich gut als gleichmäßiges Achtel-Picking Bass – G – H – e – H – G umsetzen. Knifflig sind der Bm-Barré und das Halten des ruhigen, gleichmäßigen Pickings ohne zu eilen.",source:`# Kapo 2 · ein Akkord pro Takt
# Picking in Achteln: Bass – G – H – e – H – G – H – G

{c: Intro}
[G] [Bm] [Em] [C]
# 2× spielen

{c: Strophe}
[G] [Bm] [Em] [C]
# 4× spielen

{c: Pre-Chorus}
[D] [Em] [C] [C]
[D] [Em] [C] [D]

{c: Refrain}
[G] [D] [Em] [C]
[G] [D] [Em] [C]
[G] [D] [Em] [C]
[G] [D] [Em] [C]

{c: Strophe 2 / Pre-Chorus / Refrain}
# wie oben

{c: Bridge}
[D] [D] [Em] [Em]
[C] [C] [D] [D]

{c: Refrain}
# 2× spielen, zuletzt sehr leise

{c: Outro}
[G] [D] [Em] [C]
[G]`},_2=Object.freeze(Object.defineProperty({__proto__:null,default:E2},Symbol.toStringTag,{value:"Module"})),N2={id:"stand-by-me-einfach",title:"Stand by Me",artist:"Ben E. King (Text/Musik: Ben E. King, Jerry Leiber, Mike Stoller)",difficulty:"beginner",type:"chords",vocalRange:["D3","E4"],chordsOnly:!0,genre:["Soul & Blues","Pop"],album:"Single",year:1961,key:"G",capo:2,timeSignature:"4/4",tempo:110,group:"stand-by-me",version:"Einfache Akkorde",notes:"Mit Kapo im 2. Bund und den offenen Griffen G, Em, C und D klingt es in der Originaltonart A – ganz ohne Barré. Anschlag ↓ ↓ ↑ ↑ ↓ ↑; jeder Akkord bleibt zwei Takte liegen, das gibt Zeit zum Umgreifen.",source:`# Kapo 2 · je zwei Takte pro Akkord
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[G] [G] [Em] [Em]
[C] [D] [G] [G]

{c: Strophe}
[G] [G] [Em] [Em]
[C] [D] [G] [G]
# 2× spielen

{c: Refrain}
[G] [G] [Em] [Em]
[C] [D] [G] [G]
# 2× spielen

{c: Instrumental / Outro}
[G] [G] [Em] [Em]
[C] [D] [G] [G]
# wiederholen`},T2=Object.freeze(Object.defineProperty({__proto__:null,default:N2},Symbol.toStringTag,{value:"Module"})),F2={id:"stand-by-me",title:"Stand by Me",artist:"Ben E. King (Text/Musik: Ben E. King, Jerry Leiber, Mike Stoller)",difficulty:"intermediate",type:"chords",vocalRange:["E3","F#4"],chordsOnly:!0,genre:["Soul & Blues","Pop"],album:"Single",year:1961,key:"A",timeSignature:"4/4",tempo:118,group:"stand-by-me",version:"Original-Akkorde",notes:"Originaltonart A mit dem bekannten Kadenz-Schema A – F#m – D – E, je zwei Takte pro Akkord. Gespielt mit lockerem Achtel-Anschlag und Betonung auf 2 und 4; schwierig ist der F#m-Barré im Tempo.",source:`# Je zwei Takte pro Akkord
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑ (Betonung auf 2 und 4)

{c: Intro}
[A] [A] [F#m] [F#m]
[D] [E] [A] [A]

{c: Strophe}
[A] [A] [F#m] [F#m]
[D] [E] [A] [A]
# 2× spielen

{c: Refrain}
[A] [A] [F#m] [F#m]
[D] [E] [A] [A]
# 2× spielen

{c: Strophe 2 / Refrain}
# wie oben

{c: Instrumental}
[A] [A] [F#m] [F#m]
[D] [E] [A] [A]
# 2× spielen

{c: Refrain / Outro}
[A] [A] [F#m] [F#m]
[D] [E] [A] [A]
# wiederholen und ausblenden`},z2=Object.freeze(Object.defineProperty({__proto__:null,default:F2},Symbol.toStringTag,{value:"Module"})),B2={id:"stille-nacht",title:"Stille Nacht, heilige Nacht",artist:"Franz Xaver Gruber (Musik) · Joseph Mohr (Text), 1818",difficulty:"beginner",type:"chords",genre:["Weihnachten"],album:"Weihnachtslied (Oberndorf, 1818)",year:1818,vocalRange:["C4","E5"],key:"C",timeSignature:"6/8",tempo:50,notes:"Sanftes Zupfen im 6/8-Takt: Bass – G – H – e – H – G (Tempo in punktierten Vierteln). Nur C, F und G7 – auf saubere Wechsel F → C achten.",source:`# Picking pro Takt: Bass – G – H – e – H – G

{c: Strophe 1}
[C]Stille Nacht, heilige Nacht!
[G7]Alles schläft, [C]einsam wacht
[F]Nur das traute, hoch[C]heilige Paar.
[F]Holder Knabe im [C]lockigen Haar,
[G7]Schlaf in himmlischer [C]Ruh!
Schlaf in [G7]himmlischer [C]Ruh!

{c: Strophe 2}
[C]Stille Nacht, heilige Nacht!
[G7]Hirten erst [C]kundgemacht,
[F]Durch der Engel Hal[C]leluja
[F]Tönt es laut von [C]fern und nah:
[G7]Christ, der Retter, ist [C]da!
Christ, der [G7]Retter, ist [C]da!

{c: Strophe 3}
[C]Stille Nacht, heilige Nacht!
[G7]Gottes Sohn, [C]o wie lacht
[F]Lieb aus deinem gött[C]lichen Mund,
[F]Da uns schlägt die [C]rettende Stund,
[G7]Christ, in deiner Ge[C]burt!
Christ, in [G7]deiner Ge[C]burt!`},M2=Object.freeze(Object.defineProperty({__proto__:null,default:B2},Symbol.toStringTag,{value:"Module"})),O2={id:"sweet-home-alabama",title:"Sweet Home Alabama",artist:"Lynyrd Skynyrd (Text/Musik: Ronnie Van Zant, Ed King, Gary Rossington)",difficulty:"beginner",type:"chords",chordsOnly:!0,genre:["Rock","Country"],album:"Second Helping",year:1974,key:"D",timeSignature:"4/4",tempo:98,notes:"Fast der ganze Song ist die Schleife D – Cadd9 – G (D einen Takt, Cadd9 und G je einen halben Takt, dann G einen Takt). Lockerer Achtel-Anschlag ↓ ↓ ↑ ↑ ↓ ↑ mit Southern-Rock-Swing; knifflig ist nur der kurze Teil mit F, C und D.",source:`# Schleife: D (1 Takt) – Cadd9 (½) – G (½ + 1 Takt)
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[D] [Cadd9] [G]
# 4× spielen

{c: Strophe}
[D] [Cadd9] [G]
# 4× spielen

{c: Refrain}
[D] [Cadd9] [G]
# 4× spielen

{c: Solo}
[D] [Cadd9] [G]
# 4× spielen

{c: Strophe 2 / Refrain}
# wie oben

{c: Zwischenteil}
[F] [C] [D]
[F] [C] [D]
# 2× spielen, dann zurück zur Schleife

{c: Refrain / Outro}
[D] [Cadd9] [G]
# wiederholen und ausblenden`},P2=Object.freeze(Object.defineProperty({__proto__:null,default:O2},Symbol.toStringTag,{value:"Module"})),R2={id:"swing-low",title:"Swing Low, Sweet Chariot",artist:"Spiritual (USA, 19. Jh.)",difficulty:"beginner",type:"chords",genre:["Gospel"],album:"Spiritual (USA)",vocalRange:["A3","B4"],key:"D",timeSignature:"4/4",tempo:76,notes:"Ruhiger Anschlag: ab – ab – auf – auf – ab. Griffe: D, G, A7.",source:`{soc}
[D]Swing low, sweet [G]chari[D]ot,
Comin' for to carry me [A7]home;
[D]Swing low, sweet [G]chari[D]ot,
Comin' for to [A7]carry me [D]home.
{eoc}

{c: Strophe 1}
I [D]looked over Jordan, and [G]what did I [D]see,
Comin' for to carry me [A7]home?
A [D]band of angels [G]comin' after [D]me,
Comin' for to [A7]carry me [D]home.

{c: Strophe 2}
If [D]you get there be[G]fore I [D]do,
Comin' for to carry me [A7]home,
Tell [D]all my friends I'm [G]comin' there [D]too,
Comin' for to [A7]carry me [D]home.`},L2=Object.freeze(Object.defineProperty({__proto__:null,default:R2},Symbol.toStringTag,{value:"Module"})),I2={id:"take-me-home-country-roads",title:"Take Me Home, Country Roads",artist:"John Denver (Text/Musik: Bill Danoff, Taffy Nivert, John Denver)",difficulty:"beginner",type:"chords",vocalRange:["B2","E4"],chordsOnly:!0,genre:["Country","Folk"],album:"Poems, Prayers & Promises",year:1971,key:"G",capo:2,timeSignature:"4/4",tempo:82,notes:"Mit Kapo im 2. Bund und G-Griffen klingt es in der Originaltonart A. Country-Anschlag mit Wechselbass (Bass – ↓ ↑ – Wechselbass – ↓ ↑); schwierig ist nur der F-Akkord in der Bridge, ersatzweise Fmaj7.",source:`# Kapo 2 · ein Akkord pro Takt
# Anschlag: Bass ↓ ↑ Wechselbass ↓ ↑

{c: Intro}
[G] [G]

{c: Strophe}
[G] [Em] [D] [C] [G]
[G] [Em] [D] [C] [G]

{c: Refrain}
[G] [D] [Em] [C]
[G] [D] [C] [G]

{c: Strophe 2 / Refrain}
# wie oben

{c: Bridge}
[Em] [D] [G]
[C] [G] [D]
[Em] [F] [C] [G]
[D] [D7]

{c: Refrain}
[G] [D] [Em] [C]
[G] [D] [C] [G]
# 2× spielen

{c: Outro}
[D] [G]
[D] [G]`},$2=Object.freeze(Object.defineProperty({__proto__:null,default:I2},Symbol.toStringTag,{value:"Module"})),H2={id:"the-parting-glass",title:"The Parting Glass",artist:"Traditionell (Irland / Schottland)",difficulty:"intermediate",type:"chords",key:"G",timeSignature:"3/4",tempo:72,genre:["Folk"],album:"Volksweise",year:1770,vocalRange:["D4","E5"],notes:"Ruhig zupfen oder sanfter Walzer-Anschlag (Bass – Ab – Ab); traditionell auch a cappella. Griffe G, C, D, Em, Am, Bm. Herausforderung: freie, atmende Phrasierung – die Akkorde folgen dem Gesang, nicht umgekehrt.",source:`# Frei und getragen, Akkorde nur andeuten

{c: Strophe 1}
Of [G]all the money that [C]e'er I [G]had,
I [Em]spent it in good [D]compa[G]ny,
And [G]all the harm that [C]e'er I've [G]done,
A[Em]las, it was to [D]none but [Em]me.
And [Em]all I've done for [Bm]want of [C]wit
To [G]memory now I [Am]can't re[D]call;
So [G]fill to me the [C]parting [G]glass,
Good [Em]night and [D]joy be with you [Em]all.

{c: Strophe 2}
Of [G]all the comrades that [C]e'er I [G]had,
They're [Em]sorry for my [D]going a[G]way,
And [G]all the sweethearts that [C]e'er I [G]had,
They'd [Em]wish me one more [D]day to [Em]stay.
But [Em]since it falls un[Bm]to my [C]lot
That [G]I should rise and [Am]you should [D]not,
I'll [G]gently rise and [C]softly [G]call,
Good [Em]night and [D]joy be with you [Em]all.`},W2=Object.freeze(Object.defineProperty({__proto__:null,default:H2},Symbol.toStringTag,{value:"Module"})),V2={id:"the-water-is-wide",title:"The Water Is Wide",artist:"Traditionell (Schottland/England)",difficulty:"intermediate",type:"chords",genre:["Folk"],album:"Volksweise (Schottland/England)",year:1906,vocalRange:["D4","E5"],key:"G",timeSignature:"4/4",tempo:72,notes:"Fingerpicking: Daumen auf 1 und 3, Finger im Muster G – H – e – H. Herausforderung sind die Wechsel mit Umkehrungen (D/F#, G/B) und die Vorhaltsakkorde Dsus4 → D.",source:`# Picking pro Takt: Bass – G – H – e – Bass – G – H – e
# G/B: G-Griff mit H im Bass (A-Saite, 2. Bund) · D/F#: F# auf der tiefen E-Saite

{c: Strophe 1}
The [G]water is [G/B]wide, I [C]can't cross [G]o'er,
And [Em]neither [Am7]have I [Dsus4]wings to [D]fly.
Give [G]me a [D/F#]boat that can [Em]carry [C]two,
And [Am7]both shall [D7]row, my [G]love and [C]I. [G]

{c: Strophe 2}
A [G]ship there [G/B]is and she [C]sails the [G]sea,
She's [Em]loaded [Am7]deep as [Dsus4]deep can [D]be,
But [G]not so [D/F#]deep as the [Em]love I'm [C]in,
I [Am7]know not [D7]if I [G]sink or [C]swim. [G]

{c: Strophe 3}
I [G]leaned my [G/B]back against an [C]oak, [G]
Thinking [Em]it was a [Am7]trusty [Dsus4]tree, [D]
But [G]first it [D/F#]bent and [Em]then it [C]broke,
So [Am7]did my [D7]love prove [G]false to [C]me. [G]`},U2=Object.freeze(Object.defineProperty({__proto__:null,default:V2},Symbol.toStringTag,{value:"Module"})),Q2={id:"the-wild-rover",title:"The Wild Rover",artist:"Traditionell (Irland)",difficulty:"beginner",type:"chords",key:"G",timeSignature:"3/4",tempo:116,genre:["Folk"],album:"Volksweise (Broadside-Ballade)",year:1830,vocalRange:["D4","D5"],notes:"Pub-Walzer: Bass – Ab – Ab, kräftig. Griffe G, C, D, D7. Herausforderung: im Refrain bei no, nay, never kurz abstoppen (zwei Schläge Pause zum Klatschen) und sauber wieder einsetzen.",source:`# Walzer: Bass – Ab – Ab
# Im Refrain nach "never" zweimal klatschen (Pause)

{c: Strophe 1}
I've [G]been a wild rover for [C]many a [G]year,
And I've [G]spent all my [C]money on [D]whiskey and [G]beer,
But [G]now I'm returning with [C]gold in great [G]store,
And I [G]never will [C]play the wild [D7]rover no [G]more.

{soc}
And it's [D]no, nay, never, ([G]klatsch, klatsch)
No, nay, never, no [C]more,
Will I [G]play the wild [C]rover,
No [D7]never, no [G]more.
{eoc}

{c: Strophe 2}
I [G]went to an alehouse I [C]used to fre[G]quent,
And I [G]told the land[C]lady my [D]money was [G]spent.
I [G]asked her for credit, she [C]answered me [G]"Nay,
Such a [G]custom as [C]yours I could [D7]have any [G]day."

{c: Strophe 3}
I [G]took from my pocket ten [C]sovereigns [G]bright,
And the [G]landlady's [C]eyes opened [D]wide with de[G]light.
She said, [G]"I have whiskeys and [C]wines of the [G]best,
And the [G]words that I [C]spoke sure were [D7]only in [G]jest."

{c: Strophe 4}
I'll go [G]home to my parents, con[C]fess what I've [G]done,
And I'll [G]ask them to [C]pardon their [D]prodigal [G]son.
And [G]when they've caressed me as [C]oft-times be[G]fore,
Sure I [G]never will [C]play the wild [D7]rover no [G]more.`},K2=Object.freeze(Object.defineProperty({__proto__:null,default:Q2},Symbol.toStringTag,{value:"Module"})),Z2={id:"viva-la-vida",title:"Viva la Vida",artist:"Coldplay",difficulty:"beginner",type:"chords",chordsOnly:!0,genre:["Pop","Rock"],album:"Viva la Vida or Death and All His Friends",year:2008,key:"C",capo:1,timeSignature:"4/4",tempo:138,notes:"Mit Kapo im 1. Bund klingen C, D, G und Em einen Halbton höher (Originaltonart Ab-Dur/Fm). Gleichmäßige Achtel ↓ ↑ ↓ ↑ ↓ ↑ ↓ ↑ wie die Streicher im Original; knifflig ist nur das zügige Tempo und der B7-Griff im Refrain.",source:`# Kapo 1 · ein Akkord pro Takt
# Anschlag: gleichmäßige Achtel ↓ ↑ ↓ ↑ ↓ ↑ ↓ ↑

{c: Intro}
[C] [D] [G] [Em]
# 2× spielen

{c: Strophe}
[C] [D] [G] [Em]
# 4× spielen

{c: Refrain}
[C] [D] [G] [Em]
[C] [D] [G] [Em]
[C] [D] [G] [Em]
[C] [D] [B7] [Em]

{c: Zwischenspiel}
[C] [D] [G] [Em]
# 2× spielen

{c: Strophe 2 / Refrain}
# wie oben

{c: Bridge}
[C] [D] [G] [Em]
# 4× spielen, nur Akzente auf der Eins

{c: Refrain / Outro}
[C] [D] [G] [Em]
[C] [D] [B7] [Em]
# Refrain 2× spielen, auf [C] enden`},J2=Object.freeze(Object.defineProperty({__proto__:null,default:Z2},Symbol.toStringTag,{value:"Module"})),Y2={id:"wayfaring-stranger",title:"Wayfaring Stranger",artist:"Traditionell (USA, 19. Jh.)",difficulty:"advanced",type:"chords",genre:["Gospel","Folk"],album:"Volksweise (USA)",year:1858,vocalRange:["E4","E5"],key:"Am",timeSignature:"3/4",tempo:66,notes:"Eigene Reharmonisierung mit chromatischer Linie (Am – Am(maj7) – Am7 – Am6) und einer Moll-II-V-I-Kadenz (Bm7b5 – E7b9 – Am). Fingerpicking oder sehr leichter Anschlag.",source:`{c: Strophe 1}
I [Am]am a poor [Am(maj7)]wayfaring [Am7]stranger, [Am6]
While [Dm]trav'ling [Dm7]through this world of [Am]woe; [E7]
Yet [Am]there's no [Am(maj7)]sickness, [Am7]toil nor [Am6]danger
In [Dm]that bright [E7]world to which I [Am]go.

{soc}
I'm [Fmaj7]going there to [C]see my [Cmaj7]father,
I'm [Fmaj7]going there no more to [E7]roam;
I'm [Am]only [Am(maj7)]going [Am7]over [Am6]Jordan,
I'm [Dm]only [Bm7b5]going [E7b9]over [Am]home.
{eoc}

{c: Strophe 2}
I [Am]know dark [Am(maj7)]clouds will [Am7]gather round [Am6]me,
I [Dm]know my [Dm7]way is rough and [Am]steep; [E7]
Yet [Am]beauteous [Am(maj7)]fields lie [Am7]just be[Am6]fore me,
Where [Dm]God's re[E7]deemed their vigils [Am]keep.

{soc}
I'm [Fmaj7]going there to [C]see my [Cmaj7]mother,
She [Fmaj7]said she'd meet me when I [E7]come;
I'm [Am]only [Am(maj7)]going [Am7]over [Am6]Jordan,
I'm [Dm]only [Bm7b5]going [E7b9]over [Am]home.
{eoc}`},X2=Object.freeze(Object.defineProperty({__proto__:null,default:Y2},Symbol.toStringTag,{value:"Module"})),q2={id:"we-wish-you-a-merry-christmas",title:"We Wish You a Merry Christmas",artist:"Traditionell (England, West Country)",difficulty:"intermediate",type:"chords",key:"G",timeSignature:"3/4",tempo:132,genre:["Weihnachten","Volkslied"],album:"Volksweise",year:1935,vocalRange:["D4","D5"],notes:"Schwungvoller Walzer-Anschlag: Bass – Ab – Ab. Griffe G, C, A7, D, B7, Em, D7. Herausforderung: der Quintfall G → C → A7 → D → B7 → Em – fast jeder Takt bringt einen neuen Griff.",source:`# Walzer: Bass – Ab – Ab

{c: Strophe 1}
We [G]wish you a merry [C]Christmas,
We [A7]wish you a merry [D]Christmas,
We [B7]wish you a merry [Em]Christmas
And a [C]happy [D7]New [G]Year!

{soc}
Good [G]tidings we [D]bring
To [A7]you and your [D]kin;
Good [G]tidings for [B7]Christmas [Em]
And a [C]happy [D7]New [G]Year!
{eoc}

{c: Strophe 2}
Oh, [G]bring us a figgy [C]pudding,
Oh, [A7]bring us a figgy [D]pudding,
Oh, [B7]bring us a figgy [Em]pudding
And a [C]cup of [D7]good [G]cheer!

{c: Strophe 3}
We [G]won't go until we [C]get some,
We [A7]won't go until we [D]get some,
We [B7]won't go until we [Em]get some,
So [C]bring some [D7]out [G]here!`},ev=Object.freeze(Object.defineProperty({__proto__:null,default:q2},Symbol.toStringTag,{value:"Module"})),tv={id:"wellerman",title:"Soon May the Wellerman Come",artist:"Traditionell (Neuseeland, Walfänger-Lied, 19. Jh.)",difficulty:"beginner",type:"chords",key:"Am",timeSignature:"4/4",tempo:100,genre:["Folk"],album:"Volksweise",year:1870,vocalRange:["E4","F5"],notes:"Stampfender Shanty-Rhythmus: kräftiger Abschlag auf 1 und 3, Dämpfen (Chuck) auf 2 und 4. Griffe Am, Dm, F, C, E. Herausforderung: den Puls stur durchhalten – der Gesang trägt, die Gitarre ist das Fußstampfen.",source:`# Ab (Bass) – Chuck – Ab (Bass) – Chuck

{c: Strophe 1}
There [Am]once was a ship that put to sea,
The [Dm]name of the ship was the [Am]Billy of Tea;
The [Am]winds blew up, her bow dipped down,
O [E]blow, my bully boys, [Am]blow.

{soc}
[F]Soon may the [C]Wellerman come
To [Dm]bring us sugar and [Am]tea and rum;
[F]One day, when the [C]tonguin' is done,
We'll [E]take our leave and [Am]go.
{eoc}

{c: Strophe 2}
She'd [Am]not been two weeks from shore
When [Dm]down on her a [Am]right whale bore;
The [Am]captain called all hands and swore
He'd [E]take that whale in [Am]tow.

{c: Strophe 3}
Be[Am]fore the boat had hit the water,
The [Dm]whale's tail came up and [Am]caught her;
All [Am]hands to the side, harpooned and fought her,
When [E]she dived down [Am]low.`},nv=Object.freeze(Object.defineProperty({__proto__:null,default:tv},Symbol.toStringTag,{value:"Module"})),rv={id:"wenn-alle-bruennlein-fliessen",title:"Wenn alle Brünnlein fließen",artist:"Volkslied (Schwaben) · Satz: Friedrich Silcher",difficulty:"beginner",type:"chords",key:"G",timeSignature:"3/4",tempo:112,genre:["Volkslied"],album:"Volksweise",year:1840,vocalRange:["D4","D5"],notes:"Beschwingter Walzer: Bass – Ab – Ab. Griffe G, C, D7. Herausforderung: der Einschub Ju, ja – leicht und tänzerisch, ohne aus dem Dreiertakt zu fallen.",source:`# Walzer: Bass – Ab – Ab

{c: Strophe 1}
Wenn [G]alle Brünnlein [D7]fließen,
So [D7]muss man [G]trinken;
Wenn [G]ich mein'n Schatz nicht [C]rufen darf,
Tu [D7]ich ihm [G]winken.
Wenn [G]ich mein'n Schatz nicht [C]rufen darf,
Ju, [G]ja, rufen darf,
Tu [D7]ich ihm [G]winken.

{c: Strophe 2}
Ja [G]winken mit den [D7]Äugelein
Und [D7]treten auf den [G]Fuß;
's ist [G]eine in der [C]Stube drin,
Die [D7]meine werden [G]muss.
's ist [G]eine in der [C]Stube drin,
Ju, [G]ja, Stube drin,
Die [D7]meine werden [G]muss.

{c: Strophe 3}
Warum [G]sollt sie's nit [D7]werden,
Ich [D7]hab sie ja so [G]gern;
Sie [G]hat zwei blaue [C]Äugelein,
Die [D7]leuchten wie zwei [G]Stern.
Sie [G]hat zwei blaue [C]Äugelein,
Ju, [G]ja, Äugelein,
Die [D7]leuchten wie zwei [G]Stern.`},iv=Object.freeze(Object.defineProperty({__proto__:null,default:rv},Symbol.toStringTag,{value:"Module"})),sv={id:"when-the-saints",title:"When the Saints Go Marching In",artist:"Traditionell (USA, Spiritual)",difficulty:"beginner",type:"chords",genre:["Gospel"],album:"Spiritual (USA)",vocalRange:["G4","D5"],key:"G",timeSignature:"4/4",tempo:110,notes:"Lockerer Wechselschlag: Ab – Ab – Auf – Auf – Ab – Auf. Nur G, G7, C und D7 – der Wechsel G7 → C ist der wichtigste Griff.",source:`# Anschlag pro Takt: Ab Ab Auf Auf Ab Auf

{c: Strophe 1}
Oh, when the [G]saints go marching in,
Oh, when the saints go marching [D7]in,
Oh Lord, I [G]want to [G7]be in that [C]number,
When the [G]saints go [D7]marching [G]in.

{c: Strophe 2}
Oh, when the [G]sun refuse to shine,
Oh, when the sun refuse to [D7]shine,
Oh Lord, I [G]want to [G7]be in that [C]number,
When the [G]sun re[D7]fuse to [G]shine.

{c: Strophe 3}
Oh, when the [G]saints go marching in,
Oh, when the saints go marching [D7]in,
Oh Lord, I [G]want to [G7]be in that [C]number,
When the [G]saints go [D7]marching [G]in.`},lv=Object.freeze(Object.defineProperty({__proto__:null,default:sv},Symbol.toStringTag,{value:"Module"})),ov={id:"whiskey-in-the-jar",title:"Whiskey in the Jar",artist:"Traditionell (Irland)",difficulty:"intermediate",type:"chords",genre:["Folk"],album:"Volksweise (Irland)",vocalRange:["D4","E5"],key:"G",timeSignature:"4/4",tempo:120,notes:"Treibender Folk-Anschlag: Ab – Ab Auf – Auf Ab Auf. Herausforderung ist das Tempo der vielen Textsilben und der schnelle Wechsel G → G7 → C im Refrain.",source:`# Anschlag pro Takt: Ab – Ab Auf – Auf Ab Auf

{c: Strophe 1}
As [G]I was going over the [Em]far famed Kerry mountains,
I [C]met with Captain Farrell and his [G]money he was counting.
I [G]first produced my pistol and I [Em]then produced my rapier,
Saying [C]"Stand and deliver, for [G]you are a bold de[D]ceiver."

{soc}
Musha [D]ring dumma do damma [G]da, [G7]
Whack for my [C]daddy-o,
Whack for my [G]daddy-o,
There's [D]whiskey in the [G]jar. [D7]
{eoc}

{c: Strophe 2}
I [G]counted out his money and it [Em]made a pretty penny,
I [C]put it in my pocket and I [G]took it home to Jenny.
She [G]sighed and she swore that she [Em]never would deceive me,
But the [C]devil take the women, for they [G]never can be [D]easy.

{soc}
Musha [D]ring dumma do damma [G]da, [G7]
Whack for my [C]daddy-o,
Whack for my [G]daddy-o,
There's [D]whiskey in the [G]jar.
{eoc}`},av=Object.freeze(Object.defineProperty({__proto__:null,default:ov},Symbol.toStringTag,{value:"Module"})),uv={id:"wish-you-were-here",title:"Wish You Were Here",artist:"Pink Floyd (Text/Musik: Roger Waters, David Gilmour)",difficulty:"intermediate",type:"chords",chordsOnly:!0,genre:["Rock"],album:"Wish You Were Here",year:1975,key:"G",timeSignature:"4/4",tempo:60,notes:"Akustischer Anschlag mit vielen Bass-Hammer-ons; Grundmuster ↓ ↓ ↑ ↑ ↓ ↑ mit Wechselbass. Knifflig sind die Basstöne D/F# und Am/E sowie die gehaltenen Ring- und kleinen Finger auf H- und e-Saite (3. Bund) bei Em7, G und A7sus4.",source:`# Ein Akkord pro Takt, wo zwei stehen: je zwei Schläge
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[Em7] [G] [Em7] [G]
[Em7] [A7sus4] [Em7] [A7sus4] [G]
# Gitarre spielt darüber eine Melodie – hier nur die Akkorde

{c: Strophe}
[C] [D/F#] [Am/E] [G]
[D/F#] [C] [Am] [G]

{c: Zwischenspiel}
[Em7] [G] [Em7] [G]
[Em7] [A7sus4] [Em7] [A7sus4] [G]

{c: Strophe 2}
[C] [D/F#] [Am/E] [G]
[D/F#] [C] [Am] [G]

{c: Zwischenspiel}
[Em7] [G] [Em7] [G]
[Em7] [A7sus4] [Em7] [A7sus4] [G]

{c: Strophe 3}
[C] [D/F#] [Am/E] [G]
[D/F#] [C] [Am] [G]

{c: Outro}
[Em7] [G] [Em7] [G]
[Em7] [A7sus4] [Em7] [A7sus4] [G]`},cv=Object.freeze(Object.defineProperty({__proto__:null,default:uv},Symbol.toStringTag,{value:"Module"})),dv={id:"wonderful-tonight",title:"Wonderful Tonight",artist:"Eric Clapton",difficulty:"beginner",type:"chords",chordsOnly:!0,genre:["Rock","Pop"],album:"Slowhand",year:1977,key:"G",timeSignature:"4/4",tempo:96,notes:"Ruhiger Balladen-Anschlag ↓ ↓ ↑ ↑ ↓ ↑ oder Arpeggio, zwei Akkorde pro Takt. Knifflig ist der Bassübergang D/F# nach Em – den Daumen oder Mittelfinger auf das F# der tiefen E-Saite legen.",source:`# Zwei Akkorde pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[G] [D/F#] [C] [D]
# 2× spielen (Lead-Gitarre spielt darüber)

{c: Strophe}
[G] [D/F#] [C] [D]
[G] [D/F#] [C] [D]
[C] [D] [G] [D/F#] [Em]
[C] [D] [G] [D]

{c: Zwischenspiel}
[G] [D/F#] [C] [D]
# 2× spielen

{c: Strophe 2}
# wie Strophe 1

{c: Bridge}
[C] [D] [G] [D/F#] [Em]
[C] [D] [C] [D] [G]

{c: Strophe 3}
# wie Strophe 1

{c: Outro}
[G] [D/F#] [C] [D]
# 2× spielen, auf [G] enden`},hv=Object.freeze(Object.defineProperty({__proto__:null,default:dv},Symbol.toStringTag,{value:"Module"})),mv={id:"wonderwall-einfach",title:"Wonderwall",artist:"Oasis (Text/Musik: Noel Gallagher)",difficulty:"beginner",type:"chords",vocalRange:["B2","D4"],chordsOnly:!0,genre:["Rock"],album:"(What's the Story) Morning Glory? (1995)",year:1995,key:"Em",capo:2,timeSignature:"4/4",tempo:80,group:"wonderwall",version:"Einfache Akkorde",notes:"Vereinfachte Fassung mit Kapo im 2. Bund und den Grundakkorden Em, G, D, A und C. Anschlag zuerst nur ↓ ↓ ↑ ↑ ↓ ↑ pro Akkord; später kann man auf die Original-Griffe mit liegenbleibenden Fingern umsteigen.",source:`# Kapo 2 · ein Akkord pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Strophe}
[Em] [G] [D] [A]
# 4× spielen

{c: Pre-Chorus}
[C] [D] [Em]
[C] [D] [Em]
[C] [D] [Em]
[C] [D] [A]

{c: Refrain}
[C] [Em] [G] [Em]
# 4× spielen

{c: Outro}
[C] [Em] [G] [Em]
# wiederholen, auf [Em] enden`},fv=Object.freeze(Object.defineProperty({__proto__:null,default:mv},Symbol.toStringTag,{value:"Module"})),pv={id:"wonderwall",title:"Wonderwall",artist:"Oasis (Text/Musik: Noel Gallagher)",difficulty:"intermediate",type:"chords",vocalRange:["B2","D4"],chordsOnly:!0,genre:["Rock"],album:"(What's the Story) Morning Glory? (1995)",year:1995,key:"Em",capo:2,timeSignature:"4/4",tempo:87,group:"wonderwall",version:"Original-Akkorde",notes:"Mit Kapodaster im 2. Bund; Griffe Em7, G, Dsus4 und A7sus4 – Ring- und kleiner Finger bleiben auf der H- und e-Saite im 3. Bund liegen. Anschlag durchgehend Sechzehntel mit vielen Synkopen, schwierig ist vor allem der gleichmäßige, treibende Groove.",source:`# Kapo 2 · Griffe klingen einen Ganzton höher (F#m)
# Anschlag (Sechzehntel-Feeling): ↓ ↓ ↑ ↓ ↑ ↓ ↑ ↑ ↓ ↑ – mit Synkopen

{c: Intro}
[Em7] [G] [Dsus4] [A7sus4]
# 4× spielen

{c: Strophe}
[Em7] [G] [Dsus4] [A7sus4]
# 4× spielen

{c: Pre-Chorus}
[Cadd9] [Dsus4] [Em7]
[Cadd9] [Dsus4] [Em7]
[Cadd9] [Dsus4] [Em7]
[Cadd9] [Dsus4] [A7sus4]

{c: Refrain}
[Cadd9] [Em7] [G] [Em7]
[Cadd9] [Em7] [G] [Em7]
[Cadd9] [Em7] [G] [Em7]
[Cadd9] [Em7] [G] [Em7]

{c: Zwischenspiel}
[Em7] [G] [Dsus4] [A7sus4]
# 2× spielen

{c: Strophe 2 / Pre-Chorus / Refrain}
# wie oben

{c: Outro}
[Cadd9] [Em7] [G] [Em7]
# mehrmals wiederholen, auf [Em7] enden`},gv=Object.freeze(Object.defineProperty({__proto__:null,default:pv},Symbol.toStringTag,{value:"Module"})),yv={id:"zombie",title:"Zombie",artist:"The Cranberries (Text/Musik: Dolores O'Riordan)",difficulty:"beginner",type:"chords",chordsOnly:!0,genre:["Rock"],album:"No Need to Argue",year:1994,key:"Em",timeSignature:"4/4",tempo:84,notes:"Der ganze Song läuft über dieselben vier Akkorde, je einer pro Takt; in den Strophen gedämpft, im Refrain kräftig mit ↓ ↓ ↑ ↑ ↓ ↑. Die Herausforderung ist die Dynamik zwischen leisen Strophen und lautem Refrain – D/F# mit dem Daumen greifen oder einfach D spielen.",source:`# Ein Akkord pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[Em] [C] [G] [D/F#]
# 2× spielen

{c: Strophe}
[Em] [C] [G] [D/F#]
# 4× spielen, leise

{c: Pre-Chorus}
[Em] [C] [G] [D/F#]
# 2× spielen, langsam lauter werden

{c: Refrain}
[Em] [C] [G] [D/F#]
# 4× spielen, laut und verzerrt

{c: Zwischenspiel}
[Em] [C] [G] [D/F#]
# 2× spielen

{c: Strophe 2 / Pre-Chorus / Refrain}
# wie oben

{c: Outro}
[Em] [C] [G] [D/F#]
# wiederholen, auf [Em] enden`},vv=Object.freeze(Object.defineProperty({__proto__:null,default:yv},Symbol.toStringTag,{value:"Module"})),kv=Object.assign({"./a-horse-with-no-name.ts":X0,"./alle-jahre-wieder.ts":e1,"./am-brunnen-vor-dem-tore.ts":n1,"./amazing-grace-fingerstyle.ts":i1,"./amazing-grace-jazz.ts":l1,"./amazing-grace.ts":a1,"./arpeggio-etuede-c.ts":c1,"./auld-lang-syne.ts":h1,"./bad-moon-rising.ts":f1,"./boulevard-of-broken-dreams.ts":g1,"./brown-eyed-girl.ts":v1,"./clementine.ts":S1,"./counting-stars-einfach.ts":x1,"./counting-stars.ts":b1,"./creep.ts":j1,"./danny-boy.ts":D1,"./das-wandern-ist-des-muellers-lust.ts":_1,"./der-mond-ist-aufgegangen.ts":T1,"./die-gedanken-sind-frei.ts":z1,"./down-by-the-riverside.ts":M1,"./drunken-sailor.ts":P1,"./ein-maennlein-steht-im-walde.ts":L1,"./etuede-a-moll.ts":$1,"./fuer-elise.ts":W1,"./go-tell-it-on-the-mountain.ts":U1,"./greensleeves-akkorde.ts":K1,"./greensleeves.ts":J1,"./hallelujah.ts":X1,"./have-you-ever-seen-the-rain.ts":ey,"./hey-jude-einfach.ts":ny,"./hey-jude.ts":iy,"./hey-there-delilah.ts":ly,"./home-on-the-range.ts":ay,"./hotel-california-einfach.ts":cy,"./hotel-california.ts":hy,"./house-of-the-rising-sun-einfach.ts":fy,"./house-of-the-rising-sun-fingerstyle.ts":gy,"./house-of-the-rising-sun.ts":vy,"./im-yours.ts":Sy,"./imagine.ts":xy,"./jingle-bells.ts":by,"./joy-to-the-world.ts":jy,"./kanon-in-d.ts":Dy,"./knockin-on-heavens-door.ts":_y,"./kommt-ein-vogel.ts":Ty,"./la-folia.ts":zy,"./leave-her-johnny.ts":My,"./leaving-on-a-jet-plane.ts":Py,"./let-it-be.ts":Ly,"./loch-lomond.ts":$y,"./malaguena-etuede.ts":Wy,"./menuett-in-g.ts":Uy,"./michael-row-the-boat-ashore.ts":Ky,"./molly-malone.ts":Jy,"./muss-i-denn.ts":Xy,"./no-woman-no-cry.ts":e2,"./nobody-knows-the-trouble.ts":n2,"./o-tannenbaum.ts":i2,"./ode-an-die-freude-mit-bass.ts":l2,"./ode-an-die-freude.ts":a2,"./oh-susanna.ts":c2,"./red-river-valley.ts":h2,"./romanze-einfach.ts":f2,"./romanze.ts":g2,"./scarborough-fair.ts":v2,"./shape-of-you-einfach.ts":S2,"./shape-of-you.ts":x2,"./shell-be-coming-round-the-mountain.ts":b2,"./shenandoah.ts":j2,"./skye-boat-song.ts":D2,"./someone-like-you.ts":_2,"./stand-by-me-einfach.ts":T2,"./stand-by-me.ts":z2,"./stille-nacht.ts":M2,"./sweet-home-alabama.ts":P2,"./swing-low.ts":L2,"./take-me-home-country-roads.ts":$2,"./the-parting-glass.ts":W2,"./the-water-is-wide.ts":U2,"./the-wild-rover.ts":K2,"./viva-la-vida.ts":J2,"./wayfaring-stranger.ts":X2,"./we-wish-you-a-merry-christmas.ts":ev,"./wellerman.ts":nv,"./wenn-alle-bruennlein-fliessen.ts":iv,"./when-the-saints.ts":lv,"./whiskey-in-the-jar.ts":av,"./wish-you-were-here.ts":cv,"./wonderful-tonight.ts":hv,"./wonderwall-einfach.ts":fv,"./wonderwall.ts":gv,"./zombie.ts":vv}),Sv=Object.entries(kv).filter(([e])=>!e.endsWith("/index.ts")).map(([,e])=>({...e.default,source:e.default.source.replace(/^\n+/,"")})),wv=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],Fm=["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"],xv={C:0,"B#":0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,Fb:4,F:5,"E#":5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11,Cb:11,H:11},ll=/^([A-H])([#b]?)([^/\s]*)(?:\/([A-H][#b]?))?$/;function vr(e){const t=e.match(ll);return t?/^(m|maj|min|dim|aug|sus|add|M|\d|\+|-|°|ø|\(|\)|b|#)*$/.test(t[3]):!1}function zm(e){return xv[e]}function zc(e,t){const n=zm(e);return n===void 0?e:Fm[((n+t)%12+12)%12]}function Bs(e,t){if(!t)return e;const n=e.match(ll);if(!n)return e;const[,r,i,s,o]=n;return zc(r+i,t)+s+(o?"/"+zc(o,t):"")}function ss(e,t){return Bs(e,t)}const Hi={C:{frets:[-1,3,2,0,1,0]},C7:{frets:[-1,3,2,3,1,0]},Cmaj7:{frets:[-1,3,2,0,0,0]},D:{frets:[-1,-1,0,2,3,2]},D7:{frets:[-1,-1,0,2,1,2]},Dm:{frets:[-1,-1,0,2,3,1]},Dm7:{frets:[-1,-1,0,2,1,1]},Dsus4:{frets:[-1,-1,0,2,3,3]},D7sus4:{frets:[-1,-1,0,2,1,3]},"D6add9/F#":{frets:[2,0,0,2,0,0]},Cadd9:{frets:[-1,3,2,0,3,0]},A7sus4:{frets:[-1,0,2,0,3,0]},Dsus2:{frets:[-1,-1,0,2,3,0]},E:{frets:[0,2,2,1,0,0]},E7:{frets:[0,2,0,1,0,0]},Em:{frets:[0,2,2,0,0,0]},Em7:{frets:[0,2,0,0,0,0]},E7b9:{frets:[0,2,0,1,0,1]},Esus4:{frets:[0,2,2,2,0,0]},F:{frets:[1,3,3,2,1,1],barre:1},Fmaj7:{frets:[-1,-1,3,2,1,0]},G:{frets:[3,2,0,0,0,3]},G7:{frets:[3,2,0,0,0,1]},A:{frets:[-1,0,2,2,2,0]},A7:{frets:[-1,0,2,0,2,0]},Am:{frets:[-1,0,2,2,1,0]},Am7:{frets:[-1,0,2,0,1,0]},Am6:{frets:[-1,0,2,2,1,2]},"Am(maj7)":{frets:[-1,0,2,1,1,0]},Asus4:{frets:[-1,0,2,2,3,0]},Asus2:{frets:[-1,0,2,2,0,0]},B7:{frets:[-1,2,1,2,0,2]},Bm:{frets:[-1,2,4,4,3,2],barre:2},Bm7b5:{frets:[-1,2,3,2,3,-1]}},Av={"":[0,2,2,1,0,0],m:[0,2,2,0,0,0],7:[0,2,0,1,0,0],m7:[0,2,0,0,0,0],maj7:[0,-1,1,1,0,-1],sus4:[0,2,2,2,0,0],m6:[0,2,2,0,2,0],"m(maj7)":[0,2,1,0,0,0],"7b9":[0,2,0,1,0,1]},bv={"":[-1,0,2,2,2,0],m:[-1,0,2,2,1,0],7:[-1,0,2,0,2,0],m7:[-1,0,2,0,1,0],maj7:[-1,0,2,1,2,0],sus4:[-1,0,2,2,3,0],sus2:[-1,0,2,2,0,0],m6:[-1,0,2,2,1,2],6:[-1,0,2,2,2,2],"m(maj7)":[-1,0,2,1,1,0],m7b5:[-1,0,1,0,1,-1],"7b9":[-1,0,2,3,2,3]},Bm={min:"m","-":"m",maj:"",M:"",M7:"maj7",Δ:"maj7",mmaj7:"m(maj7)",ø:"m7b5","m7-5":"m7b5"};function Mm(e){const t=e.match(ll);if(!t)return null;const n=t[1]==="H"?"B"+t[2]:t[1]+t[2],r=zm(n);if(r===void 0)return null;const i=Bm[t[3]]??t[3];return{root:Fm[r],suffix:i,pc:r}}function Bc(e,t){return{frets:e.map(n=>n<0?-1:n+t),barre:t>0?t:void 0}}function hr(e){if(Hi[e])return Hi[e];const t=Mm(e);if(!t)return null;for(const a of[t.root+t.suffix,wv[t.pc]+t.suffix])if(Hi[a])return Hi[a];const n=Av[t.suffix],r=bv[t.suffix],i=(t.pc-4+12)%12,s=(t.pc-9+12)%12,o=[];return n&&o.push(Bc(n,i===0?12:i)),r&&o.push(Bc(r,s===0?12:s)),o.length?(o.sort((a,u)=>(a.barre??0)-(u.barre??0)),o[0]):null}function xt(e){const t=Mm(e);return t?t.root+t.suffix:e}function Zr(e){const t=e.match(ll);if(!t)return e;const n=t[1]+t[2],r=Bm[t[3]]??t[3];let i="";return/^(m(?!aj)|min|dim|°|ø)/.test(r)?i="m":/^(7|9|11|13)/.test(r)&&(i="7"),n+i}function Om(e){const t=hr(e);return!!t&&!t.barre&&Math.max(...t.frets)<=3}function Cv(e){const t=[...new Set(e.map(xt))];let n={capo:0,easy:-1};for(let r=0;r<=7;r++){const i=t.filter(s=>Om(Bs(s,-r))).length/Math.max(1,t.length);i-r*.01>n.easy-n.capo*.01&&(n={capo:r,easy:i})}return n}const Ya=["C","D","E","G","A","Am","Em","Dm","E7","A7","D7","G7","B7","C7","F","Bm","Fmaj7","Cmaj7","Am7","Em7","Dm7","Asus2","Asus4","Dsus2","Dsus4","Esus4","F#m","Bb","Cm","Gm","Fm","B","F#","C#m","Eb","Ab"],jv={beginner:["C","D","E","G","A","Am","Em","Dm","E7","A7","D7","G7"],intermediate:["C","D","E","G","A","Am","Em","Dm","E7","A7","D7","G7","B7","C7","F","Bm","Fmaj7","Am7","Em7","Dm7","Cmaj7","Dsus4","Asus2"],advanced:Ya},Mc=/^\{\s*([a-z_]+)\s*(?::\s*(.*?))?\s*\}$/i;function Xa(e,t=0,n){var a;const r=[];let i=!1;const s=e.replace(/\r\n?/g,`
`).split(`
`),o=u=>n?n(Bs(u,t)):Bs(u,t);for(let u=0;u<s.length;u++){const c=s[u].replace(/\s+$/,""),m=c.trim();if(!m){r.push({kind:"empty"});continue}const f=m.match(Mc);if(f){const p=f[1].toLowerCase(),y=f[2]??"";p==="soc"||p==="start_of_chorus"?(i=!0,r.push({kind:"section",label:y||"Refrain"})):p==="eoc"||p==="end_of_chorus"?i=!1:["c","comment","ci","comment_italic","section"].includes(p)&&r.push({kind:"section",label:y});continue}if(m.startsWith("#")){r.push({kind:"comment",text:m.replace(/^#\s?/,""),chorus:i});continue}if(wn(c)){const p=((a=s[u+1])==null?void 0:a.replace(/\s+$/,""))??"",y=p.trim()&&!wn(p)&&!Mc.test(p.trim())&&!p.trim().startsWith("#")&&!p.includes("[")&&!on(p);r.push({kind:"lyrics",segments:Gv(c,y?p:"",o),chorus:i}),y&&u++;continue}r.push({kind:"lyrics",segments:Dv(c,o),chorus:i})}return r}function wn(e){if(e.includes("[")||on(e))return!1;const t=e.trim().split(/\s+/).filter(n=>n&&n!=="|");return t.length>0&&t.every(vr)}function Gv(e,t,n){const r=[],i=/\S+/g;let s;for(;s=i.exec(e);)s[0]!=="|"&&r.push({pos:s.index,name:s[0]});if(!t)return r.map(m=>({chord:n(m.name),text:""}));const o=Math.max(t.length,r[r.length-1].pos+1),a=t.padEnd(o," "),u=[],c=(m,f)=>{(m.match(/\S+\s*|\s+/g)??[""]).forEach((y,k)=>u.push({chord:k===0?f:void 0,text:y}))};return r[0].pos>0&&c(a.slice(0,r[0].pos)),r.forEach((m,f)=>{var p;return c(a.slice(m.pos,((p=r[f+1])==null?void 0:p.pos)??o).replace(/\s+$/," "),n(m.name))}),u}function Dv(e,t){const n=[],r=/\[([^\]]+)\]/g;let i=0,s,o;const a=(c,m)=>{(c.match(/\S+\s*|\s+/g)??[""]).forEach((p,y)=>n.push({chord:y===0?m:void 0,text:p}))};for(;o=r.exec(e);){const c=e.slice(i,o.index);(c||s!==void 0)&&a(c,s),s=t(o[1].trim()),i=r.lastIndex}const u=e.slice(i);return(u||s!==void 0)&&a(u,s),n}function pi(e,t=0,n){const r=[];for(const i of Xa(e,t,n))if(i.kind==="lyrics")for(const s of i.segments)s.chord&&vr(s.chord)&&r.push(s.chord);return[...new Set(r)]}function Ev(e){return e.type==="chords"?pi(e.source):qa(e.source)}const _v=/^\s*[eBGDAEbgdah]?\s*\|/;function on(e){return _v.test(e)&&/[-|]{3,}/.test(e)}function qa(e){const t=[];for(const n of e.split(`
`)){if(on(n))continue;const r=n.trim().split(/\s+/).filter(Boolean);r.length&&r.every(vr)&&!/^\s*\[/.test(n)&&t.push(...r)}return[...new Set(t)]}const Pm=[{id:"bass",label:"Bass",low:"E2",high:"C4",hint:"Tiefe Männerstimme"},{id:"bariton",label:"Bariton",low:"A2",high:"F4",hint:"Mittlere Männerstimme – die häufigste"},{id:"tenor",label:"Tenor",low:"C3",high:"A4",hint:"Hohe Männerstimme"},{id:"alt",label:"Alt",low:"F3",high:"D5",hint:"Tiefe Frauenstimme"},{id:"mezzo",label:"Mezzosopran",low:"A3",high:"F5",hint:"Mittlere Frauenstimme – die häufigste"},{id:"sopran",label:"Sopran",low:"C4",high:"A5",hint:"Hohe Frauenstimme"}],Nv={C:0,D:2,E:4,F:5,G:7,A:9,B:11,H:11},Tv=["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];function Ue(e){const t=e.trim().match(/^([A-Ha-h])([#b]?)(-?\d)$/);if(!t)return null;const n=Nv[t[1].toUpperCase()]+(t[2]==="#"?1:t[2]==="b"?-1:0);return(Number(t[3])+1)*12+n}function dt(e){return Tv[(e%12+12)%12]+(Math.floor(e/12)-1)}function ol(e){const t=e.voiceLow?Ue(e.voiceLow):null,n=e.voiceHigh?Ue(e.voiceHigh):null;if(t!=null&&n!=null&&n>t)return[t,n];const r=Pm.find(i=>i.id===e.voice);return r?[Ue(r.low),Ue(r.high)]:null}function Fv(e,t,n,r){let i=null,s=1/0;for(let o=-6;o<=6;o++)for(const a of[0,-12,12]){const u=e+o+a,c=t+o+a,m=Math.max(0,n-u)+Math.max(0,c-r),f=Math.abs((u+c)/2-(n+r)/2),p=m*1e3+Math.abs(o)*10+(a?25:0)+f*.5;p<s&&(s=p,i={transpose:o,octave:a,fits:m===0,overflow:m,low:u,high:c})}return i}function Yo(e){if(!e.vocalRange)return null;const t=Ue(e.vocalRange[0]),n=Ue(e.vocalRange[1]);if(t==null||n==null||n<t)return null;const r=e.type==="chords"?e.capo??0:0;return[t+r,n+r]}function gi(e,t){const n=Yo(e);return!n||!t?null:Fv(n[0],n[1],t[0],t[1])}function Ms(e,t){if(!e.key)return"";const n=e.type==="chords"?e.capo??0:0;return ss(e.key,t+n)}const Os=e=>e>0?`+${e}`:`${e}`,zv=[[/^pre[- ]?chorus/i,"Pre-Chorus"],[/^post[- ]?chorus/i,"Post-Chorus"],[/^chorus|^refrain/i,"Refrain"],[/^verse|^strophe/i,"Strophe"],[/^bridge/i,"Bridge"],[/^intro/i,"Intro"],[/^outro|^ending/i,"Outro"],[/^interlude|^instrumental/i,"Zwischenspiel"],[/^solo/i,"Solo"],[/^riff/i,"Riff"],[/^hook/i,"Hook"]];function Oc(e){const t=e.trim().replace(/:$/,"");for(const[n,r]of zv)if(n.test(t))return t.replace(/^[a-z-]+(\s*[- ]?chorus)?/i,r).replace(/\s+/g," ").trim();return t}const Bv=/^(pre[- ]?chorus|post[- ]?chorus|chorus|refrain|verse|strophe|bridge|intro|outro|ending|interlude|instrumental|solo|riff|hook)\b/i,Mv=[/ultimate-?guitar/i,/^\s*(page|seite)\s*\d+\s*\/\s*\d+\s*$/i,/^\s*(difficulty|schwierigkeit|author|tabbed by|transcribed by|rating|views|last update|created)\b.*$/i,/^\s*x\s*$/i,/^\s*\*{3,}\s*$/],Ov={C:0,D:2,E:4,F:5,G:7,A:9,B:11,H:11};function Pc(e){const t=e==null?void 0:e.trim().match(/^([A-H])([#b]?)/);return t?(Ov[t[1]]+(t[2]==="#"?1:t[2]==="b"?-1:0)+12)%12:null}function Rc(e){if(/no capo|kein|ohne|none/i.test(e))return 0;const t=e.match(/\d+/);return t?Math.min(12,Number(t[0])):void 0}function nr(e){var m;const t={type:"chords",source:"",found:[],chordLines:0};let n=e.replace(/\r\n?/g,`
`).replace(/\t/g,"    ").replace(/ /g," ").replace(/\[\/?(ch|tab)\]/gi,"").split(`
`).map(f=>f.replace(/\s+$/,""));const r=[];for(const f of n){const p=f.trim().match(/^\{\s*([a-z_]+)\s*:\s*(.*?)\s*\}$/i);if(p){const[,y,k]=p,S=y.toLowerCase();S==="title"||S==="t"?t.title=k:S==="artist"||S==="subtitle"||S==="st"||S==="composer"?t.artist??(t.artist=k):S==="key"?t.key=k:S==="capo"?t.capo=Rc(k):S==="time"?t.timeSignature=k:S==="tempo"?t.tempo=Number(k)||void 0:r.push(f);continue}r.push(f)}n=r;const i=n.findIndex(f=>wn(f)||on(f)||/\[[A-H][^\]]*\]/.test(f)||/^\s*\[[^\]]+\]\s*$/.test(f)),s=i<0?Math.min(n.length,6):i,o=[];n.forEach((f,p)=>{const y=f.trim();if(Mv.some(S=>S.test(y)))return;let k;if(k=y.match(/^(capo|kapo|kapodaster)\s*[:\-]?\s*(.*)$/i)){const S=Rc(k[2]);if(S!==void 0){t.capo=S;return}}if(k=y.match(/^(title|titel)\s*:\s*(.+)$/i)){t.title=k[2].trim();return}if(k=y.match(/^(artist|interpret|author|autor|by)\s*:\s*(.+)$/i)){t.artist=k[2].trim();return}if(k=y.match(/^(key|tonart)\s*[:\-]\s*([A-H][#b]?m?)\b/i)){t.key=k[2];return}if(k=y.match(/^(tuning|stimmung)\s*[:\-]\s*(.+)$/i)){/standard|e a d g b e|eadgbe/i.test(k[2])||(t.tuning=k[2].trim());return}if(k=y.match(/^(tempo|bpm)\s*[:\-]?\s*(\d{2,3})/i)){t.tempo=Number(k[2]);return}if(p<s&&y){if(k=y.match(/^(.+?)\s+(?:chords|tabs?|akkorde|ukulele chords|guitar pro)\s+(?:by|von)\s+(.+)$/i)){t.title??(t.title=k[1].trim()),t.artist??(t.artist=k[2].trim());return}if(!t.title&&(k=y.match(/^([^[\]{}]+?)\s+[-–—]\s+([^[\]{}]+)$/))&&!wn(y)){t.artist??(t.artist=k[1].trim()),t.title=k[2].trim();return}if(!t.title&&p===n.findIndex(S=>S.trim())&&y.length<60&&!wn(y)&&!/[.!?,]$/.test(y)){t.title=y;return}}if((k=y.match(/^\[([^\]]+)\]$/))&&!vr(k[1].trim())){o.push(`{c: ${Oc(k[1])}}`);return}if(Bv.test(y)&&/^[A-Za-zäöüÄÖÜ\- ]+\s*\d*\s*:?\s*(x\s*\d+)?$/.test(y)&&y.length<30){o.push(`{c: ${Oc(y)}}`);return}if(/^(strumming|anschlag|pattern)\b/i.test(y)){o.push("# "+y);return}o.push(f)});const a=o.join(`
`).replace(/\n{3,}/g,`

`).replace(/^\n+|\n+$/g,""),u=a.split(`
`),c=u.filter(on).length;if(t.chordLines=u.filter(f=>wn(f)||/\[[A-H][^\]]*\]\S/.test(f)).length,t.type=c>=6&&c>t.chordLines*2?"tab":"chords",t.source=a,!t.key&&t.type==="chords"){const f=pi(a)[0];f&&(t.key=(m=f.match(/^[A-H][#b]?m?(?!aj)/))==null?void 0:m[0])}return t.title&&t.found.push(`Titel „${t.title}“`),t.artist&&t.found.push(`Interpret ${t.artist}`),t.key&&t.found.push(`Tonart ${t.key}`),t.capo&&t.found.push(`Kapo ${t.capo}`),t.tuning&&t.found.push(`Stimmung ${t.tuning}`),t.chordLines&&t.found.push(`${t.chordLines} Zeilen mit Akkorden`),t.type==="tab"&&t.found.push("Tab erkannt"),t}function rr(e,t,n){if(!t)return;const r=_e(t).replace(/[^a-z0-9]/g,""),i=e.filter(o=>!o.custom&&_e(o.title).replace(/[^a-z0-9]/g,"")===r);if(!i.length)return;const s=n?_e(n):"";return i.find(o=>s&&_e(o.artist).includes(s))??i.find(o=>o.chordsOnly)??i[0]}function Pv(e,t,n=0){if(!e.vocalRange)return;const r=Pc(e.key),i=Pc(t),s=e.capo??0;let o=0;r!=null&&i!=null&&(o=((i+n-(r+s))%12+12)%12,o>6&&(o-=12));const a=s-n+o,u=Ue(e.vocalRange[0]),c=Ue(e.vocalRange[1]);return u==null||c==null?void 0:[dt(u+a),dt(c+a)]}function eu(e,t,n={}){const r=n.key??e.key??(t==null?void 0:t.key),i=n.capo??e.capo??(e.key?0:t==null?void 0:t.capo);return{id:"",title:e.title??(t==null?void 0:t.title)??"Ohne Titel",artist:e.artist??(t==null?void 0:t.artist)??"Unbekannt",difficulty:(t==null?void 0:t.difficulty)??"intermediate",type:e.type,key:r,capo:i||void 0,tuning:e.tuning??(t==null?void 0:t.tuning),timeSignature:e.timeSignature??(t==null?void 0:t.timeSignature),tempo:e.tempo??(t==null?void 0:t.tempo),group:t?Ie(t):void 0,version:t?"Mit Text":void 0,genre:t==null?void 0:t.genre,album:t==null?void 0:t.album,year:t==null?void 0:t.year,vocalRange:t?Pv(t,r,i??0):void 0,notes:t==null?void 0:t.notes,source:e.source,...n}}function tu(e,t,n){const r="eigen-"+(n(t)||"song");let i=r,s=2;for(;e.some(o=>o.id===i);)i=`${r}-${s++}`;return i}const Xo="saitenblatt.collect.active",Rv=3*60*60*1e3;function Lc(e=!0){try{e?localStorage.setItem(Xo,String(Date.now())):localStorage.removeItem(Xo)}catch{}}function Lv(e=Date.now()){try{return e-(Number(localStorage.getItem(Xo))||0)<Rv}catch{return!1}}function Iv(e){return"https://www.google.com/search?q="+encodeURIComponent(`${e.title} ${ze(e.artist)} chords`)}function $v(e){return e.split(/\s+[@|•]\s+|\s+[-–—]\s+(?=[^-–—]*\b(?:com|de|net|org|tabs?|guitar|chords?|akkorde)\b[^-–—]*$)/i)[0].trim()}function Hv(e,t,n,r){const i=rr(t,e.title,e.artist);if(i)return{base:i,how:"match"};const s=rr(n,e.title,e.artist);if(s)return{base:s,how:"match"};if(r){const o=_e(e.title??""),a=_e(r.title);if(!o||o.includes(a)||a.includes(o))return{base:r,how:"current"}}return{how:"none"}}function Wv(e,t){return eu(e,t.base,t.base?{title:t.base.title,artist:t.base.artist}:{})}const Rm="saitenblatt.lastBackup",nu="saitenblatt.shared",mr="saitenblatt:keep";let Ic=!1;function $c(){var e,t;Ic||(Ic=!0,(t=(e=navigator.storage)==null?void 0:e.persist)==null||t.call(e).then(()=>window.dispatchEvent(new Event(mr))).catch(()=>{}))}function Vv(){return Number(localStorage.getItem(Rm))||0}function Uv(){try{localStorage.setItem(Rm,String(Date.now()))}catch{}window.dispatchEvent(new Event(mr))}const Qv=24*60*60*1e3;function Kv(e,t=Vv(),n=Date.now()){const r=e.filter(s=>(s.updatedAt??0)>t).length,i=r>=3||r>0&&n-t>14*Qv;return{changed:r,due:i,since:t}}function Hc(){var t;let e=0;try{for(let n=0;n<localStorage.length;n++){const r=localStorage.key(n);r.startsWith("saitenblatt.")&&(e+=(r.length+(((t=localStorage.getItem(r))==null?void 0:t.length)??0))*2)}}catch{}return{persisted:null,usedKB:Math.round(e/1024)}}function Zv(){const[e,t]=v.useState(Hc);return v.useEffect(()=>{let n=!0;const r=()=>{var o,a;const i=Hc(),s=(a=(o=navigator.storage)==null?void 0:o.persisted)==null?void 0:a.call(o);if(!s)return t(i);s.then(u=>n&&t({...i,persisted:u})).catch(()=>n&&t(i))};return r(),window.addEventListener(mr,r),window.addEventListener("saitenblatt:songs",r),()=>{n=!1,window.removeEventListener(mr,r),window.removeEventListener("saitenblatt:songs",r)}},[]),e}function Jv(e=window.location){const t=new URLSearchParams(e.search),n=t.get("text")??"",r=$v(t.get("title")??"");if(!n.trim()&&!r.trim())return;const i=r&&!n.includes(r)?`${r}
${n}`:n||r;try{sessionStorage.setItem(nu,i)}catch{}history.replaceState(null,"",e.pathname+(Lv()?"#/sammeln":"#/einfuegen"))}function Lm(){try{return sessionStorage.getItem(nu)??""}catch{return""}}function Im(){try{sessionStorage.removeItem(nu)}catch{}}function ru(e,t,n,r=!1){const i=new Set(e.filter(u=>u.custom).map(Ie)),s=new Map;for(const u of n)for(const c of u.songIds)s.has(c)||s.set(c,u.name);const o=[];for(const u of e){if(u.custom||!u.chordsOnly||i.has(Ie(u)))continue;const c=t.status[u.id],m=s.get(u.id),f=t.views[u.id];let p=null;c==="learning"?p={song:u,reason:"Übe ich",rank:0}:c==="mastered"?p={song:u,reason:"Kann ich",rank:1}:m?p={song:u,reason:`In „${m}“`,rank:2}:f?p={song:u,reason:"Zuletzt angesehen",rank:3}:r&&(p={song:u,reason:"",rank:9}),p&&o.push(p)}const a=new Set;return o.sort((u,c)=>{var m,f;return u.rank-c.rank||(((m=t.views[c.song.id])==null?void 0:m.last)??0)-(((f=t.views[u.song.id])==null?void 0:f.last)??0)||u.song.title.localeCompare(c.song.title,"de")}).filter(u=>{const c=Ie(u.song);return a.has(c)?!1:(a.add(c),!0)})}const $m="saitenblatt.customSongs.v1";function _r(){try{const e=localStorage.getItem($m),t=e?JSON.parse(e):[];return Array.isArray(t)?t.filter(Hm):[]}catch{return[]}}function Rl(e){let t=!0;try{localStorage.setItem($m,JSON.stringify(e))}catch{t=!1}return window.dispatchEvent(new Event("saitenblatt:songs")),t}function Hm(e){const t=e;return!!t&&typeof t.id=="string"&&typeof t.title=="string"&&typeof t.source=="string"&&we.includes(t.difficulty)&&(t.type==="chords"||t.type==="tab")}function Qt(e){return e.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"song"}function Yv(){const[e,t]=v.useState(_r);v.useEffect(()=>{const s=()=>t(_r());return window.addEventListener("saitenblatt:songs",s),window.addEventListener("storage",s),()=>{window.removeEventListener("saitenblatt:songs",s),window.removeEventListener("storage",s)}},[]);const n=v.useCallback(s=>{const o=_r(),a=o.findIndex(c=>c.id===s.id),u={...s,custom:!0,updatedAt:Date.now()};return a>=0?o[a]=u:o.push(u),$c(),Rl(o)},[]),r=v.useCallback(s=>{Rl(_r().filter(o=>o.id!==s))},[]),i=v.useCallback(s=>{const o=_r();for(const a of s){const u={...a,custom:!0,updatedAt:a.updatedAt??Date.now()},c=o.findIndex(m=>m.id===a.id);c>=0?o[c]=u:o.push(u)}return $c(),Rl(o)?s.length:0},[]);return{songs:e,save:n,remove:r,importMany:i}}function Xe(e,t){const[n,r]=v.useState(()=>{try{const i=localStorage.getItem("saitenblatt."+e);return i===null?t:JSON.parse(i)}catch{return t}});return v.useEffect(()=>{try{localStorage.setItem("saitenblatt."+e,JSON.stringify(n))}catch{}},[e,n]),[n,r]}const Ie=e=>e.group??e.id;function Ae(){const e=Yv();return{all:v.useMemo(()=>[...e.songs.map(n=>n.genre?{...n,genre:J0(n.genre)}:n),...Sv],[e.songs]),custom:e}}function Xv(e,t){const n=Ie(t);return e.filter(r=>Ie(r)===n).sort((r,i)=>we.indexOf(r.difficulty)-we.indexOf(i.difficulty))}function Ps(e){const t=new Map;for(const n of e){const r=Ie(n),i=t.get(r);i?i.versions.push(n):t.set(r,{key:r,title:n.title,artist:n.artist,versions:[n]})}for(const n of t.values())n.versions.sort((r,i)=>we.indexOf(r.difficulty)-we.indexOf(i.difficulty));return[...t.values()]}function _e(e){return e.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/ß/g,"ss")}function ls(e,t){const n=_e(e);return _e(t).split(/\s+/).filter(Boolean).every(r=>n.includes(r))}function ze(e){return e.split("·")[0].replace(/\(.*?\)/g,"").trim()||e}const os=e=>`/interpret/${encodeURIComponent(ze(e))}`;function qo(e,t){const n=_e(t);return e.filter(r=>_e(ze(r.artist))===n)}function al({compact:e}){return l.jsxs("p",{className:"private-notice"+(e?" compact":""),children:[l.jsx("span",{"aria-hidden":!0,children:"🔒"})," ",l.jsxs("span",{children:["Eigene und importierte Songs werden nur lokal in deinem Browser gespeichert und nicht geteilt oder hochgeladen. Urheberrechtlich geschützte Songs (Text, Melodie) darfst du hier nur für deinen privaten Gebrauch speichern. Weitergeben oder veröffentlichen ist ohne Lizenz nicht erlaubt. ",l.jsx(P,{to:"/ueber",children:"Mehr dazu"})]})]})}function iu({song:e}){return e.custom?l.jsx("span",{className:"tag tag-private",title:"Eigener Song: nur in diesem Browser gespeichert, wird nicht geteilt",children:"🔒 Privat, nur auf diesem Gerät"}):e.chordsOnly?l.jsx("span",{className:"tag tag-chartonly",title:"Nur Akkorde, Ablauf und Rhythmus, ohne Liedtext",children:"Akkord-Chart"}):l.jsx("span",{className:"tag tag-pd",title:"Gemeinfreier Song in eigenem Arrangement",children:"Gemeinfrei"})}function su({group:e,hideArtist:t,status:n}){var o;const r=e.versions[0],i=e.versions.find(a=>a.custom)??r,s=e.versions.map(a=>n==null?void 0:n(a.id)).find(Boolean);return l.jsxs("li",{className:"group-row",children:[l.jsxs("div",{className:"group-main",children:[l.jsxs(P,{to:`/song/${i.id}`,className:"group-title-link",children:[e.title,s&&l.jsx("span",{className:"status-dot "+s,title:s==="mastered"?"Kann ich":"Übe ich"})]}),l.jsxs("span",{className:"group-sub",children:[!t&&l.jsx(P,{to:os(e.artist),className:"artist-link",children:ze(e.artist)}),((o=r.genre)==null?void 0:o[0])&&l.jsx("span",{children:r.genre[0]}),(i.custom||i.chordsOnly)&&l.jsx(iu,{song:i})]})]}),l.jsx("div",{className:"group-versions",children:e.versions.map(a=>l.jsxs(P,{to:`/song/${a.id}`,className:"version-pill",title:`${a.version??ln[a.type]} · ${At[a.difficulty]}`,children:[l.jsx(st,{level:a.difficulty,compact:!0}),l.jsx("span",{children:e.versions.length>1?a.version??ln[a.type]:At[a.difficulty]})]},a.id))})]})}const Wc=new Map;function fr(e){const t=e.id+":"+e.source.length;let n=Wc.get(t);return n||(n=[...new Set(Ev(e).map(xt))],Wc.set(t,n)),n}function Wm(e,t){return fr(e).filter(n=>!t.has(n)&&!t.has(xt(Zr(n))))}function Vc(e,t,n,r){const i=we.indexOf(t.level),s=we.indexOf(e.difficulty)-i,o=Wm(e,r),a=[];let u=100;s===0?a.push("passt zu deinem Level"):s===1?a.push("eine Stufe über deinem Level"):s<0&&a.push("leichter als dein Level – gut zum Festigen"),u-=s>0?s*30:-s*12;const c=fr(e).length;c&&!o.length?(a.push(c===1?"du kennst den Akkord":`du kennst alle ${c} Akkorde`),u+=10):o.length&&(a.push(`neu: ${o.join(", ")}`),u-=o.length*18),t.types.includes(e.type)||(u-=25);const m=n.status[e.id];return m==="learning"&&(a.unshift("du übst ihn gerade"),u+=20),m==="mastered"&&(u-=80),n.views[e.id]||(u+=6),{song:e,score:u,reasons:a,missing:o,levelDiff:s}}function qv(e,t,n,r){const i=new Set(t.knownChords.map(xt)),o=e.map(g=>Vc(g,t,n,i)).filter(g=>n.status[g.song.id]!=="mastered"&&t.types.includes(g.song.type)),a=(g,w)=>w.score-g.score,u=o.filter(g=>!g.missing.length&&g.levelDiff<=0).sort(a),c=o.filter(g=>g.missing.length===1&&g.levelDiff<=1).sort(a),m=o.filter(g=>g.levelDiff===1&&g.missing.length<=2).sort(a),f=new Set([...Object.keys(n.status),...r]),p=[];for(const g of f){const w=e.find(j=>j.id===g);if(!w)continue;const b=we.indexOf(w.difficulty),E=e.filter(j=>Ie(j)===Ie(w)&&we.indexOf(j.difficulty)>b&&n.status[j.id]!=="mastered").sort((j,D)=>we.indexOf(j.difficulty)-we.indexOf(D.difficulty))[0];if(E&&!p.some(j=>j.song.id===E.id)){const j=Vc(E,t,n,i);j.reasons.unshift(`nächste Stufe von „${w.title}“`),p.push(j)}}const y=e.filter(g=>f.has(g.id)),k=new Set(y.map(g=>ze(g.artist))),S=new Set(y.map(Ie)),x=o.filter(g=>!f.has(g.song.id)&&!S.has(Ie(g.song))&&k.has(ze(g.song.artist))).map(g=>({...g,reasons:[`auch von ${ze(g.song.artist)}`,...g.reasons]})).sort(a),d=new Map;for(const g of o)if(g.missing.length===1&&g.levelDiff<=1){const w=g.missing[0];d.set(w,[...d.get(w)??[],g.song])}const h=[...d.entries()].map(([g,w])=>({chord:g,songs:w})).sort((g,w)=>w.songs.length-g.songs.length).slice(0,6);return{playNow:u,oneNewChord:c,challenge:m,nextLevel:p,similar:x,unlockChords:h}}const e7="saitenblatt.profile.v1",t7="saitenblatt.stats.v1",n7={onboarded:!1,level:"beginner",knownChords:[],types:["chords","tab"],leftHanded:!1};function Ll(e,t){try{const n=localStorage.getItem(e);return n?{...t,...JSON.parse(n)}:t}catch{return t}}function r7(e,t,n){try{localStorage.setItem(e,JSON.stringify(t))}catch{}window.dispatchEvent(new Event(n))}function Vm(e,t,n){const[r,i]=v.useState(()=>Ll(e,t));v.useEffect(()=>{const o=()=>i(Ll(e,t));return window.addEventListener(n,o),window.addEventListener("storage",o),()=>{window.removeEventListener(n,o),window.removeEventListener("storage",o)}},[e,n]);const s=v.useCallback(o=>r7(e,o(Ll(e,t)),n),[e,n]);return[r,s]}function Ot(){const[e,t]=Vm(e7,n7,"saitenblatt:profile"),n=v.useCallback(s=>t(o=>({...o,...s})),[t]),r=v.useCallback(s=>t(o=>({...o,knownChords:o.knownChords.includes(s)?o.knownChords.filter(a=>a!==s):[...o.knownChords,s]})),[t]),i=v.useCallback(s=>t(o=>({...o,knownChords:[...new Set([...o.knownChords,...s])]})),[t]);return{profile:e,setProfile:n,toggleChord:r,addChords:i}}function Fn(){const[e,t]=Vm(t7,{status:{},views:{}},"saitenblatt:stats"),n=v.useCallback(i=>t(s=>{var o;return{...s,views:{...s.views,[i]:{count:(((o=s.views[i])==null?void 0:o.count)??0)+1,last:Date.now()}}}}),[t]),r=v.useCallback((i,s)=>t(o=>{const a={...o.status};return s?a[i]=s:delete a[i],{...o,status:a}}),[t]);return{stats:e,recordView:n,setStatus:r}}const Um="saitenblatt.lists.v1",kt="favoriten";function Il(){let e=[];try{const t=JSON.parse(localStorage.getItem(Um)??"[]");Array.isArray(t)&&(e=t.filter(Qm))}catch{}return e.some(t=>t.id===kt)||e.unshift({id:kt,name:"Favoriten",songIds:[],createdAt:0}),e}function i7(e){try{localStorage.setItem(Um,JSON.stringify(e))}catch{}window.dispatchEvent(new Event("saitenblatt:lists"))}function Qm(e){const t=e;return!!t&&typeof t.id=="string"&&typeof t.name=="string"&&Array.isArray(t.songIds)}function pt(){const[e,t]=v.useState(Il);v.useEffect(()=>{const c=()=>t(Il());return window.addEventListener("saitenblatt:lists",c),window.addEventListener("storage",c),()=>{window.removeEventListener("saitenblatt:lists",c),window.removeEventListener("storage",c)}},[]);const n=v.useCallback(c=>i7(c(Il())),[]),r=v.useCallback((c,m=[])=>{const f="liste-"+Date.now().toString(36);return n(p=>[...p,{id:f,name:c.trim()||"Neue Liste",songIds:m,createdAt:Date.now()}]),f},[n]),i=v.useCallback((c,m)=>n(f=>f.map(p=>p.id===c?{...p,name:m.trim()||p.name}:p)),[n]),s=v.useCallback(c=>n(m=>m.filter(f=>f.id!==c||f.id===kt)),[n]),o=v.useCallback((c,m)=>n(f=>f.map(p=>p.id!==c?p:{...p,songIds:p.songIds.includes(m)?p.songIds.filter(y=>y!==m):[...p.songIds,m]})),[n]),a=v.useCallback((c,m,f)=>n(p=>p.map(y=>{if(y.id!==c)return y;const k=[...y.songIds],S=m+f;return S<0||S>=k.length?y:([k[m],k[S]]=[k[S],k[m]],{...y,songIds:k})})),[n]),u=v.useCallback(c=>n(m=>{const f=[...m];for(const p of c){const y=f.findIndex(k=>k.id===p.id);y>=0?f[y]={...f[y],name:p.name,songIds:[...new Set([...f[y].songIds,...p.songIds])]}:f.push(p)}return f}),[n]);return{lists:e,create:r,rename:i,remove:s,toggleSong:o,move:a,importMany:u}}const s7=e=>e.length>4&&e[0]===80&&e[1]===75&&e[2]===3&&e[3]===4;async function l7(e){const t=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(t).arrayBuffer())}async function o7(e){const t=new DataView(e.buffer,e.byteOffset,e.byteLength);let n=-1;for(let a=e.length-22;a>=Math.max(0,e.length-65557);a--)if(t.getUint32(a,!0)===101010256){n=a;break}if(n<0)throw new Error("Kein gültiges ZIP-Archiv.");const r=t.getUint16(n+10,!0);let i=t.getUint32(n+16,!0);const s=[],o=new TextDecoder;for(let a=0;a<r&&t.getUint32(i,!0)===33639248;a++){const u=t.getUint16(i+10,!0),c=t.getUint32(i+20,!0),m=t.getUint16(i+28,!0),f=t.getUint16(i+30,!0),p=t.getUint16(i+32,!0),y=t.getUint32(i+42,!0),k=o.decode(e.subarray(i+46,i+46+m));if(i+=46+m+f+p,k.endsWith("/")||k.startsWith("__MACOSX/"))continue;const S=y+30+t.getUint16(y+26,!0)+t.getUint16(y+28,!0),x=e.subarray(S,S+c);u===0?s.push({name:k,data:x.slice()}):u===8&&s.push({name:k,data:await l7(x)})}return s}const a7=(()=>{const e=new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let r=0;r<8;r++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n>>>0}return e})();function u7(e){let t=4294967295;for(let n=0;n<e.length;n++)t=a7[(t^e[n])&255]^t>>>8;return(t^4294967295)>>>0}function c7(e){const t=new TextEncoder,n=[],r=[];let i=0;for(const m of e){const f=t.encode(m.name),p=t.encode(m.text),y=u7(p),k=new DataView(new ArrayBuffer(30));k.setUint32(0,67324752,!0),k.setUint16(4,20,!0),k.setUint16(6,2048,!0),k.setUint32(14,y,!0),k.setUint32(18,p.length,!0),k.setUint32(22,p.length,!0),k.setUint16(26,f.length,!0),n.push(new Uint8Array(k.buffer),f,p);const S=new DataView(new ArrayBuffer(46));S.setUint32(0,33639248,!0),S.setUint16(4,20,!0),S.setUint16(6,20,!0),S.setUint16(8,2048,!0),S.setUint32(16,y,!0),S.setUint32(20,p.length,!0),S.setUint32(24,p.length,!0),S.setUint16(28,f.length,!0),S.setUint32(42,i,!0),r.push(new Uint8Array(S.buffer),f),i+=30+f.length+p.length}const s=r.reduce((m,f)=>m+f.length,0),o=new DataView(new ArrayBuffer(22));o.setUint32(0,101010256,!0),o.setUint16(8,e.length,!0),o.setUint16(10,e.length,!0),o.setUint32(12,s,!0),o.setUint32(16,i,!0);const a=[...n,...r,new Uint8Array(o.buffer)],u=new Uint8Array(a.reduce((m,f)=>m+f.length,0));let c=0;for(const m of a)u.set(m,c),c+=m.length;return u}const d7={freestrummer:"FreeStrummer-Sicherung",chordpro:"ChordPro",onsong:"OnSong",opensong:"OpenSong",openlyrics:"OpenLyrics","songbook-json":"Songbook-Export",text:"Akkordblatt (Text)",unsupported:"nicht unterstützt"},Uc=[[/\.pdf$/i,"PDF lässt sich nicht auslesen. Öffne es, markiere den Text und füge ihn ein."],[/\.(gp|gp3|gp4|gp5|gpx|ptb)$/i,"Guitar-Pro-Dateien werden noch nicht unterstützt."],[/\.(mid|midi|mp3|wav|m4a)$/i,"Audio- und MIDI-Dateien enthalten kein Akkordblatt."],[/\.(jpe?g|png|heic|gif|webp)$/i,"Bilder (Fotos von Noten) lassen sich nicht auslesen."],[/\.(docx?|pages|odt|rtf)$/i,"Textdokumente bitte als .txt speichern oder den Text kopieren."]],h7=e=>e.replace(/^.*\//,"").replace(/\.[^.]+$/,"").replace(/[_]+/g," ").replace(/\s+/g," ").trim(),m7=e=>/^\s*\{\s*(title|t|artist|subtitle|st|soc|start_of_chorus|c|comment)\s*[:}]/im.test(e),f7=e=>/^\s*(key|capo|tempo|time|artist|author)\s*:\s*\S/im.test(e)&&/^\s*(verse|chorus|bridge|intro|pre-?chorus|tag)\s*\d*\s*:\s*$/im.test(e);function Km(e){return e.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&#(\d+);/g,(t,n)=>String.fromCharCode(Number(n))).replace(/&amp;/g,"&")}const yn=(e,t)=>{const n=e.match(new RegExp(`<${t}(?:\\s[^>]*)?>([\\s\\S]*?)</${t}>`,"i"));return n?Km(n[1]).trim():""},p7={V:"Verse",C:"Chorus",B:"Bridge",P:"Pre-Chorus",T:"Tag",I:"Intro",O:"Outro"};function g7(e){const t=[`Title: ${yn(e,"title")}`],n=yn(e,"author");n&&t.push(`Artist: ${n}`);const r=yn(e,"key");r&&t.push(`Key: ${r}`);const i=yn(e,"capo");i&&i!=="0"&&t.push(`Capo: ${i}`);const s=yn(e,"lyrics").split(`
`).map(o=>{const a=o.match(/^\[([A-Z])(\d*)\]\s*$/);return a?`[${p7[a[1]]??a[1]}${a[2]?" "+a[2]:""}]`:o.startsWith(".")?o.slice(1):o.startsWith(";")?"":o.replace(/^ /,"").replace(/\|/g,"")});return[...t,"",...s].join(`
`)}const y7={v:"Verse",c:"Chorus",b:"Bridge",p:"Pre-Chorus",i:"Intro",e:"Outro",o:"Outro"};function v7(e){var s;const t=[`Title: ${yn(e,"title")}`],n=yn(e,"author");n&&t.push(`Artist: ${n}`);const r=(s=e.match(/<key>([^<]+)<\/key>/i))==null?void 0:s[1];r&&t.push(`Key: ${r}`);const i=[...t,""];for(const o of e.matchAll(/<verse\s+[^>]*name="([a-z]+)(\d*)[a-z]?"[^>]*>([\s\S]*?)<\/verse>/gi)){i.push(`[${y7[o[1].toLowerCase()]??o[1]}${o[2]?" "+o[2]:""}]`);const a=o[3].replace(/<chord\s+name="([^"]+)"\s*\/>/gi,"[$1]").replace(/<chord\s+root="([^"]+)"[^>]*\/>/gi,"[$1]").replace(/<br\s*\/?>/gi,`
`).replace(/<\/?lines[^>]*>/gi,`
`).replace(/<[^>]+>/g,"");i.push(...Km(a).split(`
`).map(u=>u.trim()).filter(Boolean),"")}return i.join(`
`)}function k7(e){try{return JSON.parse(e)}catch{const t=e.search(/[[{]/);return t>0?JSON.parse(e.slice(t)):void 0}}const Nr=(e,...t)=>{for(const n of t){const r=e[n]??e[n[0].toUpperCase()+n.slice(1)];if(typeof r=="string"&&r.trim())return r;if(typeof r=="number")return String(r)}return""};function S7(e){const t=Array.isArray(e)?e:e&&typeof e=="object"?Object.values(e).find(n=>Array.isArray(n)&&n.some(r=>r&&typeof r=="object")):void 0;return t?t.filter(n=>!!n&&typeof n=="object").map(n=>({title:Nr(n,"title","name"),artist:Nr(n,"artist","author","subtitle","composer"),content:Nr(n,"content","chordpro","lyrics","body","text","source"),key:Nr(n,"key"),capo:Nr(n,"capo")})).filter(n=>n.title&&n.content):[]}function w7(e,t){const n=t,i=(Array.isArray(n)?n:Array.isArray(n==null?void 0:n.songs)?n.songs:[]).filter(Hm),s=!Array.isArray(n)&&Array.isArray(n==null?void 0:n.lists)?n.lists.filter(Qm):[];if(i.length||s.length){const a=!Array.isArray(n)&&(n!=null&&n.settings)&&typeof n.settings=="object"?n.settings:{};return[{name:e,format:"freestrummer",backup:{songs:i,lists:s,settings:a}}]}const o=S7(t);return o.length?o.map(a=>{const u=[`Title: ${a.title}`,a.artist&&`Artist: ${a.artist}`,a.key&&`Key: ${a.key}`,a.capo&&a.capo!=="0"&&`Capo: ${a.capo}`];return{name:`${e} · ${a.title}`,format:"songbook-json",sheet:nr([...u.filter(Boolean),"",a.content].join(`
`))}}):[{name:e,format:"unsupported",reason:"In dieser JSON-Datei wurden keine Songs gefunden."}]}function x7(e,t){const n=t.replace(/^﻿/,""),r=n.trim();if(!r)return[{name:e,format:"unsupported",reason:"Die Datei ist leer."}];if(/^[[{]/.test(r)||/^\d+(\.\d+)*\s*\n\s*[[{]/.test(r))try{const o=k7(r);if(o!==void 0)return w7(e,o)}catch{}if(/^<\?xml|^<song[\s>]/i.test(r))return/openlyrics/i.test(r)?[{name:e,format:"openlyrics",sheet:$l(nr(v7(r)),e)}]:/<lyrics>/i.test(r)?[{name:e,format:"opensong",sheet:$l(nr(g7(r)),e)}]:[{name:e,format:"unsupported",reason:"Unbekanntes XML-Format."}];const i=m7(r)||/\.(cho|chordpro|chopro|crd|pro)$/i.test(e)?"chordpro":f7(r)||/\.onsong$/i.test(e)?"onsong":"text",s=$l(nr(n),e);return!s.chordLines&&s.type==="chords"?[{name:e,format:"unsupported",reason:"Keine Akkorde gefunden."}]:[{name:e,format:i,sheet:s}]}function $l(e,t){if(!e.title&&t){const n=h7(t),r=n.match(/^(.+?)\s+-\s+(.+)$/);r?(e.artist??(e.artist=r[1]),e.title=r[2]):e.title=n}return e}async function Zm(e,t=0){const n=[];for(const r of e){const i=Uc.find(([s])=>s.test(r.name));if(i){n.push({name:r.name,format:"unsupported",reason:i[1]});continue}if(s7(r.bytes)){if(t>1)continue;try{const s=await o7(r.bytes);n.push(...await Zm(s.map(o=>({name:o.name,bytes:o.data})),t+1))}catch{n.push({name:r.name,format:"unsupported",reason:"Das ZIP-Archiv ließ sich nicht öffnen."})}continue}if(r.bytes.subarray(0,4).join()==="37,80,68,70"){n.push({name:r.name,format:"unsupported",reason:Uc[0][1]});continue}n.push(...x7(r.name,new TextDecoder().decode(r.bytes)))}return n}const Jm="saitenblatt.",Ym=new Set(["saitenblatt.customSongs.v1","saitenblatt.lists.v1","saitenblatt.lastBackup","saitenblatt.shared"]);function A7(){const e={};for(let t=0;t<localStorage.length;t++){const n=localStorage.key(t);n.startsWith(Jm)&&!Ym.has(n)&&(e[n]=localStorage.getItem(n)??"")}return e}function b7(e){for(const[t,n]of Object.entries(e))if(t.startsWith(Jm)&&!Ym.has(t)&&typeof n=="string")try{localStorage.setItem(t,n)}catch{}for(const t of["profile","stats","songs","lists"])window.dispatchEvent(new Event("saitenblatt:"+t))}function C7(e,t,n){return JSON.stringify({app:"freestrummer",version:3,createdAt:new Date().toISOString(),songs:e,lists:t,settings:n},null,2)}function j7(e){const t=[`{title: ${e.title}}`,`{artist: ${e.artist}}`];if(e.key&&t.push(`{key: ${e.key}}`),e.capo&&t.push(`{capo: ${e.capo}}`),e.tempo&&t.push(`{tempo: ${e.tempo}}`),e.timeSignature&&t.push(`{time: ${e.timeSignature}}`),e.type==="tab")return[...t,"","{start_of_tab}",e.source,"{end_of_tab}",""].join(`
`);const n=[];let r=!1;for(const i of Xa(e.source)){const s=(i.kind==="lyrics"||i.kind==="comment")&&i.chorus;s!==r&&i.kind!=="empty"&&(n.push(s?"{start_of_chorus}":"{end_of_chorus}"),r=s),i.kind==="section"?n.push(`{comment: ${i.label}}`):i.kind==="empty"?n.push(""):i.kind==="comment"?n.push(`{comment: ${i.text}}`):n.push(i.segments.map(o=>(o.chord?`[${o.chord}]`:"")+o.text).join(""))}return r&&n.push("{end_of_chorus}"),[...t,"",...n].join(`
`).replace(/\n{3,}/g,`

`)+`
`}function G7(e){const t=new Set;return c7(e.map(n=>{let r=`${Qt(n.artist)}-${Qt(n.title)}`;for(let i=2;t.has(r);i++)r=`${Qt(n.artist)}-${Qt(n.title)}-${i}`;return t.add(r),{name:r+".cho",text:j7(n)}}))}async function Xm(e,t,n){var u;const r=new File([t],e,{type:n}),i=navigator;if(matchMedia("(pointer: coarse)").matches&&((u=i.canShare)!=null&&u.call(i,{files:[r]})))try{return await navigator.share({files:[r],title:e}),"shared"}catch(c){if(c.name==="AbortError")return"cancelled"}const o=URL.createObjectURL(r),a=document.createElement("a");return a.href=o,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(o),1e3),"downloaded"}const qm=()=>new Date().toISOString().slice(0,10);async function ef(e,t){const n=await Xm(`freestrummer-sicherung-${qm()}.json`,C7(e,t,A7()),"application/json");return n!=="cancelled"&&Uv(),n}function D7(e){return Xm(`freestrummer-chordpro-${qm()}.zip`,G7(e),"application/zip")}const Qc=(e,t)=>_e(e.title)===_e(t.title)&&_e(e.artist)===_e(t.artist)&&e.source.trim()===t.source.trim();function E7(e,t){const n={songs:[],lists:[],settings:{},lines:[]},r=[...t];for(const i of e){const s=d7[i.format];if(i.format==="unsupported"){n.lines.push({name:i.name,format:s,ok:!1,text:i.reason});continue}if(i.format==="freestrummer"){const m=i.backup;n.songs.push(...m.songs),n.lists.push(...m.lists),Object.assign(n.settings,m.settings);const f=Object.keys(m.settings).length?", Einstellungen und Fortschritt":"";n.lines.push({name:i.name,format:s,ok:!0,text:`${m.songs.length} ${m.songs.length===1?"Song":"Songs"}, ${m.lists.length} ${m.lists.length===1?"Liste":"Listen"}${f}`});continue}const o=rr(t,i.sheet.title,i.sheet.artist),a=eu(i.sheet,o);if(r.some(m=>m.custom&&Qc(m,a))||n.songs.some(m=>Qc(m,a))){n.lines.push({name:i.name,format:s,ok:!1,text:`„${a.title}“ ist schon da`});continue}const u=tu(r,a.title,Qt),c={...a,id:u,custom:!0,updatedAt:Date.now()};r.push(c),n.songs.push(c),n.lines.push({name:i.name,format:s,ok:!0,text:`„${a.title}“ · ${a.artist}${o?" · mit Bibliothek verbunden":""}`,songId:u})}return n}function _7(){const[,e]=v.useState(0);v.useEffect(()=>{const t=()=>e(n=>n+1);return window.addEventListener(mr,t),()=>window.removeEventListener(mr,t)},[])}function tf(){_7();const{custom:e}=Ae(),{lists:t}=pt(),{changed:n,due:r,since:i}=Kv(e.songs);return r?l.jsxs("div",{className:"backup-reminder",role:"status",children:[l.jsxs("span",{children:["💾 ",n," ",n===1?"Song ist":"Songs sind"," ",i?"seit deiner letzten Sicherung neu oder geändert":"noch nicht gesichert","."]}),l.jsx("button",{className:"btn small primary",onClick:()=>ef(e.songs,t),children:"Jetzt sichern"})]}):null}function N7(){const{custom:e}=Ae(),t=Zv(),n=e.songs.length;return l.jsxs("p",{className:"muted storage-line",children:["Auf diesem Gerät: ",n," ",n===1?"eigener Song":"eigene Songs"," · ca. ",Math.max(1,t.usedKB)," KB",t.persisted===!0&&l.jsx(l.Fragment,{children:" · ✓ dauerhaft gespeichert"}),t.persisted===!1&&n>0&&l.jsx(l.Fragment,{children:" · Der Browser kann die Daten bei Platzmangel löschen, sichere sie deshalb ab und zu."})]})}function T7({limit:e=8}){const{all:t}=Ae(),{stats:n}=Fn(),{lists:r}=pt(),[i,s]=v.useState(!1),[o,a]=v.useState(!1),u=ru(t,n,r,i),c=o?u:u.slice(0,e);return l.jsxs("section",{className:"missing-texts",children:[l.jsxs("div",{className:"missing-head",children:[l.jsxs("h2",{children:["Text fehlt noch ",u.length>0&&l.jsx("span",{className:"count",children:u.length})]}),u.length>0&&l.jsx(P,{to:"/sammeln",className:"btn primary",children:"▶ Sammelmodus"})]}),l.jsx("p",{className:"muted",children:i?"Alle Akkord-Charts, zu denen du noch keinen Text eingefügt hast.":"Songs, die du übst, kannst, in einer Liste hast oder zuletzt angesehen hast, aber noch ohne Text."}),c.length>0?l.jsx("ul",{className:"missing-list",children:c.map(({song:m,reason:f})=>l.jsxs("li",{children:[l.jsxs(P,{to:`/song/${m.id}`,className:"missing-title",children:[l.jsx("b",{children:m.title})," ",l.jsx("span",{className:"muted",children:m.artist})]}),f&&l.jsx("span",{className:"tag",children:f}),l.jsx(P,{to:`/song/${m.id}?einfuegen=1`,className:"btn small",children:"Text einfügen"})]},m.id))}):l.jsx("p",{className:"empty",children:i?"Zu allen Charts hast du einen Text. Stark!":"Nichts offen. Markiere Songs mit „Übe ich“ oder lege sie in eine Liste, dann erscheinen sie hier."}),l.jsxs("div",{className:"missing-actions",children:[u.length>e&&l.jsx("button",{className:"link",onClick:()=>a(!o),children:o?"Weniger zeigen":`Alle ${u.length} zeigen`}),l.jsxs("label",{className:"check",children:[l.jsx("input",{type:"checkbox",checked:i,onChange:m=>s(m.target.checked)})," Alle Charts ohne Text zeigen"]})]})]})}function nf(){const{all:e,custom:t}=Ae(),n=pt(),[r,i]=v.useState([]),[s,o]=v.useState(!1);return{run:async u=>{if(!(!u||!u.length)){o(!0);try{const c=await Promise.all([...u].map(async f=>({name:f.name,bytes:new Uint8Array(await f.arrayBuffer())}))),m=E7(await Zm(c),e);m.songs.length&&!t.importMany(m.songs)&&m.lines.unshift({name:"",format:"",ok:!1,text:"Speichern ging nicht: Der Browser-Speicher ist voll oder gesperrt."}),m.lists.length&&n.importMany(m.lists),Object.keys(m.settings).length&&b7(m.settings),i(m.lines)}finally{o(!1)}}},lines:r,busy:s,clear:()=>i([])}}function rf({lines:e}){if(!e.length)return null;const t=e.filter(n=>n.ok).length;return l.jsxs("div",{className:"import-report",role:"status",children:[l.jsxs("p",{children:[l.jsx("b",{children:t?`✓ ${t} ${t===1?"Datei":"Dateien"} übernommen`:"Nichts übernommen"}),e.length>t&&` · ${e.length-t} übersprungen`]}),l.jsx("ul",{children:e.map((n,r)=>l.jsxs("li",{className:n.ok?"ok":"skip",children:[l.jsx("span",{className:"report-icon","aria-hidden":!0,children:n.ok?"✓":"–"}),l.jsxs("span",{className:"report-text",children:[n.songId?l.jsx(P,{to:`/song/${n.songId}`,children:n.text}):n.text,l.jsxs("small",{className:"muted",children:[n.format&&` ${n.format}`,n.name&&` · ${n.name}`]})]})]},r))})]})}const F7=".json,.cho,.chordpro,.chopro,.crd,.pro,.onsong,.txt,.xml,.zip,.sbp,.song,text/plain,application/json,application/zip,application/xml";function z7(){const{run:e,lines:t,busy:n}=nf(),r=v.useRef(null),[i,s]=v.useState(!1);return l.jsxs("section",{className:"drop-section",children:[l.jsx("h2",{children:"Dateien importieren"}),l.jsxs("div",{className:"drop-zone"+(i?" over":""),onDragOver:o=>{o.preventDefault(),s(!0)},onDragLeave:()=>s(!1),onDrop:o=>{o.preventDefault(),s(!1),e(o.dataTransfer.files)},children:[l.jsxs("p",{children:[l.jsx("b",{children:"Dateien hierher ziehen"})," oder"," ",l.jsx("button",{className:"btn primary",onClick:()=>{var o;return(o=r.current)==null?void 0:o.click()},disabled:n,children:n?"Lese …":"Dateien auswählen"})]}),l.jsx("p",{className:"muted small",children:"Erkennt automatisch: FreeStrummer-Sicherung, ChordPro (.cho, .pro, .crd), OnSong, OpenSong, OpenLyrics, Songbook-Exporte (JSON), Textdateien und ZIP-Archive mit all dem. Mehrere Dateien auf einmal gehen."}),l.jsx("input",{ref:r,type:"file",multiple:!0,accept:F7,hidden:!0,onChange:o=>{e(o.target.files),o.target.value=""}})]}),l.jsx(rf,{lines:t})]})}function sf({compact:e}){const{custom:t}=Ae(),{lists:n}=pt(),[r,i]=v.useState(""),s=o=>i(o==="shared"?"Geteilt.":o==="downloaded"?"Datei gespeichert (Downloads).":"");return l.jsxs("div",{className:"export-buttons"+(e?" compact":""),children:[l.jsx("button",{className:"btn",onClick:async()=>s(await ef(t.songs,n)),children:"💾 Alles sichern"}),!e&&l.jsx("button",{className:"btn",disabled:!t.songs.length,onClick:async()=>s(await D7(t.songs)),children:"ChordPro-Dateien (für andere Apps)"}),r&&l.jsx("span",{className:"muted",children:r})]})}function lf(){const e=v.useRef(null),t=window.location.origin+window.location.pathname,n=`javascript:(()=>{let t=String(getSelection()).trim();if(!t){const p=[...document.querySelectorAll('pre')].sort((a,b)=>b.innerText.length-a.innerText.length)[0];t=p?p.innerText.trim():''}if(!t){alert('Markiere zuerst das Akkordblatt auf der Seite.');return}window.open(${JSON.stringify(t)}+'?title='+encodeURIComponent(document.title)+'&text='+encodeURIComponent(t),'freestrummer')})()`;return v.useEffect(()=>{var r;(r=e.current)==null||r.setAttribute("href",n)},[n]),l.jsxs("section",{className:"bookmarklet",children:[l.jsx("h2",{children:"Von Webseiten übernehmen (Computer)"}),l.jsxs("p",{className:"muted",children:["Zieh diesen Knopf in deine Lesezeichenleiste:"," ",l.jsx("a",{ref:e,className:"btn bookmarklet-btn",onClick:r=>r.preventDefault(),draggable:!0,children:"🎸 An FreeStrummer"})]}),l.jsxs("ol",{className:"muted",children:[l.jsx("li",{children:"Öffne ein Akkordblatt auf einer Webseite, die du nutzt."}),l.jsx("li",{children:"Markiere den Text (oder nichts, dann wird der größte Textblock genommen)."}),l.jsx("li",{children:"Klick auf das Lesezeichen „🎸 An FreeStrummer“: Das Blatt landet hier unter „Einfügen“, du prüfst und speicherst."})]}),l.jsx("p",{className:"muted small",children:"Das ist dasselbe wie Kopieren und Einfügen, nur schneller. Es läuft nur, wenn du klickst, und speichert nur bei dir. Viele Seiten erlauben das Speichern nur für den privaten Gebrauch."})]})}const Tr=30;function Hl(){const{all:e,custom:t}=Ae(),{profile:n}=Ot(),{stats:r}=Fn(),[i,s]=Ja(),o=A=>i.get(A)??"",a=o("q"),u=o("genre"),c=o("level"),m=o("art"),f=o("interpret"),p=o("album"),y=o("stimme")==="1",k=o("sort")||"level",S=o("akkorde").split(",").map(A=>A.trim()).filter(Boolean).map(xt),x=o("modus")==="nur"?"nur":"alle",d=!!(m||f||p||y||S.length),[h,g]=v.useState(d),[w,b]=v.useState(Tr),[E,j]=v.useState(""),D=ol(n),T=A=>{const z=new URLSearchParams(i);for(const[N,O]of Object.entries(A))O?z.set(N,O):z.delete(N);s(z,{replace:!0}),b(Tr)},G=()=>{s(new URLSearchParams,{replace:!0}),b(Tr)},M=v.useMemo(()=>{const A=new Map;for(const z of Ps(e))for(const N of new Set(z.versions.flatMap(O=>O.genre??[])))A.set(N,(A.get(N)??0)+1);return A},[e]),$=v.useMemo(()=>[...new Set(e.map(A=>ze(A.artist)))].sort((A,z)=>A.localeCompare(z,"de")),[e]),I=v.useMemo(()=>[...new Set(e.map(A=>A.album).filter(Boolean))].sort((A,z)=>A.localeCompare(z,"de")),[e]),X=v.useMemo(()=>[...new Set(e.flatMap(fr))].sort(),[e]),Z=v.useMemo(()=>{const A=new Set(S),z=R=>{if(!A.size)return!0;const Q=fr(R);return x==="nur"?Q.length>0&&Wm(R,A).length===0:S.every(q=>Q.includes(q))},N=e.filter(R=>{var Q;return(!a||ls(`${R.title} ${R.artist} ${R.album??""} ${(R.genre??[]).join(" ")} ${R.key??""} ${R.version??""}`,a))&&(!u||(R.genre??[]).includes(u))&&(!c||R.difficulty===c)&&(!m||R.type===m)&&(!f||ls(R.artist,f))&&(!p||ls(R.album??"",p))&&(!y||!!((Q=gi(R,D))!=null&&Q.fits))&&z(R)}),O=Ps(N),J=R=>we.indexOf(R.versions[0].difficulty);return O.sort((R,Q)=>k==="artist"?_e(ze(R.artist)).localeCompare(_e(ze(Q.artist)),"de")||R.title.localeCompare(Q.title,"de"):k==="level"&&J(R)-J(Q)||R.title.localeCompare(Q.title,"de")),O},[e,a,u,c,m,f,p,y,k,o("akkorde"),x,D==null?void 0:D[0],D==null?void 0:D[1]]),ge=!!(a||u||c||d),me=(A,z=x)=>T({akkorde:[...new Set(A)].join(","),modus:A.length&&z==="nur"?"nur":""}),F=A=>{const z=A.trim();z&&vr(z)&&me([...S,xt(z)]),j("")};return l.jsxs("main",{className:"page songs-page",children:[!ge&&l.jsxs("section",{className:"hero",children:[l.jsx("h1",{children:"Akkorde & Tabs zum Mitspielen"}),l.jsx("p",{children:"Song suchen, antippen, spielen. Kostenlos und ohne Anmeldung."})]}),l.jsxs("div",{className:"finder",role:"search",children:[l.jsx("input",{type:"search",className:"search big",value:a,onChange:A=>T({q:A.target.value}),placeholder:"Song, Interpret oder Album suchen …","aria-label":"Song, Interpret oder Album suchen"}),l.jsxs("div",{className:"chips scroll-row","aria-label":"Genre",children:[l.jsx("button",{className:"chip"+(u?"":" active"),onClick:()=>T({genre:""}),children:"Alle Genres"}),sl.filter(A=>M.has(A)).map(A=>l.jsx("button",{className:"chip"+(u===A?" active":""),onClick:()=>T({genre:u===A?"":A}),"aria-pressed":u===A,children:A},A))]}),l.jsxs("div",{className:"finder-row",children:[l.jsx("div",{className:"chips level-chips","aria-label":"Schwierigkeit",children:we.map(A=>l.jsxs("button",{className:"chip"+(c===A?" active":""),onClick:()=>T({level:c===A?"":A}),"aria-pressed":c===A,children:[l.jsx(st,{level:A,compact:!0})," ",At[A]]},A))}),l.jsxs("button",{className:"btn ghost more-filters"+(h?" active":""),onClick:()=>g(A=>!A),"aria-expanded":h,children:[h?"Weniger Filter ▴":"Mehr Filter ▾",d&&!h&&l.jsx("span",{className:"dot","aria-label":"aktiv"})]})]}),h&&l.jsxs("div",{className:"advanced",children:[l.jsxs("label",{className:"field",children:["Interpret",l.jsx("input",{list:"artist-list",value:f,onChange:A=>T({interpret:A.target.value}),placeholder:"z. B. Adele"}),l.jsx("datalist",{id:"artist-list",children:$.map(A=>l.jsx("option",{value:A},A))})]}),l.jsxs("label",{className:"field",children:["Album / Sammlung",l.jsx("input",{list:"album-list",value:p,onChange:A=>T({album:A.target.value}),placeholder:"z. B. Abbey Road"}),l.jsx("datalist",{id:"album-list",children:I.map(A=>l.jsx("option",{value:A},A))})]}),l.jsxs("div",{className:"field",children:["Art",l.jsx("div",{className:"chips",children:["","chords","tab"].map(A=>l.jsx("button",{className:"chip"+(m===A?" active":""),onClick:()=>T({art:A}),children:A?ln[A]:"Alle"},A||"all"))})]}),l.jsxs("div",{className:"field",children:["Stimme",l.jsx("div",{className:"chips",children:D?l.jsx("button",{className:"chip"+(y?" active":""),onClick:()=>T({stimme:y?"":"1"}),children:"🎤 Passt zu meiner Stimme"}):l.jsx(P,{to:"/singen",className:"chip",children:"🎤 Stimmlage festlegen"})})]}),l.jsxs("div",{className:"field chord-field",children:["Akkorde",l.jsxs("span",{className:"chord-input",children:[S.map(A=>l.jsxs("button",{className:"chip active small",onClick:()=>me(S.filter(z=>z!==A)),title:"Entfernen",children:[A," ×"]},A)),l.jsx("input",{list:"chord-list",value:E,onChange:A=>X.includes(A.target.value)?F(A.target.value):j(A.target.value),onKeyDown:A=>{A.key==="Enter"||A.key===","?(A.preventDefault(),F(E)):A.key==="Backspace"&&!E&&S.length&&me(S.slice(0,-1))},placeholder:S.length?"+ Akkord":"z. B. G, C, D","aria-label":"Akkord hinzufügen"}),l.jsx("datalist",{id:"chord-list",children:X.map(A=>l.jsx("option",{value:A},A))})]}),l.jsxs("span",{className:"chips",children:[l.jsx("button",{className:"chip small"+(x==="alle"?" active":""),onClick:()=>me(S,"alle"),children:"enthält"}),l.jsx("button",{className:"chip small"+(x==="nur"?" active":""),onClick:()=>me(S,"nur"),children:"nur diese"}),n.knownChords.length>0&&l.jsx("button",{className:"chip small",onClick:()=>me(n.knownChords.map(xt),"nur"),children:"✓ Meine Akkorde"})]})]})]})]}),l.jsxs("div",{className:"result-bar",children:[l.jsxs("span",{className:"muted",children:[Z.length," ",Z.length===1?"Song":"Songs",ge&&l.jsxs(l.Fragment,{children:[" · ",l.jsx("button",{className:"link",onClick:G,children:"Filter zurücksetzen"})]})]}),l.jsxs("label",{className:"sort",children:[l.jsx("span",{className:"sr-only",children:"Sortieren"}),l.jsxs("select",{value:k,onChange:A=>T({sort:A.target.value==="level"?"":A.target.value}),children:[l.jsx("option",{value:"level",children:"Leichte zuerst"}),l.jsx("option",{value:"title",children:"A–Z"}),l.jsx("option",{value:"artist",children:"nach Interpret"})]})]})]}),Z.length?l.jsxs(l.Fragment,{children:[l.jsx("ul",{className:"song-list group-list",children:Z.slice(0,w).map(A=>l.jsx(su,{group:A,status:z=>r.status[z]},A.key))}),Z.length>w&&l.jsxs("button",{className:"btn show-more",onClick:()=>b(A=>A+Tr),children:["Weitere ",Math.min(Tr,Z.length-w)," von ",Z.length-w," zeigen"]})]}):l.jsxs("p",{className:"empty",children:["Nichts gefunden. ",l.jsx("button",{className:"link",onClick:G,children:"Alle Filter zurücksetzen"})]}),!ge&&l.jsx(B7,{custom:t})]})}function B7({custom:e}){const{run:t,lines:n,busy:r}=nf(),i=v.useRef(null);return l.jsxs("section",{className:"own-box",children:[l.jsxs("div",{children:[l.jsx("h2",{children:"Meine Songs"}),l.jsx("p",{children:e.songs.length?`${e.songs.length} ${e.songs.length===1?"eigener Song":"eigene Songs"} auf diesem Gerät.`:"Akkordblatt kopieren, einfügen, fertig."})]}),l.jsxs("div",{className:"own-actions",children:[l.jsx(P,{to:"/einfuegen",className:"btn primary",children:"📋 Song einfügen"}),l.jsx(sf,{compact:!0}),l.jsx("button",{className:"btn",onClick:()=>{var s;return(s=i.current)==null?void 0:s.click()},disabled:r,children:"Importieren"}),l.jsx("input",{ref:i,type:"file",multiple:!0,hidden:!0,onChange:s=>{t(s.target.files),s.target.value=""}})]}),l.jsx(rf,{lines:n}),l.jsx(tf,{}),l.jsx(M7,{}),l.jsx("p",{className:"muted export-hint",children:"„Alles sichern“ ist für dich und deine anderen Geräte, nicht zum Weitergeben geschützter Songs."}),l.jsx(al,{compact:!0})]})}function M7(){const{all:e}=Ae(),{stats:t}=Fn(),{lists:n}=pt(),r=ru(e,t,n).length;return r?l.jsxs("p",{className:"missing-count",children:["📝 Bei ",r," ",r===1?"Song":"Songs",", die du übst oder gespeichert hast, fehlt noch der Text. ",l.jsx(P,{to:"/sammeln",children:"Jetzt sammeln"})]}):null}function O7(){const{name:e=""}=Ai(),{all:t}=Ae(),{stats:n}=Fn(),r=v.useMemo(()=>qo(t,e),[t,e]),i=v.useMemo(()=>Ps(r).sort((c,m)=>c.title.localeCompare(m.title,"de")),[r]),s=r[0]?ze(r[0].artist):e,o=sl.filter(c=>r.some(m=>{var f;return(f=m.genre)==null?void 0:f.includes(c)})),a=[...new Set(r.map(c=>c.album).filter(Boolean))],u=v.useMemo(()=>{const c=new Map;for(const m of t){const f=ze(m.artist);if(qo(r,f).length||/^(traditionell|anonym)/i.test(f))continue;const p=(m.genre??[]).filter(y=>o.includes(y)).length;p&&c.set(f,(c.get(f)??0)+p)}return[...c.entries()].sort((m,f)=>f[1]-m[1]).slice(0,8).map(([m])=>m)},[t,r]);return r.length?l.jsxs("main",{className:"page artist-page",children:[l.jsxs("p",{className:"crumbs",children:[l.jsx(P,{to:"/",children:"Songs"})," › Interpret"]}),l.jsx("h1",{children:s}),l.jsxs("p",{className:"muted artist-facts",children:[i.length," ",i.length===1?"Song":"Songs",o.length>0&&l.jsxs(l.Fragment,{children:[" · ",o.map(c=>l.jsx(P,{to:`/?genre=${encodeURIComponent(c)}`,className:"tag tag-genre",children:c},c))]})]}),a.length>0&&l.jsxs("p",{className:"muted small",children:["Alben & Sammlungen: ",a.join(" · ")]}),l.jsx("ul",{className:"song-list group-list",children:i.map(c=>l.jsx(su,{group:c,hideArtist:!0,status:m=>n.status[m]},c.key))}),u.length>0&&l.jsxs("section",{className:"related",children:[l.jsx("h2",{children:"Ähnliche Interpreten"}),l.jsx("div",{className:"chips",children:u.map(c=>l.jsx(P,{to:`/interpret/${encodeURIComponent(c)}`,className:"chip",children:c},c))})]})]}):l.jsxs("main",{className:"page",children:[l.jsx("h1",{children:e}),l.jsxs("p",{className:"empty",children:["Keine Songs von diesem Interpreten. ",l.jsx(P,{to:"/",children:"Zu allen Songs"})]})]})}function P7(){const{lists:e,create:t}=pt(),{all:n}=Ae(),[r,i]=v.useState(""),s=mn();return l.jsxs("main",{className:"page lists-page",children:[l.jsx("h1",{children:"Meine Listen"}),l.jsx("p",{className:"muted",children:"Stell dir Setlists, Übungspläne oder Favoriten zusammen. Listen werden in diesem Browser gespeichert und beim Sichern auf der Startseite (unter „Meine Tabs“) mitgespeichert."}),l.jsxs("form",{className:"new-list",onSubmit:o=>{if(o.preventDefault(),!r.trim())return;const a=t(r);i(""),s(`/listen/${a}`)},children:[l.jsx("input",{value:r,onChange:o=>i(o.target.value),placeholder:"Name der neuen Liste, z. B. Lagerfeuer","aria-label":"Name der neuen Liste"}),l.jsx("button",{className:"btn primary",type:"submit",disabled:!r.trim(),children:"Liste anlegen"})]}),l.jsx("ul",{className:"song-list",children:e.map(o=>{const a=o.songIds.map(u=>n.find(c=>c.id===u)).filter(Boolean);return l.jsx("li",{children:l.jsxs(P,{to:`/listen/${o.id}`,className:"song-row",children:[l.jsxs("span",{className:"song-main",children:[l.jsxs("span",{className:"song-title",children:[o.id===kt?"♥ ":"",o.name]}),l.jsx("span",{className:"song-artist",children:a.length?a.slice(0,4).map(u=>u.title).join(" · ")+(a.length>4?" …":""):"Noch leer"})]}),l.jsx("span",{className:"song-meta",children:l.jsxs("span",{className:"tag",children:[a.length," ",a.length===1?"Song":"Songs"]})})]})},o.id)})})]})}function R7(){const{id:e}=Ai(),t=mn(),{lists:n,rename:r,remove:i,toggleSong:s,move:o}=pt(),{all:a}=Ae(),u=n.find(g=>g.id===e),[c,m]=v.useState(""),[f,p]=v.useState(!1),[y,k]=v.useState(""),S=v.useMemo(()=>u?u.songIds.map(g=>a.find(w=>w.id===g)).filter(g=>!!g):[],[u,a]),x=v.useMemo(()=>!c.trim()||!u?[]:a.filter(g=>!u.songIds.includes(g.id)&&ls(`${g.title} ${g.artist} ${g.version??""}`,c)).slice(0,8),[a,u,c]);if(!u)return l.jsxs("main",{className:"page",children:[l.jsx("h1",{children:"Liste nicht gefunden"}),l.jsx("p",{children:l.jsx(P,{to:"/listen",children:"Zu meinen Listen"})})]});const d=u.songIds.length-S.length,h=u.id===kt;return l.jsxs("main",{className:"page lists-page",children:[l.jsx("p",{children:l.jsx(P,{to:"/listen",children:"← Meine Listen"})}),l.jsxs("div",{className:"list-head",children:[f?l.jsxs("form",{className:"new-list",onSubmit:g=>{g.preventDefault(),r(u.id,y),p(!1)},children:[l.jsx("input",{value:y,onChange:g=>k(g.target.value),autoFocus:!0,"aria-label":"Listenname"}),l.jsx("button",{className:"btn primary",type:"submit",children:"Speichern"}),l.jsx("button",{className:"btn",type:"button",onClick:()=>p(!1),children:"Abbrechen"})]}):l.jsxs("h1",{children:[h?"♥ ":"",u.name]}),l.jsxs("div",{className:"own-actions",children:[S.length>0&&l.jsx(P,{className:"btn primary",to:`/song/${S[0].id}?liste=${u.id}`,children:"▶ Liste spielen"}),!h&&!f&&l.jsxs(l.Fragment,{children:[l.jsx("button",{className:"btn",onClick:()=>{k(u.name),p(!0)},children:"Umbenennen"}),l.jsx("button",{className:"btn danger",onClick:()=>{confirm(`Liste „${u.name}“ löschen? Die Songs selbst bleiben erhalten.`)&&(i(u.id),t("/listen"))},children:"Löschen"})]})]})]}),S.length?l.jsx("ol",{className:"song-list ordered",children:S.map((g,w)=>l.jsxs("li",{className:"list-item",children:[l.jsx("span",{className:"list-pos",children:w+1}),l.jsxs(P,{to:`/song/${g.id}?liste=${u.id}`,className:"song-row",children:[l.jsxs("span",{className:"song-main",children:[l.jsx("span",{className:"song-title",children:g.title}),l.jsxs("span",{className:"song-artist",children:[g.artist,g.version&&l.jsxs(l.Fragment,{children:[" · ",l.jsx("em",{children:g.version})]})]})]}),l.jsxs("span",{className:"song-meta",children:[g.custom&&l.jsx(iu,{song:g}),l.jsx("span",{className:"tag tag-"+g.type,children:ln[g.type]}),l.jsx(st,{level:g.difficulty,compact:!0})]})]}),l.jsxs("span",{className:"list-tools",children:[l.jsx("button",{className:"btn icon",onClick:()=>o(u.id,w,-1),disabled:w===0,"aria-label":"Nach oben",children:"↑"}),l.jsx("button",{className:"btn icon",onClick:()=>o(u.id,w,1),disabled:w===S.length-1,"aria-label":"Nach unten",children:"↓"}),l.jsx("button",{className:"btn icon danger",onClick:()=>s(u.id,g.id),"aria-label":"Aus Liste entfernen",children:"×"})]})]},g.id))}):l.jsx("p",{className:"empty",children:"Diese Liste ist noch leer. Füge unten Songs hinzu oder nutze „+ Liste“ in der Songansicht."}),d>0&&l.jsxs("p",{className:"muted",children:[d," Song(s) dieser Liste gibt es nicht mehr."]}),l.jsxs("section",{className:"add-to-list",children:[l.jsx("h2",{children:"Songs hinzufügen"}),l.jsx("input",{type:"search",className:"search",value:c,onChange:g=>m(g.target.value),placeholder:"Song oder Interpret suchen …"}),x.length>0&&l.jsx("ul",{className:"song-list",children:x.map(g=>l.jsx("li",{children:l.jsxs("button",{className:"song-row as-button",onClick:()=>s(u.id,g.id),children:[l.jsxs("span",{className:"song-main",children:[l.jsx("span",{className:"song-title",children:g.title}),l.jsxs("span",{className:"song-artist",children:[g.artist,g.version&&l.jsxs(l.Fragment,{children:[" · ",l.jsx("em",{children:g.version})]})]})]}),l.jsxs("span",{className:"song-meta",children:[l.jsx(st,{level:g.difficulty,compact:!0}),l.jsx("span",{className:"btn icon",children:"+"})]})]})},g.id))})]})]})}let Rt=null,Wi=null;const Kc=new Map;function kr(){if(!Rt){Rt=new AudioContext,Wi=Rt.createGain(),Wi.gain.value=.8;const e=Rt.createDynamicsCompressor();Wi.connect(e).connect(Rt.destination)}return Rt.state==="suspended"&&Rt.resume(),{ctx:Rt,out:Wi}}const of=[64,59,55,50,45,40],L7=e=>440*Math.pow(2,(e-69)/12);function I7(e){const t=Kc.get(e);if(t)return t;const{ctx:n}=kr(),r=n.sampleRate,i=Math.floor(r*2.2),s=n.createBuffer(1,i,r),o=s.getChannelData(0),a=r/L7(e),u=Math.max(2,Math.round(a)),c=new Float32Array(u);let m=0;for(let y=0;y<u;y++){const k=Math.random()*2-1;m=m*.5+k*.5,c[y]=m}const f=e<50?.9965:e<60?.995:.993;let p=0;for(let y=0;y<i;y++){const k=(p+1)%u,S=c[p];c[p]=f*.5*(S+c[k]),o[y]=S,p=k}for(let y=0;y<64&&y<i;y++)o[y]*=y/64;return Kc.set(e,s),s}function lu(e,t,n=.5,r=2){const{ctx:i,out:s}=kr(),o=i.createBufferSource();o.buffer=I7(e);const a=i.createGain(),u=i.createBiquadFilter();return u.type="lowpass",u.frequency.value=3200,a.gain.setValueAtTime(n,t),a.gain.setTargetAtTime(0,t+r,.08),o.connect(u).connect(a).connect(s),o.start(t),o.stop(t+r+.6),{stop:c=>{try{a.gain.cancelScheduledValues(c),a.gain.setTargetAtTime(0,c,.015)}catch{}}}}function af(e,t=!0,n=.025){const{ctx:r}=kr(),i=r.currentTime+.02,s=e.map((a,u)=>a<0?null:of[5-u]+a).filter(a=>a!==null);(t?s:[...s].reverse()).forEach((a,u)=>lu(a,i+u*n,.32,2.4))}function Zc(e,t=!1,n=.5){const{ctx:r,out:i}=kr(),s=r.createOscillator(),o=r.createGain();s.frequency.value=t?1600:1050,o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),e+.002),o.gain.exponentialRampToValueAtTime(1e-4,e+.05),s.connect(o).connect(i),s.start(e),s.stop(e+.06)}const Fr=6,Wl=5,Jc=14,Vl=12,jt=24,zr=14;function En({name:e,lefty:t=!1,playable:n=!0}){const r=hr(e),i=r&&t?{...r,frets:[...r.frets].reverse()}:r,s=Jc*2+Vl*(Fr-1)+8,o=jt+zr*Wl+8;if(!i)return l.jsxs("figure",{className:"chord-diagram unknown",title:`Kein Griffbild für ${e}`,children:[l.jsx("svg",{viewBox:`0 0 ${s} ${o}`,role:"img","aria-label":`${e}: kein Griffbild`,children:l.jsx("text",{x:s/2,y:o/2+4,textAnchor:"middle",className:"cd-unknown",children:"?"})}),l.jsx("span",{className:"cd-name",children:e})]});const a=i.frets.filter(x=>x>0),c=Math.max(0,...a)<=4?1:Math.min(...a),m=x=>x-c+1,f=x=>Jc+x*Vl,p=x=>jt+(x-.5)*zr,y=i.barre;let k=null;if(y){const x=i.frets.map((d,h)=>d===y?h:-1).filter(d=>d>=0);if(x.length>=2){const d=x[0],h=x[x.length-1];k=l.jsx("rect",{x:f(d)-4.5,y:p(m(y))-4.5,width:f(h)-f(d)+9,height:9,rx:4.5,className:"cd-dot"})}}const S=n?"button":"figure";return l.jsxs(S,{className:"chord-diagram",...n?{type:"button",onClick:()=>af(r.frets),title:`${e} anhören`}:{},children:[l.jsxs("svg",{viewBox:`0 0 ${s} ${o}`,role:"img","aria-label":`Griffbild ${e}`,children:[c===1?l.jsx("rect",{x:f(0),y:jt-3,width:Vl*(Fr-1),height:3,className:"cd-nut"}):l.jsx("text",{x:f(Fr-1)+6,y:p(1)+3.5,className:"cd-base",children:c}),Array.from({length:Wl+1},(x,d)=>l.jsx("line",{x1:f(0),x2:f(Fr-1),y1:jt+d*zr,y2:jt+d*zr,className:"cd-line"},"f"+d)),Array.from({length:Fr},(x,d)=>l.jsx("line",{x1:f(d),x2:f(d),y1:jt,y2:jt+Wl*zr,className:"cd-line"},"s"+d)),k,i.frets.map((x,d)=>x<0?l.jsx("text",{x:f(d),y:jt-8,textAnchor:"middle",className:"cd-mark",children:"×"},d):x===0?l.jsx("circle",{cx:f(d),cy:jt-11,r:3.2,className:"cd-open"},d):y&&x===y?null:l.jsx("circle",{cx:f(d),cy:p(m(x)),r:4.6,className:"cd-dot"},d))]}),l.jsx("span",{className:"cd-name",children:e})]})}const $7={beginner:"Ich lerne gerade die ersten Griffe und einfache Anschläge.",intermediate:"Offene Akkorde sitzen, Barré und Zupfmuster kommen dazu.",advanced:"Barré, Lagenspiel und Fingerstyle-Stücke sind kein Problem."};function H7(){const{profile:e,setProfile:t}=Ot(),[n,r]=v.useState(!1);return!e.onboarded||n?l.jsx(W7,{onDone:()=>{t({onboarded:!0}),r(!1)}}):l.jsx(U7,{onEdit:()=>r(!0)})}function W7({onDone:e}){const{profile:t,setProfile:n,toggleChord:r}=Ot();return l.jsxs("main",{className:"page foryou",children:[l.jsx("h1",{children:"Was passt zu dir?"}),l.jsx("p",{className:"muted",children:"Drei kurze Angaben, dann schlägt FreeStrummer dir passende Stücke vor. Du kannst sie jederzeit ändern."}),l.jsxs("section",{className:"setup-step",children:[l.jsxs("h2",{children:[l.jsx("span",{className:"step",children:"1"})," Dein Level"]}),l.jsx("div",{className:"level-cards",children:we.map(i=>l.jsxs("button",{className:"level-card"+(t.level===i?" active":""),onClick:()=>n({level:i}),"aria-pressed":t.level===i,children:[l.jsx(st,{level:i}),l.jsx("span",{children:$7[i]})]},i))})]}),l.jsxs("section",{className:"setup-step",children:[l.jsxs("h2",{children:[l.jsx("span",{className:"step",children:"2"})," Was spielst du gern?"]}),l.jsx("div",{className:"chips",children:["chords","tab"].map(i=>{const s=t.types.includes(i);return l.jsx("button",{className:"chip"+(s?" active":""),"aria-pressed":s,onClick:()=>{const o=s?t.types.filter(a=>a!==i):[...t.types,i];o.length&&n({types:o})},children:i==="chords"?"Akkorde & Gesang":"Fingerstyle & Solo"},i)})})]}),l.jsxs("section",{className:"setup-step",children:[l.jsxs("h2",{children:[l.jsx("span",{className:"step",children:"3"})," Welche Akkorde kannst du?"]}),l.jsxs("p",{className:"muted",children:["Tippe an, was du sicher greifen kannst (",t.knownChords.length," ausgewählt). Ein Klick auf das Griffbild spielt ihn ab."," ",l.jsxs("button",{className:"link",onClick:()=>n({knownChords:jv[t.level]}),children:["Typisch für ",At[t.level]," übernehmen"]})]}),l.jsx("div",{className:"chord-picker",children:Ya.map(i=>{const s=t.knownChords.includes(i);return l.jsxs("div",{className:"pick"+(s?" active":""),children:[l.jsx(En,{name:i,lefty:t.leftHanded}),l.jsx("button",{className:"chip"+(s?" active":""),onClick:()=>r(i),"aria-pressed":s,children:s?"✓ kann ich":"kann ich"})]},i)})})]}),l.jsx("div",{className:"form-actions",children:l.jsx("button",{className:"btn primary",onClick:e,children:"Empfehlungen anzeigen"})})]})}function V7({rec:e}){const t=e.song;return l.jsx("li",{children:l.jsxs(P,{to:`/song/${t.id}`,className:"song-row rec-row",children:[l.jsxs("span",{className:"song-main",children:[l.jsx("span",{className:"song-title",children:t.title}),l.jsxs("span",{className:"song-artist",children:[t.artist,t.version&&l.jsxs(l.Fragment,{children:[" · ",l.jsx("em",{children:t.version})]})]}),l.jsx("span",{className:"rec-reasons",children:e.reasons.join(" · ")})]}),l.jsxs("span",{className:"song-meta",children:[l.jsx("span",{className:"tag tag-"+t.type,children:ln[t.type]}),l.jsx(st,{level:t.difficulty,compact:!0})]})]})})}function Br({title:e,hint:t,recs:n,limit:r=5}){const[i,s]=v.useState(!1);if(!n.length)return null;const o=i?n:n.slice(0,r);return l.jsxs("section",{className:"group rec-section",children:[l.jsxs("h2",{className:"group-title",children:[e," ",l.jsx("span",{className:"count",children:n.length})]}),l.jsx("p",{className:"muted rec-hint",children:t}),l.jsx("ul",{className:"song-list",children:o.map(a=>l.jsx(V7,{rec:a},a.song.id))}),n.length>r&&l.jsx("button",{className:"link more",onClick:()=>s(a=>!a),children:i?"Weniger zeigen":`Alle ${n.length} zeigen`})]})}function U7({onEdit:e}){var m;const{all:t}=Ae(),{profile:n,toggleChord:r}=Ot(),{stats:i}=Fn(),{lists:s}=pt(),o=((m=s.find(f=>f.id===kt))==null?void 0:m.songIds)??[],a=v.useMemo(()=>qv(t,n,i,o),[t,n,i,o]),u=Object.values(i.status).filter(f=>f==="mastered").length,c=Object.values(i.status).filter(f=>f==="learning").length;return l.jsxs("main",{className:"page foryou",children:[l.jsxs("div",{className:"list-head",children:[l.jsxs("div",{children:[l.jsx("h1",{children:"Für dich"}),l.jsxs("p",{className:"muted profile-line",children:[l.jsx(st,{level:n.level})," · ",n.knownChords.length," Akkorde · ",c," in Arbeit · ",u," gelernt"]})]}),l.jsx("button",{className:"btn",onClick:e,children:"Profil bearbeiten"})]}),l.jsx(Br,{title:"Sofort spielbar",hint:"Du kennst alle Akkorde und das Level passt.",recs:a.playNow}),l.jsx(Br,{title:"Nächste Stufe",hint:"Schwierigere Versionen von Songs, die du übst, kannst oder magst.",recs:a.nextLevel}),l.jsx(Br,{title:"Nur ein neuer Akkord",hint:"Ein Griff mehr – und der Song gehört dir.",recs:a.oneNewChord}),a.unlockChords.length>0&&l.jsxs("section",{className:"group rec-section",children:[l.jsx("h2",{className:"group-title",children:"Diese Akkorde lohnen sich"}),l.jsx("p",{className:"muted rec-hint",children:"So viele neue Songs schaltest du mit jeweils einem Griff frei."}),l.jsx("div",{className:"unlock-grid",children:a.unlockChords.map(({chord:f,songs:p})=>l.jsxs("div",{className:"unlock-card",children:[l.jsx(En,{name:f,lefty:n.leftHanded}),l.jsxs("div",{children:[l.jsxs("strong",{children:["+",p.length," ",p.length===1?"Song":"Songs"]}),l.jsxs("p",{className:"muted",children:[p.slice(0,3).map(y=>y.title).join(", "),p.length>3?" …":""]}),l.jsx("button",{className:"chip",onClick:()=>r(f),children:"✓ kann ich jetzt"})]})]},f))})]}),l.jsx(Q7,{}),l.jsx(Br,{title:"Nächste Herausforderung",hint:"Eine Stufe über deinem Level, aber machbar.",recs:a.challenge}),l.jsx(Br,{title:"Das könnte dir auch gefallen",hint:"Vom selben Interpreten wie deine Favoriten und Übungsstücke.",recs:a.similar}),!a.playNow.length&&!a.oneNewChord.length&&!a.challenge.length&&l.jsxs("p",{className:"empty",children:["Gerade keine passenden Vorschläge. Füge im ",l.jsx("button",{className:"link",onClick:e,children:"Profil"})," Akkorde hinzu oder schau ins"," ",l.jsx(P,{to:"/akkorde",children:"Akkord-Lexikon"}),"."]}),l.jsx("p",{className:"muted small-print",children:"Tipp: Markiere Songs auf der Songseite mit „Übe ich“ oder „Kann ich“ – die Vorschläge passen sich an, und gelernte Akkorde werden automatisch übernommen."})]})}function Q7(){const{all:e}=Ae(),{profile:t}=Ot(),n=ol(t),r=v.useMemo(()=>n?e.filter(i=>i.type==="chords"&&i.difficulty!=="advanced").map(i=>({song:i,fit:gi(i,n)})).filter(i=>{var s;return!!((s=i.fit)!=null&&s.fits)}).sort((i,s)=>Math.abs(i.fit.transpose)-Math.abs(s.fit.transpose)).slice(0,5):[],[e,n==null?void 0:n[0],n==null?void 0:n[1]]);return l.jsxs("section",{className:"group rec-section",children:[l.jsx("h2",{className:"group-title",children:"Für deine Stimme"}),n?l.jsxs(l.Fragment,{children:[l.jsx("p",{className:"muted rec-hint",children:"Diese Songs liegen gut in deiner Stimme – der Link öffnet sie gleich in der passenden Tonart."}),l.jsx("ul",{className:"song-list",children:r.map(({song:i,fit:s})=>l.jsx("li",{children:l.jsxs(P,{to:`/song/${i.id}${s.transpose?`?ton=${s.transpose}`:""}`,className:"song-row rec-row",children:[l.jsxs("span",{className:"song-main",children:[l.jsx("span",{className:"song-title",children:i.title}),l.jsx("span",{className:"song-artist",children:i.artist})]}),l.jsxs("span",{className:"song-meta",children:[l.jsx("span",{className:"fit-badge "+(s.transpose?"ok":"perfect"),children:s.transpose?`${Ms(i,s.transpose)} (${Os(s.transpose)})`:"Original"}),l.jsx(st,{level:i.difficulty,compact:!0})]})]})},i.id))}),l.jsx(P,{to:"/singen",className:"link more",children:"Alle Songs zum Singen →"})]}):l.jsxs("p",{className:"muted rec-hint",children:["Leg im Bereich ",l.jsx(P,{to:"/singen",children:"Zum Singen"})," deine Stimmlage fest – dann zeigt FreeStrummer dir Songs in der passenden Tonart."]})]})}const K7=Array.from({length:45},(e,t)=>dt(40+t));function Yc(e){const{ctx:t}=kr();e.forEach((n,r)=>lu(n,t.currentTime+.05+r*.6,.6,1.4))}function Z7(){const{all:e}=Ae(),{profile:t,setProfile:n}=Ot(),r=ol(t),[i,s]=Xe("sing.filter","all"),[o,a]=Xe("sing.genre",""),[u,c]=v.useState(""),[m,f]=v.useState(!!(t.voiceLow&&t.voiceHigh)),p=v.useMemo(()=>{const d=new Set(e.filter(h=>h.custom&&h.group).map(h=>h.group));return e.filter(h=>h.type==="chords"&&Yo(h)&&!(h.chordsOnly&&d.has(h.group??h.id)))},[e]),y=v.useMemo(()=>{const d=p.filter(h=>{var g;return(!o||((g=h.genre)==null?void 0:g.includes(o)))&&(!u||h.difficulty===u)}).map(h=>({song:h,fit:gi(h,r)})).filter(({fit:h})=>!h||i==="all"?!0:i==="original"?h.fits&&h.transpose===0:i==="transposed"?h.fits:h.overflow<=2);return d.sort((h,g)=>{var w,b,E,j;return(((w=h.fit)==null?void 0:w.overflow)??0)-(((b=g.fit)==null?void 0:b.overflow)??0)||Math.abs(((E=h.fit)==null?void 0:E.transpose)??0)-Math.abs(((j=g.fit)==null?void 0:j.transpose)??0)||h.song.title.localeCompare(g.song.title,"de")}),d},[p,o,u,i,r==null?void 0:r[0],r==null?void 0:r[1]]),k=sl.filter(d=>p.some(h=>{var g;return(g=h.genre)==null?void 0:g.includes(d)})),S=v.useMemo(()=>{let d=0,h=0;for(const g of p){const w=gi(g,r);w!=null&&w.fits&&(h++,w.transpose===0&&d++)}return{original:d,transposed:h}},[p,r==null?void 0:r[0],r==null?void 0:r[1]]),x=d=>{f(!1),n({voice:d,voiceLow:void 0,voiceHigh:void 0})};return l.jsxs("main",{className:"page sing",children:[l.jsx("h1",{children:"Zum Singen"}),l.jsx("p",{className:"muted",children:"Wähle deine Stimmlage – FreeStrummer sucht für jeden Song die Tonart, in der die Melodie bequem in deiner Stimme liegt, und stellt sie beim Öffnen direkt ein. Bei Frauen- und Männerstimmen wird automatisch eine Oktave versetzt."}),l.jsxs("section",{className:"voice-picker","aria-label":"Stimmlage",children:[Pm.map(d=>{const h=!m&&t.voice===d.id;return l.jsxs("div",{className:"voice-card"+(h?" active":""),children:[l.jsxs("button",{className:"voice-main",onClick:()=>x(d.id),"aria-pressed":h,children:[l.jsx("strong",{children:d.label}),l.jsxs("span",{className:"voice-range",children:[d.low," – ",d.high]}),l.jsx("span",{className:"muted",children:d.hint})]}),l.jsx("button",{className:"link small",onClick:()=>Yc([Ue(d.low),Ue(d.high)]),title:"Tiefsten und höchsten Ton anhören",children:"▶ anhören"})]},d.id)}),l.jsxs("div",{className:"voice-card custom"+(m?" active":""),children:[l.jsxs("button",{className:"voice-main",onClick:()=>{f(!0);const d=r??[Ue("A2"),Ue("F4")];n({voiceLow:dt(d[0]),voiceHigh:dt(d[1])})},"aria-pressed":m,children:[l.jsx("strong",{children:"Eigener Bereich"}),l.jsx("span",{className:"muted",children:"Tiefster und höchster Ton, den du bequem singst"})]}),m&&l.jsx("div",{className:"voice-custom",children:["voiceLow","voiceHigh"].map(d=>l.jsxs("label",{children:[d==="voiceLow"?"von":"bis",l.jsx("select",{value:t[d]??"",onChange:h=>n({[d]:h.target.value}),children:K7.map(h=>l.jsx("option",{value:h,children:h},h))}),l.jsx("button",{className:"link small",onClick:()=>t[d]&&Yc([Ue(t[d])]),"aria-label":"Ton anhören",children:"▶"})]},d))})]})]}),r&&l.jsxs("p",{className:"muted voice-summary",children:["Dein Bereich: ",l.jsxs("b",{children:[dt(r[0])," – ",dt(r[1])]})," · ",S.original," Songs passen in der Originaltonart, ",S.transposed," mit Transponieren."]}),l.jsxs("div",{className:"filter-row lib-filters",children:[l.jsx("div",{className:"chips","aria-label":"Passt",children:[["all","Alle Songs zum Singen"],["original","Passt ohne Transponieren"],["transposed","Passt (auch transponiert)"],["close","Passt fast"]].map(([d,h])=>l.jsx("button",{className:"chip"+(i===d?" active":""),onClick:()=>s(d),disabled:!r&&d!=="all",children:h},d))}),l.jsx("div",{className:"chips","aria-label":"Schwierigkeit",children:we.map(d=>l.jsxs("button",{className:"chip"+(u===d?" active":""),onClick:()=>c(u===d?"":d),children:[l.jsx(st,{level:d,compact:!0})," ",At[d]]},d))}),l.jsxs("label",{className:"sort",children:["Genre",l.jsxs("select",{value:o,onChange:d=>a(d.target.value),children:[l.jsx("option",{value:"",children:"Alle"}),k.map(d=>l.jsx("option",{value:d,children:d},d))]})]})]}),!r&&l.jsx("p",{className:"empty",children:"Wähle oben eine Stimmlage, dann siehst du zu jedem Song die passende Tonart."}),l.jsx("ul",{className:"song-list sing-list",children:y.map(({song:d,fit:h})=>{var b,E;const g=Yo(d),w=h?`/song/${d.id}${h.transpose?`?ton=${h.transpose}`:""}`:`/song/${d.id}`;return l.jsx("li",{children:l.jsxs(P,{to:w,className:"song-row",children:[l.jsxs("span",{className:"song-main",children:[l.jsx("span",{className:"song-title",children:d.title}),l.jsxs("span",{className:"song-artist",children:[d.artist,d.version&&l.jsxs(l.Fragment,{children:[" · ",l.jsx("em",{children:d.version})]})]}),l.jsxs("span",{className:"rec-reasons",children:[(b=d.genre)==null?void 0:b.join(" · "),(E=d.genre)!=null&&E.length?" · ":"","Melodie ",dt(g[0]),"–",dt(g[1])," in ",Ms(d,0)||"?",d.chordsOnly&&" · ohne Text"]})]}),l.jsxs("span",{className:"song-meta",children:[h&&l.jsxs("span",{className:"fit-badge "+(h.fits?h.transpose?"ok":"perfect":h.overflow<=2?"close":"no"),children:[h.fits&&h.transpose===0?"Passt im Original":`${h.fits?"":"≈ "}${Ms(d,h.transpose)||""} (${Os(h.transpose)})`,!h.fits&&l.jsxs("small",{children:[" · ",h.overflow," ",h.overflow===1?"Halbton":"Halbtöne"," zu viel"]})]}),l.jsx(st,{level:d.difficulty,compact:!0})]})]})},d.id)})}),r&&!y.length&&l.jsx("p",{className:"empty",children:"Kein Song für diesen Filter. Probier „Passt fast“ oder ein anderes Genre."}),l.jsx("p",{className:"muted small-print",children:"Stimmbereiche sind Richtwerte für bequemes Singen. Tipp: Lieber einen Halbton zu tief als zu hoch. Wird ein Song durchs Transponieren unbequem zu greifen, hilft der Kapo-Vorschlag auf der Songseite."})]})}const Xc=e=>{var t;return!Om(e)||!!((t=hr(e))!=null&&t.barre)};function J7(e,t,n={}){const r=[],i=t.filter(Xc),s=new Set(n.known??[]),o=s.size?t.filter(a=>!s.has(a)):[];if(e.type==="chords"){if(o.length&&o.length<=3&&r.push({icon:"🆕",text:`Neu für dich: ${o.join(", ")}. Übe diese Griffe zuerst einzeln – Griffbild antippen zum Anhören.`}),i.length){const a=i.map(u=>[u,Zr(u)]).filter(([u,c])=>u!==c&&!Xc(c));r.push({icon:"💪",text:`Schwierigere Griffe: ${i.join(", ")}. `+(n.capoHint?`Mit Kapo im ${n.capoHint.capo}. Bund werden die Griffe leichter (siehe Vorschlag unten). `:"")+(a.length?`Oder „Akkorde vereinfachen“ (Taste S) – z. B. ${a.slice(0,2).map(([u,c])=>`${u} → ${c}`).join(", ")}.`:"")})}if(t.length>=2){const a=t.slice(0,2);r.push({icon:"🔁",text:`Wechsel-Training: Spiele eine Minute lang nur ${a[0]} ↔ ${a[1]}, je ein Schlag pro Akkord. Zähle, wie viele Wechsel du schaffst – morgen schaffst du mehr.`})}r.push({icon:"🎸",text:"Anschlag: Fang mit vier gleichmäßigen Abschlägen pro Takt an. Erst wenn die Wechsel sitzen, das Muster aus den Hinweisen dazunehmen."})}else r.push({icon:"🐢",text:"Spiel den Tab im Player mit 50 % Tempo und „Zeile wiederholen“ – erst wenn eine Zeile sauber klingt, zur nächsten."}),r.push({icon:"✋",text:"Fingerstyle: Daumen spielt die Basssaiten (E, A, D), Zeige-, Mittel- und Ringfinger die G-, H- und e-Saite."});return e.tempo&&r.push({icon:"⏱",text:`Metronom (Taste M) zunächst auf etwa ${Math.max(40,Math.round(e.tempo*.65/5)*5)} BPM stellen und langsam bis ${e.tempo} BPM steigern.`}),e.capo&&r.push({icon:"📎",text:`Kapo in den ${e.capo}. Bund – direkt hinter das Bundstäbchen, dann klingen die Saiten nicht gedämpft.`}),e.chordsOnly&&r.push({icon:"🎧",text:"Hör dir den Song an und zähle mit: Die meisten Akkorde dauern einen oder zwei Takte. So findest du den Ablauf ohne Text."}),r}const Y7=[{title:"Bevor du anfängst",points:["Stimme die Gitarre vor jedem Üben – mit dem Stimmgerät hier in der App (E-A-D-G-H-e).","Sitz aufrecht, die Gitarre liegt auf dem rechten Oberschenkel (Linkshänder: links), der Hals zeigt leicht nach oben.","Der Daumen der Greifhand liegt hinter dem Hals, etwa in Höhe des Mittelfingers – nicht über den Hals klammern."]},{title:"Griffbilder lesen",points:["Senkrechte Linien sind die Saiten, links die tiefe E-Saite, rechts die hohe e-Saite. Waagerechte Linien sind die Bundstäbchen.","Punkte zeigen, wo du drückst. ○ heißt: Saite offen spielen, × heißt: Saite nicht anschlagen.","Drück knapp hinter dem Bundstäbchen und mit den Fingerkuppen – so klingt der Ton sauber, auch ohne viel Kraft."]},{title:"Die ersten Akkorde",points:["Starte mit Em, Am, C, G und D – damit kannst du hunderte Songs begleiten.","Viele Einsteiger-Songs in FreeStrummer brauchen nur drei oder vier dieser Griffe. Unter „Mehr Filter“ → „✓ Meine Akkorde“ findest du sie.","F und Bm sind Barré-Griffe und am Anfang schwer. Nutze „Akkorde vereinfachen“ (Taste S) oder einen Kapo, bis sie sitzen."]},{title:"Akkordwechsel üben",points:["Eine-Minute-Übung: Zwei Akkorde, eine Minute, so viele saubere Wechsel wie möglich. Täglich wiederholen, Zahl notieren.","Bewege alle Finger gleichzeitig, nicht nacheinander. Finger, die in beiden Akkorden gleich liegen, bleiben einfach liegen.","Lieber langsam und im Takt als schnell mit Pausen: Der rechte Arm schlägt weiter, auch wenn die linke Hand noch nicht ganz fertig ist."]},{title:"Rhythmus & Anschlag",points:["Beginne mit vier Abschlägen pro Takt (↓ ↓ ↓ ↓), zähle laut „1 – 2 – 3 – 4“.","Das Standardmuster für viele Pop-Songs: ↓ ↓↑ ↑↓↑ – der Arm bewegt sich dabei durchgehend auf und ab, auch wenn er die Saiten nicht trifft.","Das Metronom in der Songansicht (Taste M) hilft, im Tempo zu bleiben. Starte bei 60–70 % des Song-Tempos."]},{title:"Singen & Spielen",points:["Erst die Akkorde automatisieren, dann summen, dann singen.","Unter „Zum Singen“ legst du deine Stimmlage fest – FreeStrummer stellt Songs automatisch in eine Tonart, die zu deiner Stimme passt.","Passt die Tonart nicht, transponiere mit der Tonart-Auswahl in der Songansicht – oder setze einen Kapo, dann bleiben die Griffe gleich."]},{title:"Üben, das funktioniert",points:["Lieber jeden Tag 15 Minuten als einmal pro Woche zwei Stunden.","Fingerkuppen tun die ersten zwei Wochen weh – das ist normal und vergeht, sobald sich Hornhaut bildet.","Markiere Songs mit „Übe ich“ und „Kann ich“ – unter „Für dich“ bekommst du dann passende nächste Songs vorgeschlagen."]}],qc=["Em","Am","C","G","D"];function X7(){const{profile:e}=Ot();return l.jsxs("main",{className:"page tips-page",children:[l.jsx("h1",{children:"Tipps für Einsteiger"}),l.jsx("p",{className:"muted",children:"Alles, was du für die ersten Wochen an der Gitarre brauchst – kurz und praktisch."}),l.jsxs("section",{className:"group",children:[l.jsx("h2",{className:"group-title",children:"Deine ersten fünf Akkorde"}),l.jsxs("div",{className:"diagrams",children:[qc.map(t=>l.jsx(En,{name:t,lefty:e.leftHanded},t)),l.jsx("span",{className:"diagram-hint muted",children:"Antippen zum Anhören"})]}),l.jsx("p",{children:l.jsx(P,{to:`/?akkorde=${qc.join(",")}&modus=nur`,className:"btn primary",children:"Songs mit genau diesen Akkorden"})})]}),l.jsx("div",{className:"tips-grid",children:Y7.map(t=>l.jsxs("section",{className:"tip-card",children:[l.jsx("h2",{children:t.title}),l.jsx("ul",{children:t.points.map(n=>l.jsx("li",{children:n},n))})]},t.title))}),l.jsx("p",{className:"muted small-print",children:"Auf jeder Songseite findest du außerdem „Tipps für diesen Song“ – passend zu den Griffen, dem Tempo und deinem Profil."})]})}var sd;const q7=typeof navigator<"u"&&!!((sd=navigator.clipboard)!=null&&sd.readText);function e4(){var D;const{all:e,custom:t}=Ae(),{stats:n}=Fn(),{lists:r}=pt(),[i,s]=Xe("collect.skip",[]),[o,a]=Xe("collect.all",!1),[u,c]=v.useState([]),[m,f]=v.useState(""),[p,y]=v.useState(""),[k]=v.useState(Lm),S=v.useRef(!1),x=ru(e,n,r,o),d=x.filter(T=>!i.includes(T.song.id)),h=(D=d[0])==null?void 0:D.song;v.useEffect(()=>{Lc(),document.title="Texte sammeln – FreeStrummer"},[]);const g=T=>{f("");const G=nr(T);if(!G.chordLines&&G.type==="chords"){f("Keine Akkorde erkannt. Markiere das ganze Akkordblatt mit den Akkordzeilen und versuch es nochmal.");return}const M=Hv(G,d.map(X=>X.song),e,h),$=Wv(G,M),I=tu(e,$.title,Qt);if(!t.save({...$,id:I})){f("Speichern ging nicht: Der Browser-Speicher ist voll oder gesperrt.");return}Lc(),y(""),c(X=>[{id:I,title:$.title,linked:!!M.base},...X]),M.base&&s(X=>X.filter(Z=>Z!==M.base.id))};v.useEffect(()=>{k&&!S.current&&(S.current=!0,Im(),g(k))},[]);const w=async()=>{try{const T=await navigator.clipboard.readText();T.trim()?g(T):f("Die Zwischenablage ist leer. Kopiere zuerst das Akkordblatt.")}catch{f("Kein Zugriff auf die Zwischenablage. Füge den Text unten ins Feld ein (lange drücken → Einsetzen).")}},b=T=>{t.remove(T.id),c(G=>G.filter(M=>M.id!==T.id))},E=u[0],j=x.length===0;return l.jsxs("main",{className:"page collect",children:[l.jsx("h1",{children:"Texte sammeln"}),l.jsx("p",{className:"muted",children:"Ein Song nach dem anderen: Text suchen, Blatt übernehmen, fertig. FreeStrummer erkennt den Song, speichert ihn und springt zum nächsten."}),E&&l.jsxs("div",{className:"collect-saved",role:"status",children:[l.jsxs("span",{children:["✓ ",l.jsx("b",{children:E.title})," gespeichert",E.linked?" und mit dem Chart verbunden":" (als eigener Song)","."]}),l.jsxs("span",{className:"collect-saved-actions",children:[l.jsx(P,{to:`/song/${E.id}`,children:"Ansehen"}),l.jsx("button",{className:"link",onClick:()=>b(E),children:"Rückgängig"})]})]}),m&&l.jsx("p",{className:"warn-text",role:"alert",children:m}),h?l.jsxs("section",{className:"collect-card","aria-label":"Aktueller Song",children:[l.jsxs("p",{className:"collect-progress",children:["Noch ",d.length," ",d.length===1?"Song":"Songs"," ohne Text",u.length>0&&` · ${u.length} geschafft`]}),l.jsx("h2",{children:h.title}),l.jsxs("p",{className:"muted",children:[h.artist,d[0].reason&&l.jsxs(l.Fragment,{children:[" · ",l.jsx("span",{className:"tag",children:d[0].reason})]})]}),l.jsxs("div",{className:"collect-steps",children:[l.jsx("a",{className:"btn primary big",href:Iv(h),target:"freestrummer-suche",rel:"noreferrer",children:"🔍 1. Text suchen"}),q7&&l.jsx("button",{className:"btn big",onClick:w,children:"📋 2. Kopiertes übernehmen"})]}),l.jsx("textarea",{className:"source collect-paste",rows:4,value:p,placeholder:"… oder hier einfügen (⌘V / Strg+V, am Handy lange drücken → Einsetzen). Gespeichert wird sofort.",onChange:T=>y(T.target.value),onPaste:T=>{const G=T.clipboardData.getData("text");G.trim()&&(T.preventDefault(),g(G))}}),p.trim()&&l.jsx("button",{className:"btn",onClick:()=>g(p),children:"Übernehmen"}),l.jsxs("div",{className:"collect-skip",children:[l.jsx("button",{className:"link",onClick:()=>s([...i,h.id]),children:"Überspringen →"}),l.jsx(P,{to:`/song/${h.id}`,className:"muted",children:"Chart ansehen"})]})]}):l.jsxs("section",{className:"collect-card done",children:[l.jsx("h2",{children:j?"🎉 Alles gesammelt!":"Für jetzt durch"}),l.jsx("p",{className:"muted",children:j?"Zu allen Songs in deiner Auswahl hast du einen Text.":`${i.length} ${i.length===1?"Song":"Songs"} übersprungen.`}),i.length>0&&l.jsx("button",{className:"btn",onClick:()=>s([]),children:"Übersprungene nochmal"})]}),l.jsxs("label",{className:"check collect-all",children:[l.jsx("input",{type:"checkbox",checked:o,onChange:T=>a(T.target.checked)})," Alle Charts ohne Text durchgehen (nicht nur meine markierten Songs)"]}),d.length>1&&l.jsxs("details",{className:"collect-next",children:[l.jsxs("summary",{children:["Danach: ",d.slice(1,4).map(T=>T.song.title).join(", "),d.length>4?" …":""]}),l.jsx("ol",{children:d.slice(1,30).map(T=>l.jsxs("li",{children:[T.song.title," ",l.jsxs("span",{className:"muted",children:["· ",T.song.artist]})]},T.song.id))})]}),l.jsxs("section",{className:"collect-howto",children:[l.jsx("h2",{children:"So geht's am schnellsten"}),l.jsxs("div",{className:"howto-grid",children:[l.jsxs("div",{children:[l.jsx("h3",{children:"💻 Am Computer"}),l.jsxs("ol",{children:[l.jsx("li",{children:"Einmalig: das Lesezeichen „🎸 An FreeStrummer“ (unten) in die Lesezeichenleiste ziehen."}),l.jsx("li",{children:"„Text suchen“, Akkordblatt öffnen."}),l.jsx("li",{children:"Aufs Lesezeichen klicken. Fertig, FreeStrummer zeigt den nächsten Song."})]})]}),l.jsxs("div",{children:[l.jsx("h3",{children:"📱 Am Handy"}),l.jsxs("ol",{children:[l.jsx("li",{children:"„Text suchen“, Akkordblatt öffnen."}),l.jsx("li",{children:"Alles markieren und kopieren (Android: auch „Teilen → FreeStrummer“)."}),l.jsx("li",{children:"Zurück zu FreeStrummer, „Kopiertes übernehmen“ antippen."})]})]})]})]}),l.jsx(lf,{}),l.jsx(al,{compact:!0})]})}function uf(e){const t=[];let n=null;return e.forEach((r,i)=>{on(r)?(n||(n={startLine:i,lines:[]}),n.lines.push(r)):n&&(t.push(n),n=null)}),n&&t.push(n),t}function ed(e){const t=[];for(let n=0;n<e.length;n++)e[n]==="|"&&t.push(n);return t}function t4(e,t="4/4"){var p;const n=Number(t.split("/")[0])||4,r=e.replace(/\r\n?/g,`
`).split(`
`),i=uf(r),s=[];for(const y of i){const k=ed(y.lines[0]);for(let S=0;S+1<k.length;S++)s.push(k[S+1]-k[S]-1)}const o=new Map;s.forEach(y=>o.set(y,(o.get(y)??0)+1));const a=((p=[...o.entries()].sort((y,k)=>k[1]-y[1]||k[0]-y[0])[0])==null?void 0:p[0])??16,u=n/Math.max(1,a),c=[],m=[];let f=0;return i.forEach((y,k)=>{const S=y.lines.length,x=ed(y.lines[0]);x.length<2&&x.splice(0,x.length,y.lines[0].indexOf("|"),Math.max(...y.lines.map(g=>g.length)));const d={index:k,startLine:y.startLine,lines:y.lines,t0:f,t1:f,bars:[]},h=new Map;for(let g=0;g+1<x.length;g++){const w=x[g]+1,b=x[g+1],E=f;for(let j=0;j<S;j++){const D=S===6?j:Math.min(5,6-S+j),T=y.lines[j];let G=w;for(;G<b;)if(/\d/.test(T[G]??"")){let M=T[G];/\d/.test(T[G+1]??"")&&G+1<b&&(M+=T[G+1]);const $=Number(M);if($<=24){const I=h.get(G)??[];I.push({string:D,fret:$}),h.set(G,I)}G+=M.length}else G++}for(const[j,D]of[...h.entries()].filter(([T])=>T>=w&&T<b).sort((T,G)=>T[0]-G[0]))m.push({t:E+(j-w)*u,notes:D,system:k,col:j});f+=(b-w)*u,d.bars.push({start:w,end:b,t0:E,t1:f})}d.t1=f,c.push(d)}),{systems:c,events:m,totalBeats:f,beatsPerBar:n}}function n4(e,t){const n=e.bars.find(i=>t>=i.t0&&t<i.t1)??e.bars[e.bars.length-1];if(!n)return 0;const r=(t-n.t0)/Math.max(1e-9,n.t1-n.t0);return n.start+r*(n.end-n.start)}function ou({song:e,transpose:t=0,mapChord:n,player:r,onChordClick:i}){return e.type==="tab"?l.jsx(s4,{source:e.source,player:r}):l.jsx(r4,{source:e.source,transpose:t,mapChord:n,onChordClick:i})}function r4({source:e,transpose:t,mapChord:n,onChordClick:r}){const i=v.useMemo(()=>Xa(e,t,n),[e,t,n]);return l.jsx("div",{className:"sheet",children:i.map((s,o)=>{switch(s.kind){case"empty":return l.jsx("div",{className:"sheet-gap"},o);case"section":return s.label?l.jsx("div",{className:"sheet-section",children:s.label},o):null;case"comment":return l.jsx("div",{className:"sheet-comment"+(s.chorus?" chorus":""),children:s.text},o);case"lyrics":{const a=s.segments.some(c=>c.chord),u=s.segments.some(c=>c.text.trim());return l.jsx("div",{className:"sheet-line"+(s.chorus?" chorus":"")+(a?" has-chords":"")+(u?"":" chords-only"),children:s.segments.map((c,m)=>l.jsxs("span",{className:"seg",children:[a&&(c.chord&&r?l.jsx("button",{type:"button",className:"chord",onClick:f=>r(c.chord,f.currentTarget),title:`${c.chord}: Griffbild & Klang`,children:c.chord}):l.jsx("span",{className:"chord",children:c.chord??" "})),l.jsx("span",{className:"lyric",children:c.text||" "})]},m))},o)}}})})}function i4(e){const t=e.trim();return on(e)?"tab-line":/^\[.*\]$/.test(t)?"tab-section":t&&t.split(/\s+/).every(vr)?"tab-chords":""}function s4({source:e,player:t}){const n=v.useMemo(()=>e.replace(/\r\n?/g,`
`).split(`
`),[e]),r=v.useMemo(()=>uf(n),[n]),i=v.useRef(null),s=(a,u)=>{if(!t||!i.current)return;const c=i.current.getBoundingClientRect().width/10,m=a.clientX-a.currentTarget.getBoundingClientRect().left;t.seek(u,Math.max(0,Math.floor(m/c)))},o=[];for(let a=0;a<n.length;a++){const u=r.findIndex(c=>c.startLine===a);if(u>=0){const c=r[u],m=t&&t.system===u;o.push(l.jsxs("div",{className:"tab-system"+(m?" active":"")+(t?" seekable":""),"data-system":u,onClick:f=>s(f,u),title:t?"Klicken, um hier zu starten":void 0,children:[m&&l.jsx("div",{className:"tab-cursor",ref:t.cursorRef}),c.lines.map((f,p)=>l.jsx("span",{className:"tab-line",children:f+`
`},p))]},"s"+a)),a+=c.lines.length-1;continue}o.push(l.jsxs(v.Fragment,{children:[l.jsx("span",{className:i4(n[a]),children:n[a]}),`
`]},a))}return l.jsxs("div",{className:"tab",children:[l.jsx("span",{className:"tab-measure",ref:i,"aria-hidden":!0,children:"0000000000"}),o]})}var ld;const l4=typeof navigator<"u"&&!!((ld=navigator.clipboard)!=null&&ld.readText);function cf({base:e,onCancel:t,autoFocus:n,initialText:r=""}){const{all:i,custom:s}=Ae(),o=mn(),[a,u]=v.useState(r),[c,m]=v.useState(""),[f,p]=v.useState(""),[y,k]=v.useState(""),[S,x]=v.useState(""),[d,h]=v.useState(""),[g,w]=v.useState(!0),b=v.useMemo(()=>a.trim()?nr(a):null,[a]),E=e??(g?rr(i,y||(b==null?void 0:b.title),S||(b==null?void 0:b.artist)):void 0),j=v.useMemo(()=>b?eu(b,E,{...y?{title:y}:{},...S?{artist:S}:{},...d?{difficulty:d}:{}}):null,[b,E,y,S,d]),D=b&&b.chordLines===0&&b.type==="chords",T=()=>{if(!j)return;const M=tu(i,j.title,Qt);if(!s.save({...j,id:M})){p("Speichern ging nicht: Der Browser-Speicher ist voll oder gesperrt. Sichere deine Songs und lösche alte, die du nicht mehr brauchst.");return}o(`/song/${M}`)},G=async()=>{m("");try{const M=await navigator.clipboard.readText();M.trim()?u(M):m("Die Zwischenablage ist leer. Kopiere zuerst das Akkordblatt.")}catch{m("Kein Zugriff auf die Zwischenablage. Tipp ins Feld und füge mit ⌘V / Strg+V ein (am Handy: lange drücken → Einsetzen).")}};return l.jsxs("div",{className:"paste-import",children:[l4&&l.jsxs("div",{className:"clip-row",children:[l.jsx("button",{type:"button",className:"btn primary",onClick:G,children:"📋 Aus Zwischenablage einfügen"}),l.jsx("span",{className:"muted",children:"oder unten ins Feld einfügen"})]}),c&&l.jsx("p",{className:"warn-text",role:"status",children:c}),l.jsxs("label",{className:"field",children:[l.jsx("span",{className:"sr-only",children:"Akkordblatt"}),l.jsx("textarea",{className:"source",value:a,onChange:M=>u(M.target.value),rows:e?10:14,spellCheck:!1,autoFocus:n,placeholder:`Akkordblatt hier einfügen (⌘V / Strg+V), z. B.:

[Verse 1]
G            D
Erste Zeile vom Text
Em           C
Zweite Zeile …`})]}),b&&l.jsxs("div",{className:"import-found",children:[b.found.length>0&&l.jsxs("p",{className:"muted",children:["✓ Erkannt: ",b.found.join(" · ")]}),D&&l.jsx("p",{className:"warn-text",children:"Keine Akkorde gefunden. Füge das Blatt mit den Akkordzeilen ein (Akkorde über dem Text oder [G]Text)."}),!e&&l.jsxs("div",{className:"field-row",children:[l.jsxs("label",{className:"field grow",children:["Titel",l.jsx("input",{value:y||b.title||"",onChange:M=>k(M.target.value),placeholder:"Titel"})]}),l.jsxs("label",{className:"field grow",children:["Interpret",l.jsx("input",{value:S||b.artist||"",onChange:M=>x(M.target.value),placeholder:"Interpret"})]}),l.jsxs("label",{className:"field",children:["Level",l.jsx("select",{value:d||(j==null?void 0:j.difficulty),onChange:M=>h(M.target.value),children:we.map(M=>l.jsx("option",{value:M,children:At[M]},M))})]})]}),!e&&rr(i,y||b.title,S||b.artist)&&l.jsxs("label",{className:"check",children:[l.jsx("input",{type:"checkbox",checked:g,onChange:M=>w(M.target.checked)}),"Mit „",rr(i,y||b.title,S||b.artist).title,"“ aus der Bibliothek verbinden (Genre, Album, Stimmumfang)"]}),l.jsxs("div",{className:"form-actions",children:[l.jsx("button",{className:"btn primary",onClick:T,disabled:!j||!!D,children:E?"Als meine Version speichern":"Song speichern"}),t&&l.jsx("button",{className:"btn",onClick:t,children:"Abbrechen"})]}),f&&l.jsx("p",{className:"error",role:"alert",children:f}),j&&!D&&l.jsxs("details",{className:"import-preview",children:[l.jsx("summary",{children:"Vorschau"}),l.jsx("div",{className:"preview-card",style:{"--song-font":"15px"},children:l.jsx(ou,{song:j})})]})]}),l.jsx(al,{compact:!0})]})}function o4(){const[e]=v.useState(Lm);return v.useEffect(()=>Im(),[]),l.jsxs("main",{className:"page import-page",children:[l.jsx("h1",{children:"Song einfügen"}),l.jsx("p",{className:"muted",children:"Akkordblatt kopieren, hier einfügen, speichern, fertig. Titel, Interpret, Kapo, Tonart und Abschnitte werden erkannt. Gibt es den Song schon als Akkord-Chart, wird deine Version damit verbunden."}),e&&l.jsx("p",{className:"notice",role:"status",children:"📲 Übernommen. Prüf kurz die Vorschau und speichere."}),l.jsx(cf,{autoFocus:!e,initialText:e}),l.jsx(z7,{}),l.jsx(tf,{}),l.jsx(T7,{}),l.jsxs("section",{className:"transfer",children:[l.jsx("h2",{children:"Sichern und auf andere Geräte bringen"}),l.jsx("p",{className:"muted",children:"„Alles sichern“ packt deine Songs, Listen, Stimmlage und deinen Fortschritt in eine Datei. Am Handy öffnet sich dabei „Teilen“, so kannst du sie in iCloud/Dateien ablegen oder per AirDrop schicken. Auf dem anderen Gerät die Datei oben bei „Dateien importieren“ auswählen, fertig. „ChordPro-Dateien“ ist für andere Song-Apps (z. B. OnSong, SongbookPro)."}),l.jsx(sf,{})]}),l.jsx(lf,{}),l.jsxs("section",{className:"import-share",children:[l.jsx("h2",{children:"Vom Handy teilen"}),l.jsxs("p",{className:"muted",children:["Leg FreeStrummer auf den Home-Bildschirm (im Browser-Menü „Zum Startbildschirm hinzufügen“). Danach kannst du auf Android in jeder App markierten Text über ",l.jsx("b",{children:"Teilen → FreeStrummer"})," direkt hierher schicken. Auf dem iPhone kopierst du den Text und tippst oben auf „Aus Zwischenablage einfügen“."]})]}),l.jsx(N7,{}),l.jsxs("p",{className:"muted",children:["Lieber selbst schreiben? ",l.jsx(P,{to:"/neu",children:"Song von Hand anlegen"})]})]})}function a4(){return l.jsxs("main",{className:"page about-page",children:[l.jsx("h1",{children:"Rechtliches & Über"}),l.jsx("p",{className:"muted",children:"FreeStrummer ist eine kostenlose Gitarren-App ohne Anmeldung, ohne Werbung und ohne Server für deine Daten."}),l.jsxs("section",{className:"tip-card",children:[l.jsx("h2",{children:"Songs in der App"}),l.jsxs("ul",{children:[l.jsxs("li",{children:[l.jsx("b",{children:"Gemeinfrei:"})," Volkslieder, Traditionals, Spirituals und Klassik, deren Urheber:innen seit mehr als 70 Jahren verstorben sind. Die Arrangements, Akkorde und Tabs dazu sind eigene Bearbeitungen."]}),l.jsxs("li",{children:[l.jsx("b",{children:"Akkord-Charts:"})," Zu bekannten Pop- und Rock-Songs gibt es nur Ablauf, Akkordfolge, Anschlag und Kapo, ohne Liedtext, Melodie oder Tab."]})]})]}),l.jsxs("section",{className:"tip-card",children:[l.jsx("h2",{children:"Deine eigenen Songs"}),l.jsxs("ul",{children:[l.jsx("li",{children:"Eigene, eingefügte und importierte Songs werden nur lokal in deinem Browser gespeichert. Sie werden nicht hochgeladen und nicht geteilt."}),l.jsx("li",{children:"Urheberrechtlich geschützte Songs (Text, Melodie) darfst du hier nur für deinen privaten Gebrauch speichern. Weitergeben oder veröffentlichen ist ohne Lizenz nicht erlaubt."}),l.jsx("li",{children:"„Sichern (JSON)“ ist für deine eigene Sicherung oder deine anderen Geräte gedacht, nicht zum Weitergeben."}),l.jsx("li",{children:"Wenn du den Browser-Speicher löschst, sind deine Songs weg. Sichere sie deshalb ab und zu."})]})]}),l.jsxs("section",{className:"tip-card",children:[l.jsx("h2",{children:"Kennzeichnung"}),l.jsxs("p",{className:"about-badges",children:[l.jsx("span",{className:"tag tag-pd",children:"Gemeinfrei"})," gemeinfreier Song in eigenem Arrangement ·"," ",l.jsx("span",{className:"tag tag-chartonly",children:"Akkord-Chart"})," nur Akkorde, ohne Text ·"," ",l.jsx("span",{className:"tag tag-private",children:"🔒 Privat, nur auf diesem Gerät"})," dein eigener Song"]})]}),l.jsxs("section",{className:"tip-card",children:[l.jsx("h2",{children:"Freie Quellen für weitere Stücke"}),l.jsxs("ul",{children:[l.jsxs("li",{children:[l.jsx("a",{href:"https://imslp.org/wiki/Category:For_guitar",target:"_blank",rel:"noreferrer",children:"IMSLP"}),": gemeinfreie Noten, große Gitarren-Sammlung"]}),l.jsxs("li",{children:[l.jsx("a",{href:"https://www.mutopiaproject.org/cgibin/make-table.cgi?Instrument=Guitar",target:"_blank",rel:"noreferrer",children:"Mutopia Project"}),": freie, neu gesetzte Noten für Gitarre"]}),l.jsxs("li",{children:[l.jsx("a",{href:"https://www.classtab.org/",target:"_blank",rel:"noreferrer",children:"ClassTab"}),": kostenlose Tabs klassischer Gitarrenstücke"]}),l.jsxs("li",{children:[l.jsx("a",{href:"https://www.traditionalmusic.co.uk/",target:"_blank",rel:"noreferrer",children:"Traditional Music Library"}),": Texte und Akkorde von Volksliedern"]})]})]}),l.jsxs("p",{className:"muted small-print",children:["Diese Hinweise sind keine Rechtsberatung. Im Zweifel frag bei einer Fachanwältin oder einem Fachanwalt für Urheberrecht nach."," ",l.jsx(P,{to:"/",children:"Zurück zu den Songs"})]})]})}const Ul=["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"],Ql=e=>e[1]==="#"||e[1]==="b"?e.slice(0,2):e[0];function u4(){const{all:e}=Ae(),{profile:t,toggleChord:n}=Ot(),[r,i]=v.useState(""),[s,o]=v.useState("all"),a=v.useMemo(()=>{const m=new Map;for(const f of e)for(const p of fr(f))m.set(p,(m.get(p)??0)+1);return m},[e]),u=v.useMemo(()=>{const m=new Set([...Ya.map(xt),...a.keys()]),f=new Set(t.knownChords.map(xt));return[...m].filter(p=>hr(p)).filter(p=>!r||Ql(p)===r).filter(p=>s==="all"||s==="known"===f.has(p)).sort((p,y)=>Ul.indexOf(Ql(p))-Ul.indexOf(Ql(y))||p.length-y.length||p.localeCompare(y))},[a,r,s,t.knownChords]),c=new Set(t.knownChords.map(xt));return l.jsxs("main",{className:"page chord-lib",children:[l.jsx("h1",{children:"Akkord-Lexikon"}),l.jsx("p",{className:"muted",children:"Alle Griffe aus den Songs und die wichtigsten Standardgriffe. Griffbild anklicken zum Anhören, „kann ich“ markieren für bessere Empfehlungen, Songzahl anklicken für alle Songs mit diesem Akkord."}),l.jsxs("div",{className:"filter-row lib-filters",children:[l.jsxs("div",{className:"chips",children:[l.jsx("button",{className:"chip"+(r?"":" active"),onClick:()=>i(""),children:"Alle"}),Ul.map(m=>l.jsx("button",{className:"chip"+(r===m?" active":""),onClick:()=>i(r===m?"":m),children:m},m))]}),l.jsx("div",{className:"chips",children:["all","known","new"].map(m=>l.jsx("button",{className:"chip"+(s===m?" active":""),onClick:()=>o(m),children:{all:"Alle Griffe",known:"Kann ich",new:"Noch lernen"}[m]},m))})]}),l.jsx("div",{className:"chord-grid",children:u.map(m=>{const f=a.get(m)??0,p=c.has(m);return l.jsxs("div",{className:"chord-card"+(p?" known":""),children:[l.jsx(En,{name:m,lefty:t.leftHanded}),f>0?l.jsxs(P,{to:`/?akkorde=${encodeURIComponent(m)}`,className:"chord-uses",children:[f," ",f===1?"Song":"Songs"]}):l.jsx("span",{className:"chord-uses muted",children:"–"}),l.jsx("button",{className:"chip small"+(p?" active":""),onClick:()=>n(m),"aria-pressed":p,children:p?"✓ kann ich":"kann ich"})]},m)})}),!u.length&&l.jsx("p",{className:"empty",children:"Keine Griffe für diesen Filter."})]})}const c4=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];function d4(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n]*e[n];return Math.sqrt(t/e.length)}let Kl=new Float32Array(0);function h4(e,t,n={}){const{minFreq:r=60,maxFreq:i=1200,rmsThreshold:s=.01,threshold:o=.15,minClarity:a=.8}=n,u=d4(e);if(u<s)return null;const c=Math.max(2,Math.floor(t/i)),m=Math.min(Math.floor(t/r),Math.floor(e.length/2)),f=Math.min(e.length-m,2048);if(f<=0||m<=c)return null;Kl.length<m+1&&(Kl=new Float32Array(m+1));const p=Kl;p[0]=0;for(let h=1;h<=m;h++){let g=0;for(let w=0;w<f;w++){const b=e[w]-e[w+h];g+=b*b}p[h]=g}p[0]=1;let y=0;for(let h=1;h<=m;h++)y+=p[h],p[h]=y>0?p[h]*h/y:1;let k=-1;for(let h=c;h<=m;h++)if(p[h]<o){for(;h+1<=m&&p[h+1]<p[h];)h++;k=h;break}if(k<0){let h=1/0;for(let g=c;g<=m;g++)p[g]<h&&(h=p[g],k=g)}if(k<0)return null;const S=Math.max(0,1-p[k]);if(S<a)return null;let x=k;if(k>c&&k<m){const h=p[k-1],g=p[k],w=p[k+1],b=h+w-2*g;b!==0&&(x=k+(h-w)/(2*b))}const d=t/x;return!isFinite(d)||d<r||d>i?null:{freq:d,clarity:S,rms:u}}function m4(e,t=440){return 69+12*Math.log2(e/t)}function On(e,t=440){return t*Math.pow(2,(e-69)/12)}function as(e,t){return 1200*Math.log2(e/t)}function ea(e){const t=Math.round(e);return{name:c4[(t%12+12)%12],octave:Math.floor(t/12)-1}}function f4(e){const t=[...e].sort((r,i)=>r-i),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2}const K=(e,t)=>{const n=ea(e);return{midi:e,label:t??(n.name==="B"?"H (B)":n.name)}},Vi=[{id:"standard",name:"Standard (E A D G H E)",strings:[K(40),K(45),K(50),K(55),K(59),K(64)]},{id:"dropd",name:"Drop D (D A D G H E)",strings:[K(38),K(45),K(50),K(55),K(59),K(64)]},{id:"dadgad",name:"DADGAD",strings:[K(38),K(45),K(50),K(55),K(57),K(62)]},{id:"openg",name:"Open G (D G D G H D)",strings:[K(38),K(43),K(50),K(55),K(59),K(62)]},{id:"halfdown",name:"Halbton tiefer (Eb Ab Db Gb Bb Eb)",strings:[K(39,"Eb"),K(44,"Ab"),K(49,"Db"),K(54,"Gb"),K(58,"Bb"),K(63,"Eb")]}];function p4(e,t,n=440){let r=0,i=1/0;return t.forEach((s,o)=>{const a=Math.abs(as(e,On(s.midi,n)));a<i&&(i=a,r=o)}),r}const Zl=432,Jl=446,Rs=5,g4=5,y4=700;function v4(e){switch(e instanceof DOMException||e instanceof Error?e.name:""){case"NotAllowedError":case"SecurityError":return"Der Mikrofonzugriff wurde verweigert. Erlaube ihn in den Browser-Einstellungen (meist über das Schloss-Symbol in der Adressleiste) und versuche es erneut.";case"NotFoundError":case"OverconstrainedError":return"Es wurde kein Mikrofon gefunden. Schließe ein Mikrofon an oder prüfe die Systemeinstellungen.";case"NotReadableError":case"AbortError":return"Das Mikrofon ist gerade nicht verfügbar – vielleicht nutzt es eine andere App. Schließe sie und versuche es erneut.";default:return"Das Mikrofon konnte nicht gestartet werden. Bitte lade die Seite neu und versuche es erneut."}}function k4(e,t,n=2){const r=e.currentTime+.01,i=new Float32Array([0,0,0,0,0,0,0,0]),s=new Float32Array([0,1,.55,.3,.18,.1,.05,.03]),o=e.createOscillator();o.setPeriodicWave(e.createPeriodicWave(i,s)),o.frequency.value=t;const a=e.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(Math.min(8e3,t*8),r),a.frequency.exponentialRampToValueAtTime(Math.max(400,t*2),r+n);const u=e.createGain();return u.gain.setValueAtTime(1e-4,r),u.gain.exponentialRampToValueAtTime(.35,r+.008),u.gain.exponentialRampToValueAtTime(.12,r+.4),u.gain.exponentialRampToValueAtTime(1e-4,r+n),o.connect(a).connect(u).connect(e.destination),o.start(r),o.stop(r+n+.05),o}function S4({cents:e,active:t}){const n=e==null?0:Math.max(-50,Math.min(50,e)),r=n/50*60,i=e==null?null:Math.abs(e),s=i==null?"idle":i<=Rs?"ok":i<=15?"near":"off",o=100,a=108,u=86,c=(y,k)=>{const S=(y-90)*Math.PI/180;return[o+k*Math.cos(S),a+k*Math.sin(S)]},m=(y,k,S)=>{const[x,d]=c(y,S),[h,g]=c(k,S);return`M ${x} ${d} A ${S} ${S} 0 0 1 ${h} ${g}`},f=[];for(let y=-50;y<=50;y+=10){const k=y/50*60,S=y%50===0||y===0,[x,d]=c(k,u-(S?12:7)),[h,g]=c(k,u);f.push(l.jsx("line",{x1:x,y1:d,x2:h,y2:g,className:"tm-tick"+(S?" major":"")},y))}const p=Rs/50*60;return l.jsxs("svg",{className:`tuner-meter ${s}${t?"":" dim"}`,viewBox:"0 0 200 124",role:"meter","aria-label":"Abweichung in Cent","aria-valuemin":-50,"aria-valuemax":50,"aria-valuenow":e==null?0:Math.round(n),"aria-valuetext":e==null?"Kein Ton":`${Math.round(e)} Cent`,children:[l.jsx("path",{d:m(-60,60,u),className:"tm-arc"}),l.jsx("path",{d:m(-p,p,u),className:"tm-zone"}),f,l.jsx("text",{x:c(-60,u+2)[0]-4,y:a+12,className:"tm-label",textAnchor:"middle",children:"−50"}),l.jsx("text",{x:o,y:a-u-6,className:"tm-label",textAnchor:"middle",children:"0"}),l.jsx("text",{x:c(60,u+2)[0]+4,y:a+12,className:"tm-label",textAnchor:"middle",children:"+50"}),l.jsx("g",{className:"tm-needle",style:{transform:`rotate(${r}deg)`,transformOrigin:`${o}px ${a}px`},children:l.jsx("line",{x1:o,y1:a,x2:o,y2:a-u+4})}),l.jsx("circle",{cx:o,cy:a,r:5,className:"tm-hub"})]})}function w4(){var z;const[e,t]=v.useState("idle"),[n,r]=v.useState(null),[i,s]=v.useState(Vi[0].id),[o,a]=v.useState(440),[u,c]=v.useState(null),[m,f]=v.useState(null),[p,y]=v.useState(null),k=Vi.find(N=>N.id===i)??Vi[0],S=v.useRef(null),x=v.useRef(null),d=v.useRef(0),h=v.useRef(null),g=v.useRef(null),w=v.useRef(0),b=typeof window<"u"&&window.isSecureContext,E=typeof navigator<"u"&&!!((z=navigator.mediaDevices)!=null&&z.getUserMedia),j=v.useCallback(()=>{var N,O;cancelAnimationFrame(d.current),d.current=0,(N=x.current)==null||N.getTracks().forEach(J=>J.stop()),x.current=null,(O=S.current)==null||O.close().catch(()=>{}),S.current=null,f(null),t("idle")},[]),D=v.useCallback(async()=>{if(r(null),!E){r(b?"Dein Browser unterstützt keinen Mikrofonzugriff.":"Mikrofonzugriff ist nur über https:// oder localhost möglich. Öffne die Seite über eine sichere Adresse.");return}t("starting");const N=new AudioContext;S.current=N;try{const O=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});if(S.current!==N){O.getTracks().forEach(U=>U.stop());return}x.current=O,await N.resume();const J=N.createMediaStreamSource(O),R=N.createAnalyser();R.fftSize=4096,J.connect(R);const Q=new Float32Array(R.fftSize);let q=[],Oe=0;const lt=()=>{R.getFloatTimeDomainData(Q);const U=h4(Q,N.sampleRate,{minFreq:65,maxFreq:1100}),ee=performance.now();if(U){const ye=q[q.length-1];ye!=null&&Math.abs(as(U.freq,ye))>80&&(q=[]),q.push(U.freq),q.length>g4&&q.shift(),q.length>=2&&(f({freq:f4(q),at:ee}),Oe=ee)}else Oe&&ee-Oe>y4&&(q=[],Oe=0,f(null));d.current=requestAnimationFrame(lt)};d.current=requestAnimationFrame(lt),t("running")}catch(O){S.current===N&&(N.close().catch(()=>{}),S.current=null),r(v4(O)),t("idle")}},[E,b]),T=v.useCallback(N=>{var J;const O=h.current??(h.current=new AudioContext);O.resume();try{(J=g.current)==null||J.stop()}catch{}g.current=k4(O,On(k.strings[N].midi,o)),y(N),window.clearTimeout(w.current),w.current=window.setTimeout(()=>y(null),2e3)},[k,o]);v.useEffect(()=>()=>{var N,O,J;cancelAnimationFrame(d.current),(N=x.current)==null||N.getTracks().forEach(R=>R.stop()),(O=S.current)==null||O.close().catch(()=>{}),S.current=null,window.clearTimeout(w.current),(J=h.current)==null||J.close().catch(()=>{}),h.current=null},[]),v.useEffect(()=>c(null),[i]);const G=(m==null?void 0:m.freq)??null,M=G!=null?p4(G,k.strings,o):null,$=u??null;let I=null,X=null,Z=null;if(G!=null){const N=m4(G,o);X=ea(N),$!=null?(Z=On(k.strings[$].midi,o),I=as(G,Z)):(Z=On(Math.round(N),o),I=as(G,Z))}const ge=u??M,me=I==null?null:Math.abs(I)<=Rs?"gestimmt":I<0?"zu tief":"zu hoch",F=I==null?"":Math.abs(I)<=Rs?"ok":Math.abs(I)<=15?"near":"off",A=e==="running";return l.jsxs("main",{className:"page tuner-page",children:[l.jsx("h1",{children:"Stimmgerät"}),l.jsx("p",{className:"muted",children:"Zupfe eine Saite – das Stimmgerät erkennt den Ton über das Mikrofon. Tippe auf eine Saite, um sie festzulegen, oder auf ▶, um den Referenzton zu hören."}),l.jsxs("section",{className:"tuner-card","aria-label":"Stimmanzeige",children:[l.jsxs("div",{className:"tuner-controls",children:[A||e==="starting"?l.jsx("button",{className:"btn",onClick:j,children:"■ Stopp"}):l.jsx("button",{className:"btn primary",onClick:()=>void D(),children:"Stimmgerät starten"}),e==="starting"&&l.jsx("span",{className:"muted",children:"Warte auf Mikrofon …"})]}),n&&l.jsx("p",{className:"tuner-error",role:"alert",children:n}),l.jsxs("div",{className:"tuner-display"+(A?"":" idle"),children:[l.jsx("div",{className:"tuner-note","aria-live":"off",children:X?l.jsxs(l.Fragment,{children:[l.jsx("span",{className:"tn-name",children:X.name}),l.jsx("span",{className:"tn-oct",children:X.octave})]}):l.jsx("span",{className:"tn-name tn-empty",children:"–"})}),l.jsx(S4,{cents:I,active:A&&I!=null}),l.jsxs("div",{className:"tuner-readout",children:[l.jsx("span",{className:"tr-freq",children:G!=null?`${G.toFixed(1)} Hz`:"— Hz"}),l.jsx("span",{className:"tr-verdict "+F,"aria-live":"polite",children:me??(A?"Spiel einen Ton":"Bereit")}),l.jsx("span",{className:"tr-cents",children:I!=null?`${I>0?"+":I<0?"−":"±"}${Math.abs(Math.round(I))} Cent`:" "})]}),l.jsx("p",{className:"tuner-target muted",children:u!=null?`Ziel: Saite ${6-u} · ${k.strings[u].label} (${On(k.strings[u].midi,o).toFixed(2)} Hz) – festgelegt`:Z!=null?`Automatisch · nächster Ton ${Z.toFixed(2)} Hz`:"Automatische Saitenerkennung"})]}),l.jsx("div",{className:"tuner-strings",role:"group","aria-label":"Saiten",children:k.strings.map((N,O)=>{const J=ea(N.midi),R=On(N.midi,o),Q=u===O;return l.jsxs("div",{className:"tuner-string"+(ge===O?" hit":"")+(Q?" locked":"")+(ge===O&&F==="ok"?" ok":""),children:[l.jsxs("button",{className:"ts-main","aria-pressed":Q,onClick:()=>c(Q?null:O),title:Q?"Festlegung aufheben":"Diese Saite festlegen","aria-label":`Saite ${6-O}: ${N.label}${J.octave}, ${R.toFixed(1)} Hertz${Q?", festgelegt":""}`,children:[l.jsx("span",{className:"ts-num",children:6-O}),l.jsxs("span",{className:"ts-label",children:[N.label,l.jsx("sub",{children:J.octave})]}),l.jsx("span",{className:"ts-hz",children:R.toFixed(1)})]}),l.jsx("button",{className:"ts-play"+(p===O?" on":""),onClick:()=>T(O),"aria-label":`Referenzton ${N.label}${J.octave} abspielen`,title:"Referenzton abspielen",children:"▶"})]},O)})}),u!=null&&l.jsx("button",{className:"link",onClick:()=>c(null),children:"Zur automatischen Erkennung zurück"})]}),l.jsxs("section",{className:"tuner-settings","aria-label":"Einstellungen",children:[l.jsxs("label",{className:"tuner-field",children:[l.jsx("span",{children:"Stimmung"}),l.jsx("select",{value:i,onChange:N=>s(N.target.value),children:Vi.map(N=>l.jsx("option",{value:N.id,children:N.name},N.id))})]}),l.jsxs("div",{className:"tuner-field",children:[l.jsx("span",{id:"a4-label",children:"Kammerton A4"}),l.jsxs("div",{className:"tuner-a4",children:[l.jsx("button",{className:"btn icon",onClick:()=>a(N=>Math.max(Zl,N-1)),disabled:o<=Zl,"aria-label":"Kammerton tiefer",children:"−"}),l.jsx("input",{type:"range",min:Zl,max:Jl,step:1,value:o,onChange:N=>a(Number(N.target.value)),"aria-labelledby":"a4-label","aria-valuetext":`${o} Hertz`}),l.jsx("button",{className:"btn icon",onClick:()=>a(N=>Math.min(Jl,N+1)),disabled:o>=Jl,"aria-label":"Kammerton höher",children:"+"}),l.jsxs("output",{className:"tuner-a4-val","aria-live":"polite",children:[o," Hz"]}),o!==440&&l.jsx("button",{className:"link",onClick:()=>a(440),children:"440 Hz"})]})]})]}),l.jsxs("p",{className:"tuner-hint muted",children:["Hinweis: Browser erlauben den Mikrofonzugriff nur auf sicheren Seiten (https:// oder localhost).",!b&&" Diese Seite ist gerade nicht sicher geladen – das Mikrofon funktioniert hier daher nicht."," Für beste Ergebnisse Saite einzeln anschlagen und Umgebungsgeräusche gering halten."]})]})}const td=()=>window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2;function x4(e){const[t,n]=v.useState(!1),r=v.useRef(e);r.current=e,v.useEffect(()=>{if(!t)return;let s=0,o=performance.now(),a=0;const u=c=>{const m=Math.min(.5,(c-o)/1e3);o=c,a+=(4+r.current*7)*m;const f=Math.floor(a);if(f>=1&&(window.scrollBy(0,f),a-=f),td()){n(!1);return}s=requestAnimationFrame(u)};return s=requestAnimationFrame(u),()=>cancelAnimationFrame(s)},[t]);const i=v.useCallback(()=>{n(s=>(!s&&td()&&window.scrollTo({top:0}),!s))},[]);return{playing:t,setPlaying:n,toggle:i}}function A4(e,t,n){const r=v.useMemo(()=>e?t4(e,t):null,[e,t]),[i,s]=v.useState(!1),[o,a]=v.useState(-1),[u,c]=v.useState(0),m=v.useRef(0),f=v.useRef(null),p=v.useRef(n);p.current=n;const y=v.useRef(()=>{}),k=v.useCallback((j=!1)=>{y.current(),y.current=()=>{},s(!1),c(0),j&&(m.current=0,a(-1))},[]),S=v.useCallback(j=>{if(!r||!r.events.length)return;y.current();const{ctx:D}=kr(),T=p.current,G=60/(T.bpm*T.speed),M=U=>r.systems.find(ee=>U>=ee.t0&&U<ee.t1)??r.systems[0];let $=j??m.current;$>=r.totalBeats-.01&&($=0);const I=T.loop?M($):null,X=I?I.t0:0,Z=I?I.t1:r.totalBeats;($<X||$>=Z)&&($=X);const ge=new Set(r.systems.flatMap(U=>U.bars.map(ee=>Math.round(ee.t0*1e3)))),me=T.countIn?r.beatsPerBar:0;let F=$,A=D.currentTime+.12+me*G,z=r.events.findIndex(U=>U.t>=$-1e-6);z<0&&(z=r.events.length);let N=Math.ceil($-1e-6);const O=[null,null,null,null,null,null],J=[];for(let U=0;U<me;U++){const ee=A-(me-U)*G;Zc(ee,U===0,.5),J.push(window.setTimeout(()=>c(me-U),Math.max(0,(ee-D.currentTime)*1e3)))}J.push(window.setTimeout(()=>c(0),Math.max(0,(A-D.currentTime)*1e3)));const R=()=>{var ee;const U=D.currentTime+.25;for(;;){const ye=r.events[z];if(ye&&ye.t<Z-1e-6){const fn=A+(ye.t-F)*G;if(fn>U)break;for(const W of ye.notes)(ee=O[W.string])==null||ee.stop(fn),O[W.string]=lu(of[W.string]+W.fret,Math.max(fn,D.currentTime),.42,2.2);z++;continue}const zn=A+(Z-F)*G;if(zn>U)break;if(!p.current.loop&&!I)return;A=zn,F=X,z=r.events.findIndex(fn=>fn.t>=X-1e-6),N=Math.ceil(X-1e-6)}if(p.current.metronome)for(;!(N>=Z-1e-6);){const ye=A+(N-F)*G;if(ye>U)break;ye>=D.currentTime&&Zc(ye,ge.has(Math.round(N*1e3)),.35),N++}};R();const Q=window.setInterval(R,30);let q=0,Oe=-1;const lt=()=>{const U=F+(D.currentTime-A)/G;if(U>=0&&D.currentTime>=A){if(!I&&U>=r.totalBeats+.3){m.current=0,k();return}const ee=Math.min(U,r.totalBeats-1e-6);m.current=ee;const ye=M(ee);ye.index!==Oe&&(Oe=ye.index,a(ye.index)),f.current&&(f.current.style.transform=`translateX(${n4(ye,ee)}ch)`)}q=requestAnimationFrame(lt)};q=requestAnimationFrame(lt),a(M($).index),s(!0),y.current=()=>{window.clearInterval(Q),cancelAnimationFrame(q),J.forEach(clearTimeout);const U=D.currentTime;O.forEach(ee=>ee==null?void 0:ee.stop(U))}},[r,k]),{bpm:x,speed:d,loop:h,countIn:g,metronome:w}=n,b=v.useRef(i);b.current=i,v.useEffect(()=>{if(b.current){const j=p.current;p.current={...j,countIn:!1},S(m.current),p.current=j}},[x,d,h,w,S]),v.useEffect(()=>()=>y.current(),[]),v.useEffect(()=>k(!0),[e,k]);const E=v.useCallback((j,D)=>{if(!r)return;const T=r.systems[j];if(!T)return;const G=T.bars.find(I=>D>=I.start-1&&D<I.end)??T.bars[0],M=Math.min(1,Math.max(0,(D-G.start)/Math.max(1,G.end-G.start))),$=G.t0+M*(G.t1-G.t0);m.current=$,a(j),f.current&&(f.current.style.transform=`translateX(${Math.max(G.start,D)}ch)`),b.current&&S($)},[r,S]);return{parsed:r,playing:i,system:o,countdown:u,cursorRef:f,play:()=>S(),pause:()=>k(),stop:()=>k(!0),seek:E}}const Ui=30,Yl=260;function b4(e){return e<60?"Largo":e<76?"Adagio":e<108?"Andante":e<120?"Moderato":e<168?"Allegro":"Presto"}function C4(e,t,n){const[r,i]=v.useState(!1),[s,o]=v.useState(-1),a=v.useRef(null),u=v.useRef({bpm:e,beats:t,volume:n});return u.current={bpm:e,beats:t,volume:n},v.useEffect(()=>{if(!r)return;const c=a.current??(a.current=new AudioContext);c.resume();let m=c.currentTime+.06,f=0;const p=[],y=(x,d)=>{const h=c.createOscillator(),g=c.createGain();h.frequency.value=d?1600:1e3;const w=Math.max(1e-4,u.current.volume);g.gain.setValueAtTime(1e-4,x),g.gain.exponentialRampToValueAtTime(w,x+.002),g.gain.exponentialRampToValueAtTime(1e-4,x+.06),h.connect(g).connect(c.destination),h.start(x),h.stop(x+.07)},k=()=>{for(;m<c.currentTime+.12;){const x=f%Math.max(1,u.current.beats);y(m,x===0&&u.current.beats>1);const d=Math.max(0,(m-c.currentTime)*1e3);p.push(window.setTimeout(()=>o(x),d)),m+=60/u.current.bpm,f++}};k();const S=window.setInterval(k,25);return()=>{window.clearInterval(S),p.forEach(clearTimeout),o(-1)}},[r]),v.useEffect(()=>()=>{var c;return void((c=a.current)==null?void 0:c.close())},[]),{running:r,setRunning:i,beat:s}}function j4({defaultBpm:e,timeSignature:t}){const n=Number(t==null?void 0:t.split("/")[0])||4,[r,i]=v.useState(!1),[s,o]=v.useState(e??90),[a,u]=v.useState(n),[c,m]=v.useState(.6),f=v.useRef([]),{running:p,setRunning:y,beat:k}=C4(s,a,c);v.useEffect(()=>{o(e??90),u(n),y(!1)},[e,n,y]);const S=d=>Math.min(Yl,Math.max(Ui,Math.round(d))),x=v.useCallback(()=>{const d=performance.now(),h=[...f.current.filter(g=>d-g<2500),d].slice(-6);if(f.current=h,h.length>=2){const g=(h[h.length-1]-h[0])/(h.length-1);o(S(6e4/g))}},[]);return v.useEffect(()=>{const d=h=>{h.target.closest('input, textarea, select, [contenteditable="true"]')||(h.key==="m"||h.key==="M")&&(y(w=>!w),i(!0))};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[y]),l.jsxs("div",{className:"metro",children:[l.jsxs("button",{className:"btn"+(p?" active":""),onClick:()=>i(d=>!d),"aria-expanded":r,title:"Metronom (Taste M)",children:[l.jsx("span",{className:"metro-led"+(p&&k>=0?k===0?" accent":" on":"")},k),s," BPM"]}),r&&l.jsxs("div",{className:"metro-panel",role:"group","aria-label":"Metronom",children:[l.jsxs("div",{className:"metro-top",children:[l.jsx("button",{className:"btn play"+(p?" active":""),onClick:()=>y(d=>!d),children:p?"■ Stopp":"▶ Start"}),l.jsxs("div",{className:"metro-bpm",children:[l.jsx("button",{className:"btn icon",onClick:()=>o(d=>S(d-1)),"aria-label":"Langsamer",children:"−"}),l.jsx("input",{type:"number",min:Ui,max:Yl,value:s,onChange:d=>o(S(Number(d.target.value)||Ui)),"aria-label":"Tempo in BPM"}),l.jsx("button",{className:"btn icon",onClick:()=>o(d=>S(d+1)),"aria-label":"Schneller",children:"+"})]}),l.jsx("button",{className:"btn",onClick:x,title:"Mehrmals im Takt tippen",children:"Tap"})]}),l.jsx("input",{className:"metro-slider",type:"range",min:Ui,max:Yl,value:s,onChange:d=>o(Number(d.target.value)),"aria-label":"Tempo"}),l.jsxs("div",{className:"metro-row",children:[l.jsx("span",{className:"muted",children:b4(s)}),l.jsxs("label",{children:["Schläge",l.jsx("select",{value:a,onChange:d=>u(Number(d.target.value)),children:[1,2,3,4,5,6,7,9,12].map(d=>l.jsx("option",{value:d,children:d},d))})]}),l.jsxs("label",{children:["Lautst.",l.jsx("input",{type:"range",min:0,max:1,step:.05,value:c,onChange:d=>m(Number(d.target.value))})]})]}),l.jsx("div",{className:"metro-dots","aria-hidden":!0,children:Array.from({length:a},(d,h)=>l.jsx("i",{className:(h===k?"on":"")+(h===0?" first":"")},h))}),e&&s!==e&&l.jsxs("button",{className:"link",onClick:()=>o(e),children:["Song-Tempo (",e,") wiederherstellen"]})]})]})}function G4({songId:e}){const{lists:t,toggleSong:n,create:r}=pt(),[i,s]=v.useState(!1),[o,a]=v.useState(""),u=v.useRef(null),c=t.find(p=>p.id===kt),m=!!(c!=null&&c.songIds.includes(e)),f=t.filter(p=>p.id!==kt&&p.songIds.includes(e)).length;return v.useEffect(()=>{if(!i)return;const p=y=>{var k;(k=u.current)!=null&&k.contains(y.target)||s(!1)};return document.addEventListener("mousedown",p),()=>document.removeEventListener("mousedown",p)},[i]),l.jsxs("div",{className:"tb-group list-menu",ref:u,children:[l.jsx("button",{className:"btn icon fav"+(m?" active":""),onClick:()=>n(kt,e),"aria-pressed":m,title:m?"Aus Favoriten entfernen":"Zu Favoriten",children:m?"♥":"♡"}),l.jsxs("button",{className:"btn"+(f?" active":""),onClick:()=>s(p=>!p),"aria-expanded":i,children:["+ Liste",f?` (${f})`:""]}),i&&l.jsxs("div",{className:"popover",role:"menu",children:[l.jsx("p",{className:"popover-title",children:"Zu Liste hinzufügen"}),t.filter(p=>p.id!==kt).map(p=>l.jsxs("label",{className:"check-row",children:[l.jsx("input",{type:"checkbox",checked:p.songIds.includes(e),onChange:()=>n(p.id,e)}),p.name]},p.id)),l.jsxs("form",{className:"new-list compact",onSubmit:p=>{p.preventDefault(),o.trim()&&(r(o,[e]),a(""))},children:[l.jsx("input",{value:o,onChange:p=>a(p.target.value),placeholder:"Neue Liste …","aria-label":"Neue Liste"}),l.jsx("button",{className:"btn",type:"submit",disabled:!o.trim(),children:"+"})]}),l.jsx(P,{to:"/listen",className:"link",onClick:()=>s(!1),children:"Alle Listen verwalten"})]})]})}const D4=[.5,.75,.9,1,1.25];function E4(){var hu,mu,fu;const{id:e}=Ai(),t=mn(),{all:n,custom:r}=Ae(),i=n.find(C=>C.id===e),[s]=Ja(),o=s.get("liste"),{lists:a}=pt(),u=o?a.find(C=>C.id===o):void 0,c=u?u.songIds.filter(C=>n.some(L=>L.id===C)):[],m=i?c.indexOf(i.id):-1,f=u?`?liste=${u.id}`:"",{profile:p,setProfile:y,addChords:k}=Ot(),{stats:S,recordView:x,setStatus:d}=Fn(),[h,g]=Xe("scrollSpeed",3),[w,b]=Xe("fontSize",17),[E,j]=Xe("showDiagrams",!0),[D,T]=Xe("simplify",!1),[G,M]=v.useState(0),$=(i==null?void 0:i.capo)??0,[I,X]=v.useState($),[Z,ge]=v.useState(!1),[me,F]=v.useState(!1),[A,z]=v.useState(s.get("einfuegen")==="1"),[N,O]=v.useState(null),{playing:J,setPlaying:R,toggle:Q}=x4(h),[q,Oe]=Xe("playerSpeed",1),[lt,U]=v.useState(!1),[ee,ye]=Xe("playerCountIn",!0),[zn,fn]=Xe("playerClick",!1),W=A4((i==null?void 0:i.type)==="tab"?i.source:null,i==null?void 0:i.timeSignature,{bpm:(i==null?void 0:i.tempo)??90,speed:q,loop:lt,countIn:ee,metronome:zn}),au=v.useRef(null),uu=C=>{if(M(C),(i==null?void 0:i.type)!=="chords")return;const L=(i.capo??0)+C;X(L>=0&&L<=9?L:i.capo??0)};v.useEffect(()=>{const C=Number(s.get("ton"));X((i==null?void 0:i.capo)??0),Number.isInteger(C)&&C&&Math.abs(C)<=11?uu(C):M(0),R(!1),U(!1),z(s.get("einfuegen")==="1"),window.scrollTo({top:0}),e&&i&&x(e)},[e]),v.useEffect(()=>(i&&(document.title=`${i.title} – FreeStrummer`),()=>{document.title="FreeStrummer"}),[i]),v.useEffect(()=>{W.playing&&R(!1)},[W.playing,R]),v.useEffect(()=>{if(!W.playing||W.system<0)return;const C=document.querySelector(`[data-system="${W.system}"]`);if(!C)return;const L=C.getBoundingClientRect();(L.top<140||L.bottom>window.innerHeight-40)&&C.scrollIntoView({block:"center",behavior:"smooth"})},[W.system,W.playing]),v.useEffect(()=>{if(!N)return;const C=Pe=>{var pu,gu;const ae=Pe.target;Pe.type==="mousedown"&&((pu=ae.closest)!=null&&pu.call(ae,".chord-pop")||(gu=ae.closest)!=null&&gu.call(ae,"button.chord"))||O(null)},L=Pe=>Pe.key==="Escape"&&O(null);return document.addEventListener("mousedown",C),window.addEventListener("scroll",C,{passive:!0}),window.addEventListener("keydown",L),()=>{document.removeEventListener("mousedown",C),window.removeEventListener("scroll",C),window.removeEventListener("keydown",L)}},[N]),v.useEffect(()=>{if(!Z)return;const C=L=>{var Pe;(Pe=au.current)!=null&&Pe.contains(L.target)||ge(!1)};return document.addEventListener("mousedown",C),()=>document.removeEventListener("mousedown",C)},[Z]),v.useEffect(()=>{const C=L=>{const Pe=L.target;Pe.closest('input, textarea, select, [contenteditable="true"]')||L.metaKey||L.ctrlKey||L.altKey||(L.code==="Space"||L.key===" "?(L.preventDefault(),Pe instanceof HTMLButtonElement&&Pe.blur(),Q()):L.key==="+"||L.key==="="?g(ae=>Math.min(10,ae+1)):L.key==="-"||L.key==="_"?g(ae=>Math.max(1,ae-1)):L.key==="Escape"?(R(!1),F(!1),ge(!1)):L.key==="]"?M(ae=>ae+1):L.key==="["?M(ae=>ae-1):L.key==="s"||L.key==="S"?T(ae=>!ae):L.key==="p"||L.key==="P"?W.parsed&&(W.playing?W.pause():W.play()):L.key==="?"&&F(ae=>!ae))};return window.addEventListener("keydown",C),()=>window.removeEventListener("keydown",C)},[Q,g,R,T,W]);const bi=G-I+$,hf=ol(p),ve=i&&i.type==="chords"?gi(i,hf):null,ul=D?Zr:void 0,cl=v.useMemo(()=>i?i.type==="chords"?pi(i.source,bi,ul):qa(i.source):[],[i,bi,ul]),Ct=v.useMemo(()=>{if(!i||i.type!=="chords")return null;const C=pi(i.source,G+$),L=Cv(C);return L.capo!==I?L:null},[i,G,$,I]);if(!i)return l.jsxs("main",{className:"page",children:[l.jsx("h1",{children:"Song nicht gefunden"}),l.jsx("p",{children:l.jsx(P,{to:"/",children:"Zurück zur Übersicht"})})]});const mf=()=>{confirm(`„${i.title}“ wirklich aus deinen Tabs löschen?`)&&(r.remove(i.id),t("/"))},Bn=S.status[i.id],dl=C=>{if(Bn===C)return d(i.id,null);d(i.id,C),C==="mastered"&&k(fr(i))},ff=(C,L)=>{const Pe=hr(C);if(Pe&&af(Pe.frets),L){const ae=L.getBoundingClientRect();O({name:C,x:Math.min(Math.max(ae.left+ae.width/2,70),window.innerWidth-70),y:ae.bottom+6})}},Ci=Xv(n,i),Sr=i.custom?void 0:Ci.find(C=>C.custom),wr=Ps(qo(n,ze(i.artist)).filter(C=>Ie(C)!==Ie(i))),cu=J7(i,cl,{capoHint:Ct&&Ct.easy>0?Ct:null,known:p.onboarded?p.knownChords:[]}),pf=[...new Set([...Array.from({length:13},(C,L)=>L-6),G])].sort((C,L)=>C-L),gf=i.key?i.type==="chords"?ss(i.key,G+$):i.key:"",du=i.key&&I?ss(i.key,bi):"";return l.jsxs("main",{className:"page song-page",style:{"--song-font":`${w}px`},children:[l.jsxs("div",{className:"toolbar",role:"toolbar","aria-label":"Song-Steuerung",children:[l.jsx(P,{to:"/",className:"btn icon","aria-label":"Zurück zur Übersicht",title:"Zurück",children:"←"}),l.jsxs("div",{className:"tb-group",children:[l.jsx("button",{className:"btn play"+(J?" active":""),onClick:C=>{C.currentTarget.blur(),Q()},"aria-pressed":J,title:"Auto-Scroll (Leertaste)",children:J?"❚❚ Scroll":"▶ Scroll"}),l.jsxs("label",{className:"speed",title:"Scroll-Tempo (+/−)",children:[l.jsx("span",{className:"sr-only",children:"Scroll-Tempo"}),l.jsx("input",{type:"range",min:1,max:10,value:h,onChange:C=>g(Number(C.target.value))}),l.jsx("span",{className:"speed-val",children:h})]})]}),i.type==="chords"&&l.jsxs("div",{className:"tb-group",children:[l.jsx("span",{className:"tb-label",children:"Ton"}),l.jsx("button",{className:"btn icon",onClick:()=>M(C=>C-1),"aria-label":"Halbton tiefer",title:"Halbton tiefer ([)",children:"−"}),i.key?l.jsx("label",{className:"key-select",title:"Tonart wählen (transponieren)",children:l.jsx("select",{value:G,onChange:C=>M(Number(C.target.value)),"aria-label":"Tonart",children:pf.map(C=>l.jsxs("option",{value:C,children:[ss(i.key,C+$),C===0?" (Original)":` (${C>0?"+":""}${C})`]},C))})}):l.jsx("button",{className:"btn transpose-val",onClick:()=>M(0),title:"Transponieren zurücksetzen",children:G>0?`+${G}`:G}),l.jsx("button",{className:"btn icon",onClick:()=>M(C=>C+1),"aria-label":"Halbton höher",title:"Halbton höher (])",children:"+"}),l.jsx("label",{className:"capo-select",title:"Kapodaster",children:l.jsx("select",{value:I,onChange:C=>X(Number(C.target.value)),"aria-label":"Kapodaster-Bund",children:Array.from({length:10},(C,L)=>l.jsx("option",{value:L,children:L===0?"Kapo aus":`Kapo ${L}`},L))})})]}),l.jsx(j4,{defaultBpm:i.tempo,timeSignature:i.timeSignature}),l.jsxs("div",{className:"tb-group view-menu",ref:au,children:[l.jsx("button",{className:"btn"+(Z?" active":""),onClick:()=>ge(C=>!C),"aria-expanded":Z,children:"Ansicht ▾"}),Z&&l.jsxs("div",{className:"popover view-popover",role:"menu",children:[l.jsxs("div",{className:"pop-row",children:[l.jsx("span",{children:"Schriftgröße"}),l.jsxs("span",{className:"tb-group",children:[l.jsx("button",{className:"btn icon",onClick:()=>b(C=>Math.max(12,C-1)),"aria-label":"Schrift kleiner",children:"A−"}),l.jsx("span",{className:"speed-val",children:w}),l.jsx("button",{className:"btn icon",onClick:()=>b(C=>Math.min(30,C+1)),"aria-label":"Schrift größer",children:"A+"})]})]}),l.jsxs("label",{className:"check-row",children:[l.jsx("input",{type:"checkbox",checked:E,onChange:()=>j(C=>!C)})," Griffbilder zeigen"]}),i.type==="chords"&&l.jsxs("label",{className:"check-row",children:[l.jsx("input",{type:"checkbox",checked:D,onChange:()=>T(C=>!C)})," Akkorde vereinfachen (S)"]}),l.jsxs("label",{className:"check-row",children:[l.jsx("input",{type:"checkbox",checked:p.leftHanded,onChange:()=>y({leftHanded:!p.leftHanded})})," Linkshänder-Griffbilder"]}),l.jsx("button",{className:"btn",onClick:()=>{ge(!1),setTimeout(()=>window.print(),50)},children:"🖨 Drucken / PDF"}),l.jsx("button",{className:"link",onClick:()=>{ge(!1),F(!0)},children:"Tastenkürzel (?)"})]})]}),l.jsx(G4,{songId:i.id}),i.custom&&l.jsxs("div",{className:"tb-group tb-end",children:[l.jsx(P,{to:`/bearbeiten/${i.id}`,className:"btn",children:"Bearbeiten"}),l.jsx("button",{className:"btn danger",onClick:mf,children:"Löschen"})]})]}),i.type==="tab"&&W.parsed&&W.parsed.events.length>0&&l.jsxs("div",{className:"player-bar",role:"group","aria-label":"Tab-Player",children:[l.jsx("button",{className:"btn play"+(W.playing?" active":""),onClick:W.playing?W.pause:W.play,title:"Abspielen / Pause (P)",children:W.playing?"❚❚ Pause":"▶ Abspielen"}),l.jsx("button",{className:"btn icon",onClick:W.stop,"aria-label":"Stopp und zum Anfang",title:"Stopp",children:"■"}),l.jsxs("label",{className:"tb-group",title:"Abspieltempo",children:[l.jsx("span",{className:"tb-label",children:"Tempo"}),l.jsx("select",{value:q,onChange:C=>Oe(Number(C.target.value)),children:D4.map(C=>l.jsxs("option",{value:C,children:[Math.round(C*100)," % · ",Math.round((i.tempo??90)*C)," BPM"]},C))})]}),l.jsx("button",{className:"btn"+(lt?" active":""),onClick:()=>U(C=>!C),"aria-pressed":lt,title:"Aktuelle Zeile wiederholen",children:"⟲ Zeile wiederholen"}),l.jsx("button",{className:"btn"+(ee?" active":""),onClick:()=>ye(C=>!C),"aria-pressed":ee,children:"Einzählen"}),l.jsx("button",{className:"btn"+(zn?" active":""),onClick:()=>fn(C=>!C),"aria-pressed":zn,children:"Klick"}),l.jsx("span",{className:"muted player-hint",children:"Tipp: Auf eine Tab-Zeile klicken, um dort zu starten."}),W.countdown>0&&l.jsx("span",{className:"countdown","aria-live":"polite",children:W.countdown})]}),W.playing&&l.jsxs("div",{className:"player-fab",role:"group","aria-label":"Wiedergabe",children:[l.jsx("button",{className:"btn play active",onClick:W.pause,children:"❚❚ Pause"}),l.jsxs("span",{children:["Zeile ",W.system+1,"/",(hu=W.parsed)==null?void 0:hu.systems.length]}),l.jsx("button",{className:"btn"+(lt?" active":""),onClick:()=>U(C=>!C),"aria-pressed":lt,title:"Zeile wiederholen",children:"⟲"}),l.jsx("button",{className:"btn icon",onClick:W.stop,"aria-label":"Stopp",children:"■"})]}),u&&m>=0&&l.jsxs("nav",{className:"list-nav","aria-label":"Liste",children:[m>0?l.jsx(P,{className:"btn",to:`/song/${c[m-1]}${f}`,children:"← Vorheriger"}):l.jsx("span",{}),l.jsxs(P,{to:`/listen/${u.id}`,className:"list-nav-name",children:[u.name," · ",m+1,"/",c.length]}),m<c.length-1?l.jsx(P,{className:"btn",to:`/song/${c[m+1]}${f}`,children:"Nächster →"}):l.jsx("span",{})]}),l.jsxs("header",{className:"song-header",children:[l.jsx("h1",{children:i.title}),l.jsx("p",{className:"song-artist",children:l.jsx(P,{to:os(i.artist),className:"artist-link",title:`Alle Songs von ${ze(i.artist)}`,children:i.artist})}),l.jsxs("div",{className:"song-facts",children:[l.jsx(st,{level:i.difficulty}),i.type==="tab"&&l.jsx("span",{className:"tag tag-tab",children:ln.tab}),l.jsx(iu,{song:i}),i.key&&l.jsxs("span",{className:"fact",children:["Tonart ",l.jsx("b",{children:gf}),du&&l.jsxs(l.Fragment,{children:[" · Griffe in ",l.jsx("b",{children:du})]})]}),I>0&&l.jsxs("span",{className:"fact",children:["Kapo ",l.jsxs("b",{children:[I,". Bund"]})]}),i.tuning&&l.jsxs("span",{className:"fact",children:["Stimmung ",l.jsx("b",{children:i.tuning})]}),(mu=i.genre)==null?void 0:mu.map(C=>l.jsx(P,{to:`/?genre=${encodeURIComponent(C)}`,className:"tag tag-genre",children:C},C))]}),Sr?l.jsxs("p",{className:"own-version-note",children:["✓ Du hast eine eigene Version mit Text: ",l.jsxs(P,{to:`/song/${Sr.id}`,children:["„",Sr.version??Sr.title,"“ öffnen →"]})]}):!i.custom&&i.type==="chords"&&l.jsxs("div",{className:"chart-note",children:[i.chordsOnly?"Nur Akkorde, ohne Liedtext. ":"",l.jsxs("button",{className:"btn small",onClick:()=>z(C=>!C),"aria-expanded":A,children:["📋 ",i.chordsOnly?"Akkordblatt mit Text einfügen":"Eigene Version einfügen"]})]}),A&&!Sr&&l.jsxs("section",{className:"paste-panel","aria-label":"Akkordblatt einfügen",children:[l.jsx("p",{children:"Kopiere das Akkordblatt mit Text (z. B. von einer Tab-Seite oder aus deinem Songbuch) und füge es hier ein. Abschnitte, Kapo und Tonart werden erkannt; ab dann öffnet sich deine Version."}),l.jsx(cf,{base:i,onCancel:()=>z(!1),autoFocus:!0})]}),ve&&l.jsxs("div",{className:"voice-hint"+(ve.fits?"":" warn"),children:[l.jsxs("span",{children:["🎤 ",ve.transpose===G?l.jsxs(l.Fragment,{children:["Passt zu deiner Stimme",ve.fits?"":" (so gut es geht)",ve.octave<0?" – eine Oktave tiefer singen":ve.octave>0?" – eine Oktave höher singen":"","."]}):l.jsxs(l.Fragment,{children:["Für deine Stimme",ve.fits?"":" am besten",": Tonart ",l.jsx("b",{children:Ms(i,ve.transpose)||Os(ve.transpose)})," (",Os(ve.transpose),")",$+ve.transpose>=0&&$+ve.transpose<=9&&l.jsxs(l.Fragment,{children:[" – ",$+ve.transpose?`Kapo ${$+ve.transpose}`:"ohne Kapo",", gleiche Griffe"]})]})," ",l.jsxs("span",{className:"muted",children:["Melodie ",dt(ve.low),"–",dt(ve.high)]})]}),ve.transpose!==G&&l.jsx("button",{className:"btn small",onClick:()=>uu(ve.transpose),children:"Übernehmen"})]})]}),E&&cl.length>0&&l.jsxs("section",{className:"diagrams","aria-label":"Griffbilder",children:[cl.map(C=>l.jsx(En,{name:C,lefty:p.leftHanded},C)),l.jsxs("span",{className:"diagram-hint muted",children:["Griffbild antippen zum Anhören",D&&" · vereinfacht"]})]}),l.jsxs("article",{className:"song-body",children:[l.jsx(ou,{song:i,transpose:bi,mapChord:ul,player:W,onChordClick:ff}),N&&l.jsxs("div",{className:"chord-pop popover",style:{left:N.x,top:Math.min(N.y,window.innerHeight-190)},role:"dialog","aria-label":`Griffbild ${N.name}`,children:[l.jsx(En,{name:N.name,lefty:p.leftHanded}),!hr(N.name)&&l.jsx("p",{className:"muted small",children:"Kein Griffbild vorhanden"}),Zr(N.name)!==N.name&&l.jsxs("p",{className:"muted small",children:["Einfacher: ",l.jsx("b",{children:Zr(N.name)})]})]})]}),l.jsxs("section",{className:"song-extras",id:"song-extras","aria-label":"Zum Song",children:[l.jsx("h2",{children:"Zum Song"}),(i.timeSignature||i.tempo||i.album)&&l.jsxs("p",{className:"song-info muted",children:[[i.timeSignature&&`Takt ${i.timeSignature}`,i.tempo&&`Tempo ${i.tempo} BPM`].filter(Boolean).join(" · "),i.album&&l.jsxs(l.Fragment,{children:[(i.timeSignature||i.tempo)&&" · ","Album ",l.jsx(P,{to:`/?album=${encodeURIComponent(i.album)}`,children:i.album}),i.year&&!i.album.includes(String(i.year))?` (${i.year})`:""]})]}),cu.length>0&&l.jsxs("details",{className:"song-tips",children:[l.jsx("summary",{children:"🌱 Tipps für diesen Song"}),l.jsx("ul",{children:cu.map(C=>l.jsxs("li",{children:[l.jsx("span",{"aria-hidden":!0,children:C.icon})," ",C.text]},C.text))}),l.jsx(P,{to:"/tipps",className:"link",children:"Alle Einsteiger-Tipps →"})]}),l.jsxs("div",{className:"status-row",children:[l.jsx("button",{className:"btn status-btn"+(Bn==="learning"?" active learning":""),onClick:()=>dl("learning"),"aria-pressed":Bn==="learning",children:"✎ Übe ich"}),l.jsx("button",{className:"btn status-btn"+(Bn==="mastered"?" active mastered":""),onClick:()=>dl("mastered"),"aria-pressed":Bn==="mastered",children:"✓ Kann ich"}),S.views[i.id]&&l.jsxs("span",{className:"muted",children:[S.views[i.id].count,"× geöffnet"]})]}),Ci.length>1&&l.jsxs("div",{className:"versions","aria-label":"Versionen",children:[l.jsxs("span",{className:"tb-label",children:[Ci.length," Versionen:"]}),Ci.map(C=>l.jsxs(P,{to:`/song/${C.id}${f}`,className:"version-pill"+(C.id===i.id?" current":""),"aria-current":C.id===i.id?"page":void 0,children:[l.jsx(st,{level:C.difficulty,compact:!0}),l.jsx("span",{children:At[C.difficulty]}),l.jsxs("span",{className:"muted",children:["· ",C.version??ln[C.type]]})]},C.id))]}),i.notes&&l.jsx("p",{className:"song-notes",children:i.notes}),Ct&&Ct.easy>0&&l.jsxs("p",{className:"capo-hint",children:["💡 ",Ct.capo===0?"Ohne Kapo":`Mit Kapo im ${Ct.capo}. Bund`," sind ",Math.round(Ct.easy*100)," % der Griffe offene Akkorde."," ",l.jsx("button",{className:"link",onClick:()=>X(Ct.capo),children:"Übernehmen"})]})]}),wr.length>0&&l.jsx("section",{className:"more-songs",children:wr.length>0&&l.jsxs(l.Fragment,{children:[l.jsxs("h2",{children:["Mehr von ",l.jsx(P,{to:os(i.artist),children:ze(i.artist)})]}),l.jsx("ul",{className:"song-list group-list",children:wr.slice(0,5).map(C=>l.jsx(su,{group:C,hideArtist:!0,status:L=>S.status[L]},C.key))}),wr.length>5&&l.jsxs(P,{to:os(i.artist),className:"link more",children:["Alle ",wr.length+1," Songs →"]})]})}),l.jsx("footer",{className:"song-end",children:u&&m>=0&&m<c.length-1?l.jsxs("p",{children:["Ende · Weiter in „",u.name,"“:"," ",l.jsxs(P,{to:`/song/${c[m+1]}${f}`,children:[(fu=n.find(C=>C.id===c[m+1]))==null?void 0:fu.title," →"]})]}):l.jsxs("p",{children:["Ende",Bn!=="mastered"&&l.jsxs(l.Fragment,{children:[" · ",l.jsx("button",{className:"link",onClick:()=>dl("mastered"),children:"Als „Kann ich“ markieren"})]})]})}),me&&l.jsx("div",{className:"modal-backdrop",onClick:()=>F(!1),children:l.jsxs("div",{className:"modal",role:"dialog","aria-label":"Tastenkürzel",onClick:C=>C.stopPropagation(),children:[l.jsx("h2",{children:"Tastenkürzel"}),l.jsxs("dl",{className:"keys",children:[l.jsx("dt",{children:l.jsx("kbd",{children:"Leertaste"})}),l.jsx("dd",{children:"Auto-Scroll starten / anhalten"}),l.jsxs("dt",{children:[l.jsx("kbd",{children:"+"})," ",l.jsx("kbd",{children:"−"})]}),l.jsx("dd",{children:"Scroll-Tempo"}),l.jsx("dt",{children:l.jsx("kbd",{children:"M"})}),l.jsx("dd",{children:"Metronom an / aus"}),i.type==="tab"&&l.jsxs(l.Fragment,{children:[l.jsx("dt",{children:l.jsx("kbd",{children:"P"})}),l.jsx("dd",{children:"Tab abspielen / Pause"})]}),i.type==="chords"&&l.jsxs(l.Fragment,{children:[l.jsxs("dt",{children:[l.jsx("kbd",{children:"["})," ",l.jsx("kbd",{children:"]"})]}),l.jsx("dd",{children:"Transponieren"}),l.jsx("dt",{children:l.jsx("kbd",{children:"S"})}),l.jsx("dd",{children:"Akkorde vereinfachen"})]}),l.jsx("dt",{children:l.jsx("kbd",{children:"Esc"})}),l.jsx("dd",{children:"Stopp / Schließen"}),l.jsx("dt",{children:l.jsx("kbd",{children:"?"})}),l.jsx("dd",{children:"Diese Hilfe"})]}),l.jsx("button",{className:"btn primary",onClick:()=>F(!1),children:"Schließen"})]})})]})}const _4=`{c: Strophe 1}
[Am]Hier steht der [C]Text, und die [G]Akkorde
stehen in [Am]eckigen Klammern [E]direkt davor.

{soc}
[F]Der Refrain wird [C]hervorgehoben,
[G]wenn er zwischen {soc} und {eoc} [Am]steht.
{eoc}

# Zeilen mit # werden als kleiner Hinweis angezeigt.`,N4=`[Intro]

   Am                  E
e|-----0-------0-----|-----0-------0-----|
B|-------1-------1---|-------0-------0---|
G|---2-------2-------|---1-------1-------|
D|-------------------|-------------------|
A|-0-----------------|-------------------|
E|-------------------|-0-----------------|`,T4=()=>({id:"",title:"",artist:"",difficulty:"beginner",type:"chords",key:"",timeSignature:"",notes:"",source:""});function df(){const{id:e}=Ai(),t=mn(),{all:n,custom:r}=Ae(),i=e?r.songs.find(d=>d.id===e):void 0,[s]=Ja(),o=e?void 0:n.find(d=>d.id===s.get("von")),[a,u]=v.useState(()=>{if(i)return i;if(!o)return T4();const{id:d,chordsOnly:h,custom:g,updatedAt:w,...b}=o;return{...b,id:"",group:Ie(o),version:"Mit eigenem Text"}}),[c,m]=v.useState(""),[f,p]=v.useState(""),y=(d,h)=>u(g=>({...g,[d]:h})),k=v.useMemo(()=>a.type==="chords"?pi(a.source):qa(a.source),[a.type,a.source]);if(e&&!i)return l.jsxs("main",{className:"page",children:[l.jsx("h1",{children:"Nicht gefunden"}),l.jsxs("p",{children:["Nur eigene Songs können bearbeitet werden. ",l.jsx(P,{to:"/",children:"Zu den Songs"})]})]});const S=()=>{var g,w,b;if(!a.title.trim())return m("Bitte einen Titel angeben.");if(!a.source.trim())return m("Bitte ein Akkordblatt oder einen Tab einfügen.");let d=a.id;if(!d){const E="eigen-"+Qt(a.title);d=E;let j=2;for(;n.some(D=>D.id===d);)d=`${E}-${j++}`}const h={...a,id:d,title:a.title.trim(),artist:a.artist.trim()||"Unbekannt",key:((g=a.key)==null?void 0:g.trim())||void 0,timeSignature:((w=a.timeSignature)==null?void 0:w.trim())||void 0,notes:((b=a.notes)==null?void 0:b.trim())||void 0,capo:a.capo||void 0,source:a.source.replace(/\s+$/,"")};r.save(h),t(`/song/${d}`)},x=()=>{a.source.trim()&&!confirm("Aktuellen Text durch die Vorlage ersetzen?")||y("source",a.type==="chords"?_4:N4)};return l.jsxs("main",{className:"page editor",children:[l.jsxs("div",{className:"editor-head",children:[l.jsx("h1",{children:i?"Tab bearbeiten":o?`Eigene Version: ${o.title}`:"Eigenen Tab anlegen"}),(o==null?void 0:o.chordsOnly)&&l.jsxs("p",{className:"info-box",children:["✍️ ",l.jsx("b",{children:"Text einfügen:"})," Kopiere den Liedtext aus deinem Songbuch oder einer lizenzierten Quelle und setze die Akkorde in eckigen Klammern davor, z. B. ",l.jsx("code",{children:"[G]Text [D]weiter"})," – oder füge ein Blatt im Format „Akkordzeile über Textzeile“ ein, das wird automatisch erkannt. Deine Version bleibt nur in diesem Browser und erscheint auf der Songseite als weitere Version."]}),l.jsx(al,{})]}),l.jsxs("div",{className:"editor-grid",children:[l.jsxs("form",{className:"editor-form",onSubmit:d=>{d.preventDefault(),S()},children:[l.jsxs("div",{className:"field-row",children:[l.jsxs("label",{className:"field grow",children:["Titel *",l.jsx("input",{value:a.title,onChange:d=>y("title",d.target.value),required:!0})]}),l.jsxs("label",{className:"field grow",children:["Interpret / Komponist",l.jsx("input",{value:a.artist,onChange:d=>y("artist",d.target.value)})]})]}),l.jsxs("div",{className:"field-row",children:[l.jsxs("fieldset",{className:"field",children:[l.jsx("legend",{children:"Art"}),l.jsx("div",{className:"seg-control",children:["chords","tab"].map(d=>l.jsx("button",{type:"button",className:a.type===d?"active":"",onClick:()=>y("type",d),children:ln[d]},d))})]}),l.jsxs("fieldset",{className:"field",children:[l.jsx("legend",{children:"Schwierigkeit"}),l.jsx("div",{className:"seg-control",children:we.map(d=>l.jsx("button",{type:"button",className:a.difficulty===d?"active":"",onClick:()=>y("difficulty",d),children:At[d]},d))})]})]}),l.jsxs("div",{className:"field-row",children:[l.jsxs("label",{className:"field",children:["Tonart",l.jsx("input",{value:a.key??"",onChange:d=>y("key",d.target.value),placeholder:"z. B. Am",size:6})]}),l.jsxs("label",{className:"field",children:["Takt",l.jsx("input",{value:a.timeSignature??"",onChange:d=>y("timeSignature",d.target.value),placeholder:"4/4",size:5})]}),l.jsxs("label",{className:"field",children:["Kapo",l.jsx("input",{type:"number",min:0,max:12,value:a.capo??0,onChange:d=>y("capo",Number(d.target.value))})]})]}),l.jsxs("label",{className:"field",children:["Hinweise",l.jsx("input",{value:a.notes??"",onChange:d=>y("notes",d.target.value),placeholder:"Anschlag, Picking-Muster, Tempo …"})]}),l.jsxs("label",{className:"field",children:[l.jsxs("span",{className:"field-label-row",children:[a.type==="chords"?"Akkordblatt (ChordPro-Stil)":"Tabulatur (ASCII)"," *",l.jsx("button",{type:"button",className:"link",onClick:x,children:"Vorlage einfügen"})]}),l.jsx("textarea",{className:"source",value:a.source,onChange:d=>y("source",d.target.value),onPaste:d=>{const g=d.clipboardData.getData("text").split(/\r?\n/),w=g.filter(on).length,b=g.filter(wn).length;w>=3&&a.type!=="tab"?(y("type","tab"),p("Tab erkannt – Art auf „Fingerstyle“ gestellt.")):w<3&&b>=2&&a.type!=="chords"?(y("type","chords"),p("Akkordblatt erkannt – Art auf „Akkorde“ gestellt.")):b>=2&&p("Akkorde über dem Text erkannt – Transponieren und Griffbilder funktionieren automatisch.")},spellCheck:!1,rows:18,placeholder:a.type==="chords"?"[G]Amazing [C]grace …":`e|-0---|
B|---1-|
…`})]}),l.jsxs("details",{className:"help",children:[l.jsx("summary",{children:"Formatierung"}),a.type==="chords"?l.jsxs("ul",{children:[l.jsxs("li",{children:[l.jsx("code",{children:"[Am]Text"})," – Akkord steht über der folgenden Silbe"]}),l.jsxs("li",{children:[l.jsx("code",{children:"{c: Strophe 1}"})," – Abschnittsüberschrift"]}),l.jsxs("li",{children:[l.jsx("code",{children:"{soc}"})," … ",l.jsx("code",{children:"{eoc}"})," – Refrain"]}),l.jsxs("li",{children:[l.jsx("code",{children:"# Hinweis"})," – Kommentarzeile"]}),l.jsxs("li",{children:["Auch das übliche Format ",l.jsx("em",{children:"Akkordzeile über Textzeile"})," wird erkannt – einfach einfügen."]})]}):l.jsxs("ul",{children:[l.jsxs("li",{children:["Sechs Zeilen ",l.jsx("code",{children:"e| B| G| D| A| E|"}),", darin Bundzahlen und ",l.jsx("code",{children:"-"})]}),l.jsx("li",{children:"Zeilen nur mit Akkordnamen erzeugen automatisch Griffbilder"}),l.jsxs("li",{children:[l.jsx("code",{children:"[Teil A]"})," – Abschnittsüberschrift"]})]})]}),f&&l.jsx("p",{className:"notice",role:"status",children:f}),c&&l.jsx("p",{className:"error",role:"alert",children:c}),l.jsxs("div",{className:"form-actions",children:[l.jsx("button",{type:"submit",className:"btn primary",children:"Speichern"}),l.jsx(P,{to:i?`/song/${i.id}`:"/",className:"btn",children:"Abbrechen"})]})]}),l.jsxs("section",{className:"preview","aria-label":"Vorschau",children:[l.jsx("h2",{className:"preview-title",children:"Vorschau"}),l.jsxs("div",{className:"preview-card",style:{"--song-font":"16px"},children:[l.jsx("h3",{children:a.title||"Ohne Titel"}),a.artist&&l.jsx("p",{className:"song-artist",children:a.artist}),k.length>0&&l.jsx("div",{className:"diagrams small",children:k.map(d=>l.jsx(En,{name:d},d))}),a.source.trim()?l.jsx(ou,{song:a}):l.jsx("p",{className:"muted",children:"Hier erscheint die Vorschau, sobald du Text eingibst."})]})]})]})]})}const F4=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 893 124" role="img" aria-label="FreeStrummer"><title>FreeStrummer</title>
<g transform="translate(0.00 0.00) scale(0.51907)">
<clipPath id="ch"><path d="M100 234 C80 234 8 130 3 74 C-1 28 38 2 100 2 C162 2 201 28 197 74 C192 130 120 234 100 234 Z"/></clipPath>
<mask id="mh" maskUnits="userSpaceOnUse" x="-20" y="-20" width="240" height="276"><rect x="-20" y="-20" width="240" height="276" fill="#fff"/><path d="M-10 150 C28 168 62 168 96 146 C130 124 158 96 212 90" stroke="#000" stroke-width="15" fill="none"/></mask>
<g clip-path="url(#ch)" mask="url(#mh)"><path d="M100 234 C80 234 8 130 3 74 C-1 28 38 2 100 2 C162 2 201 28 197 74 C192 130 120 234 100 234 Z" fill="#ff7a00"/><path d="M-10 150 C28 168 62 168 96 146 C130 124 158 96 212 90 L212 -10 L-10 -10 Z" fill="currentColor"/></g>
</g>
<path d="M136.10819404997667 96.25V26.25H188.9653911017868V39.28311294168653H152.34667226372045V96.25ZM151.10871431878223 70.77264253197485V57.73952959028831H184.74471041676617V70.77264253197485ZM198.9461519949149 96.25V42.455105137654456H213.80871431878222V57.68795794493821L211.75688253902936 53.2896596574897Q214.1362018540088 47.55340342510297 219.42501065522274 44.62493496639931Q224.71381945643668 41.69646650769564 232.3534791139264 41.69646650769564V56.084814654238016Q231.33620185400878 55.945154996748315 230.51807373781543 55.875325168003464Q229.69994562162205 55.80549533925861 228.8619876766838 55.80549533925861Q222.374159798947 55.80549533925861 218.46041603133375 59.481281161933666Q214.54667226372047 63.15706698460871 214.54667226372047 70.86387383481465V96.25ZM268.68607178680736 97.00863862995881Q259.4704962394412 97.00863862995881 252.56355932203388 93.42931931497941Q245.65662240462657 89.85 241.85832411717806 83.58102102753088Q238.06002582972954 77.31204205506178 238.06002582972954 69.33272274008237Q238.06002582972954 61.27408411012356 241.7781539459229 55.0249349663993Q245.49628206211628 48.77578582267505 252.0032189795236 45.23612616518534Q258.51015589693094 41.69646650769564 266.70675247182794 41.69646650769564Q274.62573144429706 41.69646650769564 280.96283853295955 45.04731736397139Q287.29994562162204 48.39816822024713 290.9973930527948 54.637827877736825Q294.6948404839676 60.87748753522653 294.6948404839676 69.57408411012356Q294.6948404839676 70.47238239757208 294.62501065522275 71.6206806850206Q294.5551808264779 72.76897897246911 294.4551808264779 73.72761760242793H250.72599157869985V64.63782787773684H286.19628206211627L280.1702361050385 67.35680685020594Q280.23057644754874 63.191361370041186 278.50734319370093 60.066426403641884Q276.7841099398531 56.941491437242576 273.7884942884332 55.178598525905045Q270.7928786370133 53.41570561456752 266.7860717868074 53.41570561456752Q262.7792649366014 53.41570561456752 259.7336492851815 55.178598525905045Q256.6880336337616 56.941491437242576 255.01480037991382 60.09659657489703Q253.341567126066 63.25170171255148 253.341567126066 67.53782787773683V69.97238239757208Q253.341567126066 74.37748753522654 255.28463020865865 77.69208215911554Q257.22769329125134 81.00667678300455 260.7931387714161 82.79973986559722Q264.35858425158085 84.5928029481899 269.1447104167662 84.5928029481899Q273.42743315684856 84.5928029481899 276.6618576094824 83.29110123563842Q279.89628206211626 81.98939952308693 282.6566224046266 79.32565575547366L290.9568825390294 88.3293193149794Q287.1982439090705 92.56897897246911 281.6197754503669 94.78880880121396Q276.0413069916632 97.00863862995881 268.68607178680736 97.00863862995881ZM331.7860717868074 97.00863862995881Q322.57049623944124 97.00863862995881 315.6635593220339 93.42931931497941Q308.75662240462657 89.85 304.95832411717805 83.58102102753088Q301.16002582972953 77.31204205506178 301.16002582972953 69.33272274008237Q301.16002582972953 61.27408411012356 304.8781539459229 55.0249349663993Q308.5962820621163 48.77578582267505 315.1032189795236 45.23612616518534Q321.6101558969309 41.69646650769564 329.80675247182796 41.69646650769564Q337.7257314442971 41.69646650769564 344.0628385329595 45.04731736397139Q350.399945621622 48.39816822024713 354.0973930527948 54.637827877736825Q357.79484048396756 60.87748753522653 357.79484048396756 69.57408411012356Q357.79484048396756 70.47238239757208 357.7250106552227 71.6206806850206Q357.6551808264779 72.76897897246911 357.55518082647785 73.72761760242793H313.82599157869987V64.63782787773684H349.2962820621163L343.27023610503846 67.35680685020594Q343.33057644754876 63.191361370041186 341.60734319370096 60.066426403641884Q339.88410993985315 56.941491437242576 336.8884942884332 55.178598525905045Q333.8928786370133 53.41570561456752 329.88607178680735 53.41570561456752Q325.87926493660143 53.41570561456752 322.83364928518154 55.178598525905045Q319.78803363376164 56.941491437242576 318.11480037991385 60.09659657489703Q316.441567126066 63.25170171255148 316.441567126066 67.53782787773683V69.97238239757208Q316.441567126066 74.37748753522654 318.3846302086587 77.69208215911554Q320.3276932912513 81.00667678300455 323.89313877141603 82.79973986559722Q327.4585842515808 84.5928029481899 332.24471041676617 84.5928029481899Q336.5274331568486 84.5928029481899 339.76185760948243 83.29110123563842Q342.9962820621163 81.98939952308693 345.75662240462657 79.32565575547366L354.05688253902935 88.3293193149794Q350.29824390907055 92.56897897246911 344.7197754503669 94.78880880121396Q339.1413069916632 97.00863862995881 331.7860717868074 97.00863862995881Z" fill="#ff7a00"/><path d="M390.11211774388516 97.42761760242792Q381.73450014145726 97.42761760242792 374.0172228815396 95.18625623238674Q366.29994562162204 92.94489486234555 361.603349046725 89.38285280728377L367.0914370588646 77.13076089312811Q371.54837397627193 80.3324626056796 377.7285441475271 82.38416431823109Q383.90871431878224 84.43586603078256 390.1914370588646 84.43586603078256Q395.0396052791117 84.43586603078256 397.9852209305316 83.47297311944504Q400.93083658195155 82.51008020810752 402.31355932203394 80.81531541296337Q403.69628206211627 79.1205506178192 403.69628206211627 76.95510513765446Q403.69628206211627 74.15 401.4756013770957 72.47676674615218Q399.2549206920751 70.80353349230435 395.6540698357993 69.75183177975288Q392.0532189795236 68.70013006720139 387.7118576094824 67.75961955343594Q383.3704962394412 66.8191090396705 379.00930504065514 65.44927921092565Q374.64811384186913 64.0794493821808 371.0472629855934 61.86995989594624Q367.44641212931765 59.660470409711685 365.225731444297 56.03115109473228Q363.00505075927646 52.40183177975287 363.00505075927646 46.80183177975287Q363.00505075927646 40.84489486234554 366.2326683617044 35.91727725991762Q369.4602859641323 30.989659657489696 376.0163720252639 28.031021027530883Q382.5724580863955 25.07238239757207 392.52769329125135 25.07238239757207Q399.08463020865867 25.07238239757207 405.5019074685763 26.63272274008237Q411.9191847284939 28.193063082592673 416.81578130339096 31.232722740082366L411.76735294874106 43.505495339258616Q406.9293950038028 40.724474311727725 401.9888844900374 39.39430414047257Q397.04837397627193 38.06413396921742 392.3880336337616 38.06413396921742Q387.66054609853506 38.06413396921742 384.69510061837036 39.146856709299804Q381.7296551382056 40.229579449382186 380.3969323981232 42.01400390201604Q379.06420965804085 43.7984283546499 379.06420965804085 46.02421417732495Q379.06420965804085 48.7896596574897 381.2848903430614 50.44306308259267Q383.50557102808204 52.09646650769564 387.1064218843578 53.098168220247125Q390.7072727406335 54.09986993279861 395.06846393941953 55.050720789074354Q399.4296551382056 56.0015716453501 403.7710165082468 57.3412313028398Q408.112377878288 58.6808909603295 411.7132287345637 60.86021027530891Q415.31407959083947 63.03952959028832 417.5347602758601 66.64901907652288Q419.75544096088066 70.25850856275743 419.75544096088066 75.75850856275743Q419.75544096088066 81.61544548016475 416.49765318719756 86.54306308259268Q413.2398654135145 91.4706806850206 406.6734390098726 94.44914914372426Q400.10701260623074 97.42761760242792 390.11211774388516 97.42761760242792ZM451.8225881535969 97.00863862995881Q442.2724580863955 97.00863862995881 436.99824390907054 92.19221222631694Q431.7240297317456 87.37578582267506 431.7240297317456 77.76531541296336V30.517147192716223H447.32455000055114V77.50497507045307Q447.32455000055114 80.91008020810752 449.0969323981232 82.79280294818989Q450.8693147956953 84.67552568827227 453.95544096088065 84.67552568827227Q457.7002057560248 84.67552568827227 460.3225881535969 82.6928029481899L464.45544096088065 93.68625623238674Q462.09680233092183 95.36727725991763 458.7485040434733 96.18795794493822Q455.4002057560248 97.00863862995881 451.8225881535969 97.00863862995881ZM423.37926493660143 54.429579449382175V42.455105137654456H460.69680233092186V54.429579449382175ZM473.32743315684854 96.25V42.455105137654456H488.1899954807159V57.68795794493821L486.138163700963 53.2896596574897Q488.51748301594245 47.55340342510297 493.8062918171564 44.62493496639931Q499.09510061837034 41.69646650769564 506.73476027586 41.69646650769564V56.084814654238016Q505.71748301594243 55.945154996748315 504.899354899749 55.875325168003464Q504.0812267835557 55.80549533925861 503.2432688386175 55.80549533925861Q496.75544096088066 55.80549533925861 492.84169719326735 59.481281161933666Q488.9279534256541 63.15706698460871 488.9279534256541 70.86387383481465V96.25ZM539.106752471828 97.00863862995881Q532.3653911017868 97.00863862995881 527.145561273042 94.44914914372426Q521.9257314442971 91.8896596574897 518.9860717868073 86.51119119878604Q516.0464121293177 81.13272274008237 516.0464121293177 72.83612616518535V42.455105137654456H531.6469323981232V70.50497507045307Q531.6469323981232 77.27042055061781 534.5123778782879 80.41518534576197Q537.3778233584527 83.55995014090612 542.5483739762719 83.55995014090612Q546.17756322405 83.55995014090612 548.9835192179802 81.99705722956861Q551.7894752119104 80.43416431823108 553.4023681232479 77.19973986559722Q555.0152610345854 73.96531541296336 555.0152610345854 69.0602102753089V42.455105137654456H570.6157813033909V96.25H555.7532189795236V81.41544548016475L558.5447104167662 85.77578582267505Q555.7653911017868 91.3310210275309 550.5360717868074 94.16982982874485Q545.306752471828 97.00863862995881 539.106752471828 97.00863862995881ZM585.1274331568486 96.25V42.455105137654456H599.989995480716V57.1293193149794L597.1588443859837 52.849999999999994Q599.9571426734321 47.37408411012356 605.1269725021771 44.535275308909604Q610.2968023309219 41.69646650769564 616.8778233584528 41.69646650769564Q624.2588443859837 41.69646650769564 629.8088443859838 45.416296336440496Q635.3588443859837 49.136126165185345 637.1985040434733 56.87408411012356L631.6863319212102 55.35170171255148Q634.3846302086588 49.09476479514416 640.3156512361896 45.3956156514199Q646.2466722637205 41.69646650769564 654.0276932912514 41.69646650769564Q660.4087143187824 41.69646650769564 665.3587143187824 44.21629633644049Q670.3087143187823 46.73612616518534 673.1285441475272 51.9852753089096Q675.948373976272 57.23442445263386 675.948373976272 65.47238239757208V96.25H660.3478537074665V67.80353349230435Q660.3478537074665 61.31570561456753 657.6522380560466 58.23043030565792Q654.9566224046266 55.14515499674832 650.1447104167662 55.14515499674832Q646.6965421965191 55.14515499674832 644.0104160313338 56.68821807934099Q641.3242898661484 58.231281161933666 639.8312267835558 61.31655647084327Q638.3381637009632 64.40183177975287 638.3381637009632 69.24829828744852V96.25H622.7376434321575V67.80353349230435Q622.7376434321575 61.31570561456753 620.0816874382274 58.23043030565792Q617.4257314442972 55.14515499674832 612.5345001414573 55.14515499674832Q609.0863319212102 55.14515499674832 606.4002057560249 56.68821807934099Q603.7140795908396 58.231281161933666 602.2210165082469 61.31655647084327Q600.7279534256542 64.40183177975287 600.7279534256542 69.24829828744852V96.25ZM690.0274331568486 96.25V42.455105137654456H704.8899954807159V57.1293193149794L702.0588443859837 52.849999999999994Q704.8571426734322 47.37408411012356 710.026972502177 44.535275308909604Q715.1968023309219 41.69646650769564 721.7778233584528 41.69646650769564Q729.1588443859837 41.69646650769564 734.7088443859836 45.416296336440496Q740.2588443859837 49.136126165185345 742.0985040434733 56.87408411012356L736.5863319212102 55.35170171255148Q739.2846302086587 49.09476479514416 745.2156512361896 45.3956156514199Q751.1466722637205 41.69646650769564 758.9276932912514 41.69646650769564Q765.3087143187822 41.69646650769564 770.2587143187823 44.21629633644049Q775.2087143187823 46.73612616518534 778.0285441475271 51.9852753089096Q780.848373976272 57.23442445263386 780.848373976272 65.47238239757208V96.25H765.2478537074664V67.80353349230435Q765.2478537074664 61.31570561456753 762.5522380560465 58.23043030565792Q759.8566224046266 55.14515499674832 755.0447104167663 55.14515499674832Q751.5965421965191 55.14515499674832 748.9104160313337 56.68821807934099Q746.2242898661484 58.231281161933666 744.7312267835557 61.31655647084327Q743.238163700963 64.40183177975287 743.238163700963 69.24829828744852V96.25H727.6376434321576V67.80353349230435Q727.6376434321576 61.31570561456753 724.9816874382274 58.23043030565792Q722.3257314442972 55.14515499674832 717.4345001414573 55.14515499674832Q713.9863319212102 55.14515499674832 711.3002057560249 56.68821807934099Q708.6140795908395 58.231281161933666 707.1210165082468 61.31655647084327Q705.6279534256541 64.40183177975287 705.6279534256541 69.24829828744852V96.25ZM821.567352948741 97.00863862995881Q812.3517774013749 97.00863862995881 805.4448404839676 93.42931931497941Q798.5379035665603 89.85 794.7396052791119 83.58102102753088Q790.9413069916633 77.31204205506178 790.9413069916633 69.33272274008237Q790.9413069916633 61.27408411012356 794.6594351078566 55.0249349663993Q798.3775632240499 48.77578582267505 804.8845001414572 45.23612616518534Q811.3914370588647 41.69646650769564 819.5880336337616 41.69646650769564Q827.5070126062308 41.69646650769564 833.8441196948933 45.04731736397139Q840.1812267835558 48.39816822024713 843.8786742147286 54.637827877736825Q847.5761216459013 60.87748753522653 847.5761216459013 69.57408411012356Q847.5761216459013 70.47238239757208 847.5062918171564 71.6206806850206Q847.4364619884116 72.76897897246911 847.3364619884115 73.72761760242793H803.6072727406336V64.63782787773684H839.07756322405L833.0515172669722 67.35680685020594Q833.1118576094824 63.191361370041186 831.3886243556346 60.066426403641884Q829.6653911017868 56.941491437242576 826.6697754503668 55.178598525905045Q823.674159798947 53.41570561456752 819.667352948741 53.41570561456752Q815.6605460985352 53.41570561456752 812.6149304471153 55.178598525905045Q809.5693147956953 56.941491437242576 807.8960815418475 60.09659657489703Q806.2228482879997 63.25170171255148 806.2228482879997 67.53782787773683V69.97238239757208Q806.2228482879997 74.37748753522654 808.1659113705923 77.69208215911554Q810.108974453185 81.00667678300455 813.6744199333498 82.79973986559722Q817.2398654135145 84.5928029481899 822.0259915786999 84.5928029481899Q826.3087143187822 84.5928029481899 829.5431387714161 83.29110123563842Q832.77756322405 81.98939952308693 835.5379035665603 79.32565575547366L843.838163700963 88.3293193149794Q840.0795250710042 92.56897897246911 834.5010566123005 94.78880880121396Q828.922588153597 97.00863862995881 821.567352948741 97.00863862995881ZM858.0274331568486 96.25V42.455105137654456H872.8899954807159V57.68795794493821L870.838163700963 53.2896596574897Q873.2174830159424 47.55340342510297 878.5062918171564 44.62493496639931Q883.7951006183704 41.69646650769564 891.4347602758601 41.69646650769564V56.084814654238016Q890.4174830159425 55.945154996748315 889.5993548997492 55.875325168003464Q888.7812267835558 55.80549533925861 887.9432688386175 55.80549533925861Q881.4554409608807 55.80549533925861 877.5416971932674 59.481281161933666Q873.6279534256541 63.15706698460871 873.6279534256541 70.86387383481465V96.25Z" fill="currentColor"/>
</svg>
`,z4=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 236" role="img" aria-label="FreeStrummer"><title>FreeStrummer</title>
<g transform="translate(0.00 0.00) scale(1.00000)">
<clipPath id="ci"><path d="M100 234 C80 234 8 130 3 74 C-1 28 38 2 100 2 C162 2 201 28 197 74 C192 130 120 234 100 234 Z"/></clipPath>
<mask id="mi" maskUnits="userSpaceOnUse" x="-20" y="-20" width="240" height="276"><rect x="-20" y="-20" width="240" height="276" fill="#fff"/><path d="M-10 150 C28 168 62 168 96 146 C130 124 158 96 212 90" stroke="#000" stroke-width="15" fill="none"/></mask>
<g clip-path="url(#ci)" mask="url(#mi)"><path d="M100 234 C80 234 8 130 3 74 C-1 28 38 2 100 2 C162 2 201 28 197 74 C192 130 120 234 100 234 Z" fill="#ff7a00"/><path d="M-10 150 C28 168 62 168 96 146 C130 124 158 96 212 90 L212 -10 L-10 -10 Z" fill="currentColor"/></g>
</g>
</svg>
`;function B4(){return l.jsxs(l.Fragment,{children:[l.jsx("span",{className:"logo-full","aria-label":"FreeStrummer",dangerouslySetInnerHTML:{__html:F4}}),l.jsx("span",{className:"logo-icon","aria-hidden":!0,dangerouslySetInnerHTML:{__html:z4}})]})}function M4(){const[e,t]=Xe("theme","system");v.useEffect(()=>{const i=document.documentElement;e==="system"?i.removeAttribute("data-theme"):i.setAttribute("data-theme",e)},[e]);const n={system:"light",light:"dark",dark:"system"},r={system:"◐ Auto",light:"☀ Hell",dark:"☾ Dunkel"};return l.jsx("button",{className:"btn ghost theme-toggle",onClick:()=>t(n[e]),title:"Farbschema wechseln",children:r[e]})}const nd=[{to:"/",label:"Songs",icon:"♫"},{to:"/singen",label:"Singen",icon:"🎤"},{to:"/einfuegen",label:"Einfügen",icon:"＋"},{to:"/listen",label:"Listen",icon:"♥"}],rd=[{to:"/fuer-dich",label:"★ Songs für mein Level"},{to:"/tipps",label:"🌱 Tipps für Einsteiger"},{to:"/akkorde",label:"🎼 Akkord-Lexikon"},{to:"/stimmen",label:"🎚 Stimmgerät"},{to:"/neu",label:"✎ Song von Hand schreiben"},{to:"/ueber",label:"ⓘ Rechtliches & Über"}];function id({tab:e}){const[t,n]=v.useState(!1),r=v.useRef(null),{pathname:i}=bt(),s=rd.some(o=>i.startsWith(o.to));return v.useEffect(()=>n(!1),[i]),v.useEffect(()=>{if(!t)return;const o=u=>{var c;return!((c=r.current)!=null&&c.contains(u.target))&&n(!1)},a=u=>u.key==="Escape"&&n(!1);return document.addEventListener("mousedown",o),window.addEventListener("keydown",a),()=>{document.removeEventListener("mousedown",o),window.removeEventListener("keydown",a)}},[t]),l.jsxs("div",{className:"more-menu"+(e?" in-tabbar":""),ref:r,children:[l.jsx("button",{className:"more-btn"+(s||t?" active":""),onClick:()=>n(o=>!o),"aria-expanded":t,"aria-haspopup":"menu",children:e?l.jsxs(l.Fragment,{children:[l.jsx("span",{className:"tab-icon","aria-hidden":!0,children:"☰"}),l.jsx("span",{children:"Mehr"})]}):"Mehr ▾"}),t&&l.jsxs("div",{className:"more-pop",role:"menu",children:[rd.map(o=>l.jsx(Zo,{to:o.to,role:"menuitem",children:o.label},o.to)),l.jsxs("div",{className:"more-theme",children:[l.jsx("span",{children:"Farbschema"}),l.jsx(M4,{})]})]})]})}function O4(){return l.jsxs(H0,{children:[l.jsx(I4,{}),l.jsxs("header",{className:"site-header",children:[l.jsx(P,{to:"/",className:"brand",children:l.jsx(B4,{})}),l.jsx(L4,{}),l.jsxs("nav",{className:"main-nav","aria-label":"Hauptmenü",children:[nd.map(e=>l.jsx(Zo,{to:e.to,end:e.to==="/",children:e.label},e.to)),l.jsx(id,{})]})]}),l.jsxs("nav",{className:"tabbar","aria-label":"Hauptmenü",children:[nd.map(e=>l.jsxs(Zo,{to:e.to,end:e.to==="/",children:[l.jsx("span",{className:"tab-icon","aria-hidden":!0,children:e.icon}),l.jsx("span",{children:e.short??e.label})]},e.to)),l.jsx(id,{tab:!0})]}),l.jsxs(z0,{children:[l.jsx(ke,{path:"/",element:l.jsx(Hl,{})}),l.jsx(ke,{path:"/interpret/:name",element:l.jsx(O7,{})}),l.jsx(ke,{path:"/song/:id",element:l.jsx(E4,{})}),l.jsx(ke,{path:"/suche",element:l.jsx(Hl,{})}),l.jsx(ke,{path:"/fuer-dich",element:l.jsx(H7,{})}),l.jsx(ke,{path:"/singen",element:l.jsx(Z7,{})}),l.jsx(ke,{path:"/tipps",element:l.jsx(X7,{})}),l.jsx(ke,{path:"/einfuegen",element:l.jsx(o4,{})}),l.jsx(ke,{path:"/sammeln",element:l.jsx(e4,{})}),l.jsx(ke,{path:"/ueber",element:l.jsx(a4,{})}),l.jsx(ke,{path:"/akkorde",element:l.jsx(u4,{})}),l.jsx(ke,{path:"/stimmen",element:l.jsx(w4,{})}),l.jsx(ke,{path:"/listen",element:l.jsx(P7,{})}),l.jsx(ke,{path:"/listen/:id",element:l.jsx(R7,{})}),l.jsx(ke,{path:"/neu",element:l.jsx(P4,{})}),l.jsx(ke,{path:"/bearbeiten/:id",element:l.jsx(R4,{})}),l.jsx(ke,{path:"*",element:l.jsx(Hl,{})})]}),l.jsxs("footer",{className:"site-footer",children:["FreeStrummer · gemeinfreie Songs in eigenen Arrangements und Akkord-Charts · eigene Songs bleiben lokal in deinem Browser ·"," ",l.jsx(P,{to:"/ueber",children:"Rechtliches & Über"})]})]})}function P4(){const{search:e}=bt();return l.jsx(df,{},"new"+e)}function R4(){const{id:e}=Ai();return l.jsx(df,{},e)}function L4(){const[e,t]=v.useState(""),n=mn(),{pathname:r}=bt();return r==="/"||r==="/suche"?l.jsx("span",{className:"header-spacer"}):l.jsx("form",{className:"header-search",role:"search",onSubmit:i=>{i.preventDefault(),n(e.trim()?`/?q=${encodeURIComponent(e.trim())}`:"/"),t("")},children:l.jsx("input",{type:"search",value:e,onChange:i=>t(i.target.value),placeholder:"Song oder Interpret …","aria-label":"Song oder Interpret suchen"})})}function I4(){const{pathname:e}=bt();return v.useEffect(()=>{window.scrollTo({top:0})},[e]),null}Jv();km(document.getElementById("root")).render(l.jsx(v.StrictMode,{children:l.jsx(O4,{})}));"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
