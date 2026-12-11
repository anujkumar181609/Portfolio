(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function lx(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var hd={exports:{}},La={},pd={exports:{}},vt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var C0;function yE(){if(C0)return vt;C0=1;var n=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.iterator;function v(U){return U===null||typeof U!="object"?null:(U=g&&U[g]||U["@@iterator"],typeof U=="function"?U:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,T={};function S(U,te,Ne){this.props=U,this.context=te,this.refs=T,this.updater=Ne||x}S.prototype.isReactComponent={},S.prototype.setState=function(U,te){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,te,"setState")},S.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function y(){}y.prototype=S.prototype;function w(U,te,Ne){this.props=U,this.context=te,this.refs=T,this.updater=Ne||x}var N=w.prototype=new y;N.constructor=w,E(N,S.prototype),N.isPureReactComponent=!0;var b=Array.isArray,L=Object.prototype.hasOwnProperty,D={current:null},M={key:!0,ref:!0,__self:!0,__source:!0};function C(U,te,Ne){var ie,_e={},Me=null,Fe=null;if(te!=null)for(ie in te.ref!==void 0&&(Fe=te.ref),te.key!==void 0&&(Me=""+te.key),te)L.call(te,ie)&&!M.hasOwnProperty(ie)&&(_e[ie]=te[ie]);var ve=arguments.length-2;if(ve===1)_e.children=Ne;else if(1<ve){for(var ze=Array(ve),yt=0;yt<ve;yt++)ze[yt]=arguments[yt+2];_e.children=ze}if(U&&U.defaultProps)for(ie in ve=U.defaultProps,ve)_e[ie]===void 0&&(_e[ie]=ve[ie]);return{$$typeof:n,type:U,key:Me,ref:Fe,props:_e,_owner:D.current}}function V(U,te){return{$$typeof:n,type:U.type,key:te,ref:U.ref,props:U.props,_owner:U._owner}}function F(U){return typeof U=="object"&&U!==null&&U.$$typeof===n}function W(U){var te={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(Ne){return te[Ne]})}var K=/\/+/g;function re(U,te){return typeof U=="object"&&U!==null&&U.key!=null?W(""+U.key):te.toString(36)}function z(U,te,Ne,ie,_e){var Me=typeof U;(Me==="undefined"||Me==="boolean")&&(U=null);var Fe=!1;if(U===null)Fe=!0;else switch(Me){case"string":case"number":Fe=!0;break;case"object":switch(U.$$typeof){case n:case e:Fe=!0}}if(Fe)return Fe=U,_e=_e(Fe),U=ie===""?"."+re(Fe,0):ie,b(_e)?(Ne="",U!=null&&(Ne=U.replace(K,"$&/")+"/"),z(_e,te,Ne,"",function(yt){return yt})):_e!=null&&(F(_e)&&(_e=V(_e,Ne+(!_e.key||Fe&&Fe.key===_e.key?"":(""+_e.key).replace(K,"$&/")+"/")+U)),te.push(_e)),1;if(Fe=0,ie=ie===""?".":ie+":",b(U))for(var ve=0;ve<U.length;ve++){Me=U[ve];var ze=ie+re(Me,ve);Fe+=z(Me,te,Ne,ze,_e)}else if(ze=v(U),typeof ze=="function")for(U=ze.call(U),ve=0;!(Me=U.next()).done;)Me=Me.value,ze=ie+re(Me,ve++),Fe+=z(Me,te,Ne,ze,_e);else if(Me==="object")throw te=String(U),Error("Objects are not valid as a React child (found: "+(te==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":te)+"). If you meant to render a collection of children, use an array instead.");return Fe}function se(U,te,Ne){if(U==null)return U;var ie=[],_e=0;return z(U,ie,"","",function(Me){return te.call(Ne,Me,_e++)}),ie}function fe(U){if(U._status===-1){var te=U._result;te=te(),te.then(function(Ne){(U._status===0||U._status===-1)&&(U._status=1,U._result=Ne)},function(Ne){(U._status===0||U._status===-1)&&(U._status=2,U._result=Ne)}),U._status===-1&&(U._status=0,U._result=te)}if(U._status===1)return U._result.default;throw U._result}var X={current:null},Z={transition:null},q={ReactCurrentDispatcher:X,ReactCurrentBatchConfig:Z,ReactCurrentOwner:D};function $(){throw Error("act(...) is not supported in production builds of React.")}return vt.Children={map:se,forEach:function(U,te,Ne){se(U,function(){te.apply(this,arguments)},Ne)},count:function(U){var te=0;return se(U,function(){te++}),te},toArray:function(U){return se(U,function(te){return te})||[]},only:function(U){if(!F(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},vt.Component=S,vt.Fragment=t,vt.Profiler=o,vt.PureComponent=w,vt.StrictMode=r,vt.Suspense=h,vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=q,vt.act=$,vt.cloneElement=function(U,te,Ne){if(U==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+U+".");var ie=E({},U.props),_e=U.key,Me=U.ref,Fe=U._owner;if(te!=null){if(te.ref!==void 0&&(Me=te.ref,Fe=D.current),te.key!==void 0&&(_e=""+te.key),U.type&&U.type.defaultProps)var ve=U.type.defaultProps;for(ze in te)L.call(te,ze)&&!M.hasOwnProperty(ze)&&(ie[ze]=te[ze]===void 0&&ve!==void 0?ve[ze]:te[ze])}var ze=arguments.length-2;if(ze===1)ie.children=Ne;else if(1<ze){ve=Array(ze);for(var yt=0;yt<ze;yt++)ve[yt]=arguments[yt+2];ie.children=ve}return{$$typeof:n,type:U.type,key:_e,ref:Me,props:ie,_owner:Fe}},vt.createContext=function(U){return U={$$typeof:u,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},U.Provider={$$typeof:l,_context:U},U.Consumer=U},vt.createElement=C,vt.createFactory=function(U){var te=C.bind(null,U);return te.type=U,te},vt.createRef=function(){return{current:null}},vt.forwardRef=function(U){return{$$typeof:f,render:U}},vt.isValidElement=F,vt.lazy=function(U){return{$$typeof:m,_payload:{_status:-1,_result:U},_init:fe}},vt.memo=function(U,te){return{$$typeof:d,type:U,compare:te===void 0?null:te}},vt.startTransition=function(U){var te=Z.transition;Z.transition={};try{U()}finally{Z.transition=te}},vt.unstable_act=$,vt.useCallback=function(U,te){return X.current.useCallback(U,te)},vt.useContext=function(U){return X.current.useContext(U)},vt.useDebugValue=function(){},vt.useDeferredValue=function(U){return X.current.useDeferredValue(U)},vt.useEffect=function(U,te){return X.current.useEffect(U,te)},vt.useId=function(){return X.current.useId()},vt.useImperativeHandle=function(U,te,Ne){return X.current.useImperativeHandle(U,te,Ne)},vt.useInsertionEffect=function(U,te){return X.current.useInsertionEffect(U,te)},vt.useLayoutEffect=function(U,te){return X.current.useLayoutEffect(U,te)},vt.useMemo=function(U,te){return X.current.useMemo(U,te)},vt.useReducer=function(U,te,Ne){return X.current.useReducer(U,te,Ne)},vt.useRef=function(U){return X.current.useRef(U)},vt.useState=function(U){return X.current.useState(U)},vt.useSyncExternalStore=function(U,te,Ne){return X.current.useSyncExternalStore(U,te,Ne)},vt.useTransition=function(){return X.current.useTransition()},vt.version="18.3.1",vt}var P0;function dp(){return P0||(P0=1,pd.exports=yE()),pd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b0;function SE(){if(b0)return La;b0=1;var n=dp(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(f,h,d){var m,g={},v=null,x=null;d!==void 0&&(v=""+d),h.key!==void 0&&(v=""+h.key),h.ref!==void 0&&(x=h.ref);for(m in h)r.call(h,m)&&!l.hasOwnProperty(m)&&(g[m]=h[m]);if(f&&f.defaultProps)for(m in h=f.defaultProps,h)g[m]===void 0&&(g[m]=h[m]);return{$$typeof:e,type:f,key:v,ref:x,props:g,_owner:o.current}}return La.Fragment=t,La.jsx=u,La.jsxs=u,La}var L0;function ME(){return L0||(L0=1,hd.exports=SE()),hd.exports}var B=ME(),De=dp();const EE=lx(De);var Eu={},md={exports:{}},ei={},gd={exports:{}},vd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var D0;function TE(){return D0||(D0=1,(function(n){function e(Z,q){var $=Z.length;Z.push(q);e:for(;0<$;){var U=$-1>>>1,te=Z[U];if(0<o(te,q))Z[U]=q,Z[$]=te,$=U;else break e}}function t(Z){return Z.length===0?null:Z[0]}function r(Z){if(Z.length===0)return null;var q=Z[0],$=Z.pop();if($!==q){Z[0]=$;e:for(var U=0,te=Z.length,Ne=te>>>1;U<Ne;){var ie=2*(U+1)-1,_e=Z[ie],Me=ie+1,Fe=Z[Me];if(0>o(_e,$))Me<te&&0>o(Fe,_e)?(Z[U]=Fe,Z[Me]=$,U=Me):(Z[U]=_e,Z[ie]=$,U=ie);else if(Me<te&&0>o(Fe,$))Z[U]=Fe,Z[Me]=$,U=Me;else break e}}return q}function o(Z,q){var $=Z.sortIndex-q.sortIndex;return $!==0?$:Z.id-q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;n.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();n.unstable_now=function(){return u.now()-f}}var h=[],d=[],m=1,g=null,v=3,x=!1,E=!1,T=!1,S=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,w=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(Z){for(var q=t(d);q!==null;){if(q.callback===null)r(d);else if(q.startTime<=Z)r(d),q.sortIndex=q.expirationTime,e(h,q);else break;q=t(d)}}function b(Z){if(T=!1,N(Z),!E)if(t(h)!==null)E=!0,fe(L);else{var q=t(d);q!==null&&X(b,q.startTime-Z)}}function L(Z,q){E=!1,T&&(T=!1,y(C),C=-1),x=!0;var $=v;try{for(N(q),g=t(h);g!==null&&(!(g.expirationTime>q)||Z&&!W());){var U=g.callback;if(typeof U=="function"){g.callback=null,v=g.priorityLevel;var te=U(g.expirationTime<=q);q=n.unstable_now(),typeof te=="function"?g.callback=te:g===t(h)&&r(h),N(q)}else r(h);g=t(h)}if(g!==null)var Ne=!0;else{var ie=t(d);ie!==null&&X(b,ie.startTime-q),Ne=!1}return Ne}finally{g=null,v=$,x=!1}}var D=!1,M=null,C=-1,V=5,F=-1;function W(){return!(n.unstable_now()-F<V)}function K(){if(M!==null){var Z=n.unstable_now();F=Z;var q=!0;try{q=M(!0,Z)}finally{q?re():(D=!1,M=null)}}else D=!1}var re;if(typeof w=="function")re=function(){w(K)};else if(typeof MessageChannel<"u"){var z=new MessageChannel,se=z.port2;z.port1.onmessage=K,re=function(){se.postMessage(null)}}else re=function(){S(K,0)};function fe(Z){M=Z,D||(D=!0,re())}function X(Z,q){C=S(function(){Z(n.unstable_now())},q)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(Z){Z.callback=null},n.unstable_continueExecution=function(){E||x||(E=!0,fe(L))},n.unstable_forceFrameRate=function(Z){0>Z||125<Z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<Z?Math.floor(1e3/Z):5},n.unstable_getCurrentPriorityLevel=function(){return v},n.unstable_getFirstCallbackNode=function(){return t(h)},n.unstable_next=function(Z){switch(v){case 1:case 2:case 3:var q=3;break;default:q=v}var $=v;v=q;try{return Z()}finally{v=$}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(Z,q){switch(Z){case 1:case 2:case 3:case 4:case 5:break;default:Z=3}var $=v;v=Z;try{return q()}finally{v=$}},n.unstable_scheduleCallback=function(Z,q,$){var U=n.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?U+$:U):$=U,Z){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=$+te,Z={id:m++,callback:q,priorityLevel:Z,startTime:$,expirationTime:te,sortIndex:-1},$>U?(Z.sortIndex=$,e(d,Z),t(h)===null&&Z===t(d)&&(T?(y(C),C=-1):T=!0,X(b,$-U))):(Z.sortIndex=te,e(h,Z),E||x||(E=!0,fe(L))),Z},n.unstable_shouldYield=W,n.unstable_wrapCallback=function(Z){var q=v;return function(){var $=v;v=q;try{return Z.apply(this,arguments)}finally{v=$}}}})(vd)),vd}var N0;function wE(){return N0||(N0=1,gd.exports=TE()),gd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I0;function AE(){if(I0)return ei;I0=1;var n=dp(),e=wE();function t(i){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+i,a=1;a<arguments.length;a++)s+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+i+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(i,s){u(i,s),u(i+"Capture",s)}function u(i,s){for(o[i]=s,i=0;i<s.length;i++)r.add(s[i])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,d=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},g={};function v(i){return h.call(g,i)?!0:h.call(m,i)?!1:d.test(i)?g[i]=!0:(m[i]=!0,!1)}function x(i,s,a,c){if(a!==null&&a.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function E(i,s,a,c){if(s===null||typeof s>"u"||x(i,s,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function T(i,s,a,c,p,_,A){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=c,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=i,this.type=s,this.sanitizeURL=_,this.removeEmptyString=A}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){S[i]=new T(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var s=i[0];S[s]=new T(s,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){S[i]=new T(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){S[i]=new T(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){S[i]=new T(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){S[i]=new T(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){S[i]=new T(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){S[i]=new T(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){S[i]=new T(i,5,!1,i.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function w(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var s=i.replace(y,w);S[s]=new T(s,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var s=i.replace(y,w);S[s]=new T(s,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var s=i.replace(y,w);S[s]=new T(s,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){S[i]=new T(i,1,!1,i.toLowerCase(),null,!1,!1)}),S.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){S[i]=new T(i,1,!1,i.toLowerCase(),null,!0,!0)});function N(i,s,a,c){var p=S.hasOwnProperty(s)?S[s]:null;(p!==null?p.type!==0:c||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(E(s,a,p,c)&&(a=null),c||p===null?v(s)&&(a===null?i.removeAttribute(s):i.setAttribute(s,""+a)):p.mustUseProperty?i[p.propertyName]=a===null?p.type===3?!1:"":a:(s=p.attributeName,c=p.attributeNamespace,a===null?i.removeAttribute(s):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,c?i.setAttributeNS(c,s,a):i.setAttribute(s,a))))}var b=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,L=Symbol.for("react.element"),D=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),C=Symbol.for("react.strict_mode"),V=Symbol.for("react.profiler"),F=Symbol.for("react.provider"),W=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),re=Symbol.for("react.suspense"),z=Symbol.for("react.suspense_list"),se=Symbol.for("react.memo"),fe=Symbol.for("react.lazy"),X=Symbol.for("react.offscreen"),Z=Symbol.iterator;function q(i){return i===null||typeof i!="object"?null:(i=Z&&i[Z]||i["@@iterator"],typeof i=="function"?i:null)}var $=Object.assign,U;function te(i){if(U===void 0)try{throw Error()}catch(a){var s=a.stack.trim().match(/\n( *(at )?)/);U=s&&s[1]||""}return`
`+U+i}var Ne=!1;function ie(i,s){if(!i||Ne)return"";Ne=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(ce){var c=ce}Reflect.construct(i,[],s)}else{try{s.call()}catch(ce){c=ce}i.call(s.prototype)}else{try{throw Error()}catch(ce){c=ce}i()}}catch(ce){if(ce&&c&&typeof ce.stack=="string"){for(var p=ce.stack.split(`
`),_=c.stack.split(`
`),A=p.length-1,k=_.length-1;1<=A&&0<=k&&p[A]!==_[k];)k--;for(;1<=A&&0<=k;A--,k--)if(p[A]!==_[k]){if(A!==1||k!==1)do if(A--,k--,0>k||p[A]!==_[k]){var G=`
`+p[A].replace(" at new "," at ");return i.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",i.displayName)),G}while(1<=A&&0<=k);break}}}finally{Ne=!1,Error.prepareStackTrace=a}return(i=i?i.displayName||i.name:"")?te(i):""}function _e(i){switch(i.tag){case 5:return te(i.type);case 16:return te("Lazy");case 13:return te("Suspense");case 19:return te("SuspenseList");case 0:case 2:case 15:return i=ie(i.type,!1),i;case 11:return i=ie(i.type.render,!1),i;case 1:return i=ie(i.type,!0),i;default:return""}}function Me(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case M:return"Fragment";case D:return"Portal";case V:return"Profiler";case C:return"StrictMode";case re:return"Suspense";case z:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case W:return(i.displayName||"Context")+".Consumer";case F:return(i._context.displayName||"Context")+".Provider";case K:var s=i.render;return i=i.displayName,i||(i=s.displayName||s.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case se:return s=i.displayName||null,s!==null?s:Me(i.type)||"Memo";case fe:s=i._payload,i=i._init;try{return Me(i(s))}catch{}}return null}function Fe(i){var s=i.type;switch(i.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=s.render,i=i.displayName||i.name||"",s.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(s);case 8:return s===C?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function ve(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function ze(i){var s=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function yt(i){var s=ze(i)?"checked":"value",a=Object.getOwnPropertyDescriptor(i.constructor.prototype,s),c=""+i[s];if(!i.hasOwnProperty(s)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,_=a.set;return Object.defineProperty(i,s,{configurable:!0,get:function(){return p.call(this)},set:function(A){c=""+A,_.call(this,A)}}),Object.defineProperty(i,s,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(A){c=""+A},stopTracking:function(){i._valueTracker=null,delete i[s]}}}}function et(i){i._valueTracker||(i._valueTracker=yt(i))}function St(i){if(!i)return!1;var s=i._valueTracker;if(!s)return!0;var a=s.getValue(),c="";return i&&(c=ze(i)?i.checked?"true":"false":i.value),i=c,i!==a?(s.setValue(i),!0):!1}function At(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function ft(i,s){var a=s.checked;return $({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??i._wrapperState.initialChecked})}function nn(i,s){var a=s.defaultValue==null?"":s.defaultValue,c=s.checked!=null?s.checked:s.defaultChecked;a=ve(s.value!=null?s.value:a),i._wrapperState={initialChecked:c,initialValue:a,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function Vt(i,s){s=s.checked,s!=null&&N(i,"checked",s,!1)}function pn(i,s){Vt(i,s);var a=ve(s.value),c=s.type;if(a!=null)c==="number"?(a===0&&i.value===""||i.value!=a)&&(i.value=""+a):i.value!==""+a&&(i.value=""+a);else if(c==="submit"||c==="reset"){i.removeAttribute("value");return}s.hasOwnProperty("value")?Un(i,s.type,a):s.hasOwnProperty("defaultValue")&&Un(i,s.type,ve(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(i.defaultChecked=!!s.defaultChecked)}function It(i,s,a){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var c=s.type;if(!(c!=="submit"&&c!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+i._wrapperState.initialValue,a||s===i.value||(i.value=s),i.defaultValue=s}a=i.name,a!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,a!==""&&(i.name=a)}function Un(i,s,a){(s!=="number"||At(i.ownerDocument)!==i)&&(a==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+a&&(i.defaultValue=""+a))}var Ot=Array.isArray;function rn(i,s,a,c){if(i=i.options,s){s={};for(var p=0;p<a.length;p++)s["$"+a[p]]=!0;for(a=0;a<i.length;a++)p=s.hasOwnProperty("$"+i[a].value),i[a].selected!==p&&(i[a].selected=p),p&&c&&(i[a].defaultSelected=!0)}else{for(a=""+ve(a),s=null,p=0;p<i.length;p++){if(i[p].value===a){i[p].selected=!0,c&&(i[p].defaultSelected=!0);return}s!==null||i[p].disabled||(s=i[p])}s!==null&&(s.selected=!0)}}function vn(i,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return $({},s,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function jt(i,s){var a=s.value;if(a==null){if(a=s.children,s=s.defaultValue,a!=null){if(s!=null)throw Error(t(92));if(Ot(a)){if(1<a.length)throw Error(t(93));a=a[0]}s=a}s==null&&(s=""),a=s}i._wrapperState={initialValue:ve(a)}}function Y(i,s){var a=ve(s.value),c=ve(s.defaultValue);a!=null&&(a=""+a,a!==i.value&&(i.value=a),s.defaultValue==null&&i.defaultValue!==a&&(i.defaultValue=a)),c!=null&&(i.defaultValue=""+c)}function ln(i){var s=i.textContent;s===i._wrapperState.initialValue&&s!==""&&s!==null&&(i.value=s)}function Rt(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ut(i,s){return i==null||i==="http://www.w3.org/1999/xhtml"?Rt(s):i==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var Pe,kt=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,a,c,p){MSApp.execUnsafeLocalFunction(function(){return i(s,a,c,p)})}:i})(function(i,s){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=s;else{for(Pe=Pe||document.createElement("div"),Pe.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=Pe.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;s.firstChild;)i.appendChild(s.firstChild)}});function Ze(i,s){if(s){var a=i.firstChild;if(a&&a===i.lastChild&&a.nodeType===3){a.nodeValue=s;return}}i.textContent=s}var tt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},I=["Webkit","ms","Moz","O"];Object.keys(tt).forEach(function(i){I.forEach(function(s){s=s+i.charAt(0).toUpperCase()+i.substring(1),tt[s]=tt[i]})});function R(i,s,a){return s==null||typeof s=="boolean"||s===""?"":a||typeof s!="number"||s===0||tt.hasOwnProperty(i)&&tt[i]?(""+s).trim():s+"px"}function Q(i,s){i=i.style;for(var a in s)if(s.hasOwnProperty(a)){var c=a.indexOf("--")===0,p=R(a,s[a],c);a==="float"&&(a="cssFloat"),c?i.setProperty(a,p):i[a]=p}}var Se=$({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function me(i,s){if(s){if(Se[i]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function Ae(i,s){if(i.indexOf("-")===-1)return typeof s.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Le=null;function he(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var ue=null,ge=null,O=null;function pe(i){if(i=ga(i)){if(typeof ue!="function")throw Error(t(280));var s=i.stateNode;s&&(s=kl(s),ue(i.stateNode,i.type,s))}}function de(i){ge?O?O.push(i):O=[i]:ge=i}function Ce(){if(ge){var i=ge,s=O;if(O=ge=null,pe(i),s)for(i=0;i<s.length;i++)pe(s[i])}}function Te(i,s){return i(s)}function Re(){}var He=!1;function dt(i,s,a){if(He)return i(s,a);He=!0;try{return Te(i,s,a)}finally{He=!1,(ge!==null||O!==null)&&(Re(),Ce())}}function Ee(i,s){var a=i.stateNode;if(a===null)return null;var c=kl(a);if(c===null)return null;a=c[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(i=i.type,c=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!c;break e;default:i=!1}if(i)return null;if(a&&typeof a!="function")throw Error(t(231,s,typeof a));return a}var Qe=!1;if(f)try{var at={};Object.defineProperty(at,"passive",{get:function(){Qe=!0}}),window.addEventListener("test",at,at),window.removeEventListener("test",at,at)}catch{Qe=!1}function ke(i,s,a,c,p,_,A,k,G){var ce=Array.prototype.slice.call(arguments,3);try{s.apply(a,ce)}catch(ye){this.onError(ye)}}var Tt=!1,$t=null,ii=!1,zs=null,$o={onError:function(i){Tt=!0,$t=i}};function Fc(i,s,a,c,p,_,A,k,G){Tt=!1,$t=null,ke.apply($o,arguments)}function xl(i,s,a,c,p,_,A,k,G){if(Fc.apply(this,arguments),Tt){if(Tt){var ce=$t;Tt=!1,$t=null}else throw Error(t(198));ii||(ii=!0,zs=ce)}}function Bi(i){var s=i,a=i;if(i.alternate)for(;s.return;)s=s.return;else{i=s;do s=i,(s.flags&4098)!==0&&(a=s.return),i=s.return;while(i)}return s.tag===3?a:null}function zi(i){if(i.tag===13){var s=i.memoizedState;if(s===null&&(i=i.alternate,i!==null&&(s=i.memoizedState)),s!==null)return s.dehydrated}return null}function Vs(i){if(Bi(i)!==i)throw Error(t(188))}function yl(i){var s=i.alternate;if(!s){if(s=Bi(i),s===null)throw Error(t(188));return s!==i?null:i}for(var a=i,c=s;;){var p=a.return;if(p===null)break;var _=p.alternate;if(_===null){if(c=p.return,c!==null){a=c;continue}break}if(p.child===_.child){for(_=p.child;_;){if(_===a)return Vs(p),i;if(_===c)return Vs(p),s;_=_.sibling}throw Error(t(188))}if(a.return!==c.return)a=p,c=_;else{for(var A=!1,k=p.child;k;){if(k===a){A=!0,a=p,c=_;break}if(k===c){A=!0,c=p,a=_;break}k=k.sibling}if(!A){for(k=_.child;k;){if(k===a){A=!0,a=_,c=p;break}if(k===c){A=!0,c=_,a=p;break}k=k.sibling}if(!A)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?i:s}function Zo(i){return i=yl(i),i!==null?os(i):null}function os(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var s=os(i);if(s!==null)return s;i=i.sibling}return null}var Jo=e.unstable_scheduleCallback,Qo=e.unstable_cancelCallback,as=e.unstable_shouldYield,Oc=e.unstable_requestPaint,Yt=e.unstable_now,Sl=e.unstable_getCurrentPriorityLevel,ea=e.unstable_ImmediatePriority,Ml=e.unstable_UserBlockingPriority,Hs=e.unstable_NormalPriority,El=e.unstable_LowPriority,P=e.unstable_IdlePriority,H=null,ae=null;function ee(i){if(ae&&typeof ae.onCommitFiberRoot=="function")try{ae.onCommitFiberRoot(H,i,void 0,(i.current.flags&128)===128)}catch{}}var J=Math.clz32?Math.clz32:Ie,Ue=Math.log,Ge=Math.LN2;function Ie(i){return i>>>=0,i===0?32:31-(Ue(i)/Ge|0)|0}var Oe=64,Xe=4194304;function rt(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function ht(i,s){var a=i.pendingLanes;if(a===0)return 0;var c=0,p=i.suspendedLanes,_=i.pingedLanes,A=a&268435455;if(A!==0){var k=A&~p;k!==0?c=rt(k):(_&=A,_!==0&&(c=rt(_)))}else A=a&~p,A!==0?c=rt(A):_!==0&&(c=rt(_));if(c===0)return 0;if(s!==0&&s!==c&&(s&p)===0&&(p=c&-c,_=s&-s,p>=_||p===16&&(_&4194240)!==0))return s;if((c&4)!==0&&(c|=a&16),s=i.entangledLanes,s!==0)for(i=i.entanglements,s&=c;0<s;)a=31-J(s),p=1<<a,c|=i[a],s&=~p;return c}function je(i,s){switch(i){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gt(i,s){for(var a=i.suspendedLanes,c=i.pingedLanes,p=i.expirationTimes,_=i.pendingLanes;0<_;){var A=31-J(_),k=1<<A,G=p[A];G===-1?((k&a)===0||(k&c)!==0)&&(p[A]=je(k,s)):G<=s&&(i.expiredLanes|=k),_&=~k}}function qt(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function Ut(){var i=Oe;return Oe<<=1,(Oe&4194240)===0&&(Oe=64),i}function Lt(i){for(var s=[],a=0;31>a;a++)s.push(i);return s}function sn(i,s,a){i.pendingLanes|=s,s!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,s=31-J(s),i[s]=a}function Ye(i,s){var a=i.pendingLanes&~s;i.pendingLanes=s,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=s,i.mutableReadLanes&=s,i.entangledLanes&=s,s=i.entanglements;var c=i.eventTimes;for(i=i.expirationTimes;0<a;){var p=31-J(a),_=1<<p;s[p]=0,c[p]=-1,i[p]=-1,a&=~_}}function _n(i,s){var a=i.entangledLanes|=s;for(i=i.entanglements;a;){var c=31-J(a),p=1<<c;p&s|i[c]&s&&(i[c]|=s),a&=~p}}var $e=0;function Vi(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var xn,wr,wi,Hi,Mt,un=!1,Fn=[],Pt=null,Bt=null,wn=null,Ar=new Map,ta=new Map,Rr=[],HS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function fm(i,s){switch(i){case"focusin":case"focusout":Pt=null;break;case"dragenter":case"dragleave":Bt=null;break;case"mouseover":case"mouseout":wn=null;break;case"pointerover":case"pointerout":Ar.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":ta.delete(s.pointerId)}}function na(i,s,a,c,p,_){return i===null||i.nativeEvent!==_?(i={blockedOn:s,domEventName:a,eventSystemFlags:c,nativeEvent:_,targetContainers:[p]},s!==null&&(s=ga(s),s!==null&&wr(s)),i):(i.eventSystemFlags|=c,s=i.targetContainers,p!==null&&s.indexOf(p)===-1&&s.push(p),i)}function GS(i,s,a,c,p){switch(s){case"focusin":return Pt=na(Pt,i,s,a,c,p),!0;case"dragenter":return Bt=na(Bt,i,s,a,c,p),!0;case"mouseover":return wn=na(wn,i,s,a,c,p),!0;case"pointerover":var _=p.pointerId;return Ar.set(_,na(Ar.get(_)||null,i,s,a,c,p)),!0;case"gotpointercapture":return _=p.pointerId,ta.set(_,na(ta.get(_)||null,i,s,a,c,p)),!0}return!1}function dm(i){var s=ls(i.target);if(s!==null){var a=Bi(s);if(a!==null){if(s=a.tag,s===13){if(s=zi(a),s!==null){i.blockedOn=s,Mt(i.priority,function(){wi(a)});return}}else if(s===3&&a.stateNode.current.memoizedState.isDehydrated){i.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}i.blockedOn=null}function Tl(i){if(i.blockedOn!==null)return!1;for(var s=i.targetContainers;0<s.length;){var a=Bc(i.domEventName,i.eventSystemFlags,s[0],i.nativeEvent);if(a===null){a=i.nativeEvent;var c=new a.constructor(a.type,a);Le=c,a.target.dispatchEvent(c),Le=null}else return s=ga(a),s!==null&&wr(s),i.blockedOn=a,!1;s.shift()}return!0}function hm(i,s,a){Tl(i)&&a.delete(s)}function WS(){un=!1,Pt!==null&&Tl(Pt)&&(Pt=null),Bt!==null&&Tl(Bt)&&(Bt=null),wn!==null&&Tl(wn)&&(wn=null),Ar.forEach(hm),ta.forEach(hm)}function ia(i,s){i.blockedOn===s&&(i.blockedOn=null,un||(un=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,WS)))}function ra(i){function s(p){return ia(p,i)}if(0<Fn.length){ia(Fn[0],i);for(var a=1;a<Fn.length;a++){var c=Fn[a];c.blockedOn===i&&(c.blockedOn=null)}}for(Pt!==null&&ia(Pt,i),Bt!==null&&ia(Bt,i),wn!==null&&ia(wn,i),Ar.forEach(s),ta.forEach(s),a=0;a<Rr.length;a++)c=Rr[a],c.blockedOn===i&&(c.blockedOn=null);for(;0<Rr.length&&(a=Rr[0],a.blockedOn===null);)dm(a),a.blockedOn===null&&Rr.shift()}var Gs=b.ReactCurrentBatchConfig,wl=!0;function XS(i,s,a,c){var p=$e,_=Gs.transition;Gs.transition=null;try{$e=1,kc(i,s,a,c)}finally{$e=p,Gs.transition=_}}function jS(i,s,a,c){var p=$e,_=Gs.transition;Gs.transition=null;try{$e=4,kc(i,s,a,c)}finally{$e=p,Gs.transition=_}}function kc(i,s,a,c){if(wl){var p=Bc(i,s,a,c);if(p===null)nf(i,s,c,Al,a),fm(i,c);else if(GS(p,i,s,a,c))c.stopPropagation();else if(fm(i,c),s&4&&-1<HS.indexOf(i)){for(;p!==null;){var _=ga(p);if(_!==null&&xn(_),_=Bc(i,s,a,c),_===null&&nf(i,s,c,Al,a),_===p)break;p=_}p!==null&&c.stopPropagation()}else nf(i,s,c,null,a)}}var Al=null;function Bc(i,s,a,c){if(Al=null,i=he(c),i=ls(i),i!==null)if(s=Bi(i),s===null)i=null;else if(a=s.tag,a===13){if(i=zi(s),i!==null)return i;i=null}else if(a===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;i=null}else s!==i&&(i=null);return Al=i,null}function pm(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Sl()){case ea:return 1;case Ml:return 4;case Hs:case El:return 16;case P:return 536870912;default:return 16}default:return 16}}var Cr=null,zc=null,Rl=null;function mm(){if(Rl)return Rl;var i,s=zc,a=s.length,c,p="value"in Cr?Cr.value:Cr.textContent,_=p.length;for(i=0;i<a&&s[i]===p[i];i++);var A=a-i;for(c=1;c<=A&&s[a-c]===p[_-c];c++);return Rl=p.slice(i,1<c?1-c:void 0)}function Cl(i){var s=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&s===13&&(i=13)):i=s,i===10&&(i=13),32<=i||i===13?i:0}function Pl(){return!0}function gm(){return!1}function ri(i){function s(a,c,p,_,A){this._reactName=a,this._targetInst=p,this.type=c,this.nativeEvent=_,this.target=A,this.currentTarget=null;for(var k in i)i.hasOwnProperty(k)&&(a=i[k],this[k]=a?a(_):_[k]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?Pl:gm,this.isPropagationStopped=gm,this}return $(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Pl)},persist:function(){},isPersistent:Pl}),s}var Ws={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vc=ri(Ws),sa=$({},Ws,{view:0,detail:0}),YS=ri(sa),Hc,Gc,oa,bl=$({},sa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Xc,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==oa&&(oa&&i.type==="mousemove"?(Hc=i.screenX-oa.screenX,Gc=i.screenY-oa.screenY):Gc=Hc=0,oa=i),Hc)},movementY:function(i){return"movementY"in i?i.movementY:Gc}}),vm=ri(bl),qS=$({},bl,{dataTransfer:0}),KS=ri(qS),$S=$({},sa,{relatedTarget:0}),Wc=ri($S),ZS=$({},Ws,{animationName:0,elapsedTime:0,pseudoElement:0}),JS=ri(ZS),QS=$({},Ws,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),eM=ri(QS),tM=$({},Ws,{data:0}),_m=ri(tM),nM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},iM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function sM(i){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(i):(i=rM[i])?!!s[i]:!1}function Xc(){return sM}var oM=$({},sa,{key:function(i){if(i.key){var s=nM[i.key]||i.key;if(s!=="Unidentified")return s}return i.type==="keypress"?(i=Cl(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?iM[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Xc,charCode:function(i){return i.type==="keypress"?Cl(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?Cl(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),aM=ri(oM),lM=$({},bl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xm=ri(lM),uM=$({},sa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Xc}),cM=ri(uM),fM=$({},Ws,{propertyName:0,elapsedTime:0,pseudoElement:0}),dM=ri(fM),hM=$({},bl,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),pM=ri(hM),mM=[9,13,27,32],jc=f&&"CompositionEvent"in window,aa=null;f&&"documentMode"in document&&(aa=document.documentMode);var gM=f&&"TextEvent"in window&&!aa,ym=f&&(!jc||aa&&8<aa&&11>=aa),Sm=" ",Mm=!1;function Em(i,s){switch(i){case"keyup":return mM.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Tm(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var Xs=!1;function vM(i,s){switch(i){case"compositionend":return Tm(s);case"keypress":return s.which!==32?null:(Mm=!0,Sm);case"textInput":return i=s.data,i===Sm&&Mm?null:i;default:return null}}function _M(i,s){if(Xs)return i==="compositionend"||!jc&&Em(i,s)?(i=mm(),Rl=zc=Cr=null,Xs=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return ym&&s.locale!=="ko"?null:s.data;default:return null}}var xM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wm(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s==="input"?!!xM[i.type]:s==="textarea"}function Am(i,s,a,c){de(c),s=Ul(s,"onChange"),0<s.length&&(a=new Vc("onChange","change",null,a,c),i.push({event:a,listeners:s}))}var la=null,ua=null;function yM(i){Wm(i,0)}function Ll(i){var s=$s(i);if(St(s))return i}function SM(i,s){if(i==="change")return s}var Rm=!1;if(f){var Yc;if(f){var qc="oninput"in document;if(!qc){var Cm=document.createElement("div");Cm.setAttribute("oninput","return;"),qc=typeof Cm.oninput=="function"}Yc=qc}else Yc=!1;Rm=Yc&&(!document.documentMode||9<document.documentMode)}function Pm(){la&&(la.detachEvent("onpropertychange",bm),ua=la=null)}function bm(i){if(i.propertyName==="value"&&Ll(ua)){var s=[];Am(s,ua,i,he(i)),dt(yM,s)}}function MM(i,s,a){i==="focusin"?(Pm(),la=s,ua=a,la.attachEvent("onpropertychange",bm)):i==="focusout"&&Pm()}function EM(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return Ll(ua)}function TM(i,s){if(i==="click")return Ll(s)}function wM(i,s){if(i==="input"||i==="change")return Ll(s)}function AM(i,s){return i===s&&(i!==0||1/i===1/s)||i!==i&&s!==s}var Ai=typeof Object.is=="function"?Object.is:AM;function ca(i,s){if(Ai(i,s))return!0;if(typeof i!="object"||i===null||typeof s!="object"||s===null)return!1;var a=Object.keys(i),c=Object.keys(s);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var p=a[c];if(!h.call(s,p)||!Ai(i[p],s[p]))return!1}return!0}function Lm(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function Dm(i,s){var a=Lm(i);i=0;for(var c;a;){if(a.nodeType===3){if(c=i+a.textContent.length,i<=s&&c>=s)return{node:a,offset:s-i};i=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Lm(a)}}function Nm(i,s){return i&&s?i===s?!0:i&&i.nodeType===3?!1:s&&s.nodeType===3?Nm(i,s.parentNode):"contains"in i?i.contains(s):i.compareDocumentPosition?!!(i.compareDocumentPosition(s)&16):!1:!1}function Im(){for(var i=window,s=At();s instanceof i.HTMLIFrameElement;){try{var a=typeof s.contentWindow.location.href=="string"}catch{a=!1}if(a)i=s.contentWindow;else break;s=At(i.document)}return s}function Kc(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s&&(s==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||s==="textarea"||i.contentEditable==="true")}function RM(i){var s=Im(),a=i.focusedElem,c=i.selectionRange;if(s!==a&&a&&a.ownerDocument&&Nm(a.ownerDocument.documentElement,a)){if(c!==null&&Kc(a)){if(s=c.start,i=c.end,i===void 0&&(i=s),"selectionStart"in a)a.selectionStart=s,a.selectionEnd=Math.min(i,a.value.length);else if(i=(s=a.ownerDocument||document)&&s.defaultView||window,i.getSelection){i=i.getSelection();var p=a.textContent.length,_=Math.min(c.start,p);c=c.end===void 0?_:Math.min(c.end,p),!i.extend&&_>c&&(p=c,c=_,_=p),p=Dm(a,_);var A=Dm(a,c);p&&A&&(i.rangeCount!==1||i.anchorNode!==p.node||i.anchorOffset!==p.offset||i.focusNode!==A.node||i.focusOffset!==A.offset)&&(s=s.createRange(),s.setStart(p.node,p.offset),i.removeAllRanges(),_>c?(i.addRange(s),i.extend(A.node,A.offset)):(s.setEnd(A.node,A.offset),i.addRange(s)))}}for(s=[],i=a;i=i.parentNode;)i.nodeType===1&&s.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<s.length;a++)i=s[a],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var CM=f&&"documentMode"in document&&11>=document.documentMode,js=null,$c=null,fa=null,Zc=!1;function Um(i,s,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Zc||js==null||js!==At(c)||(c=js,"selectionStart"in c&&Kc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),fa&&ca(fa,c)||(fa=c,c=Ul($c,"onSelect"),0<c.length&&(s=new Vc("onSelect","select",null,s,a),i.push({event:s,listeners:c}),s.target=js)))}function Dl(i,s){var a={};return a[i.toLowerCase()]=s.toLowerCase(),a["Webkit"+i]="webkit"+s,a["Moz"+i]="moz"+s,a}var Ys={animationend:Dl("Animation","AnimationEnd"),animationiteration:Dl("Animation","AnimationIteration"),animationstart:Dl("Animation","AnimationStart"),transitionend:Dl("Transition","TransitionEnd")},Jc={},Fm={};f&&(Fm=document.createElement("div").style,"AnimationEvent"in window||(delete Ys.animationend.animation,delete Ys.animationiteration.animation,delete Ys.animationstart.animation),"TransitionEvent"in window||delete Ys.transitionend.transition);function Nl(i){if(Jc[i])return Jc[i];if(!Ys[i])return i;var s=Ys[i],a;for(a in s)if(s.hasOwnProperty(a)&&a in Fm)return Jc[i]=s[a];return i}var Om=Nl("animationend"),km=Nl("animationiteration"),Bm=Nl("animationstart"),zm=Nl("transitionend"),Vm=new Map,Hm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Pr(i,s){Vm.set(i,s),l(s,[i])}for(var Qc=0;Qc<Hm.length;Qc++){var ef=Hm[Qc],PM=ef.toLowerCase(),bM=ef[0].toUpperCase()+ef.slice(1);Pr(PM,"on"+bM)}Pr(Om,"onAnimationEnd"),Pr(km,"onAnimationIteration"),Pr(Bm,"onAnimationStart"),Pr("dblclick","onDoubleClick"),Pr("focusin","onFocus"),Pr("focusout","onBlur"),Pr(zm,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var da="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),LM=new Set("cancel close invalid load scroll toggle".split(" ").concat(da));function Gm(i,s,a){var c=i.type||"unknown-event";i.currentTarget=a,xl(c,s,void 0,i),i.currentTarget=null}function Wm(i,s){s=(s&4)!==0;for(var a=0;a<i.length;a++){var c=i[a],p=c.event;c=c.listeners;e:{var _=void 0;if(s)for(var A=c.length-1;0<=A;A--){var k=c[A],G=k.instance,ce=k.currentTarget;if(k=k.listener,G!==_&&p.isPropagationStopped())break e;Gm(p,k,ce),_=G}else for(A=0;A<c.length;A++){if(k=c[A],G=k.instance,ce=k.currentTarget,k=k.listener,G!==_&&p.isPropagationStopped())break e;Gm(p,k,ce),_=G}}}if(ii)throw i=zs,ii=!1,zs=null,i}function Gt(i,s){var a=s[uf];a===void 0&&(a=s[uf]=new Set);var c=i+"__bubble";a.has(c)||(Xm(s,i,2,!1),a.add(c))}function tf(i,s,a){var c=0;s&&(c|=4),Xm(a,i,c,s)}var Il="_reactListening"+Math.random().toString(36).slice(2);function ha(i){if(!i[Il]){i[Il]=!0,r.forEach(function(a){a!=="selectionchange"&&(LM.has(a)||tf(a,!1,i),tf(a,!0,i))});var s=i.nodeType===9?i:i.ownerDocument;s===null||s[Il]||(s[Il]=!0,tf("selectionchange",!1,s))}}function Xm(i,s,a,c){switch(pm(s)){case 1:var p=XS;break;case 4:p=jS;break;default:p=kc}a=p.bind(null,s,a,i),p=void 0,!Qe||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(p=!0),c?p!==void 0?i.addEventListener(s,a,{capture:!0,passive:p}):i.addEventListener(s,a,!0):p!==void 0?i.addEventListener(s,a,{passive:p}):i.addEventListener(s,a,!1)}function nf(i,s,a,c,p){var _=c;if((s&1)===0&&(s&2)===0&&c!==null)e:for(;;){if(c===null)return;var A=c.tag;if(A===3||A===4){var k=c.stateNode.containerInfo;if(k===p||k.nodeType===8&&k.parentNode===p)break;if(A===4)for(A=c.return;A!==null;){var G=A.tag;if((G===3||G===4)&&(G=A.stateNode.containerInfo,G===p||G.nodeType===8&&G.parentNode===p))return;A=A.return}for(;k!==null;){if(A=ls(k),A===null)return;if(G=A.tag,G===5||G===6){c=_=A;continue e}k=k.parentNode}}c=c.return}dt(function(){var ce=_,ye=he(a),we=[];e:{var xe=Vm.get(i);if(xe!==void 0){var Ve=Vc,qe=i;switch(i){case"keypress":if(Cl(a)===0)break e;case"keydown":case"keyup":Ve=aM;break;case"focusin":qe="focus",Ve=Wc;break;case"focusout":qe="blur",Ve=Wc;break;case"beforeblur":case"afterblur":Ve=Wc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ve=vm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ve=KS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ve=cM;break;case Om:case km:case Bm:Ve=JS;break;case zm:Ve=dM;break;case"scroll":Ve=YS;break;case"wheel":Ve=pM;break;case"copy":case"cut":case"paste":Ve=eM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ve=xm}var Ke=(s&4)!==0,cn=!Ke&&i==="scroll",ne=Ke?xe!==null?xe+"Capture":null:xe;Ke=[];for(var j=ce,le;j!==null;){le=j;var be=le.stateNode;if(le.tag===5&&be!==null&&(le=be,ne!==null&&(be=Ee(j,ne),be!=null&&Ke.push(pa(j,be,le)))),cn)break;j=j.return}0<Ke.length&&(xe=new Ve(xe,qe,null,a,ye),we.push({event:xe,listeners:Ke}))}}if((s&7)===0){e:{if(xe=i==="mouseover"||i==="pointerover",Ve=i==="mouseout"||i==="pointerout",xe&&a!==Le&&(qe=a.relatedTarget||a.fromElement)&&(ls(qe)||qe[or]))break e;if((Ve||xe)&&(xe=ye.window===ye?ye:(xe=ye.ownerDocument)?xe.defaultView||xe.parentWindow:window,Ve?(qe=a.relatedTarget||a.toElement,Ve=ce,qe=qe?ls(qe):null,qe!==null&&(cn=Bi(qe),qe!==cn||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(Ve=null,qe=ce),Ve!==qe)){if(Ke=vm,be="onMouseLeave",ne="onMouseEnter",j="mouse",(i==="pointerout"||i==="pointerover")&&(Ke=xm,be="onPointerLeave",ne="onPointerEnter",j="pointer"),cn=Ve==null?xe:$s(Ve),le=qe==null?xe:$s(qe),xe=new Ke(be,j+"leave",Ve,a,ye),xe.target=cn,xe.relatedTarget=le,be=null,ls(ye)===ce&&(Ke=new Ke(ne,j+"enter",qe,a,ye),Ke.target=le,Ke.relatedTarget=cn,be=Ke),cn=be,Ve&&qe)t:{for(Ke=Ve,ne=qe,j=0,le=Ke;le;le=qs(le))j++;for(le=0,be=ne;be;be=qs(be))le++;for(;0<j-le;)Ke=qs(Ke),j--;for(;0<le-j;)ne=qs(ne),le--;for(;j--;){if(Ke===ne||ne!==null&&Ke===ne.alternate)break t;Ke=qs(Ke),ne=qs(ne)}Ke=null}else Ke=null;Ve!==null&&jm(we,xe,Ve,Ke,!1),qe!==null&&cn!==null&&jm(we,cn,qe,Ke,!0)}}e:{if(xe=ce?$s(ce):window,Ve=xe.nodeName&&xe.nodeName.toLowerCase(),Ve==="select"||Ve==="input"&&xe.type==="file")var Je=SM;else if(wm(xe))if(Rm)Je=wM;else{Je=EM;var nt=MM}else(Ve=xe.nodeName)&&Ve.toLowerCase()==="input"&&(xe.type==="checkbox"||xe.type==="radio")&&(Je=TM);if(Je&&(Je=Je(i,ce))){Am(we,Je,a,ye);break e}nt&&nt(i,xe,ce),i==="focusout"&&(nt=xe._wrapperState)&&nt.controlled&&xe.type==="number"&&Un(xe,"number",xe.value)}switch(nt=ce?$s(ce):window,i){case"focusin":(wm(nt)||nt.contentEditable==="true")&&(js=nt,$c=ce,fa=null);break;case"focusout":fa=$c=js=null;break;case"mousedown":Zc=!0;break;case"contextmenu":case"mouseup":case"dragend":Zc=!1,Um(we,a,ye);break;case"selectionchange":if(CM)break;case"keydown":case"keyup":Um(we,a,ye)}var it;if(jc)e:{switch(i){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else Xs?Em(i,a)&&(lt="onCompositionEnd"):i==="keydown"&&a.keyCode===229&&(lt="onCompositionStart");lt&&(ym&&a.locale!=="ko"&&(Xs||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&Xs&&(it=mm()):(Cr=ye,zc="value"in Cr?Cr.value:Cr.textContent,Xs=!0)),nt=Ul(ce,lt),0<nt.length&&(lt=new _m(lt,i,null,a,ye),we.push({event:lt,listeners:nt}),it?lt.data=it:(it=Tm(a),it!==null&&(lt.data=it)))),(it=gM?vM(i,a):_M(i,a))&&(ce=Ul(ce,"onBeforeInput"),0<ce.length&&(ye=new _m("onBeforeInput","beforeinput",null,a,ye),we.push({event:ye,listeners:ce}),ye.data=it))}Wm(we,s)})}function pa(i,s,a){return{instance:i,listener:s,currentTarget:a}}function Ul(i,s){for(var a=s+"Capture",c=[];i!==null;){var p=i,_=p.stateNode;p.tag===5&&_!==null&&(p=_,_=Ee(i,a),_!=null&&c.unshift(pa(i,_,p)),_=Ee(i,s),_!=null&&c.push(pa(i,_,p))),i=i.return}return c}function qs(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function jm(i,s,a,c,p){for(var _=s._reactName,A=[];a!==null&&a!==c;){var k=a,G=k.alternate,ce=k.stateNode;if(G!==null&&G===c)break;k.tag===5&&ce!==null&&(k=ce,p?(G=Ee(a,_),G!=null&&A.unshift(pa(a,G,k))):p||(G=Ee(a,_),G!=null&&A.push(pa(a,G,k)))),a=a.return}A.length!==0&&i.push({event:s,listeners:A})}var DM=/\r\n?/g,NM=/\u0000|\uFFFD/g;function Ym(i){return(typeof i=="string"?i:""+i).replace(DM,`
`).replace(NM,"")}function Fl(i,s,a){if(s=Ym(s),Ym(i)!==s&&a)throw Error(t(425))}function Ol(){}var rf=null,sf=null;function of(i,s){return i==="textarea"||i==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var af=typeof setTimeout=="function"?setTimeout:void 0,IM=typeof clearTimeout=="function"?clearTimeout:void 0,qm=typeof Promise=="function"?Promise:void 0,UM=typeof queueMicrotask=="function"?queueMicrotask:typeof qm<"u"?function(i){return qm.resolve(null).then(i).catch(FM)}:af;function FM(i){setTimeout(function(){throw i})}function lf(i,s){var a=s,c=0;do{var p=a.nextSibling;if(i.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(c===0){i.removeChild(p),ra(s);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=p}while(a);ra(s)}function br(i){for(;i!=null;i=i.nextSibling){var s=i.nodeType;if(s===1||s===3)break;if(s===8){if(s=i.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return i}function Km(i){i=i.previousSibling;for(var s=0;i;){if(i.nodeType===8){var a=i.data;if(a==="$"||a==="$!"||a==="$?"){if(s===0)return i;s--}else a==="/$"&&s++}i=i.previousSibling}return null}var Ks=Math.random().toString(36).slice(2),Gi="__reactFiber$"+Ks,ma="__reactProps$"+Ks,or="__reactContainer$"+Ks,uf="__reactEvents$"+Ks,OM="__reactListeners$"+Ks,kM="__reactHandles$"+Ks;function ls(i){var s=i[Gi];if(s)return s;for(var a=i.parentNode;a;){if(s=a[or]||a[Gi]){if(a=s.alternate,s.child!==null||a!==null&&a.child!==null)for(i=Km(i);i!==null;){if(a=i[Gi])return a;i=Km(i)}return s}i=a,a=i.parentNode}return null}function ga(i){return i=i[Gi]||i[or],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function $s(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function kl(i){return i[ma]||null}var cf=[],Zs=-1;function Lr(i){return{current:i}}function Wt(i){0>Zs||(i.current=cf[Zs],cf[Zs]=null,Zs--)}function Ht(i,s){Zs++,cf[Zs]=i.current,i.current=s}var Dr={},On=Lr(Dr),Kn=Lr(!1),us=Dr;function Js(i,s){var a=i.type.contextTypes;if(!a)return Dr;var c=i.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===s)return c.__reactInternalMemoizedMaskedChildContext;var p={},_;for(_ in a)p[_]=s[_];return c&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=s,i.__reactInternalMemoizedMaskedChildContext=p),p}function $n(i){return i=i.childContextTypes,i!=null}function Bl(){Wt(Kn),Wt(On)}function $m(i,s,a){if(On.current!==Dr)throw Error(t(168));Ht(On,s),Ht(Kn,a)}function Zm(i,s,a){var c=i.stateNode;if(s=s.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var p in c)if(!(p in s))throw Error(t(108,Fe(i)||"Unknown",p));return $({},a,c)}function zl(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||Dr,us=On.current,Ht(On,i),Ht(Kn,Kn.current),!0}function Jm(i,s,a){var c=i.stateNode;if(!c)throw Error(t(169));a?(i=Zm(i,s,us),c.__reactInternalMemoizedMergedChildContext=i,Wt(Kn),Wt(On),Ht(On,i)):Wt(Kn),Ht(Kn,a)}var ar=null,Vl=!1,ff=!1;function Qm(i){ar===null?ar=[i]:ar.push(i)}function BM(i){Vl=!0,Qm(i)}function Nr(){if(!ff&&ar!==null){ff=!0;var i=0,s=$e;try{var a=ar;for($e=1;i<a.length;i++){var c=a[i];do c=c(!0);while(c!==null)}ar=null,Vl=!1}catch(p){throw ar!==null&&(ar=ar.slice(i+1)),Jo(ea,Nr),p}finally{$e=s,ff=!1}}return null}var Qs=[],eo=0,Hl=null,Gl=0,pi=[],mi=0,cs=null,lr=1,ur="";function fs(i,s){Qs[eo++]=Gl,Qs[eo++]=Hl,Hl=i,Gl=s}function eg(i,s,a){pi[mi++]=lr,pi[mi++]=ur,pi[mi++]=cs,cs=i;var c=lr;i=ur;var p=32-J(c)-1;c&=~(1<<p),a+=1;var _=32-J(s)+p;if(30<_){var A=p-p%5;_=(c&(1<<A)-1).toString(32),c>>=A,p-=A,lr=1<<32-J(s)+p|a<<p|c,ur=_+i}else lr=1<<_|a<<p|c,ur=i}function df(i){i.return!==null&&(fs(i,1),eg(i,1,0))}function hf(i){for(;i===Hl;)Hl=Qs[--eo],Qs[eo]=null,Gl=Qs[--eo],Qs[eo]=null;for(;i===cs;)cs=pi[--mi],pi[mi]=null,ur=pi[--mi],pi[mi]=null,lr=pi[--mi],pi[mi]=null}var si=null,oi=null,Kt=!1,Ri=null;function tg(i,s){var a=xi(5,null,null,0);a.elementType="DELETED",a.stateNode=s,a.return=i,s=i.deletions,s===null?(i.deletions=[a],i.flags|=16):s.push(a)}function ng(i,s){switch(i.tag){case 5:var a=i.type;return s=s.nodeType!==1||a.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(i.stateNode=s,si=i,oi=br(s.firstChild),!0):!1;case 6:return s=i.pendingProps===""||s.nodeType!==3?null:s,s!==null?(i.stateNode=s,si=i,oi=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(a=cs!==null?{id:lr,overflow:ur}:null,i.memoizedState={dehydrated:s,treeContext:a,retryLane:1073741824},a=xi(18,null,null,0),a.stateNode=s,a.return=i,i.child=a,si=i,oi=null,!0):!1;default:return!1}}function pf(i){return(i.mode&1)!==0&&(i.flags&128)===0}function mf(i){if(Kt){var s=oi;if(s){var a=s;if(!ng(i,s)){if(pf(i))throw Error(t(418));s=br(a.nextSibling);var c=si;s&&ng(i,s)?tg(c,a):(i.flags=i.flags&-4097|2,Kt=!1,si=i)}}else{if(pf(i))throw Error(t(418));i.flags=i.flags&-4097|2,Kt=!1,si=i}}}function ig(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;si=i}function Wl(i){if(i!==si)return!1;if(!Kt)return ig(i),Kt=!0,!1;var s;if((s=i.tag!==3)&&!(s=i.tag!==5)&&(s=i.type,s=s!=="head"&&s!=="body"&&!of(i.type,i.memoizedProps)),s&&(s=oi)){if(pf(i))throw rg(),Error(t(418));for(;s;)tg(i,s),s=br(s.nextSibling)}if(ig(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,s=0;i;){if(i.nodeType===8){var a=i.data;if(a==="/$"){if(s===0){oi=br(i.nextSibling);break e}s--}else a!=="$"&&a!=="$!"&&a!=="$?"||s++}i=i.nextSibling}oi=null}}else oi=si?br(i.stateNode.nextSibling):null;return!0}function rg(){for(var i=oi;i;)i=br(i.nextSibling)}function to(){oi=si=null,Kt=!1}function gf(i){Ri===null?Ri=[i]:Ri.push(i)}var zM=b.ReactCurrentBatchConfig;function va(i,s,a){if(i=a.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,i));var p=c,_=""+i;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===_?s.ref:(s=function(A){var k=p.refs;A===null?delete k[_]:k[_]=A},s._stringRef=_,s)}if(typeof i!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,i))}return i}function Xl(i,s){throw i=Object.prototype.toString.call(s),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":i))}function sg(i){var s=i._init;return s(i._payload)}function og(i){function s(ne,j){if(i){var le=ne.deletions;le===null?(ne.deletions=[j],ne.flags|=16):le.push(j)}}function a(ne,j){if(!i)return null;for(;j!==null;)s(ne,j),j=j.sibling;return null}function c(ne,j){for(ne=new Map;j!==null;)j.key!==null?ne.set(j.key,j):ne.set(j.index,j),j=j.sibling;return ne}function p(ne,j){return ne=Vr(ne,j),ne.index=0,ne.sibling=null,ne}function _(ne,j,le){return ne.index=le,i?(le=ne.alternate,le!==null?(le=le.index,le<j?(ne.flags|=2,j):le):(ne.flags|=2,j)):(ne.flags|=1048576,j)}function A(ne){return i&&ne.alternate===null&&(ne.flags|=2),ne}function k(ne,j,le,be){return j===null||j.tag!==6?(j=ad(le,ne.mode,be),j.return=ne,j):(j=p(j,le),j.return=ne,j)}function G(ne,j,le,be){var Je=le.type;return Je===M?ye(ne,j,le.props.children,be,le.key):j!==null&&(j.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===fe&&sg(Je)===j.type)?(be=p(j,le.props),be.ref=va(ne,j,le),be.return=ne,be):(be=mu(le.type,le.key,le.props,null,ne.mode,be),be.ref=va(ne,j,le),be.return=ne,be)}function ce(ne,j,le,be){return j===null||j.tag!==4||j.stateNode.containerInfo!==le.containerInfo||j.stateNode.implementation!==le.implementation?(j=ld(le,ne.mode,be),j.return=ne,j):(j=p(j,le.children||[]),j.return=ne,j)}function ye(ne,j,le,be,Je){return j===null||j.tag!==7?(j=xs(le,ne.mode,be,Je),j.return=ne,j):(j=p(j,le),j.return=ne,j)}function we(ne,j,le){if(typeof j=="string"&&j!==""||typeof j=="number")return j=ad(""+j,ne.mode,le),j.return=ne,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case L:return le=mu(j.type,j.key,j.props,null,ne.mode,le),le.ref=va(ne,null,j),le.return=ne,le;case D:return j=ld(j,ne.mode,le),j.return=ne,j;case fe:var be=j._init;return we(ne,be(j._payload),le)}if(Ot(j)||q(j))return j=xs(j,ne.mode,le,null),j.return=ne,j;Xl(ne,j)}return null}function xe(ne,j,le,be){var Je=j!==null?j.key:null;if(typeof le=="string"&&le!==""||typeof le=="number")return Je!==null?null:k(ne,j,""+le,be);if(typeof le=="object"&&le!==null){switch(le.$$typeof){case L:return le.key===Je?G(ne,j,le,be):null;case D:return le.key===Je?ce(ne,j,le,be):null;case fe:return Je=le._init,xe(ne,j,Je(le._payload),be)}if(Ot(le)||q(le))return Je!==null?null:ye(ne,j,le,be,null);Xl(ne,le)}return null}function Ve(ne,j,le,be,Je){if(typeof be=="string"&&be!==""||typeof be=="number")return ne=ne.get(le)||null,k(j,ne,""+be,Je);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case L:return ne=ne.get(be.key===null?le:be.key)||null,G(j,ne,be,Je);case D:return ne=ne.get(be.key===null?le:be.key)||null,ce(j,ne,be,Je);case fe:var nt=be._init;return Ve(ne,j,le,nt(be._payload),Je)}if(Ot(be)||q(be))return ne=ne.get(le)||null,ye(j,ne,be,Je,null);Xl(j,be)}return null}function qe(ne,j,le,be){for(var Je=null,nt=null,it=j,lt=j=0,Cn=null;it!==null&&lt<le.length;lt++){it.index>lt?(Cn=it,it=null):Cn=it.sibling;var bt=xe(ne,it,le[lt],be);if(bt===null){it===null&&(it=Cn);break}i&&it&&bt.alternate===null&&s(ne,it),j=_(bt,j,lt),nt===null?Je=bt:nt.sibling=bt,nt=bt,it=Cn}if(lt===le.length)return a(ne,it),Kt&&fs(ne,lt),Je;if(it===null){for(;lt<le.length;lt++)it=we(ne,le[lt],be),it!==null&&(j=_(it,j,lt),nt===null?Je=it:nt.sibling=it,nt=it);return Kt&&fs(ne,lt),Je}for(it=c(ne,it);lt<le.length;lt++)Cn=Ve(it,ne,lt,le[lt],be),Cn!==null&&(i&&Cn.alternate!==null&&it.delete(Cn.key===null?lt:Cn.key),j=_(Cn,j,lt),nt===null?Je=Cn:nt.sibling=Cn,nt=Cn);return i&&it.forEach(function(Hr){return s(ne,Hr)}),Kt&&fs(ne,lt),Je}function Ke(ne,j,le,be){var Je=q(le);if(typeof Je!="function")throw Error(t(150));if(le=Je.call(le),le==null)throw Error(t(151));for(var nt=Je=null,it=j,lt=j=0,Cn=null,bt=le.next();it!==null&&!bt.done;lt++,bt=le.next()){it.index>lt?(Cn=it,it=null):Cn=it.sibling;var Hr=xe(ne,it,bt.value,be);if(Hr===null){it===null&&(it=Cn);break}i&&it&&Hr.alternate===null&&s(ne,it),j=_(Hr,j,lt),nt===null?Je=Hr:nt.sibling=Hr,nt=Hr,it=Cn}if(bt.done)return a(ne,it),Kt&&fs(ne,lt),Je;if(it===null){for(;!bt.done;lt++,bt=le.next())bt=we(ne,bt.value,be),bt!==null&&(j=_(bt,j,lt),nt===null?Je=bt:nt.sibling=bt,nt=bt);return Kt&&fs(ne,lt),Je}for(it=c(ne,it);!bt.done;lt++,bt=le.next())bt=Ve(it,ne,lt,bt.value,be),bt!==null&&(i&&bt.alternate!==null&&it.delete(bt.key===null?lt:bt.key),j=_(bt,j,lt),nt===null?Je=bt:nt.sibling=bt,nt=bt);return i&&it.forEach(function(xE){return s(ne,xE)}),Kt&&fs(ne,lt),Je}function cn(ne,j,le,be){if(typeof le=="object"&&le!==null&&le.type===M&&le.key===null&&(le=le.props.children),typeof le=="object"&&le!==null){switch(le.$$typeof){case L:e:{for(var Je=le.key,nt=j;nt!==null;){if(nt.key===Je){if(Je=le.type,Je===M){if(nt.tag===7){a(ne,nt.sibling),j=p(nt,le.props.children),j.return=ne,ne=j;break e}}else if(nt.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===fe&&sg(Je)===nt.type){a(ne,nt.sibling),j=p(nt,le.props),j.ref=va(ne,nt,le),j.return=ne,ne=j;break e}a(ne,nt);break}else s(ne,nt);nt=nt.sibling}le.type===M?(j=xs(le.props.children,ne.mode,be,le.key),j.return=ne,ne=j):(be=mu(le.type,le.key,le.props,null,ne.mode,be),be.ref=va(ne,j,le),be.return=ne,ne=be)}return A(ne);case D:e:{for(nt=le.key;j!==null;){if(j.key===nt)if(j.tag===4&&j.stateNode.containerInfo===le.containerInfo&&j.stateNode.implementation===le.implementation){a(ne,j.sibling),j=p(j,le.children||[]),j.return=ne,ne=j;break e}else{a(ne,j);break}else s(ne,j);j=j.sibling}j=ld(le,ne.mode,be),j.return=ne,ne=j}return A(ne);case fe:return nt=le._init,cn(ne,j,nt(le._payload),be)}if(Ot(le))return qe(ne,j,le,be);if(q(le))return Ke(ne,j,le,be);Xl(ne,le)}return typeof le=="string"&&le!==""||typeof le=="number"?(le=""+le,j!==null&&j.tag===6?(a(ne,j.sibling),j=p(j,le),j.return=ne,ne=j):(a(ne,j),j=ad(le,ne.mode,be),j.return=ne,ne=j),A(ne)):a(ne,j)}return cn}var no=og(!0),ag=og(!1),jl=Lr(null),Yl=null,io=null,vf=null;function _f(){vf=io=Yl=null}function xf(i){var s=jl.current;Wt(jl),i._currentValue=s}function yf(i,s,a){for(;i!==null;){var c=i.alternate;if((i.childLanes&s)!==s?(i.childLanes|=s,c!==null&&(c.childLanes|=s)):c!==null&&(c.childLanes&s)!==s&&(c.childLanes|=s),i===a)break;i=i.return}}function ro(i,s){Yl=i,vf=io=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&s)!==0&&(Zn=!0),i.firstContext=null)}function gi(i){var s=i._currentValue;if(vf!==i)if(i={context:i,memoizedValue:s,next:null},io===null){if(Yl===null)throw Error(t(308));io=i,Yl.dependencies={lanes:0,firstContext:i}}else io=io.next=i;return s}var ds=null;function Sf(i){ds===null?ds=[i]:ds.push(i)}function lg(i,s,a,c){var p=s.interleaved;return p===null?(a.next=a,Sf(s)):(a.next=p.next,p.next=a),s.interleaved=a,cr(i,c)}function cr(i,s){i.lanes|=s;var a=i.alternate;for(a!==null&&(a.lanes|=s),a=i,i=i.return;i!==null;)i.childLanes|=s,a=i.alternate,a!==null&&(a.childLanes|=s),a=i,i=i.return;return a.tag===3?a.stateNode:null}var Ir=!1;function Mf(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ug(i,s){i=i.updateQueue,s.updateQueue===i&&(s.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function fr(i,s){return{eventTime:i,lane:s,tag:0,payload:null,callback:null,next:null}}function Ur(i,s,a){var c=i.updateQueue;if(c===null)return null;if(c=c.shared,(Ct&2)!==0){var p=c.pending;return p===null?s.next=s:(s.next=p.next,p.next=s),c.pending=s,cr(i,a)}return p=c.interleaved,p===null?(s.next=s,Sf(c)):(s.next=p.next,p.next=s),c.interleaved=s,cr(i,a)}function ql(i,s,a){if(s=s.updateQueue,s!==null&&(s=s.shared,(a&4194240)!==0)){var c=s.lanes;c&=i.pendingLanes,a|=c,s.lanes=a,_n(i,a)}}function cg(i,s){var a=i.updateQueue,c=i.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var p=null,_=null;if(a=a.firstBaseUpdate,a!==null){do{var A={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};_===null?p=_=A:_=_.next=A,a=a.next}while(a!==null);_===null?p=_=s:_=_.next=s}else p=_=s;a={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:_,shared:c.shared,effects:c.effects},i.updateQueue=a;return}i=a.lastBaseUpdate,i===null?a.firstBaseUpdate=s:i.next=s,a.lastBaseUpdate=s}function Kl(i,s,a,c){var p=i.updateQueue;Ir=!1;var _=p.firstBaseUpdate,A=p.lastBaseUpdate,k=p.shared.pending;if(k!==null){p.shared.pending=null;var G=k,ce=G.next;G.next=null,A===null?_=ce:A.next=ce,A=G;var ye=i.alternate;ye!==null&&(ye=ye.updateQueue,k=ye.lastBaseUpdate,k!==A&&(k===null?ye.firstBaseUpdate=ce:k.next=ce,ye.lastBaseUpdate=G))}if(_!==null){var we=p.baseState;A=0,ye=ce=G=null,k=_;do{var xe=k.lane,Ve=k.eventTime;if((c&xe)===xe){ye!==null&&(ye=ye.next={eventTime:Ve,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var qe=i,Ke=k;switch(xe=s,Ve=a,Ke.tag){case 1:if(qe=Ke.payload,typeof qe=="function"){we=qe.call(Ve,we,xe);break e}we=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=Ke.payload,xe=typeof qe=="function"?qe.call(Ve,we,xe):qe,xe==null)break e;we=$({},we,xe);break e;case 2:Ir=!0}}k.callback!==null&&k.lane!==0&&(i.flags|=64,xe=p.effects,xe===null?p.effects=[k]:xe.push(k))}else Ve={eventTime:Ve,lane:xe,tag:k.tag,payload:k.payload,callback:k.callback,next:null},ye===null?(ce=ye=Ve,G=we):ye=ye.next=Ve,A|=xe;if(k=k.next,k===null){if(k=p.shared.pending,k===null)break;xe=k,k=xe.next,xe.next=null,p.lastBaseUpdate=xe,p.shared.pending=null}}while(!0);if(ye===null&&(G=we),p.baseState=G,p.firstBaseUpdate=ce,p.lastBaseUpdate=ye,s=p.shared.interleaved,s!==null){p=s;do A|=p.lane,p=p.next;while(p!==s)}else _===null&&(p.shared.lanes=0);ms|=A,i.lanes=A,i.memoizedState=we}}function fg(i,s,a){if(i=s.effects,s.effects=null,i!==null)for(s=0;s<i.length;s++){var c=i[s],p=c.callback;if(p!==null){if(c.callback=null,c=a,typeof p!="function")throw Error(t(191,p));p.call(c)}}}var _a={},Wi=Lr(_a),xa=Lr(_a),ya=Lr(_a);function hs(i){if(i===_a)throw Error(t(174));return i}function Ef(i,s){switch(Ht(ya,s),Ht(xa,i),Ht(Wi,_a),i=s.nodeType,i){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:ut(null,"");break;default:i=i===8?s.parentNode:s,s=i.namespaceURI||null,i=i.tagName,s=ut(s,i)}Wt(Wi),Ht(Wi,s)}function so(){Wt(Wi),Wt(xa),Wt(ya)}function dg(i){hs(ya.current);var s=hs(Wi.current),a=ut(s,i.type);s!==a&&(Ht(xa,i),Ht(Wi,a))}function Tf(i){xa.current===i&&(Wt(Wi),Wt(xa))}var Zt=Lr(0);function $l(i){for(var s=i;s!==null;){if(s.tag===13){var a=s.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var wf=[];function Af(){for(var i=0;i<wf.length;i++)wf[i]._workInProgressVersionPrimary=null;wf.length=0}var Zl=b.ReactCurrentDispatcher,Rf=b.ReactCurrentBatchConfig,ps=0,Jt=null,yn=null,An=null,Jl=!1,Sa=!1,Ma=0,VM=0;function kn(){throw Error(t(321))}function Cf(i,s){if(s===null)return!1;for(var a=0;a<s.length&&a<i.length;a++)if(!Ai(i[a],s[a]))return!1;return!0}function Pf(i,s,a,c,p,_){if(ps=_,Jt=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,Zl.current=i===null||i.memoizedState===null?XM:jM,i=a(c,p),Sa){_=0;do{if(Sa=!1,Ma=0,25<=_)throw Error(t(301));_+=1,An=yn=null,s.updateQueue=null,Zl.current=YM,i=a(c,p)}while(Sa)}if(Zl.current=tu,s=yn!==null&&yn.next!==null,ps=0,An=yn=Jt=null,Jl=!1,s)throw Error(t(300));return i}function bf(){var i=Ma!==0;return Ma=0,i}function Xi(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return An===null?Jt.memoizedState=An=i:An=An.next=i,An}function vi(){if(yn===null){var i=Jt.alternate;i=i!==null?i.memoizedState:null}else i=yn.next;var s=An===null?Jt.memoizedState:An.next;if(s!==null)An=s,yn=i;else{if(i===null)throw Error(t(310));yn=i,i={memoizedState:yn.memoizedState,baseState:yn.baseState,baseQueue:yn.baseQueue,queue:yn.queue,next:null},An===null?Jt.memoizedState=An=i:An=An.next=i}return An}function Ea(i,s){return typeof s=="function"?s(i):s}function Lf(i){var s=vi(),a=s.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=i;var c=yn,p=c.baseQueue,_=a.pending;if(_!==null){if(p!==null){var A=p.next;p.next=_.next,_.next=A}c.baseQueue=p=_,a.pending=null}if(p!==null){_=p.next,c=c.baseState;var k=A=null,G=null,ce=_;do{var ye=ce.lane;if((ps&ye)===ye)G!==null&&(G=G.next={lane:0,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null}),c=ce.hasEagerState?ce.eagerState:i(c,ce.action);else{var we={lane:ye,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null};G===null?(k=G=we,A=c):G=G.next=we,Jt.lanes|=ye,ms|=ye}ce=ce.next}while(ce!==null&&ce!==_);G===null?A=c:G.next=k,Ai(c,s.memoizedState)||(Zn=!0),s.memoizedState=c,s.baseState=A,s.baseQueue=G,a.lastRenderedState=c}if(i=a.interleaved,i!==null){p=i;do _=p.lane,Jt.lanes|=_,ms|=_,p=p.next;while(p!==i)}else p===null&&(a.lanes=0);return[s.memoizedState,a.dispatch]}function Df(i){var s=vi(),a=s.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=i;var c=a.dispatch,p=a.pending,_=s.memoizedState;if(p!==null){a.pending=null;var A=p=p.next;do _=i(_,A.action),A=A.next;while(A!==p);Ai(_,s.memoizedState)||(Zn=!0),s.memoizedState=_,s.baseQueue===null&&(s.baseState=_),a.lastRenderedState=_}return[_,c]}function hg(){}function pg(i,s){var a=Jt,c=vi(),p=s(),_=!Ai(c.memoizedState,p);if(_&&(c.memoizedState=p,Zn=!0),c=c.queue,Nf(vg.bind(null,a,c,i),[i]),c.getSnapshot!==s||_||An!==null&&An.memoizedState.tag&1){if(a.flags|=2048,Ta(9,gg.bind(null,a,c,p,s),void 0,null),Rn===null)throw Error(t(349));(ps&30)!==0||mg(a,s,p)}return p}function mg(i,s,a){i.flags|=16384,i={getSnapshot:s,value:a},s=Jt.updateQueue,s===null?(s={lastEffect:null,stores:null},Jt.updateQueue=s,s.stores=[i]):(a=s.stores,a===null?s.stores=[i]:a.push(i))}function gg(i,s,a,c){s.value=a,s.getSnapshot=c,_g(s)&&xg(i)}function vg(i,s,a){return a(function(){_g(s)&&xg(i)})}function _g(i){var s=i.getSnapshot;i=i.value;try{var a=s();return!Ai(i,a)}catch{return!0}}function xg(i){var s=cr(i,1);s!==null&&Li(s,i,1,-1)}function yg(i){var s=Xi();return typeof i=="function"&&(i=i()),s.memoizedState=s.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:i},s.queue=i,i=i.dispatch=WM.bind(null,Jt,i),[s.memoizedState,i]}function Ta(i,s,a,c){return i={tag:i,create:s,destroy:a,deps:c,next:null},s=Jt.updateQueue,s===null?(s={lastEffect:null,stores:null},Jt.updateQueue=s,s.lastEffect=i.next=i):(a=s.lastEffect,a===null?s.lastEffect=i.next=i:(c=a.next,a.next=i,i.next=c,s.lastEffect=i)),i}function Sg(){return vi().memoizedState}function Ql(i,s,a,c){var p=Xi();Jt.flags|=i,p.memoizedState=Ta(1|s,a,void 0,c===void 0?null:c)}function eu(i,s,a,c){var p=vi();c=c===void 0?null:c;var _=void 0;if(yn!==null){var A=yn.memoizedState;if(_=A.destroy,c!==null&&Cf(c,A.deps)){p.memoizedState=Ta(s,a,_,c);return}}Jt.flags|=i,p.memoizedState=Ta(1|s,a,_,c)}function Mg(i,s){return Ql(8390656,8,i,s)}function Nf(i,s){return eu(2048,8,i,s)}function Eg(i,s){return eu(4,2,i,s)}function Tg(i,s){return eu(4,4,i,s)}function wg(i,s){if(typeof s=="function")return i=i(),s(i),function(){s(null)};if(s!=null)return i=i(),s.current=i,function(){s.current=null}}function Ag(i,s,a){return a=a!=null?a.concat([i]):null,eu(4,4,wg.bind(null,s,i),a)}function If(){}function Rg(i,s){var a=vi();s=s===void 0?null:s;var c=a.memoizedState;return c!==null&&s!==null&&Cf(s,c[1])?c[0]:(a.memoizedState=[i,s],i)}function Cg(i,s){var a=vi();s=s===void 0?null:s;var c=a.memoizedState;return c!==null&&s!==null&&Cf(s,c[1])?c[0]:(i=i(),a.memoizedState=[i,s],i)}function Pg(i,s,a){return(ps&21)===0?(i.baseState&&(i.baseState=!1,Zn=!0),i.memoizedState=a):(Ai(a,s)||(a=Ut(),Jt.lanes|=a,ms|=a,i.baseState=!0),s)}function HM(i,s){var a=$e;$e=a!==0&&4>a?a:4,i(!0);var c=Rf.transition;Rf.transition={};try{i(!1),s()}finally{$e=a,Rf.transition=c}}function bg(){return vi().memoizedState}function GM(i,s,a){var c=Br(i);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Lg(i))Dg(s,a);else if(a=lg(i,s,a,c),a!==null){var p=Xn();Li(a,i,c,p),Ng(a,s,c)}}function WM(i,s,a){var c=Br(i),p={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Lg(i))Dg(s,p);else{var _=i.alternate;if(i.lanes===0&&(_===null||_.lanes===0)&&(_=s.lastRenderedReducer,_!==null))try{var A=s.lastRenderedState,k=_(A,a);if(p.hasEagerState=!0,p.eagerState=k,Ai(k,A)){var G=s.interleaved;G===null?(p.next=p,Sf(s)):(p.next=G.next,G.next=p),s.interleaved=p;return}}catch{}finally{}a=lg(i,s,p,c),a!==null&&(p=Xn(),Li(a,i,c,p),Ng(a,s,c))}}function Lg(i){var s=i.alternate;return i===Jt||s!==null&&s===Jt}function Dg(i,s){Sa=Jl=!0;var a=i.pending;a===null?s.next=s:(s.next=a.next,a.next=s),i.pending=s}function Ng(i,s,a){if((a&4194240)!==0){var c=s.lanes;c&=i.pendingLanes,a|=c,s.lanes=a,_n(i,a)}}var tu={readContext:gi,useCallback:kn,useContext:kn,useEffect:kn,useImperativeHandle:kn,useInsertionEffect:kn,useLayoutEffect:kn,useMemo:kn,useReducer:kn,useRef:kn,useState:kn,useDebugValue:kn,useDeferredValue:kn,useTransition:kn,useMutableSource:kn,useSyncExternalStore:kn,useId:kn,unstable_isNewReconciler:!1},XM={readContext:gi,useCallback:function(i,s){return Xi().memoizedState=[i,s===void 0?null:s],i},useContext:gi,useEffect:Mg,useImperativeHandle:function(i,s,a){return a=a!=null?a.concat([i]):null,Ql(4194308,4,wg.bind(null,s,i),a)},useLayoutEffect:function(i,s){return Ql(4194308,4,i,s)},useInsertionEffect:function(i,s){return Ql(4,2,i,s)},useMemo:function(i,s){var a=Xi();return s=s===void 0?null:s,i=i(),a.memoizedState=[i,s],i},useReducer:function(i,s,a){var c=Xi();return s=a!==void 0?a(s):s,c.memoizedState=c.baseState=s,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:s},c.queue=i,i=i.dispatch=GM.bind(null,Jt,i),[c.memoizedState,i]},useRef:function(i){var s=Xi();return i={current:i},s.memoizedState=i},useState:yg,useDebugValue:If,useDeferredValue:function(i){return Xi().memoizedState=i},useTransition:function(){var i=yg(!1),s=i[0];return i=HM.bind(null,i[1]),Xi().memoizedState=i,[s,i]},useMutableSource:function(){},useSyncExternalStore:function(i,s,a){var c=Jt,p=Xi();if(Kt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=s(),Rn===null)throw Error(t(349));(ps&30)!==0||mg(c,s,a)}p.memoizedState=a;var _={value:a,getSnapshot:s};return p.queue=_,Mg(vg.bind(null,c,_,i),[i]),c.flags|=2048,Ta(9,gg.bind(null,c,_,a,s),void 0,null),a},useId:function(){var i=Xi(),s=Rn.identifierPrefix;if(Kt){var a=ur,c=lr;a=(c&~(1<<32-J(c)-1)).toString(32)+a,s=":"+s+"R"+a,a=Ma++,0<a&&(s+="H"+a.toString(32)),s+=":"}else a=VM++,s=":"+s+"r"+a.toString(32)+":";return i.memoizedState=s},unstable_isNewReconciler:!1},jM={readContext:gi,useCallback:Rg,useContext:gi,useEffect:Nf,useImperativeHandle:Ag,useInsertionEffect:Eg,useLayoutEffect:Tg,useMemo:Cg,useReducer:Lf,useRef:Sg,useState:function(){return Lf(Ea)},useDebugValue:If,useDeferredValue:function(i){var s=vi();return Pg(s,yn.memoizedState,i)},useTransition:function(){var i=Lf(Ea)[0],s=vi().memoizedState;return[i,s]},useMutableSource:hg,useSyncExternalStore:pg,useId:bg,unstable_isNewReconciler:!1},YM={readContext:gi,useCallback:Rg,useContext:gi,useEffect:Nf,useImperativeHandle:Ag,useInsertionEffect:Eg,useLayoutEffect:Tg,useMemo:Cg,useReducer:Df,useRef:Sg,useState:function(){return Df(Ea)},useDebugValue:If,useDeferredValue:function(i){var s=vi();return yn===null?s.memoizedState=i:Pg(s,yn.memoizedState,i)},useTransition:function(){var i=Df(Ea)[0],s=vi().memoizedState;return[i,s]},useMutableSource:hg,useSyncExternalStore:pg,useId:bg,unstable_isNewReconciler:!1};function Ci(i,s){if(i&&i.defaultProps){s=$({},s),i=i.defaultProps;for(var a in i)s[a]===void 0&&(s[a]=i[a]);return s}return s}function Uf(i,s,a,c){s=i.memoizedState,a=a(c,s),a=a==null?s:$({},s,a),i.memoizedState=a,i.lanes===0&&(i.updateQueue.baseState=a)}var nu={isMounted:function(i){return(i=i._reactInternals)?Bi(i)===i:!1},enqueueSetState:function(i,s,a){i=i._reactInternals;var c=Xn(),p=Br(i),_=fr(c,p);_.payload=s,a!=null&&(_.callback=a),s=Ur(i,_,p),s!==null&&(Li(s,i,p,c),ql(s,i,p))},enqueueReplaceState:function(i,s,a){i=i._reactInternals;var c=Xn(),p=Br(i),_=fr(c,p);_.tag=1,_.payload=s,a!=null&&(_.callback=a),s=Ur(i,_,p),s!==null&&(Li(s,i,p,c),ql(s,i,p))},enqueueForceUpdate:function(i,s){i=i._reactInternals;var a=Xn(),c=Br(i),p=fr(a,c);p.tag=2,s!=null&&(p.callback=s),s=Ur(i,p,c),s!==null&&(Li(s,i,c,a),ql(s,i,c))}};function Ig(i,s,a,c,p,_,A){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(c,_,A):s.prototype&&s.prototype.isPureReactComponent?!ca(a,c)||!ca(p,_):!0}function Ug(i,s,a){var c=!1,p=Dr,_=s.contextType;return typeof _=="object"&&_!==null?_=gi(_):(p=$n(s)?us:On.current,c=s.contextTypes,_=(c=c!=null)?Js(i,p):Dr),s=new s(a,_),i.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=nu,i.stateNode=s,s._reactInternals=i,c&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=p,i.__reactInternalMemoizedMaskedChildContext=_),s}function Fg(i,s,a,c){i=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(a,c),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(a,c),s.state!==i&&nu.enqueueReplaceState(s,s.state,null)}function Ff(i,s,a,c){var p=i.stateNode;p.props=a,p.state=i.memoizedState,p.refs={},Mf(i);var _=s.contextType;typeof _=="object"&&_!==null?p.context=gi(_):(_=$n(s)?us:On.current,p.context=Js(i,_)),p.state=i.memoizedState,_=s.getDerivedStateFromProps,typeof _=="function"&&(Uf(i,s,_,a),p.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(s=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),s!==p.state&&nu.enqueueReplaceState(p,p.state,null),Kl(i,a,p,c),p.state=i.memoizedState),typeof p.componentDidMount=="function"&&(i.flags|=4194308)}function oo(i,s){try{var a="",c=s;do a+=_e(c),c=c.return;while(c);var p=a}catch(_){p=`
Error generating stack: `+_.message+`
`+_.stack}return{value:i,source:s,stack:p,digest:null}}function Of(i,s,a){return{value:i,source:null,stack:a??null,digest:s??null}}function kf(i,s){try{console.error(s.value)}catch(a){setTimeout(function(){throw a})}}var qM=typeof WeakMap=="function"?WeakMap:Map;function Og(i,s,a){a=fr(-1,a),a.tag=3,a.payload={element:null};var c=s.value;return a.callback=function(){uu||(uu=!0,Qf=c),kf(i,s)},a}function kg(i,s,a){a=fr(-1,a),a.tag=3;var c=i.type.getDerivedStateFromError;if(typeof c=="function"){var p=s.value;a.payload=function(){return c(p)},a.callback=function(){kf(i,s)}}var _=i.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(a.callback=function(){kf(i,s),typeof c!="function"&&(Or===null?Or=new Set([this]):Or.add(this));var A=s.stack;this.componentDidCatch(s.value,{componentStack:A!==null?A:""})}),a}function Bg(i,s,a){var c=i.pingCache;if(c===null){c=i.pingCache=new qM;var p=new Set;c.set(s,p)}else p=c.get(s),p===void 0&&(p=new Set,c.set(s,p));p.has(a)||(p.add(a),i=lE.bind(null,i,s,a),s.then(i,i))}function zg(i){do{var s;if((s=i.tag===13)&&(s=i.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return i;i=i.return}while(i!==null);return null}function Vg(i,s,a,c,p){return(i.mode&1)===0?(i===s?i.flags|=65536:(i.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(s=fr(-1,1),s.tag=2,Ur(a,s,1))),a.lanes|=1),i):(i.flags|=65536,i.lanes=p,i)}var KM=b.ReactCurrentOwner,Zn=!1;function Wn(i,s,a,c){s.child=i===null?ag(s,null,a,c):no(s,i.child,a,c)}function Hg(i,s,a,c,p){a=a.render;var _=s.ref;return ro(s,p),c=Pf(i,s,a,c,_,p),a=bf(),i!==null&&!Zn?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~p,dr(i,s,p)):(Kt&&a&&df(s),s.flags|=1,Wn(i,s,c,p),s.child)}function Gg(i,s,a,c,p){if(i===null){var _=a.type;return typeof _=="function"&&!od(_)&&_.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(s.tag=15,s.type=_,Wg(i,s,_,c,p)):(i=mu(a.type,null,c,s,s.mode,p),i.ref=s.ref,i.return=s,s.child=i)}if(_=i.child,(i.lanes&p)===0){var A=_.memoizedProps;if(a=a.compare,a=a!==null?a:ca,a(A,c)&&i.ref===s.ref)return dr(i,s,p)}return s.flags|=1,i=Vr(_,c),i.ref=s.ref,i.return=s,s.child=i}function Wg(i,s,a,c,p){if(i!==null){var _=i.memoizedProps;if(ca(_,c)&&i.ref===s.ref)if(Zn=!1,s.pendingProps=c=_,(i.lanes&p)!==0)(i.flags&131072)!==0&&(Zn=!0);else return s.lanes=i.lanes,dr(i,s,p)}return Bf(i,s,a,c,p)}function Xg(i,s,a){var c=s.pendingProps,p=c.children,_=i!==null?i.memoizedState:null;if(c.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ht(lo,ai),ai|=a;else{if((a&1073741824)===0)return i=_!==null?_.baseLanes|a:a,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:i,cachePool:null,transitions:null},s.updateQueue=null,Ht(lo,ai),ai|=i,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=_!==null?_.baseLanes:a,Ht(lo,ai),ai|=c}else _!==null?(c=_.baseLanes|a,s.memoizedState=null):c=a,Ht(lo,ai),ai|=c;return Wn(i,s,p,a),s.child}function jg(i,s){var a=s.ref;(i===null&&a!==null||i!==null&&i.ref!==a)&&(s.flags|=512,s.flags|=2097152)}function Bf(i,s,a,c,p){var _=$n(a)?us:On.current;return _=Js(s,_),ro(s,p),a=Pf(i,s,a,c,_,p),c=bf(),i!==null&&!Zn?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~p,dr(i,s,p)):(Kt&&c&&df(s),s.flags|=1,Wn(i,s,a,p),s.child)}function Yg(i,s,a,c,p){if($n(a)){var _=!0;zl(s)}else _=!1;if(ro(s,p),s.stateNode===null)ru(i,s),Ug(s,a,c),Ff(s,a,c,p),c=!0;else if(i===null){var A=s.stateNode,k=s.memoizedProps;A.props=k;var G=A.context,ce=a.contextType;typeof ce=="object"&&ce!==null?ce=gi(ce):(ce=$n(a)?us:On.current,ce=Js(s,ce));var ye=a.getDerivedStateFromProps,we=typeof ye=="function"||typeof A.getSnapshotBeforeUpdate=="function";we||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(k!==c||G!==ce)&&Fg(s,A,c,ce),Ir=!1;var xe=s.memoizedState;A.state=xe,Kl(s,c,A,p),G=s.memoizedState,k!==c||xe!==G||Kn.current||Ir?(typeof ye=="function"&&(Uf(s,a,ye,c),G=s.memoizedState),(k=Ir||Ig(s,a,k,c,xe,G,ce))?(we||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(s.flags|=4194308)):(typeof A.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=c,s.memoizedState=G),A.props=c,A.state=G,A.context=ce,c=k):(typeof A.componentDidMount=="function"&&(s.flags|=4194308),c=!1)}else{A=s.stateNode,ug(i,s),k=s.memoizedProps,ce=s.type===s.elementType?k:Ci(s.type,k),A.props=ce,we=s.pendingProps,xe=A.context,G=a.contextType,typeof G=="object"&&G!==null?G=gi(G):(G=$n(a)?us:On.current,G=Js(s,G));var Ve=a.getDerivedStateFromProps;(ye=typeof Ve=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(k!==we||xe!==G)&&Fg(s,A,c,G),Ir=!1,xe=s.memoizedState,A.state=xe,Kl(s,c,A,p);var qe=s.memoizedState;k!==we||xe!==qe||Kn.current||Ir?(typeof Ve=="function"&&(Uf(s,a,Ve,c),qe=s.memoizedState),(ce=Ir||Ig(s,a,ce,c,xe,qe,G)||!1)?(ye||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(c,qe,G),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(c,qe,G)),typeof A.componentDidUpdate=="function"&&(s.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof A.componentDidUpdate!="function"||k===i.memoizedProps&&xe===i.memoizedState||(s.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||k===i.memoizedProps&&xe===i.memoizedState||(s.flags|=1024),s.memoizedProps=c,s.memoizedState=qe),A.props=c,A.state=qe,A.context=G,c=ce):(typeof A.componentDidUpdate!="function"||k===i.memoizedProps&&xe===i.memoizedState||(s.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||k===i.memoizedProps&&xe===i.memoizedState||(s.flags|=1024),c=!1)}return zf(i,s,a,c,_,p)}function zf(i,s,a,c,p,_){jg(i,s);var A=(s.flags&128)!==0;if(!c&&!A)return p&&Jm(s,a,!1),dr(i,s,_);c=s.stateNode,KM.current=s;var k=A&&typeof a.getDerivedStateFromError!="function"?null:c.render();return s.flags|=1,i!==null&&A?(s.child=no(s,i.child,null,_),s.child=no(s,null,k,_)):Wn(i,s,k,_),s.memoizedState=c.state,p&&Jm(s,a,!0),s.child}function qg(i){var s=i.stateNode;s.pendingContext?$m(i,s.pendingContext,s.pendingContext!==s.context):s.context&&$m(i,s.context,!1),Ef(i,s.containerInfo)}function Kg(i,s,a,c,p){return to(),gf(p),s.flags|=256,Wn(i,s,a,c),s.child}var Vf={dehydrated:null,treeContext:null,retryLane:0};function Hf(i){return{baseLanes:i,cachePool:null,transitions:null}}function $g(i,s,a){var c=s.pendingProps,p=Zt.current,_=!1,A=(s.flags&128)!==0,k;if((k=A)||(k=i!==null&&i.memoizedState===null?!1:(p&2)!==0),k?(_=!0,s.flags&=-129):(i===null||i.memoizedState!==null)&&(p|=1),Ht(Zt,p&1),i===null)return mf(s),i=s.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((s.mode&1)===0?s.lanes=1:i.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(A=c.children,i=c.fallback,_?(c=s.mode,_=s.child,A={mode:"hidden",children:A},(c&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=A):_=gu(A,c,0,null),i=xs(i,c,a,null),_.return=s,i.return=s,_.sibling=i,s.child=_,s.child.memoizedState=Hf(a),s.memoizedState=Vf,i):Gf(s,A));if(p=i.memoizedState,p!==null&&(k=p.dehydrated,k!==null))return $M(i,s,A,c,k,p,a);if(_){_=c.fallback,A=s.mode,p=i.child,k=p.sibling;var G={mode:"hidden",children:c.children};return(A&1)===0&&s.child!==p?(c=s.child,c.childLanes=0,c.pendingProps=G,s.deletions=null):(c=Vr(p,G),c.subtreeFlags=p.subtreeFlags&14680064),k!==null?_=Vr(k,_):(_=xs(_,A,a,null),_.flags|=2),_.return=s,c.return=s,c.sibling=_,s.child=c,c=_,_=s.child,A=i.child.memoizedState,A=A===null?Hf(a):{baseLanes:A.baseLanes|a,cachePool:null,transitions:A.transitions},_.memoizedState=A,_.childLanes=i.childLanes&~a,s.memoizedState=Vf,c}return _=i.child,i=_.sibling,c=Vr(_,{mode:"visible",children:c.children}),(s.mode&1)===0&&(c.lanes=a),c.return=s,c.sibling=null,i!==null&&(a=s.deletions,a===null?(s.deletions=[i],s.flags|=16):a.push(i)),s.child=c,s.memoizedState=null,c}function Gf(i,s){return s=gu({mode:"visible",children:s},i.mode,0,null),s.return=i,i.child=s}function iu(i,s,a,c){return c!==null&&gf(c),no(s,i.child,null,a),i=Gf(s,s.pendingProps.children),i.flags|=2,s.memoizedState=null,i}function $M(i,s,a,c,p,_,A){if(a)return s.flags&256?(s.flags&=-257,c=Of(Error(t(422))),iu(i,s,A,c)):s.memoizedState!==null?(s.child=i.child,s.flags|=128,null):(_=c.fallback,p=s.mode,c=gu({mode:"visible",children:c.children},p,0,null),_=xs(_,p,A,null),_.flags|=2,c.return=s,_.return=s,c.sibling=_,s.child=c,(s.mode&1)!==0&&no(s,i.child,null,A),s.child.memoizedState=Hf(A),s.memoizedState=Vf,_);if((s.mode&1)===0)return iu(i,s,A,null);if(p.data==="$!"){if(c=p.nextSibling&&p.nextSibling.dataset,c)var k=c.dgst;return c=k,_=Error(t(419)),c=Of(_,c,void 0),iu(i,s,A,c)}if(k=(A&i.childLanes)!==0,Zn||k){if(c=Rn,c!==null){switch(A&-A){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(c.suspendedLanes|A))!==0?0:p,p!==0&&p!==_.retryLane&&(_.retryLane=p,cr(i,p),Li(c,i,p,-1))}return sd(),c=Of(Error(t(421))),iu(i,s,A,c)}return p.data==="$?"?(s.flags|=128,s.child=i.child,s=uE.bind(null,i),p._reactRetry=s,null):(i=_.treeContext,oi=br(p.nextSibling),si=s,Kt=!0,Ri=null,i!==null&&(pi[mi++]=lr,pi[mi++]=ur,pi[mi++]=cs,lr=i.id,ur=i.overflow,cs=s),s=Gf(s,c.children),s.flags|=4096,s)}function Zg(i,s,a){i.lanes|=s;var c=i.alternate;c!==null&&(c.lanes|=s),yf(i.return,s,a)}function Wf(i,s,a,c,p){var _=i.memoizedState;_===null?i.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:p}:(_.isBackwards=s,_.rendering=null,_.renderingStartTime=0,_.last=c,_.tail=a,_.tailMode=p)}function Jg(i,s,a){var c=s.pendingProps,p=c.revealOrder,_=c.tail;if(Wn(i,s,c.children,a),c=Zt.current,(c&2)!==0)c=c&1|2,s.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=s.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&Zg(i,a,s);else if(i.tag===19)Zg(i,a,s);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===s)break e;for(;i.sibling===null;){if(i.return===null||i.return===s)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}c&=1}if(Ht(Zt,c),(s.mode&1)===0)s.memoizedState=null;else switch(p){case"forwards":for(a=s.child,p=null;a!==null;)i=a.alternate,i!==null&&$l(i)===null&&(p=a),a=a.sibling;a=p,a===null?(p=s.child,s.child=null):(p=a.sibling,a.sibling=null),Wf(s,!1,p,a,_);break;case"backwards":for(a=null,p=s.child,s.child=null;p!==null;){if(i=p.alternate,i!==null&&$l(i)===null){s.child=p;break}i=p.sibling,p.sibling=a,a=p,p=i}Wf(s,!0,a,null,_);break;case"together":Wf(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function ru(i,s){(s.mode&1)===0&&i!==null&&(i.alternate=null,s.alternate=null,s.flags|=2)}function dr(i,s,a){if(i!==null&&(s.dependencies=i.dependencies),ms|=s.lanes,(a&s.childLanes)===0)return null;if(i!==null&&s.child!==i.child)throw Error(t(153));if(s.child!==null){for(i=s.child,a=Vr(i,i.pendingProps),s.child=a,a.return=s;i.sibling!==null;)i=i.sibling,a=a.sibling=Vr(i,i.pendingProps),a.return=s;a.sibling=null}return s.child}function ZM(i,s,a){switch(s.tag){case 3:qg(s),to();break;case 5:dg(s);break;case 1:$n(s.type)&&zl(s);break;case 4:Ef(s,s.stateNode.containerInfo);break;case 10:var c=s.type._context,p=s.memoizedProps.value;Ht(jl,c._currentValue),c._currentValue=p;break;case 13:if(c=s.memoizedState,c!==null)return c.dehydrated!==null?(Ht(Zt,Zt.current&1),s.flags|=128,null):(a&s.child.childLanes)!==0?$g(i,s,a):(Ht(Zt,Zt.current&1),i=dr(i,s,a),i!==null?i.sibling:null);Ht(Zt,Zt.current&1);break;case 19:if(c=(a&s.childLanes)!==0,(i.flags&128)!==0){if(c)return Jg(i,s,a);s.flags|=128}if(p=s.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Ht(Zt,Zt.current),c)break;return null;case 22:case 23:return s.lanes=0,Xg(i,s,a)}return dr(i,s,a)}var Qg,Xf,e0,t0;Qg=function(i,s){for(var a=s.child;a!==null;){if(a.tag===5||a.tag===6)i.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===s)break;for(;a.sibling===null;){if(a.return===null||a.return===s)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Xf=function(){},e0=function(i,s,a,c){var p=i.memoizedProps;if(p!==c){i=s.stateNode,hs(Wi.current);var _=null;switch(a){case"input":p=ft(i,p),c=ft(i,c),_=[];break;case"select":p=$({},p,{value:void 0}),c=$({},c,{value:void 0}),_=[];break;case"textarea":p=vn(i,p),c=vn(i,c),_=[];break;default:typeof p.onClick!="function"&&typeof c.onClick=="function"&&(i.onclick=Ol)}me(a,c);var A;a=null;for(ce in p)if(!c.hasOwnProperty(ce)&&p.hasOwnProperty(ce)&&p[ce]!=null)if(ce==="style"){var k=p[ce];for(A in k)k.hasOwnProperty(A)&&(a||(a={}),a[A]="")}else ce!=="dangerouslySetInnerHTML"&&ce!=="children"&&ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&ce!=="autoFocus"&&(o.hasOwnProperty(ce)?_||(_=[]):(_=_||[]).push(ce,null));for(ce in c){var G=c[ce];if(k=p!=null?p[ce]:void 0,c.hasOwnProperty(ce)&&G!==k&&(G!=null||k!=null))if(ce==="style")if(k){for(A in k)!k.hasOwnProperty(A)||G&&G.hasOwnProperty(A)||(a||(a={}),a[A]="");for(A in G)G.hasOwnProperty(A)&&k[A]!==G[A]&&(a||(a={}),a[A]=G[A])}else a||(_||(_=[]),_.push(ce,a)),a=G;else ce==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,k=k?k.__html:void 0,G!=null&&k!==G&&(_=_||[]).push(ce,G)):ce==="children"?typeof G!="string"&&typeof G!="number"||(_=_||[]).push(ce,""+G):ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&(o.hasOwnProperty(ce)?(G!=null&&ce==="onScroll"&&Gt("scroll",i),_||k===G||(_=[])):(_=_||[]).push(ce,G))}a&&(_=_||[]).push("style",a);var ce=_;(s.updateQueue=ce)&&(s.flags|=4)}},t0=function(i,s,a,c){a!==c&&(s.flags|=4)};function wa(i,s){if(!Kt)switch(i.tailMode){case"hidden":s=i.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?i.tail=null:a.sibling=null;break;case"collapsed":a=i.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?s||i.tail===null?i.tail=null:i.tail.sibling=null:c.sibling=null}}function Bn(i){var s=i.alternate!==null&&i.alternate.child===i.child,a=0,c=0;if(s)for(var p=i.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags&14680064,c|=p.flags&14680064,p.return=i,p=p.sibling;else for(p=i.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=i,p=p.sibling;return i.subtreeFlags|=c,i.childLanes=a,s}function JM(i,s,a){var c=s.pendingProps;switch(hf(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Bn(s),null;case 1:return $n(s.type)&&Bl(),Bn(s),null;case 3:return c=s.stateNode,so(),Wt(Kn),Wt(On),Af(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(i===null||i.child===null)&&(Wl(s)?s.flags|=4:i===null||i.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,Ri!==null&&(nd(Ri),Ri=null))),Xf(i,s),Bn(s),null;case 5:Tf(s);var p=hs(ya.current);if(a=s.type,i!==null&&s.stateNode!=null)e0(i,s,a,c,p),i.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!c){if(s.stateNode===null)throw Error(t(166));return Bn(s),null}if(i=hs(Wi.current),Wl(s)){c=s.stateNode,a=s.type;var _=s.memoizedProps;switch(c[Gi]=s,c[ma]=_,i=(s.mode&1)!==0,a){case"dialog":Gt("cancel",c),Gt("close",c);break;case"iframe":case"object":case"embed":Gt("load",c);break;case"video":case"audio":for(p=0;p<da.length;p++)Gt(da[p],c);break;case"source":Gt("error",c);break;case"img":case"image":case"link":Gt("error",c),Gt("load",c);break;case"details":Gt("toggle",c);break;case"input":nn(c,_),Gt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!_.multiple},Gt("invalid",c);break;case"textarea":jt(c,_),Gt("invalid",c)}me(a,_),p=null;for(var A in _)if(_.hasOwnProperty(A)){var k=_[A];A==="children"?typeof k=="string"?c.textContent!==k&&(_.suppressHydrationWarning!==!0&&Fl(c.textContent,k,i),p=["children",k]):typeof k=="number"&&c.textContent!==""+k&&(_.suppressHydrationWarning!==!0&&Fl(c.textContent,k,i),p=["children",""+k]):o.hasOwnProperty(A)&&k!=null&&A==="onScroll"&&Gt("scroll",c)}switch(a){case"input":et(c),It(c,_,!0);break;case"textarea":et(c),ln(c);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(c.onclick=Ol)}c=p,s.updateQueue=c,c!==null&&(s.flags|=4)}else{A=p.nodeType===9?p:p.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=Rt(a)),i==="http://www.w3.org/1999/xhtml"?a==="script"?(i=A.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof c.is=="string"?i=A.createElement(a,{is:c.is}):(i=A.createElement(a),a==="select"&&(A=i,c.multiple?A.multiple=!0:c.size&&(A.size=c.size))):i=A.createElementNS(i,a),i[Gi]=s,i[ma]=c,Qg(i,s,!1,!1),s.stateNode=i;e:{switch(A=Ae(a,c),a){case"dialog":Gt("cancel",i),Gt("close",i),p=c;break;case"iframe":case"object":case"embed":Gt("load",i),p=c;break;case"video":case"audio":for(p=0;p<da.length;p++)Gt(da[p],i);p=c;break;case"source":Gt("error",i),p=c;break;case"img":case"image":case"link":Gt("error",i),Gt("load",i),p=c;break;case"details":Gt("toggle",i),p=c;break;case"input":nn(i,c),p=ft(i,c),Gt("invalid",i);break;case"option":p=c;break;case"select":i._wrapperState={wasMultiple:!!c.multiple},p=$({},c,{value:void 0}),Gt("invalid",i);break;case"textarea":jt(i,c),p=vn(i,c),Gt("invalid",i);break;default:p=c}me(a,p),k=p;for(_ in k)if(k.hasOwnProperty(_)){var G=k[_];_==="style"?Q(i,G):_==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&kt(i,G)):_==="children"?typeof G=="string"?(a!=="textarea"||G!=="")&&Ze(i,G):typeof G=="number"&&Ze(i,""+G):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(o.hasOwnProperty(_)?G!=null&&_==="onScroll"&&Gt("scroll",i):G!=null&&N(i,_,G,A))}switch(a){case"input":et(i),It(i,c,!1);break;case"textarea":et(i),ln(i);break;case"option":c.value!=null&&i.setAttribute("value",""+ve(c.value));break;case"select":i.multiple=!!c.multiple,_=c.value,_!=null?rn(i,!!c.multiple,_,!1):c.defaultValue!=null&&rn(i,!!c.multiple,c.defaultValue,!0);break;default:typeof p.onClick=="function"&&(i.onclick=Ol)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return Bn(s),null;case 6:if(i&&s.stateNode!=null)t0(i,s,i.memoizedProps,c);else{if(typeof c!="string"&&s.stateNode===null)throw Error(t(166));if(a=hs(ya.current),hs(Wi.current),Wl(s)){if(c=s.stateNode,a=s.memoizedProps,c[Gi]=s,(_=c.nodeValue!==a)&&(i=si,i!==null))switch(i.tag){case 3:Fl(c.nodeValue,a,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&Fl(c.nodeValue,a,(i.mode&1)!==0)}_&&(s.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Gi]=s,s.stateNode=c}return Bn(s),null;case 13:if(Wt(Zt),c=s.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(Kt&&oi!==null&&(s.mode&1)!==0&&(s.flags&128)===0)rg(),to(),s.flags|=98560,_=!1;else if(_=Wl(s),c!==null&&c.dehydrated!==null){if(i===null){if(!_)throw Error(t(318));if(_=s.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[Gi]=s}else to(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;Bn(s),_=!1}else Ri!==null&&(nd(Ri),Ri=null),_=!0;if(!_)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=a,s):(c=c!==null,c!==(i!==null&&i.memoizedState!==null)&&c&&(s.child.flags|=8192,(s.mode&1)!==0&&(i===null||(Zt.current&1)!==0?Sn===0&&(Sn=3):sd())),s.updateQueue!==null&&(s.flags|=4),Bn(s),null);case 4:return so(),Xf(i,s),i===null&&ha(s.stateNode.containerInfo),Bn(s),null;case 10:return xf(s.type._context),Bn(s),null;case 17:return $n(s.type)&&Bl(),Bn(s),null;case 19:if(Wt(Zt),_=s.memoizedState,_===null)return Bn(s),null;if(c=(s.flags&128)!==0,A=_.rendering,A===null)if(c)wa(_,!1);else{if(Sn!==0||i!==null&&(i.flags&128)!==0)for(i=s.child;i!==null;){if(A=$l(i),A!==null){for(s.flags|=128,wa(_,!1),c=A.updateQueue,c!==null&&(s.updateQueue=c,s.flags|=4),s.subtreeFlags=0,c=a,a=s.child;a!==null;)_=a,i=c,_.flags&=14680066,A=_.alternate,A===null?(_.childLanes=0,_.lanes=i,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=A.childLanes,_.lanes=A.lanes,_.child=A.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=A.memoizedProps,_.memoizedState=A.memoizedState,_.updateQueue=A.updateQueue,_.type=A.type,i=A.dependencies,_.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),a=a.sibling;return Ht(Zt,Zt.current&1|2),s.child}i=i.sibling}_.tail!==null&&Yt()>uo&&(s.flags|=128,c=!0,wa(_,!1),s.lanes=4194304)}else{if(!c)if(i=$l(A),i!==null){if(s.flags|=128,c=!0,a=i.updateQueue,a!==null&&(s.updateQueue=a,s.flags|=4),wa(_,!0),_.tail===null&&_.tailMode==="hidden"&&!A.alternate&&!Kt)return Bn(s),null}else 2*Yt()-_.renderingStartTime>uo&&a!==1073741824&&(s.flags|=128,c=!0,wa(_,!1),s.lanes=4194304);_.isBackwards?(A.sibling=s.child,s.child=A):(a=_.last,a!==null?a.sibling=A:s.child=A,_.last=A)}return _.tail!==null?(s=_.tail,_.rendering=s,_.tail=s.sibling,_.renderingStartTime=Yt(),s.sibling=null,a=Zt.current,Ht(Zt,c?a&1|2:a&1),s):(Bn(s),null);case 22:case 23:return rd(),c=s.memoizedState!==null,i!==null&&i.memoizedState!==null!==c&&(s.flags|=8192),c&&(s.mode&1)!==0?(ai&1073741824)!==0&&(Bn(s),s.subtreeFlags&6&&(s.flags|=8192)):Bn(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function QM(i,s){switch(hf(s),s.tag){case 1:return $n(s.type)&&Bl(),i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 3:return so(),Wt(Kn),Wt(On),Af(),i=s.flags,(i&65536)!==0&&(i&128)===0?(s.flags=i&-65537|128,s):null;case 5:return Tf(s),null;case 13:if(Wt(Zt),i=s.memoizedState,i!==null&&i.dehydrated!==null){if(s.alternate===null)throw Error(t(340));to()}return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 19:return Wt(Zt),null;case 4:return so(),null;case 10:return xf(s.type._context),null;case 22:case 23:return rd(),null;case 24:return null;default:return null}}var su=!1,zn=!1,eE=typeof WeakSet=="function"?WeakSet:Set,We=null;function ao(i,s){var a=i.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){on(i,s,c)}else a.current=null}function jf(i,s,a){try{a()}catch(c){on(i,s,c)}}var n0=!1;function tE(i,s){if(rf=wl,i=Im(),Kc(i)){if("selectionStart"in i)var a={start:i.selectionStart,end:i.selectionEnd};else e:{a=(a=i.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var p=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{a.nodeType,_.nodeType}catch{a=null;break e}var A=0,k=-1,G=-1,ce=0,ye=0,we=i,xe=null;t:for(;;){for(var Ve;we!==a||p!==0&&we.nodeType!==3||(k=A+p),we!==_||c!==0&&we.nodeType!==3||(G=A+c),we.nodeType===3&&(A+=we.nodeValue.length),(Ve=we.firstChild)!==null;)xe=we,we=Ve;for(;;){if(we===i)break t;if(xe===a&&++ce===p&&(k=A),xe===_&&++ye===c&&(G=A),(Ve=we.nextSibling)!==null)break;we=xe,xe=we.parentNode}we=Ve}a=k===-1||G===-1?null:{start:k,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(sf={focusedElem:i,selectionRange:a},wl=!1,We=s;We!==null;)if(s=We,i=s.child,(s.subtreeFlags&1028)!==0&&i!==null)i.return=s,We=i;else for(;We!==null;){s=We;try{var qe=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var Ke=qe.memoizedProps,cn=qe.memoizedState,ne=s.stateNode,j=ne.getSnapshotBeforeUpdate(s.elementType===s.type?Ke:Ci(s.type,Ke),cn);ne.__reactInternalSnapshotBeforeUpdate=j}break;case 3:var le=s.stateNode.containerInfo;le.nodeType===1?le.textContent="":le.nodeType===9&&le.documentElement&&le.removeChild(le.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(be){on(s,s.return,be)}if(i=s.sibling,i!==null){i.return=s.return,We=i;break}We=s.return}return qe=n0,n0=!1,qe}function Aa(i,s,a){var c=s.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var p=c=c.next;do{if((p.tag&i)===i){var _=p.destroy;p.destroy=void 0,_!==void 0&&jf(s,a,_)}p=p.next}while(p!==c)}}function ou(i,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var a=s=s.next;do{if((a.tag&i)===i){var c=a.create;a.destroy=c()}a=a.next}while(a!==s)}}function Yf(i){var s=i.ref;if(s!==null){var a=i.stateNode;switch(i.tag){case 5:i=a;break;default:i=a}typeof s=="function"?s(i):s.current=i}}function i0(i){var s=i.alternate;s!==null&&(i.alternate=null,i0(s)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(s=i.stateNode,s!==null&&(delete s[Gi],delete s[ma],delete s[uf],delete s[OM],delete s[kM])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function r0(i){return i.tag===5||i.tag===3||i.tag===4}function s0(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||r0(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function qf(i,s,a){var c=i.tag;if(c===5||c===6)i=i.stateNode,s?a.nodeType===8?a.parentNode.insertBefore(i,s):a.insertBefore(i,s):(a.nodeType===8?(s=a.parentNode,s.insertBefore(i,a)):(s=a,s.appendChild(i)),a=a._reactRootContainer,a!=null||s.onclick!==null||(s.onclick=Ol));else if(c!==4&&(i=i.child,i!==null))for(qf(i,s,a),i=i.sibling;i!==null;)qf(i,s,a),i=i.sibling}function Kf(i,s,a){var c=i.tag;if(c===5||c===6)i=i.stateNode,s?a.insertBefore(i,s):a.appendChild(i);else if(c!==4&&(i=i.child,i!==null))for(Kf(i,s,a),i=i.sibling;i!==null;)Kf(i,s,a),i=i.sibling}var Ln=null,Pi=!1;function Fr(i,s,a){for(a=a.child;a!==null;)o0(i,s,a),a=a.sibling}function o0(i,s,a){if(ae&&typeof ae.onCommitFiberUnmount=="function")try{ae.onCommitFiberUnmount(H,a)}catch{}switch(a.tag){case 5:zn||ao(a,s);case 6:var c=Ln,p=Pi;Ln=null,Fr(i,s,a),Ln=c,Pi=p,Ln!==null&&(Pi?(i=Ln,a=a.stateNode,i.nodeType===8?i.parentNode.removeChild(a):i.removeChild(a)):Ln.removeChild(a.stateNode));break;case 18:Ln!==null&&(Pi?(i=Ln,a=a.stateNode,i.nodeType===8?lf(i.parentNode,a):i.nodeType===1&&lf(i,a),ra(i)):lf(Ln,a.stateNode));break;case 4:c=Ln,p=Pi,Ln=a.stateNode.containerInfo,Pi=!0,Fr(i,s,a),Ln=c,Pi=p;break;case 0:case 11:case 14:case 15:if(!zn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){p=c=c.next;do{var _=p,A=_.destroy;_=_.tag,A!==void 0&&((_&2)!==0||(_&4)!==0)&&jf(a,s,A),p=p.next}while(p!==c)}Fr(i,s,a);break;case 1:if(!zn&&(ao(a,s),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(k){on(a,s,k)}Fr(i,s,a);break;case 21:Fr(i,s,a);break;case 22:a.mode&1?(zn=(c=zn)||a.memoizedState!==null,Fr(i,s,a),zn=c):Fr(i,s,a);break;default:Fr(i,s,a)}}function a0(i){var s=i.updateQueue;if(s!==null){i.updateQueue=null;var a=i.stateNode;a===null&&(a=i.stateNode=new eE),s.forEach(function(c){var p=cE.bind(null,i,c);a.has(c)||(a.add(c),c.then(p,p))})}}function bi(i,s){var a=s.deletions;if(a!==null)for(var c=0;c<a.length;c++){var p=a[c];try{var _=i,A=s,k=A;e:for(;k!==null;){switch(k.tag){case 5:Ln=k.stateNode,Pi=!1;break e;case 3:Ln=k.stateNode.containerInfo,Pi=!0;break e;case 4:Ln=k.stateNode.containerInfo,Pi=!0;break e}k=k.return}if(Ln===null)throw Error(t(160));o0(_,A,p),Ln=null,Pi=!1;var G=p.alternate;G!==null&&(G.return=null),p.return=null}catch(ce){on(p,s,ce)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)l0(s,i),s=s.sibling}function l0(i,s){var a=i.alternate,c=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(bi(s,i),ji(i),c&4){try{Aa(3,i,i.return),ou(3,i)}catch(Ke){on(i,i.return,Ke)}try{Aa(5,i,i.return)}catch(Ke){on(i,i.return,Ke)}}break;case 1:bi(s,i),ji(i),c&512&&a!==null&&ao(a,a.return);break;case 5:if(bi(s,i),ji(i),c&512&&a!==null&&ao(a,a.return),i.flags&32){var p=i.stateNode;try{Ze(p,"")}catch(Ke){on(i,i.return,Ke)}}if(c&4&&(p=i.stateNode,p!=null)){var _=i.memoizedProps,A=a!==null?a.memoizedProps:_,k=i.type,G=i.updateQueue;if(i.updateQueue=null,G!==null)try{k==="input"&&_.type==="radio"&&_.name!=null&&Vt(p,_),Ae(k,A);var ce=Ae(k,_);for(A=0;A<G.length;A+=2){var ye=G[A],we=G[A+1];ye==="style"?Q(p,we):ye==="dangerouslySetInnerHTML"?kt(p,we):ye==="children"?Ze(p,we):N(p,ye,we,ce)}switch(k){case"input":pn(p,_);break;case"textarea":Y(p,_);break;case"select":var xe=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!_.multiple;var Ve=_.value;Ve!=null?rn(p,!!_.multiple,Ve,!1):xe!==!!_.multiple&&(_.defaultValue!=null?rn(p,!!_.multiple,_.defaultValue,!0):rn(p,!!_.multiple,_.multiple?[]:"",!1))}p[ma]=_}catch(Ke){on(i,i.return,Ke)}}break;case 6:if(bi(s,i),ji(i),c&4){if(i.stateNode===null)throw Error(t(162));p=i.stateNode,_=i.memoizedProps;try{p.nodeValue=_}catch(Ke){on(i,i.return,Ke)}}break;case 3:if(bi(s,i),ji(i),c&4&&a!==null&&a.memoizedState.isDehydrated)try{ra(s.containerInfo)}catch(Ke){on(i,i.return,Ke)}break;case 4:bi(s,i),ji(i);break;case 13:bi(s,i),ji(i),p=i.child,p.flags&8192&&(_=p.memoizedState!==null,p.stateNode.isHidden=_,!_||p.alternate!==null&&p.alternate.memoizedState!==null||(Jf=Yt())),c&4&&a0(i);break;case 22:if(ye=a!==null&&a.memoizedState!==null,i.mode&1?(zn=(ce=zn)||ye,bi(s,i),zn=ce):bi(s,i),ji(i),c&8192){if(ce=i.memoizedState!==null,(i.stateNode.isHidden=ce)&&!ye&&(i.mode&1)!==0)for(We=i,ye=i.child;ye!==null;){for(we=We=ye;We!==null;){switch(xe=We,Ve=xe.child,xe.tag){case 0:case 11:case 14:case 15:Aa(4,xe,xe.return);break;case 1:ao(xe,xe.return);var qe=xe.stateNode;if(typeof qe.componentWillUnmount=="function"){c=xe,a=xe.return;try{s=c,qe.props=s.memoizedProps,qe.state=s.memoizedState,qe.componentWillUnmount()}catch(Ke){on(c,a,Ke)}}break;case 5:ao(xe,xe.return);break;case 22:if(xe.memoizedState!==null){f0(we);continue}}Ve!==null?(Ve.return=xe,We=Ve):f0(we)}ye=ye.sibling}e:for(ye=null,we=i;;){if(we.tag===5){if(ye===null){ye=we;try{p=we.stateNode,ce?(_=p.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(k=we.stateNode,G=we.memoizedProps.style,A=G!=null&&G.hasOwnProperty("display")?G.display:null,k.style.display=R("display",A))}catch(Ke){on(i,i.return,Ke)}}}else if(we.tag===6){if(ye===null)try{we.stateNode.nodeValue=ce?"":we.memoizedProps}catch(Ke){on(i,i.return,Ke)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===i)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===i)break e;for(;we.sibling===null;){if(we.return===null||we.return===i)break e;ye===we&&(ye=null),we=we.return}ye===we&&(ye=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:bi(s,i),ji(i),c&4&&a0(i);break;case 21:break;default:bi(s,i),ji(i)}}function ji(i){var s=i.flags;if(s&2){try{e:{for(var a=i.return;a!==null;){if(r0(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var p=c.stateNode;c.flags&32&&(Ze(p,""),c.flags&=-33);var _=s0(i);Kf(i,_,p);break;case 3:case 4:var A=c.stateNode.containerInfo,k=s0(i);qf(i,k,A);break;default:throw Error(t(161))}}catch(G){on(i,i.return,G)}i.flags&=-3}s&4096&&(i.flags&=-4097)}function nE(i,s,a){We=i,u0(i)}function u0(i,s,a){for(var c=(i.mode&1)!==0;We!==null;){var p=We,_=p.child;if(p.tag===22&&c){var A=p.memoizedState!==null||su;if(!A){var k=p.alternate,G=k!==null&&k.memoizedState!==null||zn;k=su;var ce=zn;if(su=A,(zn=G)&&!ce)for(We=p;We!==null;)A=We,G=A.child,A.tag===22&&A.memoizedState!==null?d0(p):G!==null?(G.return=A,We=G):d0(p);for(;_!==null;)We=_,u0(_),_=_.sibling;We=p,su=k,zn=ce}c0(i)}else(p.subtreeFlags&8772)!==0&&_!==null?(_.return=p,We=_):c0(i)}}function c0(i){for(;We!==null;){var s=We;if((s.flags&8772)!==0){var a=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:zn||ou(5,s);break;case 1:var c=s.stateNode;if(s.flags&4&&!zn)if(a===null)c.componentDidMount();else{var p=s.elementType===s.type?a.memoizedProps:Ci(s.type,a.memoizedProps);c.componentDidUpdate(p,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var _=s.updateQueue;_!==null&&fg(s,_,c);break;case 3:var A=s.updateQueue;if(A!==null){if(a=null,s.child!==null)switch(s.child.tag){case 5:a=s.child.stateNode;break;case 1:a=s.child.stateNode}fg(s,A,a)}break;case 5:var k=s.stateNode;if(a===null&&s.flags&4){a=k;var G=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&a.focus();break;case"img":G.src&&(a.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var ce=s.alternate;if(ce!==null){var ye=ce.memoizedState;if(ye!==null){var we=ye.dehydrated;we!==null&&ra(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}zn||s.flags&512&&Yf(s)}catch(xe){on(s,s.return,xe)}}if(s===i){We=null;break}if(a=s.sibling,a!==null){a.return=s.return,We=a;break}We=s.return}}function f0(i){for(;We!==null;){var s=We;if(s===i){We=null;break}var a=s.sibling;if(a!==null){a.return=s.return,We=a;break}We=s.return}}function d0(i){for(;We!==null;){var s=We;try{switch(s.tag){case 0:case 11:case 15:var a=s.return;try{ou(4,s)}catch(G){on(s,a,G)}break;case 1:var c=s.stateNode;if(typeof c.componentDidMount=="function"){var p=s.return;try{c.componentDidMount()}catch(G){on(s,p,G)}}var _=s.return;try{Yf(s)}catch(G){on(s,_,G)}break;case 5:var A=s.return;try{Yf(s)}catch(G){on(s,A,G)}}}catch(G){on(s,s.return,G)}if(s===i){We=null;break}var k=s.sibling;if(k!==null){k.return=s.return,We=k;break}We=s.return}}var iE=Math.ceil,au=b.ReactCurrentDispatcher,$f=b.ReactCurrentOwner,_i=b.ReactCurrentBatchConfig,Ct=0,Rn=null,mn=null,Dn=0,ai=0,lo=Lr(0),Sn=0,Ra=null,ms=0,lu=0,Zf=0,Ca=null,Jn=null,Jf=0,uo=1/0,hr=null,uu=!1,Qf=null,Or=null,cu=!1,kr=null,fu=0,Pa=0,ed=null,du=-1,hu=0;function Xn(){return(Ct&6)!==0?Yt():du!==-1?du:du=Yt()}function Br(i){return(i.mode&1)===0?1:(Ct&2)!==0&&Dn!==0?Dn&-Dn:zM.transition!==null?(hu===0&&(hu=Ut()),hu):(i=$e,i!==0||(i=window.event,i=i===void 0?16:pm(i.type)),i)}function Li(i,s,a,c){if(50<Pa)throw Pa=0,ed=null,Error(t(185));sn(i,a,c),((Ct&2)===0||i!==Rn)&&(i===Rn&&((Ct&2)===0&&(lu|=a),Sn===4&&zr(i,Dn)),Qn(i,c),a===1&&Ct===0&&(s.mode&1)===0&&(uo=Yt()+500,Vl&&Nr()))}function Qn(i,s){var a=i.callbackNode;gt(i,s);var c=ht(i,i===Rn?Dn:0);if(c===0)a!==null&&Qo(a),i.callbackNode=null,i.callbackPriority=0;else if(s=c&-c,i.callbackPriority!==s){if(a!=null&&Qo(a),s===1)i.tag===0?BM(p0.bind(null,i)):Qm(p0.bind(null,i)),UM(function(){(Ct&6)===0&&Nr()}),a=null;else{switch(Vi(c)){case 1:a=ea;break;case 4:a=Ml;break;case 16:a=Hs;break;case 536870912:a=P;break;default:a=Hs}a=M0(a,h0.bind(null,i))}i.callbackPriority=s,i.callbackNode=a}}function h0(i,s){if(du=-1,hu=0,(Ct&6)!==0)throw Error(t(327));var a=i.callbackNode;if(co()&&i.callbackNode!==a)return null;var c=ht(i,i===Rn?Dn:0);if(c===0)return null;if((c&30)!==0||(c&i.expiredLanes)!==0||s)s=pu(i,c);else{s=c;var p=Ct;Ct|=2;var _=g0();(Rn!==i||Dn!==s)&&(hr=null,uo=Yt()+500,vs(i,s));do try{oE();break}catch(k){m0(i,k)}while(!0);_f(),au.current=_,Ct=p,mn!==null?s=0:(Rn=null,Dn=0,s=Sn)}if(s!==0){if(s===2&&(p=qt(i),p!==0&&(c=p,s=td(i,p))),s===1)throw a=Ra,vs(i,0),zr(i,c),Qn(i,Yt()),a;if(s===6)zr(i,c);else{if(p=i.current.alternate,(c&30)===0&&!rE(p)&&(s=pu(i,c),s===2&&(_=qt(i),_!==0&&(c=_,s=td(i,_))),s===1))throw a=Ra,vs(i,0),zr(i,c),Qn(i,Yt()),a;switch(i.finishedWork=p,i.finishedLanes=c,s){case 0:case 1:throw Error(t(345));case 2:_s(i,Jn,hr);break;case 3:if(zr(i,c),(c&130023424)===c&&(s=Jf+500-Yt(),10<s)){if(ht(i,0)!==0)break;if(p=i.suspendedLanes,(p&c)!==c){Xn(),i.pingedLanes|=i.suspendedLanes&p;break}i.timeoutHandle=af(_s.bind(null,i,Jn,hr),s);break}_s(i,Jn,hr);break;case 4:if(zr(i,c),(c&4194240)===c)break;for(s=i.eventTimes,p=-1;0<c;){var A=31-J(c);_=1<<A,A=s[A],A>p&&(p=A),c&=~_}if(c=p,c=Yt()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*iE(c/1960))-c,10<c){i.timeoutHandle=af(_s.bind(null,i,Jn,hr),c);break}_s(i,Jn,hr);break;case 5:_s(i,Jn,hr);break;default:throw Error(t(329))}}}return Qn(i,Yt()),i.callbackNode===a?h0.bind(null,i):null}function td(i,s){var a=Ca;return i.current.memoizedState.isDehydrated&&(vs(i,s).flags|=256),i=pu(i,s),i!==2&&(s=Jn,Jn=a,s!==null&&nd(s)),i}function nd(i){Jn===null?Jn=i:Jn.push.apply(Jn,i)}function rE(i){for(var s=i;;){if(s.flags&16384){var a=s.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var p=a[c],_=p.getSnapshot;p=p.value;try{if(!Ai(_(),p))return!1}catch{return!1}}}if(a=s.child,s.subtreeFlags&16384&&a!==null)a.return=s,s=a;else{if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function zr(i,s){for(s&=~Zf,s&=~lu,i.suspendedLanes|=s,i.pingedLanes&=~s,i=i.expirationTimes;0<s;){var a=31-J(s),c=1<<a;i[a]=-1,s&=~c}}function p0(i){if((Ct&6)!==0)throw Error(t(327));co();var s=ht(i,0);if((s&1)===0)return Qn(i,Yt()),null;var a=pu(i,s);if(i.tag!==0&&a===2){var c=qt(i);c!==0&&(s=c,a=td(i,c))}if(a===1)throw a=Ra,vs(i,0),zr(i,s),Qn(i,Yt()),a;if(a===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=s,_s(i,Jn,hr),Qn(i,Yt()),null}function id(i,s){var a=Ct;Ct|=1;try{return i(s)}finally{Ct=a,Ct===0&&(uo=Yt()+500,Vl&&Nr())}}function gs(i){kr!==null&&kr.tag===0&&(Ct&6)===0&&co();var s=Ct;Ct|=1;var a=_i.transition,c=$e;try{if(_i.transition=null,$e=1,i)return i()}finally{$e=c,_i.transition=a,Ct=s,(Ct&6)===0&&Nr()}}function rd(){ai=lo.current,Wt(lo)}function vs(i,s){i.finishedWork=null,i.finishedLanes=0;var a=i.timeoutHandle;if(a!==-1&&(i.timeoutHandle=-1,IM(a)),mn!==null)for(a=mn.return;a!==null;){var c=a;switch(hf(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Bl();break;case 3:so(),Wt(Kn),Wt(On),Af();break;case 5:Tf(c);break;case 4:so();break;case 13:Wt(Zt);break;case 19:Wt(Zt);break;case 10:xf(c.type._context);break;case 22:case 23:rd()}a=a.return}if(Rn=i,mn=i=Vr(i.current,null),Dn=ai=s,Sn=0,Ra=null,Zf=lu=ms=0,Jn=Ca=null,ds!==null){for(s=0;s<ds.length;s++)if(a=ds[s],c=a.interleaved,c!==null){a.interleaved=null;var p=c.next,_=a.pending;if(_!==null){var A=_.next;_.next=p,c.next=A}a.pending=c}ds=null}return i}function m0(i,s){do{var a=mn;try{if(_f(),Zl.current=tu,Jl){for(var c=Jt.memoizedState;c!==null;){var p=c.queue;p!==null&&(p.pending=null),c=c.next}Jl=!1}if(ps=0,An=yn=Jt=null,Sa=!1,Ma=0,$f.current=null,a===null||a.return===null){Sn=1,Ra=s,mn=null;break}e:{var _=i,A=a.return,k=a,G=s;if(s=Dn,k.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var ce=G,ye=k,we=ye.tag;if((ye.mode&1)===0&&(we===0||we===11||we===15)){var xe=ye.alternate;xe?(ye.updateQueue=xe.updateQueue,ye.memoizedState=xe.memoizedState,ye.lanes=xe.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var Ve=zg(A);if(Ve!==null){Ve.flags&=-257,Vg(Ve,A,k,_,s),Ve.mode&1&&Bg(_,ce,s),s=Ve,G=ce;var qe=s.updateQueue;if(qe===null){var Ke=new Set;Ke.add(G),s.updateQueue=Ke}else qe.add(G);break e}else{if((s&1)===0){Bg(_,ce,s),sd();break e}G=Error(t(426))}}else if(Kt&&k.mode&1){var cn=zg(A);if(cn!==null){(cn.flags&65536)===0&&(cn.flags|=256),Vg(cn,A,k,_,s),gf(oo(G,k));break e}}_=G=oo(G,k),Sn!==4&&(Sn=2),Ca===null?Ca=[_]:Ca.push(_),_=A;do{switch(_.tag){case 3:_.flags|=65536,s&=-s,_.lanes|=s;var ne=Og(_,G,s);cg(_,ne);break e;case 1:k=G;var j=_.type,le=_.stateNode;if((_.flags&128)===0&&(typeof j.getDerivedStateFromError=="function"||le!==null&&typeof le.componentDidCatch=="function"&&(Or===null||!Or.has(le)))){_.flags|=65536,s&=-s,_.lanes|=s;var be=kg(_,k,s);cg(_,be);break e}}_=_.return}while(_!==null)}_0(a)}catch(Je){s=Je,mn===a&&a!==null&&(mn=a=a.return);continue}break}while(!0)}function g0(){var i=au.current;return au.current=tu,i===null?tu:i}function sd(){(Sn===0||Sn===3||Sn===2)&&(Sn=4),Rn===null||(ms&268435455)===0&&(lu&268435455)===0||zr(Rn,Dn)}function pu(i,s){var a=Ct;Ct|=2;var c=g0();(Rn!==i||Dn!==s)&&(hr=null,vs(i,s));do try{sE();break}catch(p){m0(i,p)}while(!0);if(_f(),Ct=a,au.current=c,mn!==null)throw Error(t(261));return Rn=null,Dn=0,Sn}function sE(){for(;mn!==null;)v0(mn)}function oE(){for(;mn!==null&&!as();)v0(mn)}function v0(i){var s=S0(i.alternate,i,ai);i.memoizedProps=i.pendingProps,s===null?_0(i):mn=s,$f.current=null}function _0(i){var s=i;do{var a=s.alternate;if(i=s.return,(s.flags&32768)===0){if(a=JM(a,s,ai),a!==null){mn=a;return}}else{if(a=QM(a,s),a!==null){a.flags&=32767,mn=a;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{Sn=6,mn=null;return}}if(s=s.sibling,s!==null){mn=s;return}mn=s=i}while(s!==null);Sn===0&&(Sn=5)}function _s(i,s,a){var c=$e,p=_i.transition;try{_i.transition=null,$e=1,aE(i,s,a,c)}finally{_i.transition=p,$e=c}return null}function aE(i,s,a,c){do co();while(kr!==null);if((Ct&6)!==0)throw Error(t(327));a=i.finishedWork;var p=i.finishedLanes;if(a===null)return null;if(i.finishedWork=null,i.finishedLanes=0,a===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var _=a.lanes|a.childLanes;if(Ye(i,_),i===Rn&&(mn=Rn=null,Dn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||cu||(cu=!0,M0(Hs,function(){return co(),null})),_=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||_){_=_i.transition,_i.transition=null;var A=$e;$e=1;var k=Ct;Ct|=4,$f.current=null,tE(i,a),l0(a,i),RM(sf),wl=!!rf,sf=rf=null,i.current=a,nE(a),Oc(),Ct=k,$e=A,_i.transition=_}else i.current=a;if(cu&&(cu=!1,kr=i,fu=p),_=i.pendingLanes,_===0&&(Or=null),ee(a.stateNode),Qn(i,Yt()),s!==null)for(c=i.onRecoverableError,a=0;a<s.length;a++)p=s[a],c(p.value,{componentStack:p.stack,digest:p.digest});if(uu)throw uu=!1,i=Qf,Qf=null,i;return(fu&1)!==0&&i.tag!==0&&co(),_=i.pendingLanes,(_&1)!==0?i===ed?Pa++:(Pa=0,ed=i):Pa=0,Nr(),null}function co(){if(kr!==null){var i=Vi(fu),s=_i.transition,a=$e;try{if(_i.transition=null,$e=16>i?16:i,kr===null)var c=!1;else{if(i=kr,kr=null,fu=0,(Ct&6)!==0)throw Error(t(331));var p=Ct;for(Ct|=4,We=i.current;We!==null;){var _=We,A=_.child;if((We.flags&16)!==0){var k=_.deletions;if(k!==null){for(var G=0;G<k.length;G++){var ce=k[G];for(We=ce;We!==null;){var ye=We;switch(ye.tag){case 0:case 11:case 15:Aa(8,ye,_)}var we=ye.child;if(we!==null)we.return=ye,We=we;else for(;We!==null;){ye=We;var xe=ye.sibling,Ve=ye.return;if(i0(ye),ye===ce){We=null;break}if(xe!==null){xe.return=Ve,We=xe;break}We=Ve}}}var qe=_.alternate;if(qe!==null){var Ke=qe.child;if(Ke!==null){qe.child=null;do{var cn=Ke.sibling;Ke.sibling=null,Ke=cn}while(Ke!==null)}}We=_}}if((_.subtreeFlags&2064)!==0&&A!==null)A.return=_,We=A;else e:for(;We!==null;){if(_=We,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:Aa(9,_,_.return)}var ne=_.sibling;if(ne!==null){ne.return=_.return,We=ne;break e}We=_.return}}var j=i.current;for(We=j;We!==null;){A=We;var le=A.child;if((A.subtreeFlags&2064)!==0&&le!==null)le.return=A,We=le;else e:for(A=j;We!==null;){if(k=We,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:ou(9,k)}}catch(Je){on(k,k.return,Je)}if(k===A){We=null;break e}var be=k.sibling;if(be!==null){be.return=k.return,We=be;break e}We=k.return}}if(Ct=p,Nr(),ae&&typeof ae.onPostCommitFiberRoot=="function")try{ae.onPostCommitFiberRoot(H,i)}catch{}c=!0}return c}finally{$e=a,_i.transition=s}}return!1}function x0(i,s,a){s=oo(a,s),s=Og(i,s,1),i=Ur(i,s,1),s=Xn(),i!==null&&(sn(i,1,s),Qn(i,s))}function on(i,s,a){if(i.tag===3)x0(i,i,a);else for(;s!==null;){if(s.tag===3){x0(s,i,a);break}else if(s.tag===1){var c=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Or===null||!Or.has(c))){i=oo(a,i),i=kg(s,i,1),s=Ur(s,i,1),i=Xn(),s!==null&&(sn(s,1,i),Qn(s,i));break}}s=s.return}}function lE(i,s,a){var c=i.pingCache;c!==null&&c.delete(s),s=Xn(),i.pingedLanes|=i.suspendedLanes&a,Rn===i&&(Dn&a)===a&&(Sn===4||Sn===3&&(Dn&130023424)===Dn&&500>Yt()-Jf?vs(i,0):Zf|=a),Qn(i,s)}function y0(i,s){s===0&&((i.mode&1)===0?s=1:(s=Xe,Xe<<=1,(Xe&130023424)===0&&(Xe=4194304)));var a=Xn();i=cr(i,s),i!==null&&(sn(i,s,a),Qn(i,a))}function uE(i){var s=i.memoizedState,a=0;s!==null&&(a=s.retryLane),y0(i,a)}function cE(i,s){var a=0;switch(i.tag){case 13:var c=i.stateNode,p=i.memoizedState;p!==null&&(a=p.retryLane);break;case 19:c=i.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(s),y0(i,a)}var S0;S0=function(i,s,a){if(i!==null)if(i.memoizedProps!==s.pendingProps||Kn.current)Zn=!0;else{if((i.lanes&a)===0&&(s.flags&128)===0)return Zn=!1,ZM(i,s,a);Zn=(i.flags&131072)!==0}else Zn=!1,Kt&&(s.flags&1048576)!==0&&eg(s,Gl,s.index);switch(s.lanes=0,s.tag){case 2:var c=s.type;ru(i,s),i=s.pendingProps;var p=Js(s,On.current);ro(s,a),p=Pf(null,s,c,i,p,a);var _=bf();return s.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,$n(c)?(_=!0,zl(s)):_=!1,s.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Mf(s),p.updater=nu,s.stateNode=p,p._reactInternals=s,Ff(s,c,i,a),s=zf(null,s,c,!0,_,a)):(s.tag=0,Kt&&_&&df(s),Wn(null,s,p,a),s=s.child),s;case 16:c=s.elementType;e:{switch(ru(i,s),i=s.pendingProps,p=c._init,c=p(c._payload),s.type=c,p=s.tag=dE(c),i=Ci(c,i),p){case 0:s=Bf(null,s,c,i,a);break e;case 1:s=Yg(null,s,c,i,a);break e;case 11:s=Hg(null,s,c,i,a);break e;case 14:s=Gg(null,s,c,Ci(c.type,i),a);break e}throw Error(t(306,c,""))}return s;case 0:return c=s.type,p=s.pendingProps,p=s.elementType===c?p:Ci(c,p),Bf(i,s,c,p,a);case 1:return c=s.type,p=s.pendingProps,p=s.elementType===c?p:Ci(c,p),Yg(i,s,c,p,a);case 3:e:{if(qg(s),i===null)throw Error(t(387));c=s.pendingProps,_=s.memoizedState,p=_.element,ug(i,s),Kl(s,c,null,a);var A=s.memoizedState;if(c=A.element,_.isDehydrated)if(_={element:c,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},s.updateQueue.baseState=_,s.memoizedState=_,s.flags&256){p=oo(Error(t(423)),s),s=Kg(i,s,c,a,p);break e}else if(c!==p){p=oo(Error(t(424)),s),s=Kg(i,s,c,a,p);break e}else for(oi=br(s.stateNode.containerInfo.firstChild),si=s,Kt=!0,Ri=null,a=ag(s,null,c,a),s.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(to(),c===p){s=dr(i,s,a);break e}Wn(i,s,c,a)}s=s.child}return s;case 5:return dg(s),i===null&&mf(s),c=s.type,p=s.pendingProps,_=i!==null?i.memoizedProps:null,A=p.children,of(c,p)?A=null:_!==null&&of(c,_)&&(s.flags|=32),jg(i,s),Wn(i,s,A,a),s.child;case 6:return i===null&&mf(s),null;case 13:return $g(i,s,a);case 4:return Ef(s,s.stateNode.containerInfo),c=s.pendingProps,i===null?s.child=no(s,null,c,a):Wn(i,s,c,a),s.child;case 11:return c=s.type,p=s.pendingProps,p=s.elementType===c?p:Ci(c,p),Hg(i,s,c,p,a);case 7:return Wn(i,s,s.pendingProps,a),s.child;case 8:return Wn(i,s,s.pendingProps.children,a),s.child;case 12:return Wn(i,s,s.pendingProps.children,a),s.child;case 10:e:{if(c=s.type._context,p=s.pendingProps,_=s.memoizedProps,A=p.value,Ht(jl,c._currentValue),c._currentValue=A,_!==null)if(Ai(_.value,A)){if(_.children===p.children&&!Kn.current){s=dr(i,s,a);break e}}else for(_=s.child,_!==null&&(_.return=s);_!==null;){var k=_.dependencies;if(k!==null){A=_.child;for(var G=k.firstContext;G!==null;){if(G.context===c){if(_.tag===1){G=fr(-1,a&-a),G.tag=2;var ce=_.updateQueue;if(ce!==null){ce=ce.shared;var ye=ce.pending;ye===null?G.next=G:(G.next=ye.next,ye.next=G),ce.pending=G}}_.lanes|=a,G=_.alternate,G!==null&&(G.lanes|=a),yf(_.return,a,s),k.lanes|=a;break}G=G.next}}else if(_.tag===10)A=_.type===s.type?null:_.child;else if(_.tag===18){if(A=_.return,A===null)throw Error(t(341));A.lanes|=a,k=A.alternate,k!==null&&(k.lanes|=a),yf(A,a,s),A=_.sibling}else A=_.child;if(A!==null)A.return=_;else for(A=_;A!==null;){if(A===s){A=null;break}if(_=A.sibling,_!==null){_.return=A.return,A=_;break}A=A.return}_=A}Wn(i,s,p.children,a),s=s.child}return s;case 9:return p=s.type,c=s.pendingProps.children,ro(s,a),p=gi(p),c=c(p),s.flags|=1,Wn(i,s,c,a),s.child;case 14:return c=s.type,p=Ci(c,s.pendingProps),p=Ci(c.type,p),Gg(i,s,c,p,a);case 15:return Wg(i,s,s.type,s.pendingProps,a);case 17:return c=s.type,p=s.pendingProps,p=s.elementType===c?p:Ci(c,p),ru(i,s),s.tag=1,$n(c)?(i=!0,zl(s)):i=!1,ro(s,a),Ug(s,c,p),Ff(s,c,p,a),zf(null,s,c,!0,i,a);case 19:return Jg(i,s,a);case 22:return Xg(i,s,a)}throw Error(t(156,s.tag))};function M0(i,s){return Jo(i,s)}function fE(i,s,a,c){this.tag=i,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xi(i,s,a,c){return new fE(i,s,a,c)}function od(i){return i=i.prototype,!(!i||!i.isReactComponent)}function dE(i){if(typeof i=="function")return od(i)?1:0;if(i!=null){if(i=i.$$typeof,i===K)return 11;if(i===se)return 14}return 2}function Vr(i,s){var a=i.alternate;return a===null?(a=xi(i.tag,s,i.key,i.mode),a.elementType=i.elementType,a.type=i.type,a.stateNode=i.stateNode,a.alternate=i,i.alternate=a):(a.pendingProps=s,a.type=i.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=i.flags&14680064,a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,s=i.dependencies,a.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},a.sibling=i.sibling,a.index=i.index,a.ref=i.ref,a}function mu(i,s,a,c,p,_){var A=2;if(c=i,typeof i=="function")od(i)&&(A=1);else if(typeof i=="string")A=5;else e:switch(i){case M:return xs(a.children,p,_,s);case C:A=8,p|=8;break;case V:return i=xi(12,a,s,p|2),i.elementType=V,i.lanes=_,i;case re:return i=xi(13,a,s,p),i.elementType=re,i.lanes=_,i;case z:return i=xi(19,a,s,p),i.elementType=z,i.lanes=_,i;case X:return gu(a,p,_,s);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case F:A=10;break e;case W:A=9;break e;case K:A=11;break e;case se:A=14;break e;case fe:A=16,c=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return s=xi(A,a,s,p),s.elementType=i,s.type=c,s.lanes=_,s}function xs(i,s,a,c){return i=xi(7,i,c,s),i.lanes=a,i}function gu(i,s,a,c){return i=xi(22,i,c,s),i.elementType=X,i.lanes=a,i.stateNode={isHidden:!1},i}function ad(i,s,a){return i=xi(6,i,null,s),i.lanes=a,i}function ld(i,s,a){return s=xi(4,i.children!==null?i.children:[],i.key,s),s.lanes=a,s.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},s}function hE(i,s,a,c,p){this.tag=s,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Lt(0),this.expirationTimes=Lt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lt(0),this.identifierPrefix=c,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function ud(i,s,a,c,p,_,A,k,G){return i=new hE(i,s,a,k,G),s===1?(s=1,_===!0&&(s|=8)):s=0,_=xi(3,null,null,s),i.current=_,_.stateNode=i,_.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Mf(_),i}function pE(i,s,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:D,key:c==null?null:""+c,children:i,containerInfo:s,implementation:a}}function E0(i){if(!i)return Dr;i=i._reactInternals;e:{if(Bi(i)!==i||i.tag!==1)throw Error(t(170));var s=i;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if($n(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(i.tag===1){var a=i.type;if($n(a))return Zm(i,a,s)}return s}function T0(i,s,a,c,p,_,A,k,G){return i=ud(a,c,!0,i,p,_,A,k,G),i.context=E0(null),a=i.current,c=Xn(),p=Br(a),_=fr(c,p),_.callback=s??null,Ur(a,_,p),i.current.lanes=p,sn(i,p,c),Qn(i,c),i}function vu(i,s,a,c){var p=s.current,_=Xn(),A=Br(p);return a=E0(a),s.context===null?s.context=a:s.pendingContext=a,s=fr(_,A),s.payload={element:i},c=c===void 0?null:c,c!==null&&(s.callback=c),i=Ur(p,s,A),i!==null&&(Li(i,p,A,_),ql(i,p,A)),A}function _u(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function w0(i,s){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var a=i.retryLane;i.retryLane=a!==0&&a<s?a:s}}function cd(i,s){w0(i,s),(i=i.alternate)&&w0(i,s)}function mE(){return null}var A0=typeof reportError=="function"?reportError:function(i){console.error(i)};function fd(i){this._internalRoot=i}xu.prototype.render=fd.prototype.render=function(i){var s=this._internalRoot;if(s===null)throw Error(t(409));vu(i,s,null,null)},xu.prototype.unmount=fd.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var s=i.containerInfo;gs(function(){vu(null,i,null,null)}),s[or]=null}};function xu(i){this._internalRoot=i}xu.prototype.unstable_scheduleHydration=function(i){if(i){var s=Hi();i={blockedOn:null,target:i,priority:s};for(var a=0;a<Rr.length&&s!==0&&s<Rr[a].priority;a++);Rr.splice(a,0,i),a===0&&dm(i)}};function dd(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function yu(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function R0(){}function gE(i,s,a,c,p){if(p){if(typeof c=="function"){var _=c;c=function(){var ce=_u(A);_.call(ce)}}var A=T0(s,c,i,0,null,!1,!1,"",R0);return i._reactRootContainer=A,i[or]=A.current,ha(i.nodeType===8?i.parentNode:i),gs(),A}for(;p=i.lastChild;)i.removeChild(p);if(typeof c=="function"){var k=c;c=function(){var ce=_u(G);k.call(ce)}}var G=ud(i,0,!1,null,null,!1,!1,"",R0);return i._reactRootContainer=G,i[or]=G.current,ha(i.nodeType===8?i.parentNode:i),gs(function(){vu(s,G,a,c)}),G}function Su(i,s,a,c,p){var _=a._reactRootContainer;if(_){var A=_;if(typeof p=="function"){var k=p;p=function(){var G=_u(A);k.call(G)}}vu(s,A,i,p)}else A=gE(a,s,i,p,c);return _u(A)}xn=function(i){switch(i.tag){case 3:var s=i.stateNode;if(s.current.memoizedState.isDehydrated){var a=rt(s.pendingLanes);a!==0&&(_n(s,a|1),Qn(s,Yt()),(Ct&6)===0&&(uo=Yt()+500,Nr()))}break;case 13:gs(function(){var c=cr(i,1);if(c!==null){var p=Xn();Li(c,i,1,p)}}),cd(i,1)}},wr=function(i){if(i.tag===13){var s=cr(i,134217728);if(s!==null){var a=Xn();Li(s,i,134217728,a)}cd(i,134217728)}},wi=function(i){if(i.tag===13){var s=Br(i),a=cr(i,s);if(a!==null){var c=Xn();Li(a,i,s,c)}cd(i,s)}},Hi=function(){return $e},Mt=function(i,s){var a=$e;try{return $e=i,s()}finally{$e=a}},ue=function(i,s,a){switch(s){case"input":if(pn(i,a),s=a.name,a.type==="radio"&&s!=null){for(a=i;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<a.length;s++){var c=a[s];if(c!==i&&c.form===i.form){var p=kl(c);if(!p)throw Error(t(90));St(c),pn(c,p)}}}break;case"textarea":Y(i,a);break;case"select":s=a.value,s!=null&&rn(i,!!a.multiple,s,!1)}},Te=id,Re=gs;var vE={usingClientEntryPoint:!1,Events:[ga,$s,kl,de,Ce,id]},ba={findFiberByHostInstance:ls,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},_E={bundleType:ba.bundleType,version:ba.version,rendererPackageName:ba.rendererPackageName,rendererConfig:ba.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:b.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=Zo(i),i===null?null:i.stateNode},findFiberByHostInstance:ba.findFiberByHostInstance||mE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Mu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Mu.isDisabled&&Mu.supportsFiber)try{H=Mu.inject(_E),ae=Mu}catch{}}return ei.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vE,ei.createPortal=function(i,s){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!dd(s))throw Error(t(200));return pE(i,s,null,a)},ei.createRoot=function(i,s){if(!dd(i))throw Error(t(299));var a=!1,c="",p=A0;return s!=null&&(s.unstable_strictMode===!0&&(a=!0),s.identifierPrefix!==void 0&&(c=s.identifierPrefix),s.onRecoverableError!==void 0&&(p=s.onRecoverableError)),s=ud(i,1,!1,null,null,a,!1,c,p),i[or]=s.current,ha(i.nodeType===8?i.parentNode:i),new fd(s)},ei.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var s=i._reactInternals;if(s===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=Zo(s),i=i===null?null:i.stateNode,i},ei.flushSync=function(i){return gs(i)},ei.hydrate=function(i,s,a){if(!yu(s))throw Error(t(200));return Su(null,i,s,!0,a)},ei.hydrateRoot=function(i,s,a){if(!dd(i))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,p=!1,_="",A=A0;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(_=a.identifierPrefix),a.onRecoverableError!==void 0&&(A=a.onRecoverableError)),s=T0(s,null,i,1,a??null,p,!1,_,A),i[or]=s.current,ha(i),c)for(i=0;i<c.length;i++)a=c[i],p=a._getVersion,p=p(a._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[a,p]:s.mutableSourceEagerHydrationData.push(a,p);return new xu(s)},ei.render=function(i,s,a){if(!yu(s))throw Error(t(200));return Su(null,i,s,!1,a)},ei.unmountComponentAtNode=function(i){if(!yu(i))throw Error(t(40));return i._reactRootContainer?(gs(function(){Su(null,null,i,!1,function(){i._reactRootContainer=null,i[or]=null})}),!0):!1},ei.unstable_batchedUpdates=id,ei.unstable_renderSubtreeIntoContainer=function(i,s,a,c){if(!yu(a))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return Su(i,s,a,!1,c)},ei.version="18.3.1-next-f1338f8080-20240426",ei}var U0;function RE(){if(U0)return md.exports;U0=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}return n(),md.exports=AE(),md.exports}var F0;function CE(){if(F0)return Eu;F0=1;var n=RE();return Eu.createRoot=n.createRoot,Eu.hydrateRoot=n.hydrateRoot,Eu}var PE=CE();const bE=lx(PE),hp=De.createContext({});function Go(n){const e=De.useRef(null);return e.current===null&&(e.current=n()),e.current}const Tc=De.createContext(null),Ns=De.createContext({transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"});class LE extends De.Component{getSnapshotBeforeUpdate(e){const t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){const r=this.props.sizeRef.current;r.height=t.offsetHeight||0,r.width=t.offsetWidth||0,r.top=t.offsetTop,r.left=t.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function DE({children:n,isPresent:e}){const t=De.useId(),r=De.useRef(null),o=De.useRef({width:0,height:0,top:0,left:0}),{nonce:l}=De.useContext(Ns);return De.useInsertionEffect(()=>{const{width:u,height:f,top:h,left:d}=o.current;if(e||!r.current||!u||!f)return;r.current.dataset.motionPopId=t;const m=document.createElement("style");return l&&(m.nonce=l),document.head.appendChild(m),m.sheet&&m.sheet.insertRule(`
          [data-motion-pop-id="${t}"] {
            position: absolute !important;
            width: ${u}px !important;
            height: ${f}px !important;
            top: ${h}px !important;
            left: ${d}px !important;
          }
        `),()=>{document.head.removeChild(m)}},[e]),B.jsx(LE,{isPresent:e,childRef:r,sizeRef:o,children:De.cloneElement(n,{ref:r})})}const NE=({children:n,initial:e,isPresent:t,onExitComplete:r,custom:o,presenceAffectsLayout:l,mode:u})=>{const f=Go(IE),h=De.useId(),d=De.useCallback(g=>{f.set(g,!0);for(const v of f.values())if(!v)return;r&&r()},[f,r]),m=De.useMemo(()=>({id:h,initial:e,isPresent:t,custom:o,onExitComplete:d,register:g=>(f.set(g,!1),()=>f.delete(g))}),l?[Math.random(),d]:[t,d]);return De.useMemo(()=>{f.forEach((g,v)=>f.set(v,!1))},[t]),De.useEffect(()=>{!t&&!f.size&&r&&r()},[t]),u==="popLayout"&&(n=B.jsx(DE,{isPresent:t,children:n})),B.jsx(Tc.Provider,{value:m,children:n})};function IE(){return new Map}function ux(n=!0){const e=De.useContext(Tc);if(e===null)return[!0,null];const{isPresent:t,onExitComplete:r,register:o}=e,l=De.useId();De.useEffect(()=>{n&&o(l)},[n]);const u=De.useCallback(()=>n&&r&&r(l),[l,r,n]);return!t&&r?[!1,u]:[!0]}const Tu=n=>n.key||"";function O0(n){const e=[];return De.Children.forEach(n,t=>{De.isValidElement(t)&&e.push(t)}),e}const pp=typeof window<"u",wc=pp?De.useLayoutEffect:De.useEffect,k0=({children:n,custom:e,initial:t=!0,onExitComplete:r,presenceAffectsLayout:o=!0,mode:l="sync",propagate:u=!1})=>{const[f,h]=ux(u),d=De.useMemo(()=>O0(n),[n]),m=u&&!f?[]:d.map(Tu),g=De.useRef(!0),v=De.useRef(d),x=Go(()=>new Map),[E,T]=De.useState(d),[S,y]=De.useState(d);wc(()=>{g.current=!1,v.current=d;for(let b=0;b<S.length;b++){const L=Tu(S[b]);m.includes(L)?x.delete(L):x.get(L)!==!0&&x.set(L,!1)}},[S,m.length,m.join("-")]);const w=[];if(d!==E){let b=[...d];for(let L=0;L<S.length;L++){const D=S[L],M=Tu(D);m.includes(M)||(b.splice(L,0,D),w.push(D))}l==="wait"&&w.length&&(b=w),y(O0(b)),T(d);return}const{forceRender:N}=De.useContext(hp);return B.jsx(B.Fragment,{children:S.map(b=>{const L=Tu(b),D=u&&!f?!1:d===S||m.includes(L),M=()=>{if(x.has(L))x.set(L,!0);else return;let C=!0;x.forEach(V=>{V||(C=!1)}),C&&(N==null||N(),y(v.current),u&&(h==null||h()),r&&r())};return B.jsx(NE,{isPresent:D,initial:!g.current||t?void 0:!1,custom:D?void 0:e,presenceAffectsLayout:o,mode:l,onExitComplete:D?void 0:M,children:b},L)})})},Yn=n=>n;let UE=Yn,cx=Yn;function mp(n){let e;return()=>(e===void 0&&(e=n()),e)}const Is=(n,e,t)=>{const r=e-n;return r===0?1:(t-n)/r},Sr=n=>n*1e3,Mr=n=>n/1e3,FE={useManualTiming:!1};function OE(n){let e=new Set,t=new Set,r=!1,o=!1;const l=new WeakSet;let u={delta:0,timestamp:0,isProcessing:!1};function f(d){l.has(d)&&(h.schedule(d),n()),d(u)}const h={schedule:(d,m=!1,g=!1)=>{const x=g&&r?e:t;return m&&l.add(d),x.has(d)||x.add(d),d},cancel:d=>{t.delete(d),l.delete(d)},process:d=>{if(u=d,r){o=!0;return}r=!0,[e,t]=[t,e],e.forEach(f),e.clear(),r=!1,o&&(o=!1,h.process(d))}};return h}const wu=["read","resolveKeyframes","update","preRender","render","postRender"],kE=40;function fx(n,e){let t=!1,r=!0;const o={delta:0,timestamp:0,isProcessing:!1},l=()=>t=!0,u=wu.reduce((y,w)=>(y[w]=OE(l),y),{}),{read:f,resolveKeyframes:h,update:d,preRender:m,render:g,postRender:v}=u,x=()=>{const y=performance.now();t=!1,o.delta=r?1e3/60:Math.max(Math.min(y-o.timestamp,kE),1),o.timestamp=y,o.isProcessing=!0,f.process(o),h.process(o),d.process(o),m.process(o),g.process(o),v.process(o),o.isProcessing=!1,t&&e&&(r=!1,n(x))},E=()=>{t=!0,r=!0,o.isProcessing||n(x)};return{schedule:wu.reduce((y,w)=>{const N=u[w];return y[w]=(b,L=!1,D=!1)=>(t||E(),N.schedule(b,L,D)),y},{}),cancel:y=>{for(let w=0;w<wu.length;w++)u[wu[w]].cancel(y)},state:o,steps:u}}const{schedule:Nt,cancel:nr,state:Mn,steps:_d}=fx(typeof requestAnimationFrame<"u"?requestAnimationFrame:Yn,!0),dx=De.createContext({strict:!1}),B0={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},Oo={};for(const n in B0)Oo[n]={isEnabled:e=>B0[n].some(t=>!!e[t])};function BE(n){for(const e in n)Oo[e]={...Oo[e],...n[e]}}const zE=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function uc(n){return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||zE.has(n)}let hx=n=>!uc(n);function px(n){n&&(hx=e=>e.startsWith("on")?!uc(e):n(e))}try{px(require("@emotion/is-prop-valid").default)}catch{}function VE(n,e,t){const r={};for(const o in n)o==="values"&&typeof n.values=="object"||(hx(o)||t===!0&&uc(o)||!e&&!uc(o)||n.draggable&&o.startsWith("onDrag"))&&(r[o]=n[o]);return r}function HE({children:n,isValidProp:e,...t}){e&&px(e),t={...De.useContext(Ns),...t},t.isStatic=Go(()=>t.isStatic);const r=De.useMemo(()=>t,[JSON.stringify(t.transition),t.transformPagePoint,t.reducedMotion]);return B.jsx(Ns.Provider,{value:r,children:n})}function GE(n){if(typeof Proxy>"u")return n;const e=new Map,t=(...r)=>n(...r);return new Proxy(t,{get:(r,o)=>o==="create"?n:(e.has(o)||e.set(o,n(o)),e.get(o))})}const Ac=De.createContext({});function nl(n){return typeof n=="string"||Array.isArray(n)}function Rc(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}const gp=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],vp=["initial",...gp];function Cc(n){return Rc(n.animate)||vp.some(e=>nl(n[e]))}function mx(n){return!!(Cc(n)||n.variants)}function WE(n,e){if(Cc(n)){const{initial:t,animate:r}=n;return{initial:t===!1||nl(t)?t:void 0,animate:nl(r)?r:void 0}}return n.inherit!==!1?e:{}}function XE(n){const{initial:e,animate:t}=WE(n,De.useContext(Ac));return De.useMemo(()=>({initial:e,animate:t}),[z0(e),z0(t)])}function z0(n){return Array.isArray(n)?n.join(" "):n}const jE=Symbol.for("motionComponentSymbol");function Co(n){return n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"current")}function YE(n,e,t){return De.useCallback(r=>{r&&n.onMount&&n.onMount(r),e&&(r?e.mount(r):e.unmount()),t&&(typeof t=="function"?t(r):Co(t)&&(t.current=r))},[e])}const _p=n=>n.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase(),qE="framerAppearId",gx="data-"+_p(qE),{schedule:xp}=fx(queueMicrotask,!1),vx=De.createContext({});function KE(n,e,t,r,o){var l,u;const{visualElement:f}=De.useContext(Ac),h=De.useContext(dx),d=De.useContext(Tc),m=De.useContext(Ns).reducedMotion,g=De.useRef(null);r=r||h.renderer,!g.current&&r&&(g.current=r(n,{visualState:e,parent:f,props:t,presenceContext:d,blockInitialAnimation:d?d.initial===!1:!1,reducedMotionConfig:m}));const v=g.current,x=De.useContext(vx);v&&!v.projection&&o&&(v.type==="html"||v.type==="svg")&&$E(g.current,t,o,x);const E=De.useRef(!1);De.useInsertionEffect(()=>{v&&E.current&&v.update(t,d)});const T=t[gx],S=De.useRef(!!T&&!(!((l=window.MotionHandoffIsComplete)===null||l===void 0)&&l.call(window,T))&&((u=window.MotionHasOptimisedAnimation)===null||u===void 0?void 0:u.call(window,T)));return wc(()=>{v&&(E.current=!0,window.MotionIsMounted=!0,v.updateFeatures(),xp.render(v.render),S.current&&v.animationState&&v.animationState.animateChanges())}),De.useEffect(()=>{v&&(!S.current&&v.animationState&&v.animationState.animateChanges(),S.current&&(queueMicrotask(()=>{var y;(y=window.MotionHandoffMarkAsComplete)===null||y===void 0||y.call(window,T)}),S.current=!1))}),v}function $E(n,e,t,r){const{layoutId:o,layout:l,drag:u,dragConstraints:f,layoutScroll:h,layoutRoot:d}=e;n.projection=new t(n.latestValues,e["data-framer-portal-id"]?void 0:_x(n.parent)),n.projection.setOptions({layoutId:o,layout:l,alwaysMeasureLayout:!!u||f&&Co(f),visualElement:n,animationType:typeof l=="string"?l:"both",initialPromotionConfig:r,layoutScroll:h,layoutRoot:d})}function _x(n){if(n)return n.options.allowProjection!==!1?n.projection:_x(n.parent)}function ZE({preloadedFeatures:n,createVisualElement:e,useRender:t,useVisualState:r,Component:o}){var l,u;n&&BE(n);function f(d,m){let g;const v={...De.useContext(Ns),...d,layoutId:JE(d)},{isStatic:x}=v,E=XE(d),T=r(d,x);if(!x&&pp){QE();const S=eT(v);g=S.MeasureLayout,E.visualElement=KE(o,T,v,e,S.ProjectionNode)}return B.jsxs(Ac.Provider,{value:E,children:[g&&E.visualElement?B.jsx(g,{visualElement:E.visualElement,...v}):null,t(o,d,YE(T,E.visualElement,m),T,x,E.visualElement)]})}f.displayName=`motion.${typeof o=="string"?o:`create(${(u=(l=o.displayName)!==null&&l!==void 0?l:o.name)!==null&&u!==void 0?u:""})`}`;const h=De.forwardRef(f);return h[jE]=o,h}function JE({layoutId:n}){const e=De.useContext(hp).id;return e&&n!==void 0?e+"-"+n:n}function QE(n,e){De.useContext(dx).strict}function eT(n){const{drag:e,layout:t}=Oo;if(!e&&!t)return{};const r={...e,...t};return{MeasureLayout:e!=null&&e.isEnabled(n)||t!=null&&t.isEnabled(n)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}const tT=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function yp(n){return typeof n!="string"||n.includes("-")?!1:!!(tT.indexOf(n)>-1||/[A-Z]/u.test(n))}function V0(n){const e=[{},{}];return n==null||n.values.forEach((t,r)=>{e[0][r]=t.get(),e[1][r]=t.getVelocity()}),e}function Sp(n,e,t,r){if(typeof e=="function"){const[o,l]=V0(r);e=e(t!==void 0?t:n.custom,o,l)}if(typeof e=="string"&&(e=n.variants&&n.variants[e]),typeof e=="function"){const[o,l]=V0(r);e=e(t!==void 0?t:n.custom,o,l)}return e}const ah=n=>Array.isArray(n),nT=n=>!!(n&&typeof n=="object"&&n.mix&&n.toValue),iT=n=>ah(n)?n[n.length-1]||0:n,bn=n=>!!(n&&n.getVelocity);function $u(n){const e=bn(n)?n.get():n;return nT(e)?e.toValue():e}function rT({scrapeMotionValuesFromProps:n,createRenderState:e,onUpdate:t},r,o,l){const u={latestValues:sT(r,o,l,n),renderState:e()};return t&&(u.onMount=f=>t({props:r,current:f,...u}),u.onUpdate=f=>t(f)),u}const xx=n=>(e,t)=>{const r=De.useContext(Ac),o=De.useContext(Tc),l=()=>rT(n,e,r,o);return t?l():Go(l)};function sT(n,e,t,r){const o={},l=r(n,{});for(const v in l)o[v]=$u(l[v]);let{initial:u,animate:f}=n;const h=Cc(n),d=mx(n);e&&d&&!h&&n.inherit!==!1&&(u===void 0&&(u=e.initial),f===void 0&&(f=e.animate));let m=t?t.initial===!1:!1;m=m||u===!1;const g=m?f:u;if(g&&typeof g!="boolean"&&!Rc(g)){const v=Array.isArray(g)?g:[g];for(let x=0;x<v.length;x++){const E=Sp(n,v[x]);if(E){const{transitionEnd:T,transition:S,...y}=E;for(const w in y){let N=y[w];if(Array.isArray(N)){const b=m?N.length-1:0;N=N[b]}N!==null&&(o[w]=N)}for(const w in T)o[w]=T[w]}}}return o}const Wo=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],ks=new Set(Wo),yx=n=>e=>typeof e=="string"&&e.startsWith(n),Sx=yx("--"),oT=yx("var(--"),Mp=n=>oT(n)?aT.test(n.split("/*")[0].trim()):!1,aT=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,Mx=(n,e)=>e&&typeof n=="number"?e.transform(n):n,ir=(n,e,t)=>t>e?e:t<n?n:t,Xo={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},il={...Xo,transform:n=>ir(0,1,n)},Au={...Xo,default:1},dl=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),qr=dl("deg"),Qi=dl("%"),st=dl("px"),lT=dl("vh"),uT=dl("vw"),H0={...Qi,parse:n=>Qi.parse(n)/100,transform:n=>Qi.transform(n*100)},cT={borderWidth:st,borderTopWidth:st,borderRightWidth:st,borderBottomWidth:st,borderLeftWidth:st,borderRadius:st,radius:st,borderTopLeftRadius:st,borderTopRightRadius:st,borderBottomRightRadius:st,borderBottomLeftRadius:st,width:st,maxWidth:st,height:st,maxHeight:st,top:st,right:st,bottom:st,left:st,padding:st,paddingTop:st,paddingRight:st,paddingBottom:st,paddingLeft:st,margin:st,marginTop:st,marginRight:st,marginBottom:st,marginLeft:st,backgroundPositionX:st,backgroundPositionY:st},fT={rotate:qr,rotateX:qr,rotateY:qr,rotateZ:qr,scale:Au,scaleX:Au,scaleY:Au,scaleZ:Au,skew:qr,skewX:qr,skewY:qr,distance:st,translateX:st,translateY:st,translateZ:st,x:st,y:st,z:st,perspective:st,transformPerspective:st,opacity:il,originX:H0,originY:H0,originZ:st},G0={...Xo,transform:Math.round},Ep={...cT,...fT,zIndex:G0,size:st,fillOpacity:il,strokeOpacity:il,numOctaves:G0},dT={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},hT=Wo.length;function pT(n,e,t){let r="",o=!0;for(let l=0;l<hT;l++){const u=Wo[l],f=n[u];if(f===void 0)continue;let h=!0;if(typeof f=="number"?h=f===(u.startsWith("scale")?1:0):h=parseFloat(f)===0,!h||t){const d=Mx(f,Ep[u]);if(!h){o=!1;const m=dT[u]||u;r+=`${m}(${d}) `}t&&(e[u]=d)}}return r=r.trim(),t?r=t(e,o?"":r):o&&(r="none"),r}function Tp(n,e,t){const{style:r,vars:o,transformOrigin:l}=n;let u=!1,f=!1;for(const h in e){const d=e[h];if(ks.has(h)){u=!0;continue}else if(Sx(h)){o[h]=d;continue}else{const m=Mx(d,Ep[h]);h.startsWith("origin")?(f=!0,l[h]=m):r[h]=m}}if(e.transform||(u||t?r.transform=pT(e,n.transform,t):r.transform&&(r.transform="none")),f){const{originX:h="50%",originY:d="50%",originZ:m=0}=l;r.transformOrigin=`${h} ${d} ${m}`}}const mT={offset:"stroke-dashoffset",array:"stroke-dasharray"},gT={offset:"strokeDashoffset",array:"strokeDasharray"};function vT(n,e,t=1,r=0,o=!0){n.pathLength=1;const l=o?mT:gT;n[l.offset]=st.transform(-r);const u=st.transform(e),f=st.transform(t);n[l.array]=`${u} ${f}`}function W0(n,e,t){return typeof n=="string"?n:st.transform(e+t*n)}function _T(n,e,t){const r=W0(e,n.x,n.width),o=W0(t,n.y,n.height);return`${r} ${o}`}function wp(n,{attrX:e,attrY:t,attrScale:r,originX:o,originY:l,pathLength:u,pathSpacing:f=1,pathOffset:h=0,...d},m,g){if(Tp(n,d,g),m){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};const{attrs:v,style:x,dimensions:E}=n;v.transform&&(E&&(x.transform=v.transform),delete v.transform),E&&(o!==void 0||l!==void 0||x.transform)&&(x.transformOrigin=_T(E,o!==void 0?o:.5,l!==void 0?l:.5)),e!==void 0&&(v.x=e),t!==void 0&&(v.y=t),r!==void 0&&(v.scale=r),u!==void 0&&vT(v,u,f,h,!1)}const Ap=()=>({style:{},transform:{},transformOrigin:{},vars:{}}),Ex=()=>({...Ap(),attrs:{}}),Rp=n=>typeof n=="string"&&n.toLowerCase()==="svg";function Tx(n,{style:e,vars:t},r,o){Object.assign(n.style,e,o&&o.getProjectionStyles(r));for(const l in t)n.style.setProperty(l,t[l])}const wx=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function Ax(n,e,t,r){Tx(n,e,void 0,r);for(const o in e.attrs)n.setAttribute(wx.has(o)?o:_p(o),e.attrs[o])}const cc={};function xT(n){Object.assign(cc,n)}function Rx(n,{layout:e,layoutId:t}){return ks.has(n)||n.startsWith("origin")||(e||t!==void 0)&&(!!cc[n]||n==="opacity")}function Cp(n,e,t){var r;const{style:o}=n,l={};for(const u in o)(bn(o[u])||e.style&&bn(e.style[u])||Rx(u,n)||((r=t==null?void 0:t.getValue(u))===null||r===void 0?void 0:r.liveStyle)!==void 0)&&(l[u]=o[u]);return l}function Cx(n,e,t){const r=Cp(n,e,t);for(const o in n)if(bn(n[o])||bn(e[o])){const l=Wo.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;r[l]=n[o]}return r}function yT(n,e){try{e.dimensions=typeof n.getBBox=="function"?n.getBBox():n.getBoundingClientRect()}catch{e.dimensions={x:0,y:0,width:0,height:0}}}const X0=["x","y","width","height","cx","cy","r"],ST={useVisualState:xx({scrapeMotionValuesFromProps:Cx,createRenderState:Ex,onUpdate:({props:n,prevProps:e,current:t,renderState:r,latestValues:o})=>{if(!t)return;let l=!!n.drag;if(!l){for(const f in o)if(ks.has(f)){l=!0;break}}if(!l)return;let u=!e;if(e)for(let f=0;f<X0.length;f++){const h=X0[f];n[h]!==e[h]&&(u=!0)}u&&Nt.read(()=>{yT(t,r),Nt.render(()=>{wp(r,o,Rp(t.tagName),n.transformTemplate),Ax(t,r)})})}})},MT={useVisualState:xx({scrapeMotionValuesFromProps:Cp,createRenderState:Ap})};function Px(n,e,t){for(const r in e)!bn(e[r])&&!Rx(r,t)&&(n[r]=e[r])}function ET({transformTemplate:n},e){return De.useMemo(()=>{const t=Ap();return Tp(t,e,n),Object.assign({},t.vars,t.style)},[e])}function TT(n,e){const t=n.style||{},r={};return Px(r,t,n),Object.assign(r,ET(n,e)),r}function wT(n,e){const t={},r=TT(n,e);return n.drag&&n.dragListener!==!1&&(t.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=n.drag===!0?"none":`pan-${n.drag==="x"?"y":"x"}`),n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(t.tabIndex=0),t.style=r,t}function AT(n,e,t,r){const o=De.useMemo(()=>{const l=Ex();return wp(l,e,Rp(r),n.transformTemplate),{...l.attrs,style:{...l.style}}},[e]);if(n.style){const l={};Px(l,n.style,n),o.style={...l,...o.style}}return o}function RT(n=!1){return(t,r,o,{latestValues:l},u)=>{const h=(yp(t)?AT:wT)(r,l,u,t),d=VE(r,typeof t=="string",n),m=t!==De.Fragment?{...d,...h,ref:o}:{},{children:g}=r,v=De.useMemo(()=>bn(g)?g.get():g,[g]);return De.createElement(t,{...m,children:v})}}function CT(n,e){return function(r,{forwardMotionProps:o}={forwardMotionProps:!1}){const u={...yp(r)?ST:MT,preloadedFeatures:n,useRender:RT(o),createVisualElement:e,Component:r};return ZE(u)}}function bx(n,e){if(!Array.isArray(e))return!1;const t=e.length;if(t!==n.length)return!1;for(let r=0;r<t;r++)if(e[r]!==n[r])return!1;return!0}function Pc(n,e,t){const r=n.getProps();return Sp(r,e,t!==void 0?t:r.custom,n)}const Lx=mp(()=>window.ScrollTimeline!==void 0);class PT{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>"finished"in e?e.finished:e))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let r=0;r<this.animations.length;r++)this.animations[r][e]=t}attachTimeline(e,t){const r=this.animations.map(o=>{if(Lx()&&o.attachTimeline)return o.attachTimeline(e);if(typeof t=="function")return t(o)});return()=>{r.forEach((o,l)=>{o&&o(),this.animations[l].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get startTime(){return this.getAll("startTime")}get duration(){let e=0;for(let t=0;t<this.animations.length;t++)e=Math.max(e,this.animations[t].duration);return e}runAll(e){this.animations.forEach(t=>t[e]())}flatten(){this.runAll("flatten")}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}class bT extends PT{then(e,t){return Promise.all(this.animations).then(e).catch(t)}}function Pp(n,e){return n?n[e]||n.default||n:void 0}const lh=2e4;function Dx(n){let e=0;const t=50;let r=n.next(e);for(;!r.done&&e<lh;)e+=t,r=n.next(e);return e>=lh?1/0:e}function bp(n){return typeof n=="function"}function j0(n,e){n.timeline=e,n.onfinish=null}const Lp=n=>Array.isArray(n)&&typeof n[0]=="number",LT={linearEasing:void 0};function DT(n,e){const t=mp(n);return()=>{var r;return(r=LT[e])!==null&&r!==void 0?r:t()}}const fc=DT(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),Nx=(n,e,t=10)=>{let r="";const o=Math.max(Math.round(e/t),2);for(let l=0;l<o;l++)r+=n(Is(0,o-1,l))+", ";return`linear(${r.substring(0,r.length-2)})`};function Ix(n){return!!(typeof n=="function"&&fc()||!n||typeof n=="string"&&(n in uh||fc())||Lp(n)||Array.isArray(n)&&n.every(Ix))}const Va=([n,e,t,r])=>`cubic-bezier(${n}, ${e}, ${t}, ${r})`,uh={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Va([0,.65,.55,1]),circOut:Va([.55,0,1,.45]),backIn:Va([.31,.01,.66,-.59]),backOut:Va([.33,1.53,.69,.99])};function Ux(n,e){if(n)return typeof n=="function"&&fc()?Nx(n,e):Lp(n)?Va(n):Array.isArray(n)?n.map(t=>Ux(t,e)||uh.easeOut):uh[n]}const Ui={x:!1,y:!1};function Fx(){return Ui.x||Ui.y}function Ox(n,e,t){var r;if(n instanceof Element)return[n];if(typeof n=="string"){let o=document;const l=(r=void 0)!==null&&r!==void 0?r:o.querySelectorAll(n);return l?Array.from(l):[]}return Array.from(n)}function kx(n,e){const t=Ox(n),r=new AbortController,o={passive:!0,...e,signal:r.signal};return[t,o,()=>r.abort()]}function Y0(n){return e=>{e.pointerType==="touch"||Fx()||n(e)}}function NT(n,e,t={}){const[r,o,l]=kx(n,t),u=Y0(f=>{const{target:h}=f,d=e(f);if(typeof d!="function"||!h)return;const m=Y0(g=>{d(g),h.removeEventListener("pointerleave",m)});h.addEventListener("pointerleave",m,o)});return r.forEach(f=>{f.addEventListener("pointerenter",u,o)}),l}const Bx=(n,e)=>e?n===e?!0:Bx(n,e.parentElement):!1,Dp=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1,IT=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function UT(n){return IT.has(n.tagName)||n.tabIndex!==-1}const Ha=new WeakSet;function q0(n){return e=>{e.key==="Enter"&&n(e)}}function xd(n,e){n.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}const FT=(n,e)=>{const t=n.currentTarget;if(!t)return;const r=q0(()=>{if(Ha.has(t))return;xd(t,"down");const o=q0(()=>{xd(t,"up")}),l=()=>xd(t,"cancel");t.addEventListener("keyup",o,e),t.addEventListener("blur",l,e)});t.addEventListener("keydown",r,e),t.addEventListener("blur",()=>t.removeEventListener("keydown",r),e)};function K0(n){return Dp(n)&&!Fx()}function OT(n,e,t={}){const[r,o,l]=kx(n,t),u=f=>{const h=f.currentTarget;if(!K0(f)||Ha.has(h))return;Ha.add(h);const d=e(f),m=(x,E)=>{window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",v),!(!K0(x)||!Ha.has(h))&&(Ha.delete(h),typeof d=="function"&&d(x,{success:E}))},g=x=>{m(x,t.useGlobalTarget||Bx(h,x.target))},v=x=>{m(x,!1)};window.addEventListener("pointerup",g,o),window.addEventListener("pointercancel",v,o)};return r.forEach(f=>{!UT(f)&&f.getAttribute("tabindex")===null&&(f.tabIndex=0),(t.useGlobalTarget?window:f).addEventListener("pointerdown",u,o),f.addEventListener("focus",d=>FT(d,o),o)}),l}function kT(n){return n==="x"||n==="y"?Ui[n]?null:(Ui[n]=!0,()=>{Ui[n]=!1}):Ui.x||Ui.y?null:(Ui.x=Ui.y=!0,()=>{Ui.x=Ui.y=!1})}const zx=new Set(["width","height","top","left","right","bottom",...Wo]);let Zu;function BT(){Zu=void 0}const er={now:()=>(Zu===void 0&&er.set(Mn.isProcessing||FE.useManualTiming?Mn.timestamp:performance.now()),Zu),set:n=>{Zu=n,queueMicrotask(BT)}};function Np(n,e){n.indexOf(e)===-1&&n.push(e)}function Ip(n,e){const t=n.indexOf(e);t>-1&&n.splice(t,1)}class Up{constructor(){this.subscriptions=[]}add(e){return Np(this.subscriptions,e),()=>Ip(this.subscriptions,e)}notify(e,t,r){const o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](e,t,r);else for(let l=0;l<o;l++){const u=this.subscriptions[l];u&&u(e,t,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}function Fp(n,e){return e?n*(1e3/e):0}const $0=30,zT=n=>!isNaN(parseFloat(n));class VT{constructor(e,t={}){this.version="11.18.2",this.canTrackVelocity=null,this.events={},this.updateAndNotify=(r,o=!0)=>{const l=er.now();this.updatedAt!==l&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&this.events.change&&this.events.change.notify(this.current),o&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=er.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=zT(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){this.events[e]||(this.events[e]=new Up);const r=this.events[e].add(t);return e==="change"?()=>{r(),Nt.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e,t=!0){!t||!this.passiveEffect?this.updateAndNotify(e,t):this.passiveEffect(e,this.updateAndNotify)}setWithVelocity(e,t,r){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-r}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const e=er.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>$0)return 0;const t=Math.min(this.updatedAt-this.prevUpdatedAt,$0);return Fp(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function $i(n,e){return new VT(n,e)}function HT(n,e,t){n.hasValue(e)?n.getValue(e).set(t):n.addValue(e,$i(t))}function GT(n,e){const t=Pc(n,e);let{transitionEnd:r={},transition:o={},...l}=t||{};l={...l,...r};for(const u in l){const f=iT(l[u]);HT(n,u,f)}}function WT(n){return!!(bn(n)&&n.add)}function ch(n,e){const t=n.getValue("willChange");if(WT(t))return t.add(e)}function Vx(n){return n.props[gx]}const Hx=(n,e,t)=>(((1-3*t+3*e)*n+(3*t-6*e))*n+3*e)*n,XT=1e-7,jT=12;function YT(n,e,t,r,o){let l,u,f=0;do u=e+(t-e)/2,l=Hx(u,r,o)-n,l>0?t=u:e=u;while(Math.abs(l)>XT&&++f<jT);return u}function hl(n,e,t,r){if(n===e&&t===r)return Yn;const o=l=>YT(l,0,1,n,t);return l=>l===0||l===1?l:Hx(o(l),e,r)}const Gx=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2,Wx=n=>e=>1-n(1-e),Xx=hl(.33,1.53,.69,.99),Op=Wx(Xx),jx=Gx(Op),Yx=n=>(n*=2)<1?.5*Op(n):.5*(2-Math.pow(2,-10*(n-1))),kp=n=>1-Math.sin(Math.acos(n)),qx=Wx(kp),Kx=Gx(kp),$x=n=>/^0[^.\s]+$/u.test(n);function qT(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||$x(n):!0}const ja=n=>Math.round(n*1e5)/1e5,Bp=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function KT(n){return n==null}const $T=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,zp=(n,e)=>t=>!!(typeof t=="string"&&$T.test(t)&&t.startsWith(n)||e&&!KT(t)&&Object.prototype.hasOwnProperty.call(t,e)),Zx=(n,e,t)=>r=>{if(typeof r!="string")return r;const[o,l,u,f]=r.match(Bp);return{[n]:parseFloat(o),[e]:parseFloat(l),[t]:parseFloat(u),alpha:f!==void 0?parseFloat(f):1}},ZT=n=>ir(0,255,n),yd={...Xo,transform:n=>Math.round(ZT(n))},Ps={test:zp("rgb","red"),parse:Zx("red","green","blue"),transform:({red:n,green:e,blue:t,alpha:r=1})=>"rgba("+yd.transform(n)+", "+yd.transform(e)+", "+yd.transform(t)+", "+ja(il.transform(r))+")"};function JT(n){let e="",t="",r="",o="";return n.length>5?(e=n.substring(1,3),t=n.substring(3,5),r=n.substring(5,7),o=n.substring(7,9)):(e=n.substring(1,2),t=n.substring(2,3),r=n.substring(3,4),o=n.substring(4,5),e+=e,t+=t,r+=r,o+=o),{red:parseInt(e,16),green:parseInt(t,16),blue:parseInt(r,16),alpha:o?parseInt(o,16)/255:1}}const fh={test:zp("#"),parse:JT,transform:Ps.transform},Po={test:zp("hsl","hue"),parse:Zx("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:r=1})=>"hsla("+Math.round(n)+", "+Qi.transform(ja(e))+", "+Qi.transform(ja(t))+", "+ja(il.transform(r))+")"},Gn={test:n=>Ps.test(n)||fh.test(n)||Po.test(n),parse:n=>Ps.test(n)?Ps.parse(n):Po.test(n)?Po.parse(n):fh.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?Ps.transform(n):Po.transform(n)},QT=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function e1(n){var e,t;return isNaN(n)&&typeof n=="string"&&(((e=n.match(Bp))===null||e===void 0?void 0:e.length)||0)+(((t=n.match(QT))===null||t===void 0?void 0:t.length)||0)>0}const Jx="number",Qx="color",t1="var",n1="var(",Z0="${}",i1=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function rl(n){const e=n.toString(),t=[],r={color:[],number:[],var:[]},o=[];let l=0;const f=e.replace(i1,h=>(Gn.test(h)?(r.color.push(l),o.push(Qx),t.push(Gn.parse(h))):h.startsWith(n1)?(r.var.push(l),o.push(t1),t.push(h)):(r.number.push(l),o.push(Jx),t.push(parseFloat(h))),++l,Z0)).split(Z0);return{values:t,split:f,indexes:r,types:o}}function ey(n){return rl(n).values}function ty(n){const{split:e,types:t}=rl(n),r=e.length;return o=>{let l="";for(let u=0;u<r;u++)if(l+=e[u],o[u]!==void 0){const f=t[u];f===Jx?l+=ja(o[u]):f===Qx?l+=Gn.transform(o[u]):l+=o[u]}return l}}const r1=n=>typeof n=="number"?0:n;function s1(n){const e=ey(n);return ty(n)(e.map(r1))}const ns={test:e1,parse:ey,createTransformer:ty,getAnimatableNone:s1},o1=new Set(["brightness","contrast","saturate","opacity"]);function a1(n){const[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;const[r]=t.match(Bp)||[];if(!r)return n;const o=t.replace(r,"");let l=o1.has(e)?1:0;return r!==t&&(l*=100),e+"("+l+o+")"}const l1=/\b([a-z-]*)\(.*?\)/gu,dh={...ns,getAnimatableNone:n=>{const e=n.match(l1);return e?e.map(a1).join(" "):n}},u1={...Ep,color:Gn,backgroundColor:Gn,outlineColor:Gn,fill:Gn,stroke:Gn,borderColor:Gn,borderTopColor:Gn,borderRightColor:Gn,borderBottomColor:Gn,borderLeftColor:Gn,filter:dh,WebkitFilter:dh},Vp=n=>u1[n];function ny(n,e){let t=Vp(n);return t!==dh&&(t=ns),t.getAnimatableNone?t.getAnimatableNone(e):void 0}const c1=new Set(["auto","none","0"]);function f1(n,e,t){let r=0,o;for(;r<n.length&&!o;){const l=n[r];typeof l=="string"&&!c1.has(l)&&rl(l).values.length&&(o=n[r]),r++}if(o&&t)for(const l of e)n[l]=ny(t,o)}const J0=n=>n===Xo||n===st,Q0=(n,e)=>parseFloat(n.split(", ")[e]),ev=(n,e)=>(t,{transform:r})=>{if(r==="none"||!r)return 0;const o=r.match(/^matrix3d\((.+)\)$/u);if(o)return Q0(o[1],e);{const l=r.match(/^matrix\((.+)\)$/u);return l?Q0(l[1],n):0}},d1=new Set(["x","y","z"]),h1=Wo.filter(n=>!d1.has(n));function p1(n){const e=[];return h1.forEach(t=>{const r=n.getValue(t);r!==void 0&&(e.push([t,r.get()]),r.set(t.startsWith("scale")?1:0))}),e}const ko={width:({x:n},{paddingLeft:e="0",paddingRight:t="0"})=>n.max-n.min-parseFloat(e)-parseFloat(t),height:({y:n},{paddingTop:e="0",paddingBottom:t="0"})=>n.max-n.min-parseFloat(e)-parseFloat(t),top:(n,{top:e})=>parseFloat(e),left:(n,{left:e})=>parseFloat(e),bottom:({y:n},{top:e})=>parseFloat(e)+(n.max-n.min),right:({x:n},{left:e})=>parseFloat(e)+(n.max-n.min),x:ev(4,13),y:ev(5,14)};ko.translateX=ko.x;ko.translateY=ko.y;const Ls=new Set;let hh=!1,ph=!1;function iy(){if(ph){const n=Array.from(Ls).filter(r=>r.needsMeasurement),e=new Set(n.map(r=>r.element)),t=new Map;e.forEach(r=>{const o=p1(r);o.length&&(t.set(r,o),r.render())}),n.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();const o=t.get(r);o&&o.forEach(([l,u])=>{var f;(f=r.getValue(l))===null||f===void 0||f.set(u)})}),n.forEach(r=>r.measureEndState()),n.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}ph=!1,hh=!1,Ls.forEach(n=>n.complete()),Ls.clear()}function ry(){Ls.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(ph=!0)})}function m1(){ry(),iy()}class Hp{constructor(e,t,r,o,l,u=!1){this.isComplete=!1,this.isAsync=!1,this.needsMeasurement=!1,this.isScheduled=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=r,this.motionValue=o,this.element=l,this.isAsync=u}scheduleResolve(){this.isScheduled=!0,this.isAsync?(Ls.add(this),hh||(hh=!0,Nt.read(ry),Nt.resolveKeyframes(iy))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:t,element:r,motionValue:o}=this;for(let l=0;l<e.length;l++)if(e[l]===null)if(l===0){const u=o==null?void 0:o.get(),f=e[e.length-1];if(u!==void 0)e[0]=u;else if(r&&t){const h=r.readValue(t,f);h!=null&&(e[0]=h)}e[0]===void 0&&(e[0]=f),o&&u===void 0&&o.set(e[0])}else e[l]=e[l-1]}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(){this.isComplete=!0,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe),Ls.delete(this)}cancel(){this.isComplete||(this.isScheduled=!1,Ls.delete(this))}resume(){this.isComplete||this.scheduleResolve()}}const sy=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n),g1=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function v1(n){const e=g1.exec(n);if(!e)return[,];const[,t,r,o]=e;return[`--${t??r}`,o]}function oy(n,e,t=1){const[r,o]=v1(n);if(!r)return;const l=window.getComputedStyle(e).getPropertyValue(r);if(l){const u=l.trim();return sy(u)?parseFloat(u):u}return Mp(o)?oy(o,e,t+1):o}const ay=n=>e=>e.test(n),_1={test:n=>n==="auto",parse:n=>n},ly=[Xo,st,Qi,qr,uT,lT,_1],tv=n=>ly.find(ay(n));class uy extends Hp{constructor(e,t,r,o,l){super(e,t,r,o,l,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:t,name:r}=this;if(!t||!t.current)return;super.readKeyframes();for(let h=0;h<e.length;h++){let d=e[h];if(typeof d=="string"&&(d=d.trim(),Mp(d))){const m=oy(d,t.current);m!==void 0&&(e[h]=m),h===e.length-1&&(this.finalKeyframe=d)}}if(this.resolveNoneKeyframes(),!zx.has(r)||e.length!==2)return;const[o,l]=e,u=tv(o),f=tv(l);if(u!==f)if(J0(u)&&J0(f))for(let h=0;h<e.length;h++){const d=e[h];typeof d=="string"&&(e[h]=parseFloat(d))}else this.needsMeasurement=!0}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:t}=this,r=[];for(let o=0;o<e.length;o++)qT(e[o])&&r.push(o);r.length&&f1(e,r,t)}measureInitialState(){const{element:e,unresolvedKeyframes:t,name:r}=this;if(!e||!e.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=ko[r](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;const o=t[t.length-1];o!==void 0&&e.getValue(r,o).jump(o,!1)}measureEndState(){var e;const{element:t,name:r,unresolvedKeyframes:o}=this;if(!t||!t.current)return;const l=t.getValue(r);l&&l.jump(this.measuredOrigin,!1);const u=o.length-1,f=o[u];o[u]=ko[r](t.measureViewportBox(),window.getComputedStyle(t.current)),f!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=f),!((e=this.removedTransforms)===null||e===void 0)&&e.length&&this.removedTransforms.forEach(([h,d])=>{t.getValue(h).set(d)}),this.resolveNoneKeyframes()}}const nv=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(ns.test(n)||n==="0")&&!n.startsWith("url("));function x1(n){const e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function y1(n,e,t,r){const o=n[0];if(o===null)return!1;if(e==="display"||e==="visibility")return!0;const l=n[n.length-1],u=nv(o,e),f=nv(l,e);return!u||!f?!1:x1(n)||(t==="spring"||bp(t))&&r}const S1=n=>n!==null;function bc(n,{repeat:e,repeatType:t="loop"},r){const o=n.filter(S1),l=e&&t!=="loop"&&e%2===1?0:o.length-1;return!l||r===void 0?o[l]:r}const M1=40;class cy{constructor({autoplay:e=!0,delay:t=0,type:r="keyframes",repeat:o=0,repeatDelay:l=0,repeatType:u="loop",...f}){this.isStopped=!1,this.hasAttemptedResolve=!1,this.createdAt=er.now(),this.options={autoplay:e,delay:t,type:r,repeat:o,repeatDelay:l,repeatType:u,...f},this.updateFinishedPromise()}calcStartTime(){return this.resolvedAt?this.resolvedAt-this.createdAt>M1?this.resolvedAt:this.createdAt:this.createdAt}get resolved(){return!this._resolved&&!this.hasAttemptedResolve&&m1(),this._resolved}onKeyframesResolved(e,t){this.resolvedAt=er.now(),this.hasAttemptedResolve=!0;const{name:r,type:o,velocity:l,delay:u,onComplete:f,onUpdate:h,isGenerator:d}=this.options;if(!d&&!y1(e,r,o,l))if(u)this.options.duration=0;else{h&&h(bc(e,this.options,t)),f&&f(),this.resolveFinishedPromise();return}const m=this.initPlayback(e,t);m!==!1&&(this._resolved={keyframes:e,finalKeyframe:t,...m},this.onPostResolved())}onPostResolved(){}then(e,t){return this.currentFinishedPromise.then(e,t)}flatten(){this.options.type="keyframes",this.options.ease="linear"}updateFinishedPromise(){this.currentFinishedPromise=new Promise(e=>{this.resolveFinishedPromise=e})}}const Qt=(n,e,t)=>n+(e-n)*t;function Sd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function E1({hue:n,saturation:e,lightness:t,alpha:r}){n/=360,e/=100,t/=100;let o=0,l=0,u=0;if(!e)o=l=u=t;else{const f=t<.5?t*(1+e):t+e-t*e,h=2*t-f;o=Sd(h,f,n+1/3),l=Sd(h,f,n),u=Sd(h,f,n-1/3)}return{red:Math.round(o*255),green:Math.round(l*255),blue:Math.round(u*255),alpha:r}}function dc(n,e){return t=>t>0?e:n}const Md=(n,e,t)=>{const r=n*n,o=t*(e*e-r)+r;return o<0?0:Math.sqrt(o)},T1=[fh,Ps,Po],w1=n=>T1.find(e=>e.test(n));function iv(n){const e=w1(n);if(!e)return!1;let t=e.parse(n);return e===Po&&(t=E1(t)),t}const rv=(n,e)=>{const t=iv(n),r=iv(e);if(!t||!r)return dc(n,e);const o={...t};return l=>(o.red=Md(t.red,r.red,l),o.green=Md(t.green,r.green,l),o.blue=Md(t.blue,r.blue,l),o.alpha=Qt(t.alpha,r.alpha,l),Ps.transform(o))},A1=(n,e)=>t=>e(n(t)),pl=(...n)=>n.reduce(A1),mh=new Set(["none","hidden"]);function R1(n,e){return mh.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function C1(n,e){return t=>Qt(n,e,t)}function Gp(n){return typeof n=="number"?C1:typeof n=="string"?Mp(n)?dc:Gn.test(n)?rv:L1:Array.isArray(n)?fy:typeof n=="object"?Gn.test(n)?rv:P1:dc}function fy(n,e){const t=[...n],r=t.length,o=n.map((l,u)=>Gp(l)(l,e[u]));return l=>{for(let u=0;u<r;u++)t[u]=o[u](l);return t}}function P1(n,e){const t={...n,...e},r={};for(const o in t)n[o]!==void 0&&e[o]!==void 0&&(r[o]=Gp(n[o])(n[o],e[o]));return o=>{for(const l in r)t[l]=r[l](o);return t}}function b1(n,e){var t;const r=[],o={color:0,var:0,number:0};for(let l=0;l<e.values.length;l++){const u=e.types[l],f=n.indexes[u][o[u]],h=(t=n.values[f])!==null&&t!==void 0?t:0;r[l]=h,o[u]++}return r}const L1=(n,e)=>{const t=ns.createTransformer(e),r=rl(n),o=rl(e);return r.indexes.var.length===o.indexes.var.length&&r.indexes.color.length===o.indexes.color.length&&r.indexes.number.length>=o.indexes.number.length?mh.has(n)&&!o.values.length||mh.has(e)&&!r.values.length?R1(n,e):pl(fy(b1(r,o),o.values),t):dc(n,e)};function dy(n,e,t){return typeof n=="number"&&typeof e=="number"&&typeof t=="number"?Qt(n,e,t):Gp(n)(n,e)}const D1=5;function hy(n,e,t){const r=Math.max(e-D1,0);return Fp(t-n(r),e-r)}const an={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1},Ed=.001;function N1({duration:n=an.duration,bounce:e=an.bounce,velocity:t=an.velocity,mass:r=an.mass}){let o,l,u=1-e;u=ir(an.minDamping,an.maxDamping,u),n=ir(an.minDuration,an.maxDuration,Mr(n)),u<1?(o=d=>{const m=d*u,g=m*n,v=m-t,x=gh(d,u),E=Math.exp(-g);return Ed-v/x*E},l=d=>{const g=d*u*n,v=g*t+t,x=Math.pow(u,2)*Math.pow(d,2)*n,E=Math.exp(-g),T=gh(Math.pow(d,2),u);return(-o(d)+Ed>0?-1:1)*((v-x)*E)/T}):(o=d=>{const m=Math.exp(-d*n),g=(d-t)*n+1;return-Ed+m*g},l=d=>{const m=Math.exp(-d*n),g=(t-d)*(n*n);return m*g});const f=5/n,h=U1(o,l,f);if(n=Sr(n),isNaN(h))return{stiffness:an.stiffness,damping:an.damping,duration:n};{const d=Math.pow(h,2)*r;return{stiffness:d,damping:u*2*Math.sqrt(r*d),duration:n}}}const I1=12;function U1(n,e,t){let r=t;for(let o=1;o<I1;o++)r=r-n(r)/e(r);return r}function gh(n,e){return n*Math.sqrt(1-e*e)}const F1=["duration","bounce"],O1=["stiffness","damping","mass"];function sv(n,e){return e.some(t=>n[t]!==void 0)}function k1(n){let e={velocity:an.velocity,stiffness:an.stiffness,damping:an.damping,mass:an.mass,isResolvedFromDuration:!1,...n};if(!sv(n,O1)&&sv(n,F1))if(n.visualDuration){const t=n.visualDuration,r=2*Math.PI/(t*1.2),o=r*r,l=2*ir(.05,1,1-(n.bounce||0))*Math.sqrt(o);e={...e,mass:an.mass,stiffness:o,damping:l}}else{const t=N1(n);e={...e,...t,mass:an.mass},e.isResolvedFromDuration=!0}return e}function py(n=an.visualDuration,e=an.bounce){const t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n;let{restSpeed:r,restDelta:o}=t;const l=t.keyframes[0],u=t.keyframes[t.keyframes.length-1],f={done:!1,value:l},{stiffness:h,damping:d,mass:m,duration:g,velocity:v,isResolvedFromDuration:x}=k1({...t,velocity:-Mr(t.velocity||0)}),E=v||0,T=d/(2*Math.sqrt(h*m)),S=u-l,y=Mr(Math.sqrt(h/m)),w=Math.abs(S)<5;r||(r=w?an.restSpeed.granular:an.restSpeed.default),o||(o=w?an.restDelta.granular:an.restDelta.default);let N;if(T<1){const L=gh(y,T);N=D=>{const M=Math.exp(-T*y*D);return u-M*((E+T*y*S)/L*Math.sin(L*D)+S*Math.cos(L*D))}}else if(T===1)N=L=>u-Math.exp(-y*L)*(S+(E+y*S)*L);else{const L=y*Math.sqrt(T*T-1);N=D=>{const M=Math.exp(-T*y*D),C=Math.min(L*D,300);return u-M*((E+T*y*S)*Math.sinh(C)+L*S*Math.cosh(C))/L}}const b={calculatedDuration:x&&g||null,next:L=>{const D=N(L);if(x)f.done=L>=g;else{let M=0;T<1&&(M=L===0?Sr(E):hy(N,L,D));const C=Math.abs(M)<=r,V=Math.abs(u-D)<=o;f.done=C&&V}return f.value=f.done?u:D,f},toString:()=>{const L=Math.min(Dx(b),lh),D=Nx(M=>b.next(L*M).value,L,30);return L+"ms "+D}};return b}function ov({keyframes:n,velocity:e=0,power:t=.8,timeConstant:r=325,bounceDamping:o=10,bounceStiffness:l=500,modifyTarget:u,min:f,max:h,restDelta:d=.5,restSpeed:m}){const g=n[0],v={done:!1,value:g},x=C=>f!==void 0&&C<f||h!==void 0&&C>h,E=C=>f===void 0?h:h===void 0||Math.abs(f-C)<Math.abs(h-C)?f:h;let T=t*e;const S=g+T,y=u===void 0?S:u(S);y!==S&&(T=y-g);const w=C=>-T*Math.exp(-C/r),N=C=>y+w(C),b=C=>{const V=w(C),F=N(C);v.done=Math.abs(V)<=d,v.value=v.done?y:F};let L,D;const M=C=>{x(v.value)&&(L=C,D=py({keyframes:[v.value,E(v.value)],velocity:hy(N,C,v.value),damping:o,stiffness:l,restDelta:d,restSpeed:m}))};return M(0),{calculatedDuration:null,next:C=>{let V=!1;return!D&&L===void 0&&(V=!0,b(C),M(C)),L!==void 0&&C>=L?D.next(C-L):(!V&&b(C),v)}}}const B1=hl(.42,0,1,1),z1=hl(0,0,.58,1),my=hl(.42,0,.58,1),V1=n=>Array.isArray(n)&&typeof n[0]!="number",H1={linear:Yn,easeIn:B1,easeInOut:my,easeOut:z1,circIn:kp,circInOut:Kx,circOut:qx,backIn:Op,backInOut:jx,backOut:Xx,anticipate:Yx},av=n=>{if(Lp(n)){cx(n.length===4);const[e,t,r,o]=n;return hl(e,t,r,o)}else if(typeof n=="string")return H1[n];return n};function G1(n,e,t){const r=[],o=t||dy,l=n.length-1;for(let u=0;u<l;u++){let f=o(n[u],n[u+1]);if(e){const h=Array.isArray(e)?e[u]||Yn:e;f=pl(h,f)}r.push(f)}return r}function gy(n,e,{clamp:t=!0,ease:r,mixer:o}={}){const l=n.length;if(cx(l===e.length),l===1)return()=>e[0];if(l===2&&e[0]===e[1])return()=>e[1];const u=n[0]===n[1];n[0]>n[l-1]&&(n=[...n].reverse(),e=[...e].reverse());const f=G1(e,r,o),h=f.length,d=m=>{if(u&&m<n[0])return e[0];let g=0;if(h>1)for(;g<n.length-2&&!(m<n[g+1]);g++);const v=Is(n[g],n[g+1],m);return f[g](v)};return t?m=>d(ir(n[0],n[l-1],m)):d}function W1(n,e){const t=n[n.length-1];for(let r=1;r<=e;r++){const o=Is(0,e,r);n.push(Qt(t,1,o))}}function vy(n){const e=[0];return W1(e,n.length-1),e}function X1(n,e){return n.map(t=>t*e)}function j1(n,e){return n.map(()=>e||my).splice(0,n.length-1)}function hc({duration:n=300,keyframes:e,times:t,ease:r="easeInOut"}){const o=V1(r)?r.map(av):av(r),l={done:!1,value:e[0]},u=X1(t&&t.length===e.length?t:vy(e),n),f=gy(u,e,{ease:Array.isArray(o)?o:j1(e,o)});return{calculatedDuration:n,next:h=>(l.value=f(h),l.done=h>=n,l)}}const Y1=n=>{const e=({timestamp:t})=>n(t);return{start:()=>Nt.update(e,!0),stop:()=>nr(e),now:()=>Mn.isProcessing?Mn.timestamp:er.now()}},q1={decay:ov,inertia:ov,tween:hc,keyframes:hc,spring:py},K1=n=>n/100;class Lc extends cy{constructor(e){super(e),this.holdTime=null,this.cancelTime=null,this.currentTime=0,this.playbackSpeed=1,this.pendingPlayState="running",this.startTime=null,this.state="idle",this.stop=()=>{if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.teardown();const{onStop:h}=this.options;h&&h()};const{name:t,motionValue:r,element:o,keyframes:l}=this.options,u=(o==null?void 0:o.KeyframeResolver)||Hp,f=(h,d)=>this.onKeyframesResolved(h,d);this.resolver=new u(l,f,t,r,o),this.resolver.scheduleResolve()}flatten(){super.flatten(),this._resolved&&Object.assign(this._resolved,this.initPlayback(this._resolved.keyframes))}initPlayback(e){const{type:t="keyframes",repeat:r=0,repeatDelay:o=0,repeatType:l,velocity:u=0}=this.options,f=bp(t)?t:q1[t]||hc;let h,d;f!==hc&&typeof e[0]!="number"&&(h=pl(K1,dy(e[0],e[1])),e=[0,100]);const m=f({...this.options,keyframes:e});l==="mirror"&&(d=f({...this.options,keyframes:[...e].reverse(),velocity:-u})),m.calculatedDuration===null&&(m.calculatedDuration=Dx(m));const{calculatedDuration:g}=m,v=g+o,x=v*(r+1)-o;return{generator:m,mirroredGenerator:d,mapPercentToKeyframes:h,calculatedDuration:g,resolvedDuration:v,totalDuration:x}}onPostResolved(){const{autoplay:e=!0}=this.options;this.play(),this.pendingPlayState==="paused"||!e?this.pause():this.state=this.pendingPlayState}tick(e,t=!1){const{resolved:r}=this;if(!r){const{keyframes:C}=this.options;return{done:!0,value:C[C.length-1]}}const{finalKeyframe:o,generator:l,mirroredGenerator:u,mapPercentToKeyframes:f,keyframes:h,calculatedDuration:d,totalDuration:m,resolvedDuration:g}=r;if(this.startTime===null)return l.next(0);const{delay:v,repeat:x,repeatType:E,repeatDelay:T,onUpdate:S}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-m/this.speed,this.startTime)),t?this.currentTime=e:this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=Math.round(e-this.startTime)*this.speed;const y=this.currentTime-v*(this.speed>=0?1:-1),w=this.speed>=0?y<0:y>m;this.currentTime=Math.max(y,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=m);let N=this.currentTime,b=l;if(x){const C=Math.min(this.currentTime,m)/g;let V=Math.floor(C),F=C%1;!F&&C>=1&&(F=1),F===1&&V--,V=Math.min(V,x+1),!!(V%2)&&(E==="reverse"?(F=1-F,T&&(F-=T/g)):E==="mirror"&&(b=u)),N=ir(0,1,F)*g}const L=w?{done:!1,value:h[0]}:b.next(N);f&&(L.value=f(L.value));let{done:D}=L;!w&&d!==null&&(D=this.speed>=0?this.currentTime>=m:this.currentTime<=0);const M=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&D);return M&&o!==void 0&&(L.value=bc(h,this.options,o)),S&&S(L.value),M&&this.finish(),L}get duration(){const{resolved:e}=this;return e?Mr(e.calculatedDuration):0}get time(){return Mr(this.currentTime)}set time(e){e=Sr(e),this.currentTime=e,this.holdTime!==null||this.speed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.speed)}get speed(){return this.playbackSpeed}set speed(e){const t=this.playbackSpeed!==e;this.playbackSpeed=e,t&&(this.time=Mr(this.currentTime))}play(){if(this.resolver.isScheduled||this.resolver.resume(),!this._resolved){this.pendingPlayState="running";return}if(this.isStopped)return;const{driver:e=Y1,onPlay:t,startTime:r}=this.options;this.driver||(this.driver=e(l=>this.tick(l))),t&&t();const o=this.driver.now();this.holdTime!==null?this.startTime=o-this.holdTime:this.startTime?this.state==="finished"&&(this.startTime=o):this.startTime=r??this.calcStartTime(),this.state==="finished"&&this.updateFinishedPromise(),this.cancelTime=this.startTime,this.holdTime=null,this.state="running",this.driver.start()}pause(){var e;if(!this._resolved){this.pendingPlayState="paused";return}this.state="paused",this.holdTime=(e=this.currentTime)!==null&&e!==void 0?e:0}complete(){this.state!=="running"&&this.play(),this.pendingPlayState=this.state="finished",this.holdTime=null}finish(){this.teardown(),this.state="finished";const{onComplete:e}=this.options;e&&e()}cancel(){this.cancelTime!==null&&this.tick(this.cancelTime),this.teardown(),this.updateFinishedPromise()}teardown(){this.state="idle",this.stopDriver(),this.resolveFinishedPromise(),this.updateFinishedPromise(),this.startTime=this.cancelTime=null,this.resolver.cancel()}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}}function $1(n){return new Lc(n)}const Z1=new Set(["opacity","clipPath","filter","transform"]);function J1(n,e,t,{delay:r=0,duration:o=300,repeat:l=0,repeatType:u="loop",ease:f="easeInOut",times:h}={}){const d={[e]:t};h&&(d.offset=h);const m=Ux(f,o);return Array.isArray(m)&&(d.easing=m),n.animate(d,{delay:r,duration:o,easing:Array.isArray(m)?"linear":m,fill:"both",iterations:l+1,direction:u==="reverse"?"alternate":"normal"})}const Q1=mp(()=>Object.hasOwnProperty.call(Element.prototype,"animate")),pc=10,ew=2e4;function tw(n){return bp(n.type)||n.type==="spring"||!Ix(n.ease)}function nw(n,e){const t=new Lc({...e,keyframes:n,repeat:0,delay:0,isGenerator:!0});let r={done:!1,value:n[0]};const o=[];let l=0;for(;!r.done&&l<ew;)r=t.sample(l),o.push(r.value),l+=pc;return{times:void 0,keyframes:o,duration:l-pc,ease:"linear"}}const _y={anticipate:Yx,backInOut:jx,circInOut:Kx};function iw(n){return n in _y}class lv extends cy{constructor(e){super(e);const{name:t,motionValue:r,element:o,keyframes:l}=this.options;this.resolver=new uy(l,(u,f)=>this.onKeyframesResolved(u,f),t,r,o),this.resolver.scheduleResolve()}initPlayback(e,t){let{duration:r=300,times:o,ease:l,type:u,motionValue:f,name:h,startTime:d}=this.options;if(!f.owner||!f.owner.current)return!1;if(typeof l=="string"&&fc()&&iw(l)&&(l=_y[l]),tw(this.options)){const{onComplete:g,onUpdate:v,motionValue:x,element:E,...T}=this.options,S=nw(e,T);e=S.keyframes,e.length===1&&(e[1]=e[0]),r=S.duration,o=S.times,l=S.ease,u="keyframes"}const m=J1(f.owner.current,h,e,{...this.options,duration:r,times:o,ease:l});return m.startTime=d??this.calcStartTime(),this.pendingTimeline?(j0(m,this.pendingTimeline),this.pendingTimeline=void 0):m.onfinish=()=>{const{onComplete:g}=this.options;f.set(bc(e,this.options,t)),g&&g(),this.cancel(),this.resolveFinishedPromise()},{animation:m,duration:r,times:o,type:u,ease:l,keyframes:e}}get duration(){const{resolved:e}=this;if(!e)return 0;const{duration:t}=e;return Mr(t)}get time(){const{resolved:e}=this;if(!e)return 0;const{animation:t}=e;return Mr(t.currentTime||0)}set time(e){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.currentTime=Sr(e)}get speed(){const{resolved:e}=this;if(!e)return 1;const{animation:t}=e;return t.playbackRate}set speed(e){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.playbackRate=e}get state(){const{resolved:e}=this;if(!e)return"idle";const{animation:t}=e;return t.playState}get startTime(){const{resolved:e}=this;if(!e)return null;const{animation:t}=e;return t.startTime}attachTimeline(e){if(!this._resolved)this.pendingTimeline=e;else{const{resolved:t}=this;if(!t)return Yn;const{animation:r}=t;j0(r,e)}return Yn}play(){if(this.isStopped)return;const{resolved:e}=this;if(!e)return;const{animation:t}=e;t.playState==="finished"&&this.updateFinishedPromise(),t.play()}pause(){const{resolved:e}=this;if(!e)return;const{animation:t}=e;t.pause()}stop(){if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.resolveFinishedPromise(),this.updateFinishedPromise();const{resolved:e}=this;if(!e)return;const{animation:t,keyframes:r,duration:o,type:l,ease:u,times:f}=e;if(t.playState==="idle"||t.playState==="finished")return;if(this.time){const{motionValue:d,onUpdate:m,onComplete:g,element:v,...x}=this.options,E=new Lc({...x,keyframes:r,duration:o,type:l,ease:u,times:f,isGenerator:!0}),T=Sr(this.time);d.setWithVelocity(E.sample(T-pc).value,E.sample(T).value,pc)}const{onStop:h}=this.options;h&&h(),this.cancel()}complete(){const{resolved:e}=this;e&&e.animation.finish()}cancel(){const{resolved:e}=this;e&&e.animation.cancel()}static supports(e){const{motionValue:t,name:r,repeatDelay:o,repeatType:l,damping:u,type:f}=e;if(!t||!t.owner||!(t.owner.current instanceof HTMLElement))return!1;const{onUpdate:h,transformTemplate:d}=t.owner.getProps();return Q1()&&r&&Z1.has(r)&&!h&&!d&&!o&&l!=="mirror"&&u!==0&&f!=="inertia"}}const rw={type:"spring",stiffness:500,damping:25,restSpeed:10},sw=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),ow={type:"keyframes",duration:.8},aw={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},lw=(n,{keyframes:e})=>e.length>2?ow:ks.has(n)?n.startsWith("scale")?sw(e[1]):rw:aw;function uw({when:n,delay:e,delayChildren:t,staggerChildren:r,staggerDirection:o,repeat:l,repeatType:u,repeatDelay:f,from:h,elapsed:d,...m}){return!!Object.keys(m).length}const Wp=(n,e,t,r={},o,l)=>u=>{const f=Pp(r,n)||{},h=f.delay||r.delay||0;let{elapsed:d=0}=r;d=d-Sr(h);let m={keyframes:Array.isArray(t)?t:[null,t],ease:"easeOut",velocity:e.getVelocity(),...f,delay:-d,onUpdate:v=>{e.set(v),f.onUpdate&&f.onUpdate(v)},onComplete:()=>{u(),f.onComplete&&f.onComplete()},name:n,motionValue:e,element:l?void 0:o};uw(f)||(m={...m,...lw(n,m)}),m.duration&&(m.duration=Sr(m.duration)),m.repeatDelay&&(m.repeatDelay=Sr(m.repeatDelay)),m.from!==void 0&&(m.keyframes[0]=m.from);let g=!1;if((m.type===!1||m.duration===0&&!m.repeatDelay)&&(m.duration=0,m.delay===0&&(g=!0)),g&&!l&&e.get()!==void 0){const v=bc(m.keyframes,f);if(v!==void 0)return Nt.update(()=>{m.onUpdate(v),m.onComplete()}),new bT([])}return!l&&lv.supports(m)?new lv(m):new Lc(m)};function cw({protectedKeys:n,needsAnimating:e},t){const r=n.hasOwnProperty(t)&&e[t]!==!0;return e[t]=!1,r}function xy(n,e,{delay:t=0,transitionOverride:r,type:o}={}){var l;let{transition:u=n.getDefaultTransition(),transitionEnd:f,...h}=e;r&&(u=r);const d=[],m=o&&n.animationState&&n.animationState.getState()[o];for(const g in h){const v=n.getValue(g,(l=n.latestValues[g])!==null&&l!==void 0?l:null),x=h[g];if(x===void 0||m&&cw(m,g))continue;const E={delay:t,...Pp(u||{},g)};let T=!1;if(window.MotionHandoffAnimation){const y=Vx(n);if(y){const w=window.MotionHandoffAnimation(y,g,Nt);w!==null&&(E.startTime=w,T=!0)}}ch(n,g),v.start(Wp(g,v,x,n.shouldReduceMotion&&zx.has(g)?{type:!1}:E,n,T));const S=v.animation;S&&d.push(S)}return f&&Promise.all(d).then(()=>{Nt.update(()=>{f&&GT(n,f)})}),d}function vh(n,e,t={}){var r;const o=Pc(n,e,t.type==="exit"?(r=n.presenceContext)===null||r===void 0?void 0:r.custom:void 0);let{transition:l=n.getDefaultTransition()||{}}=o||{};t.transitionOverride&&(l=t.transitionOverride);const u=o?()=>Promise.all(xy(n,o,t)):()=>Promise.resolve(),f=n.variantChildren&&n.variantChildren.size?(d=0)=>{const{delayChildren:m=0,staggerChildren:g,staggerDirection:v}=l;return fw(n,e,m+d,g,v,t)}:()=>Promise.resolve(),{when:h}=l;if(h){const[d,m]=h==="beforeChildren"?[u,f]:[f,u];return d().then(()=>m())}else return Promise.all([u(),f(t.delay)])}function fw(n,e,t=0,r=0,o=1,l){const u=[],f=(n.variantChildren.size-1)*r,h=o===1?(d=0)=>d*r:(d=0)=>f-d*r;return Array.from(n.variantChildren).sort(dw).forEach((d,m)=>{d.notify("AnimationStart",e),u.push(vh(d,e,{...l,delay:t+h(m)}).then(()=>d.notify("AnimationComplete",e)))}),Promise.all(u)}function dw(n,e){return n.sortNodePosition(e)}function hw(n,e,t={}){n.notify("AnimationStart",e);let r;if(Array.isArray(e)){const o=e.map(l=>vh(n,l,t));r=Promise.all(o)}else if(typeof e=="string")r=vh(n,e,t);else{const o=typeof e=="function"?Pc(n,e,t.custom):e;r=Promise.all(xy(n,o,t))}return r.then(()=>{n.notify("AnimationComplete",e)})}const pw=vp.length;function yy(n){if(!n)return;if(!n.isControllingVariants){const t=n.parent?yy(n.parent)||{}:{};return n.props.initial!==void 0&&(t.initial=n.props.initial),t}const e={};for(let t=0;t<pw;t++){const r=vp[t],o=n.props[r];(nl(o)||o===!1)&&(e[r]=o)}return e}const mw=[...gp].reverse(),gw=gp.length;function vw(n){return e=>Promise.all(e.map(({animation:t,options:r})=>hw(n,t,r)))}function _w(n){let e=vw(n),t=uv(),r=!0;const o=h=>(d,m)=>{var g;const v=Pc(n,m,h==="exit"?(g=n.presenceContext)===null||g===void 0?void 0:g.custom:void 0);if(v){const{transition:x,transitionEnd:E,...T}=v;d={...d,...T,...E}}return d};function l(h){e=h(n)}function u(h){const{props:d}=n,m=yy(n.parent)||{},g=[],v=new Set;let x={},E=1/0;for(let S=0;S<gw;S++){const y=mw[S],w=t[y],N=d[y]!==void 0?d[y]:m[y],b=nl(N),L=y===h?w.isActive:null;L===!1&&(E=S);let D=N===m[y]&&N!==d[y]&&b;if(D&&r&&n.manuallyAnimateOnMount&&(D=!1),w.protectedKeys={...x},!w.isActive&&L===null||!N&&!w.prevProp||Rc(N)||typeof N=="boolean")continue;const M=xw(w.prevProp,N);let C=M||y===h&&w.isActive&&!D&&b||S>E&&b,V=!1;const F=Array.isArray(N)?N:[N];let W=F.reduce(o(y),{});L===!1&&(W={});const{prevResolvedValues:K={}}=w,re={...K,...W},z=X=>{C=!0,v.has(X)&&(V=!0,v.delete(X)),w.needsAnimating[X]=!0;const Z=n.getValue(X);Z&&(Z.liveStyle=!1)};for(const X in re){const Z=W[X],q=K[X];if(x.hasOwnProperty(X))continue;let $=!1;ah(Z)&&ah(q)?$=!bx(Z,q):$=Z!==q,$?Z!=null?z(X):v.add(X):Z!==void 0&&v.has(X)?z(X):w.protectedKeys[X]=!0}w.prevProp=N,w.prevResolvedValues=W,w.isActive&&(x={...x,...W}),r&&n.blockInitialAnimation&&(C=!1),C&&(!(D&&M)||V)&&g.push(...F.map(X=>({animation:X,options:{type:y}})))}if(v.size){const S={};v.forEach(y=>{const w=n.getBaseTarget(y),N=n.getValue(y);N&&(N.liveStyle=!0),S[y]=w??null}),g.push({animation:S})}let T=!!g.length;return r&&(d.initial===!1||d.initial===d.animate)&&!n.manuallyAnimateOnMount&&(T=!1),r=!1,T?e(g):Promise.resolve()}function f(h,d){var m;if(t[h].isActive===d)return Promise.resolve();(m=n.variantChildren)===null||m===void 0||m.forEach(v=>{var x;return(x=v.animationState)===null||x===void 0?void 0:x.setActive(h,d)}),t[h].isActive=d;const g=u(h);for(const v in t)t[v].protectedKeys={};return g}return{animateChanges:u,setActive:f,setAnimateFunction:l,getState:()=>t,reset:()=>{t=uv(),r=!0}}}function xw(n,e){return typeof e=="string"?e!==n:Array.isArray(e)?!bx(e,n):!1}function ys(n=!1){return{isActive:n,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function uv(){return{animate:ys(!0),whileInView:ys(),whileHover:ys(),whileTap:ys(),whileDrag:ys(),whileFocus:ys(),exit:ys()}}class ss{constructor(e){this.isMounted=!1,this.node=e}update(){}}class yw extends ss{constructor(e){super(e),e.animationState||(e.animationState=_w(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();Rc(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)===null||e===void 0||e.call(this)}}let Sw=0;class Mw extends ss{constructor(){super(...arguments),this.id=Sw++}update(){if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===r)return;const o=this.node.animationState.setActive("exit",!e);t&&!e&&o.then(()=>t(this.id))}mount(){const{register:e}=this.node.presenceContext||{};e&&(this.unmount=e(this.id))}unmount(){}}const Ew={animation:{Feature:yw},exit:{Feature:Mw}};function sl(n,e,t,r={passive:!0}){return n.addEventListener(e,t,r),()=>n.removeEventListener(e,t)}function ml(n){return{point:{x:n.pageX,y:n.pageY}}}const Tw=n=>e=>Dp(e)&&n(e,ml(e));function Ya(n,e,t,r){return sl(n,e,Tw(t),r)}const cv=(n,e)=>Math.abs(n-e);function ww(n,e){const t=cv(n.x,e.x),r=cv(n.y,e.y);return Math.sqrt(t**2+r**2)}class Sy{constructor(e,t,{transformPagePoint:r,contextWindow:o,dragSnapToOrigin:l=!1}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const g=wd(this.lastMoveEventInfo,this.history),v=this.startEvent!==null,x=ww(g.offset,{x:0,y:0})>=3;if(!v&&!x)return;const{point:E}=g,{timestamp:T}=Mn;this.history.push({...E,timestamp:T});const{onStart:S,onMove:y}=this.handlers;v||(S&&S(this.lastMoveEvent,g),this.startEvent=this.lastMoveEvent),y&&y(this.lastMoveEvent,g)},this.handlePointerMove=(g,v)=>{this.lastMoveEvent=g,this.lastMoveEventInfo=Td(v,this.transformPagePoint),Nt.update(this.updatePoint,!0)},this.handlePointerUp=(g,v)=>{this.end();const{onEnd:x,onSessionEnd:E,resumeAnimation:T}=this.handlers;if(this.dragSnapToOrigin&&T&&T(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const S=wd(g.type==="pointercancel"?this.lastMoveEventInfo:Td(v,this.transformPagePoint),this.history);this.startEvent&&x&&x(g,S),E&&E(g,S)},!Dp(e))return;this.dragSnapToOrigin=l,this.handlers=t,this.transformPagePoint=r,this.contextWindow=o||window;const u=ml(e),f=Td(u,this.transformPagePoint),{point:h}=f,{timestamp:d}=Mn;this.history=[{...h,timestamp:d}];const{onSessionStart:m}=t;m&&m(e,wd(f,this.history)),this.removeListeners=pl(Ya(this.contextWindow,"pointermove",this.handlePointerMove),Ya(this.contextWindow,"pointerup",this.handlePointerUp),Ya(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),nr(this.updatePoint)}}function Td(n,e){return e?{point:e(n.point)}:n}function fv(n,e){return{x:n.x-e.x,y:n.y-e.y}}function wd({point:n},e){return{point:n,delta:fv(n,My(e)),offset:fv(n,Aw(e)),velocity:Rw(e,.1)}}function Aw(n){return n[0]}function My(n){return n[n.length-1]}function Rw(n,e){if(n.length<2)return{x:0,y:0};let t=n.length-1,r=null;const o=My(n);for(;t>=0&&(r=n[t],!(o.timestamp-r.timestamp>Sr(e)));)t--;if(!r)return{x:0,y:0};const l=Mr(o.timestamp-r.timestamp);if(l===0)return{x:0,y:0};const u={x:(o.x-r.x)/l,y:(o.y-r.y)/l};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}const Ey=1e-4,Cw=1-Ey,Pw=1+Ey,Ty=.01,bw=0-Ty,Lw=0+Ty;function hi(n){return n.max-n.min}function Dw(n,e,t){return Math.abs(n-e)<=t}function dv(n,e,t,r=.5){n.origin=r,n.originPoint=Qt(e.min,e.max,n.origin),n.scale=hi(t)/hi(e),n.translate=Qt(t.min,t.max,n.origin)-n.originPoint,(n.scale>=Cw&&n.scale<=Pw||isNaN(n.scale))&&(n.scale=1),(n.translate>=bw&&n.translate<=Lw||isNaN(n.translate))&&(n.translate=0)}function qa(n,e,t,r){dv(n.x,e.x,t.x,r?r.originX:void 0),dv(n.y,e.y,t.y,r?r.originY:void 0)}function hv(n,e,t){n.min=t.min+e.min,n.max=n.min+hi(e)}function Nw(n,e,t){hv(n.x,e.x,t.x),hv(n.y,e.y,t.y)}function pv(n,e,t){n.min=e.min-t.min,n.max=n.min+hi(e)}function Ka(n,e,t){pv(n.x,e.x,t.x),pv(n.y,e.y,t.y)}function Iw(n,{min:e,max:t},r){return e!==void 0&&n<e?n=r?Qt(e,n,r.min):Math.max(n,e):t!==void 0&&n>t&&(n=r?Qt(t,n,r.max):Math.min(n,t)),n}function mv(n,e,t){return{min:e!==void 0?n.min+e:void 0,max:t!==void 0?n.max+t-(n.max-n.min):void 0}}function Uw(n,{top:e,left:t,bottom:r,right:o}){return{x:mv(n.x,t,o),y:mv(n.y,e,r)}}function gv(n,e){let t=e.min-n.min,r=e.max-n.max;return e.max-e.min<n.max-n.min&&([t,r]=[r,t]),{min:t,max:r}}function Fw(n,e){return{x:gv(n.x,e.x),y:gv(n.y,e.y)}}function Ow(n,e){let t=.5;const r=hi(n),o=hi(e);return o>r?t=Is(e.min,e.max-r,n.min):r>o&&(t=Is(n.min,n.max-o,e.min)),ir(0,1,t)}function kw(n,e){const t={};return e.min!==void 0&&(t.min=e.min-n.min),e.max!==void 0&&(t.max=e.max-n.min),t}const _h=.35;function Bw(n=_h){return n===!1?n=0:n===!0&&(n=_h),{x:vv(n,"left","right"),y:vv(n,"top","bottom")}}function vv(n,e,t){return{min:_v(n,e),max:_v(n,t)}}function _v(n,e){return typeof n=="number"?n:n[e]||0}const xv=()=>({translate:0,scale:1,origin:0,originPoint:0}),bo=()=>({x:xv(),y:xv()}),yv=()=>({min:0,max:0}),dn=()=>({x:yv(),y:yv()});function Ei(n){return[n("x"),n("y")]}function wy({top:n,left:e,right:t,bottom:r}){return{x:{min:e,max:t},y:{min:n,max:r}}}function zw({x:n,y:e}){return{top:e.min,right:n.max,bottom:e.max,left:n.min}}function Vw(n,e){if(!e)return n;const t=e({x:n.left,y:n.top}),r=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:r.y,right:r.x}}function Ad(n){return n===void 0||n===1}function xh({scale:n,scaleX:e,scaleY:t}){return!Ad(n)||!Ad(e)||!Ad(t)}function As(n){return xh(n)||Ay(n)||n.z||n.rotate||n.rotateX||n.rotateY||n.skewX||n.skewY}function Ay(n){return Sv(n.x)||Sv(n.y)}function Sv(n){return n&&n!=="0%"}function mc(n,e,t){const r=n-t,o=e*r;return t+o}function Mv(n,e,t,r,o){return o!==void 0&&(n=mc(n,o,r)),mc(n,t,r)+e}function yh(n,e=0,t=1,r,o){n.min=Mv(n.min,e,t,r,o),n.max=Mv(n.max,e,t,r,o)}function Ry(n,{x:e,y:t}){yh(n.x,e.translate,e.scale,e.originPoint),yh(n.y,t.translate,t.scale,t.originPoint)}const Ev=.999999999999,Tv=1.0000000000001;function Hw(n,e,t,r=!1){const o=t.length;if(!o)return;e.x=e.y=1;let l,u;for(let f=0;f<o;f++){l=t[f],u=l.projectionDelta;const{visualElement:h}=l.options;h&&h.props.style&&h.props.style.display==="contents"||(r&&l.options.layoutScroll&&l.scroll&&l!==l.root&&Do(n,{x:-l.scroll.offset.x,y:-l.scroll.offset.y}),u&&(e.x*=u.x.scale,e.y*=u.y.scale,Ry(n,u)),r&&As(l.latestValues)&&Do(n,l.latestValues))}e.x<Tv&&e.x>Ev&&(e.x=1),e.y<Tv&&e.y>Ev&&(e.y=1)}function Lo(n,e){n.min=n.min+e,n.max=n.max+e}function wv(n,e,t,r,o=.5){const l=Qt(n.min,n.max,o);yh(n,e,t,l,r)}function Do(n,e){wv(n.x,e.x,e.scaleX,e.scale,e.originX),wv(n.y,e.y,e.scaleY,e.scale,e.originY)}function Cy(n,e){return wy(Vw(n.getBoundingClientRect(),e))}function Gw(n,e,t){const r=Cy(n,t),{scroll:o}=e;return o&&(Lo(r.x,o.offset.x),Lo(r.y,o.offset.y)),r}const Py=({current:n})=>n?n.ownerDocument.defaultView:null,Ww=new WeakMap;class Xw{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=dn(),this.visualElement=e}start(e,{snapToCursor:t=!1}={}){const{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;const o=m=>{const{dragSnapToOrigin:g}=this.getProps();g?this.pauseAnimation():this.stopAnimation(),t&&this.snapToCursor(ml(m).point)},l=(m,g)=>{const{drag:v,dragPropagation:x,onDragStart:E}=this.getProps();if(v&&!x&&(this.openDragLock&&this.openDragLock(),this.openDragLock=kT(v),!this.openDragLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Ei(S=>{let y=this.getAxisMotionValue(S).get()||0;if(Qi.test(y)){const{projection:w}=this.visualElement;if(w&&w.layout){const N=w.layout.layoutBox[S];N&&(y=hi(N)*(parseFloat(y)/100))}}this.originPoint[S]=y}),E&&Nt.postRender(()=>E(m,g)),ch(this.visualElement,"transform");const{animationState:T}=this.visualElement;T&&T.setActive("whileDrag",!0)},u=(m,g)=>{const{dragPropagation:v,dragDirectionLock:x,onDirectionLock:E,onDrag:T}=this.getProps();if(!v&&!this.openDragLock)return;const{offset:S}=g;if(x&&this.currentDirection===null){this.currentDirection=jw(S),this.currentDirection!==null&&E&&E(this.currentDirection);return}this.updateAxis("x",g.point,S),this.updateAxis("y",g.point,S),this.visualElement.render(),T&&T(m,g)},f=(m,g)=>this.stop(m,g),h=()=>Ei(m=>{var g;return this.getAnimationState(m)==="paused"&&((g=this.getAxisMotionValue(m).animation)===null||g===void 0?void 0:g.play())}),{dragSnapToOrigin:d}=this.getProps();this.panSession=new Sy(e,{onSessionStart:o,onStart:l,onMove:u,onSessionEnd:f,resumeAnimation:h},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:d,contextWindow:Py(this.visualElement)})}stop(e,t){const r=this.isDragging;if(this.cancel(),!r)return;const{velocity:o}=t;this.startAnimation(o);const{onDragEnd:l}=this.getProps();l&&Nt.postRender(()=>l(e,t))}cancel(){this.isDragging=!1;const{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive("whileDrag",!1)}updateAxis(e,t,r){const{drag:o}=this.getProps();if(!r||!Ru(e,o,this.currentDirection))return;const l=this.getAxisMotionValue(e);let u=this.originPoint[e]+r[e];this.constraints&&this.constraints[e]&&(u=Iw(u,this.constraints[e],this.elastic[e])),l.set(u)}resolveConstraints(){var e;const{dragConstraints:t,dragElastic:r}=this.getProps(),o=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(e=this.visualElement.projection)===null||e===void 0?void 0:e.layout,l=this.constraints;t&&Co(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&o?this.constraints=Uw(o.layoutBox,t):this.constraints=!1,this.elastic=Bw(r),l!==this.constraints&&o&&this.constraints&&!this.hasMutatedConstraints&&Ei(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=kw(o.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!Co(e))return!1;const r=e.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;const l=Gw(r,o.root,this.visualElement.getTransformPagePoint());let u=Fw(o.layout.layoutBox,l);if(t){const f=t(zw(u));this.hasMutatedConstraints=!!f,f&&(u=wy(f))}return u}startAnimation(e){const{drag:t,dragMomentum:r,dragElastic:o,dragTransition:l,dragSnapToOrigin:u,onDragTransitionEnd:f}=this.getProps(),h=this.constraints||{},d=Ei(m=>{if(!Ru(m,t,this.currentDirection))return;let g=h&&h[m]||{};u&&(g={min:0,max:0});const v=o?200:1e6,x=o?40:1e7,E={type:"inertia",velocity:r?e[m]:0,bounceStiffness:v,bounceDamping:x,timeConstant:750,restDelta:1,restSpeed:10,...l,...g};return this.startAxisValueAnimation(m,E)});return Promise.all(d).then(f)}startAxisValueAnimation(e,t){const r=this.getAxisMotionValue(e);return ch(this.visualElement,e),r.start(Wp(e,r,0,t,this.visualElement,!1))}stopAnimation(){Ei(e=>this.getAxisMotionValue(e).stop())}pauseAnimation(){Ei(e=>{var t;return(t=this.getAxisMotionValue(e).animation)===null||t===void 0?void 0:t.pause()})}getAnimationState(e){var t;return(t=this.getAxisMotionValue(e).animation)===null||t===void 0?void 0:t.state}getAxisMotionValue(e){const t=`_drag${e.toUpperCase()}`,r=this.visualElement.getProps(),o=r[t];return o||this.visualElement.getValue(e,(r.initial?r.initial[e]:void 0)||0)}snapToCursor(e){Ei(t=>{const{drag:r}=this.getProps();if(!Ru(t,r,this.currentDirection))return;const{projection:o}=this.visualElement,l=this.getAxisMotionValue(t);if(o&&o.layout){const{min:u,max:f}=o.layout.layoutBox[t];l.set(e[t]-Qt(u,f,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:t}=this.getProps(),{projection:r}=this.visualElement;if(!Co(t)||!r||!this.constraints)return;this.stopAnimation();const o={x:0,y:0};Ei(u=>{const f=this.getAxisMotionValue(u);if(f&&this.constraints!==!1){const h=f.get();o[u]=Ow({min:h,max:h},this.constraints[u])}});const{transformTemplate:l}=this.visualElement.getProps();this.visualElement.current.style.transform=l?l({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.resolveConstraints(),Ei(u=>{if(!Ru(u,e,null))return;const f=this.getAxisMotionValue(u),{min:h,max:d}=this.constraints[u];f.set(Qt(h,d,o[u]))})}addListeners(){if(!this.visualElement.current)return;Ww.set(this.visualElement,this);const e=this.visualElement.current,t=Ya(e,"pointerdown",h=>{const{drag:d,dragListener:m=!0}=this.getProps();d&&m&&this.start(h)}),r=()=>{const{dragConstraints:h}=this.getProps();Co(h)&&h.current&&(this.constraints=this.resolveRefConstraints())},{projection:o}=this.visualElement,l=o.addEventListener("measure",r);o&&!o.layout&&(o.root&&o.root.updateScroll(),o.updateLayout()),Nt.read(r);const u=sl(window,"resize",()=>this.scalePositionWithinConstraints()),f=o.addEventListener("didUpdate",(({delta:h,hasLayoutChanged:d})=>{this.isDragging&&d&&(Ei(m=>{const g=this.getAxisMotionValue(m);g&&(this.originPoint[m]+=h[m].translate,g.set(g.get()+h[m].translate))}),this.visualElement.render())}));return()=>{u(),t(),l(),f&&f()}}getProps(){const e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:r=!1,dragPropagation:o=!1,dragConstraints:l=!1,dragElastic:u=_h,dragMomentum:f=!0}=e;return{...e,drag:t,dragDirectionLock:r,dragPropagation:o,dragConstraints:l,dragElastic:u,dragMomentum:f}}}function Ru(n,e,t){return(e===!0||e===n)&&(t===null||t===n)}function jw(n,e=10){let t=null;return Math.abs(n.y)>e?t="y":Math.abs(n.x)>e&&(t="x"),t}class Yw extends ss{constructor(e){super(e),this.removeGroupControls=Yn,this.removeListeners=Yn,this.controls=new Xw(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Yn}unmount(){this.removeGroupControls(),this.removeListeners()}}const Av=n=>(e,t)=>{n&&Nt.postRender(()=>n(e,t))};class qw extends ss{constructor(){super(...arguments),this.removePointerDownListener=Yn}onPointerDown(e){this.session=new Sy(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Py(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:t,onPan:r,onPanEnd:o}=this.node.getProps();return{onSessionStart:Av(e),onStart:Av(t),onMove:r,onEnd:(l,u)=>{delete this.session,o&&Nt.postRender(()=>o(l,u))}}}mount(){this.removePointerDownListener=Ya(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}const Ju={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function Rv(n,e){return e.max===e.min?0:n/(e.max-e.min)*100}const Da={correct:(n,e)=>{if(!e.target)return n;if(typeof n=="string")if(st.test(n))n=parseFloat(n);else return n;const t=Rv(n,e.target.x),r=Rv(n,e.target.y);return`${t}% ${r}%`}},Kw={correct:(n,{treeScale:e,projectionDelta:t})=>{const r=n,o=ns.parse(n);if(o.length>5)return r;const l=ns.createTransformer(n),u=typeof o[0]!="number"?1:0,f=t.x.scale*e.x,h=t.y.scale*e.y;o[0+u]/=f,o[1+u]/=h;const d=Qt(f,h,.5);return typeof o[2+u]=="number"&&(o[2+u]/=d),typeof o[3+u]=="number"&&(o[3+u]/=d),l(o)}};class $w extends De.Component{componentDidMount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r,layoutId:o}=this.props,{projection:l}=e;xT(Zw),l&&(t.group&&t.group.add(l),r&&r.register&&o&&r.register(l),l.root.didUpdate(),l.addEventListener("animationComplete",()=>{this.safeToRemove()}),l.setOptions({...l.options,onExitComplete:()=>this.safeToRemove()})),Ju.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:t,visualElement:r,drag:o,isPresent:l}=this.props,u=r.projection;return u&&(u.isPresent=l,o||e.layoutDependency!==t||t===void 0?u.willUpdate():this.safeToRemove(),e.isPresent!==l&&(l?u.promote():u.relegate()||Nt.postRender(()=>{const f=u.getStack();(!f||!f.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:e}=this.props.visualElement;e&&(e.root.didUpdate(),xp.postRender(()=>{!e.currentAnimation&&e.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r}=this.props,{projection:o}=e;o&&(o.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(o),r&&r.deregister&&r.deregister(o))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function by(n){const[e,t]=ux(),r=De.useContext(hp);return B.jsx($w,{...n,layoutGroup:r,switchLayoutGroup:De.useContext(vx),isPresent:e,safeToRemove:t})}const Zw={borderRadius:{...Da,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:Da,borderTopRightRadius:Da,borderBottomLeftRadius:Da,borderBottomRightRadius:Da,boxShadow:Kw};function Jw(n,e,t){const r=bn(n)?n:$i(n);return r.start(Wp("",r,e,t)),r.animation}function Qw(n){return n instanceof SVGElement&&n.tagName!=="svg"}const eA=(n,e)=>n.depth-e.depth;class tA{constructor(){this.children=[],this.isDirty=!1}add(e){Np(this.children,e),this.isDirty=!0}remove(e){Ip(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(eA),this.isDirty=!1,this.children.forEach(e)}}function nA(n,e){const t=er.now(),r=({timestamp:o})=>{const l=o-t;l>=e&&(nr(r),n(l-e))};return Nt.read(r,!0),()=>nr(r)}const Ly=["TopLeft","TopRight","BottomLeft","BottomRight"],iA=Ly.length,Cv=n=>typeof n=="string"?parseFloat(n):n,Pv=n=>typeof n=="number"||st.test(n);function rA(n,e,t,r,o,l){o?(n.opacity=Qt(0,t.opacity!==void 0?t.opacity:1,sA(r)),n.opacityExit=Qt(e.opacity!==void 0?e.opacity:1,0,oA(r))):l&&(n.opacity=Qt(e.opacity!==void 0?e.opacity:1,t.opacity!==void 0?t.opacity:1,r));for(let u=0;u<iA;u++){const f=`border${Ly[u]}Radius`;let h=bv(e,f),d=bv(t,f);if(h===void 0&&d===void 0)continue;h||(h=0),d||(d=0),h===0||d===0||Pv(h)===Pv(d)?(n[f]=Math.max(Qt(Cv(h),Cv(d),r),0),(Qi.test(d)||Qi.test(h))&&(n[f]+="%")):n[f]=d}(e.rotate||t.rotate)&&(n.rotate=Qt(e.rotate||0,t.rotate||0,r))}function bv(n,e){return n[e]!==void 0?n[e]:n.borderRadius}const sA=Dy(0,.5,qx),oA=Dy(.5,.95,Yn);function Dy(n,e,t){return r=>r<n?0:r>e?1:t(Is(n,e,r))}function Lv(n,e){n.min=e.min,n.max=e.max}function yi(n,e){Lv(n.x,e.x),Lv(n.y,e.y)}function Dv(n,e){n.translate=e.translate,n.scale=e.scale,n.originPoint=e.originPoint,n.origin=e.origin}function Nv(n,e,t,r,o){return n-=e,n=mc(n,1/t,r),o!==void 0&&(n=mc(n,1/o,r)),n}function aA(n,e=0,t=1,r=.5,o,l=n,u=n){if(Qi.test(e)&&(e=parseFloat(e),e=Qt(u.min,u.max,e/100)-u.min),typeof e!="number")return;let f=Qt(l.min,l.max,r);n===l&&(f-=e),n.min=Nv(n.min,e,t,f,o),n.max=Nv(n.max,e,t,f,o)}function Iv(n,e,[t,r,o],l,u){aA(n,e[t],e[r],e[o],e.scale,l,u)}const lA=["x","scaleX","originX"],uA=["y","scaleY","originY"];function Uv(n,e,t,r){Iv(n.x,e,lA,t?t.x:void 0,r?r.x:void 0),Iv(n.y,e,uA,t?t.y:void 0,r?r.y:void 0)}function Fv(n){return n.translate===0&&n.scale===1}function Ny(n){return Fv(n.x)&&Fv(n.y)}function Ov(n,e){return n.min===e.min&&n.max===e.max}function cA(n,e){return Ov(n.x,e.x)&&Ov(n.y,e.y)}function kv(n,e){return Math.round(n.min)===Math.round(e.min)&&Math.round(n.max)===Math.round(e.max)}function Iy(n,e){return kv(n.x,e.x)&&kv(n.y,e.y)}function Bv(n){return hi(n.x)/hi(n.y)}function zv(n,e){return n.translate===e.translate&&n.scale===e.scale&&n.originPoint===e.originPoint}class fA{constructor(){this.members=[]}add(e){Np(this.members,e),e.scheduleRender()}remove(e){if(Ip(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const t=this.members[this.members.length-1];t&&this.promote(t)}}relegate(e){const t=this.members.findIndex(o=>e===o);if(t===0)return!1;let r;for(let o=t;o>=0;o--){const l=this.members[o];if(l.isPresent!==!1){r=l;break}}return r?(this.promote(r),!0):!1}promote(e,t){const r=this.lead;if(e!==r&&(this.prevLead=r,this.lead=e,e.show(),r)){r.instance&&r.scheduleRender(),e.scheduleRender(),e.resumeFrom=r,t&&(e.resumeFrom.preserveOpacity=!0),r.snapshot&&(e.snapshot=r.snapshot,e.snapshot.latestValues=r.animationValues||r.latestValues),e.root&&e.root.isUpdating&&(e.isLayoutDirty=!0);const{crossfade:o}=e.options;o===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(e=>{const{options:t,resumingFrom:r}=e;t.onExitComplete&&t.onExitComplete(),r&&r.options.onExitComplete&&r.options.onExitComplete()})}scheduleRender(){this.members.forEach(e=>{e.instance&&e.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}function dA(n,e,t){let r="";const o=n.x.translate/e.x,l=n.y.translate/e.y,u=(t==null?void 0:t.z)||0;if((o||l||u)&&(r=`translate3d(${o}px, ${l}px, ${u}px) `),(e.x!==1||e.y!==1)&&(r+=`scale(${1/e.x}, ${1/e.y}) `),t){const{transformPerspective:d,rotate:m,rotateX:g,rotateY:v,skewX:x,skewY:E}=t;d&&(r=`perspective(${d}px) ${r}`),m&&(r+=`rotate(${m}deg) `),g&&(r+=`rotateX(${g}deg) `),v&&(r+=`rotateY(${v}deg) `),x&&(r+=`skewX(${x}deg) `),E&&(r+=`skewY(${E}deg) `)}const f=n.x.scale*e.x,h=n.y.scale*e.y;return(f!==1||h!==1)&&(r+=`scale(${f}, ${h})`),r||"none"}const Rs={type:"projectionFrame",totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0},Ga=typeof window<"u"&&window.MotionDebug!==void 0,Rd=["","X","Y","Z"],hA={visibility:"hidden"},Vv=1e3;let pA=0;function Cd(n,e,t,r){const{latestValues:o}=e;o[n]&&(t[n]=o[n],e.setStaticValue(n,0),r&&(r[n]=0))}function Uy(n){if(n.hasCheckedOptimisedAppear=!0,n.root===n)return;const{visualElement:e}=n.options;if(!e)return;const t=Vx(e);if(window.MotionHasOptimisedAnimation(t,"transform")){const{layout:o,layoutId:l}=n.options;window.MotionCancelOptimisedAnimation(t,"transform",Nt,!(o||l))}const{parent:r}=n;r&&!r.hasCheckedOptimisedAppear&&Uy(r)}function Fy({attachResizeListener:n,defaultParent:e,measureScroll:t,checkIsScrollRoot:r,resetTransform:o}){return class{constructor(u={},f=e==null?void 0:e()){this.id=pA++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,Ga&&(Rs.totalNodes=Rs.resolvedTargetDeltas=Rs.recalculatedProjection=0),this.nodes.forEach(vA),this.nodes.forEach(MA),this.nodes.forEach(EA),this.nodes.forEach(_A),Ga&&window.MotionDebug.record(Rs)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=f?f.root||f:this,this.path=f?[...f.path,f]:[],this.parent=f,this.depth=f?f.depth+1:0;for(let h=0;h<this.path.length;h++)this.path[h].shouldResetTransform=!0;this.root===this&&(this.nodes=new tA)}addEventListener(u,f){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new Up),this.eventHandlers.get(u).add(f)}notifyListeners(u,...f){const h=this.eventHandlers.get(u);h&&h.notify(...f)}hasListeners(u){return this.eventHandlers.has(u)}mount(u,f=this.root.hasTreeAnimated){if(this.instance)return;this.isSVG=Qw(u),this.instance=u;const{layoutId:h,layout:d,visualElement:m}=this.options;if(m&&!m.current&&m.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),f&&(d||h)&&(this.isLayoutDirty=!0),n){let g;const v=()=>this.root.updateBlockedByResize=!1;n(u,()=>{this.root.updateBlockedByResize=!0,g&&g(),g=nA(v,250),Ju.hasAnimatedSinceResize&&(Ju.hasAnimatedSinceResize=!1,this.nodes.forEach(Gv))})}h&&this.root.registerSharedNode(h,this),this.options.animate!==!1&&m&&(h||d)&&this.addEventListener("didUpdate",({delta:g,hasLayoutChanged:v,hasRelativeTargetChanged:x,layout:E})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const T=this.options.transition||m.getDefaultTransition()||CA,{onLayoutAnimationStart:S,onLayoutAnimationComplete:y}=m.getProps(),w=!this.targetLayout||!Iy(this.targetLayout,E)||x,N=!v&&x;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||N||v&&(w||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(g,N);const b={...Pp(T,"layout"),onPlay:S,onComplete:y};(m.shouldReduceMotion||this.options.layoutRoot)&&(b.delay=0,b.type=!1),this.startAnimation(b)}else v||Gv(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=E})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,nr(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(TA),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&Uy(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let m=0;m<this.path.length;m++){const g=this.path[m];g.shouldResetTransform=!0,g.updateScroll("snapshot"),g.options.layoutRoot&&g.willUpdate(!1)}const{layoutId:f,layout:h}=this.options;if(f===void 0&&!h)return;const d=this.getTransformTemplate();this.prevTransformTemplateValue=d?d(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(Hv);return}this.isUpdating||this.nodes.forEach(yA),this.isUpdating=!1,this.nodes.forEach(SA),this.nodes.forEach(mA),this.nodes.forEach(gA),this.clearAllSnapshots();const f=er.now();Mn.delta=ir(0,1e3/60,f-Mn.timestamp),Mn.timestamp=f,Mn.isProcessing=!0,_d.update.process(Mn),_d.preRender.process(Mn),_d.render.process(Mn),Mn.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,xp.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(xA),this.sharedNodes.forEach(wA)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,Nt.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){Nt.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure())}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let h=0;h<this.path.length;h++)this.path[h].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutCorrected=dn(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:f}=this.options;f&&f.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let f=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(f=!1),f){const h=r(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:h,offset:t(this.instance),wasRoot:this.scroll?this.scroll.isRoot:h}}}resetTransform(){if(!o)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,f=this.projectionDelta&&!Ny(this.projectionDelta),h=this.getTransformTemplate(),d=h?h(this.latestValues,""):void 0,m=d!==this.prevTransformTemplateValue;u&&(f||As(this.latestValues)||m)&&(o(this.instance,d),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const f=this.measurePageBox();let h=this.removeElementScroll(f);return u&&(h=this.removeTransform(h)),PA(h),{animationId:this.root.animationId,measuredBox:f,layoutBox:h,latestValues:{},source:this.id}}measurePageBox(){var u;const{visualElement:f}=this.options;if(!f)return dn();const h=f.measureViewportBox();if(!(((u=this.scroll)===null||u===void 0?void 0:u.wasRoot)||this.path.some(bA))){const{scroll:m}=this.root;m&&(Lo(h.x,m.offset.x),Lo(h.y,m.offset.y))}return h}removeElementScroll(u){var f;const h=dn();if(yi(h,u),!((f=this.scroll)===null||f===void 0)&&f.wasRoot)return h;for(let d=0;d<this.path.length;d++){const m=this.path[d],{scroll:g,options:v}=m;m!==this.root&&g&&v.layoutScroll&&(g.wasRoot&&yi(h,u),Lo(h.x,g.offset.x),Lo(h.y,g.offset.y))}return h}applyTransform(u,f=!1){const h=dn();yi(h,u);for(let d=0;d<this.path.length;d++){const m=this.path[d];!f&&m.options.layoutScroll&&m.scroll&&m!==m.root&&Do(h,{x:-m.scroll.offset.x,y:-m.scroll.offset.y}),As(m.latestValues)&&Do(h,m.latestValues)}return As(this.latestValues)&&Do(h,this.latestValues),h}removeTransform(u){const f=dn();yi(f,u);for(let h=0;h<this.path.length;h++){const d=this.path[h];if(!d.instance||!As(d.latestValues))continue;xh(d.latestValues)&&d.updateSnapshot();const m=dn(),g=d.measurePageBox();yi(m,g),Uv(f,d.latestValues,d.snapshot?d.snapshot.layoutBox:void 0,m)}return As(this.latestValues)&&Uv(f,this.latestValues),f}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Mn.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var f;const h=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=h.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=h.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=h.isSharedProjectionDirty);const d=!!this.resumingFrom||this!==h;if(!(u||d&&this.isSharedProjectionDirty||this.isProjectionDirty||!((f=this.parent)===null||f===void 0)&&f.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:g,layoutId:v}=this.options;if(!(!this.layout||!(g||v))){if(this.resolvedRelativeTargetAt=Mn.timestamp,!this.targetDelta&&!this.relativeTarget){const x=this.getClosestProjectingParent();x&&x.layout&&this.animationProgress!==1?(this.relativeParent=x,this.forceRelativeParentToResolveTarget(),this.relativeTarget=dn(),this.relativeTargetOrigin=dn(),Ka(this.relativeTargetOrigin,this.layout.layoutBox,x.layout.layoutBox),yi(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(!(!this.relativeTarget&&!this.targetDelta)){if(this.target||(this.target=dn(),this.targetWithTransforms=dn()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),Nw(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):yi(this.target,this.layout.layoutBox),Ry(this.target,this.targetDelta)):yi(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){this.attemptToResolveRelativeTarget=!1;const x=this.getClosestProjectingParent();x&&!!x.resumingFrom==!!this.resumingFrom&&!x.options.layoutScroll&&x.target&&this.animationProgress!==1?(this.relativeParent=x,this.forceRelativeParentToResolveTarget(),this.relativeTarget=dn(),this.relativeTargetOrigin=dn(),Ka(this.relativeTargetOrigin,this.target,x.target),yi(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}Ga&&Rs.resolvedTargetDeltas++}}}getClosestProjectingParent(){if(!(!this.parent||xh(this.parent.latestValues)||Ay(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){var u;const f=this.getLead(),h=!!this.resumingFrom||this!==f;let d=!0;if((this.isProjectionDirty||!((u=this.parent)===null||u===void 0)&&u.isProjectionDirty)&&(d=!1),h&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(d=!1),this.resolvedRelativeTargetAt===Mn.timestamp&&(d=!1),d)return;const{layout:m,layoutId:g}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(m||g))return;yi(this.layoutCorrected,this.layout.layoutBox);const v=this.treeScale.x,x=this.treeScale.y;Hw(this.layoutCorrected,this.treeScale,this.path,h),f.layout&&!f.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(f.target=f.layout.layoutBox,f.targetWithTransforms=dn());const{target:E}=f;if(!E){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Dv(this.prevProjectionDelta.x,this.projectionDelta.x),Dv(this.prevProjectionDelta.y,this.projectionDelta.y)),qa(this.projectionDelta,this.layoutCorrected,E,this.latestValues),(this.treeScale.x!==v||this.treeScale.y!==x||!zv(this.projectionDelta.x,this.prevProjectionDelta.x)||!zv(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",E)),Ga&&Rs.recalculatedProjection++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var f;if((f=this.options.visualElement)===null||f===void 0||f.scheduleRender(),u){const h=this.getStack();h&&h.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=bo(),this.projectionDelta=bo(),this.projectionDeltaWithTransform=bo()}setAnimationOrigin(u,f=!1){const h=this.snapshot,d=h?h.latestValues:{},m={...this.latestValues},g=bo();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!f;const v=dn(),x=h?h.source:void 0,E=this.layout?this.layout.source:void 0,T=x!==E,S=this.getStack(),y=!S||S.members.length<=1,w=!!(T&&!y&&this.options.crossfade===!0&&!this.path.some(RA));this.animationProgress=0;let N;this.mixTargetDelta=b=>{const L=b/1e3;Wv(g.x,u.x,L),Wv(g.y,u.y,L),this.setTargetDelta(g),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Ka(v,this.layout.layoutBox,this.relativeParent.layout.layoutBox),AA(this.relativeTarget,this.relativeTargetOrigin,v,L),N&&cA(this.relativeTarget,N)&&(this.isProjectionDirty=!1),N||(N=dn()),yi(N,this.relativeTarget)),T&&(this.animationValues=m,rA(m,d,this.latestValues,L,w,y)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=L},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){this.notifyListeners("animationStart"),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&(nr(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=Nt.update(()=>{Ju.hasAnimatedSinceResize=!0,this.currentAnimation=Jw(0,Vv,{...u,onUpdate:f=>{this.mixTargetDelta(f),u.onUpdate&&u.onUpdate(f)},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(Vv),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:f,target:h,layout:d,latestValues:m}=u;if(!(!f||!h||!d)){if(this!==u&&this.layout&&d&&Oy(this.options.animationType,this.layout.layoutBox,d.layoutBox)){h=this.target||dn();const g=hi(this.layout.layoutBox.x);h.x.min=u.target.x.min,h.x.max=h.x.min+g;const v=hi(this.layout.layoutBox.y);h.y.min=u.target.y.min,h.y.max=h.y.min+v}yi(f,h),Do(f,m),qa(this.projectionDeltaWithTransform,this.layoutCorrected,f,m)}}registerSharedNode(u,f){this.sharedNodes.has(u)||this.sharedNodes.set(u,new fA),this.sharedNodes.get(u).add(f);const d=f.options.initialPromotionConfig;f.promote({transition:d?d.transition:void 0,preserveFollowOpacity:d&&d.shouldPreserveFollowOpacity?d.shouldPreserveFollowOpacity(f):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var u;const{layoutId:f}=this.options;return f?((u=this.getStack())===null||u===void 0?void 0:u.lead)||this:this}getPrevLead(){var u;const{layoutId:f}=this.options;return f?(u=this.getStack())===null||u===void 0?void 0:u.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:f,preserveFollowOpacity:h}={}){const d=this.getStack();d&&d.promote(this,h),u&&(this.projectionDelta=void 0,this.needsReset=!0),f&&this.setOptions({transition:f})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let f=!1;const{latestValues:h}=u;if((h.z||h.rotate||h.rotateX||h.rotateY||h.rotateZ||h.skewX||h.skewY)&&(f=!0),!f)return;const d={};h.z&&Cd("z",u,d,this.animationValues);for(let m=0;m<Rd.length;m++)Cd(`rotate${Rd[m]}`,u,d,this.animationValues),Cd(`skew${Rd[m]}`,u,d,this.animationValues);u.render();for(const m in d)u.setStaticValue(m,d[m]),this.animationValues&&(this.animationValues[m]=d[m]);u.scheduleRender()}getProjectionStyles(u){var f,h;if(!this.instance||this.isSVG)return;if(!this.isVisible)return hA;const d={visibility:""},m=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,d.opacity="",d.pointerEvents=$u(u==null?void 0:u.pointerEvents)||"",d.transform=m?m(this.latestValues,""):"none",d;const g=this.getLead();if(!this.projectionDelta||!this.layout||!g.target){const T={};return this.options.layoutId&&(T.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,T.pointerEvents=$u(u==null?void 0:u.pointerEvents)||""),this.hasProjected&&!As(this.latestValues)&&(T.transform=m?m({},""):"none",this.hasProjected=!1),T}const v=g.animationValues||g.latestValues;this.applyTransformsToTarget(),d.transform=dA(this.projectionDeltaWithTransform,this.treeScale,v),m&&(d.transform=m(v,d.transform));const{x,y:E}=this.projectionDelta;d.transformOrigin=`${x.origin*100}% ${E.origin*100}% 0`,g.animationValues?d.opacity=g===this?(h=(f=v.opacity)!==null&&f!==void 0?f:this.latestValues.opacity)!==null&&h!==void 0?h:1:this.preserveOpacity?this.latestValues.opacity:v.opacityExit:d.opacity=g===this?v.opacity!==void 0?v.opacity:"":v.opacityExit!==void 0?v.opacityExit:0;for(const T in cc){if(v[T]===void 0)continue;const{correct:S,applyTo:y}=cc[T],w=d.transform==="none"?v[T]:S(v[T],g);if(y){const N=y.length;for(let b=0;b<N;b++)d[y[b]]=w}else d[T]=w}return this.options.layoutId&&(d.pointerEvents=g===this?$u(u==null?void 0:u.pointerEvents)||"":"none"),d}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var f;return(f=u.currentAnimation)===null||f===void 0?void 0:f.stop()}),this.root.nodes.forEach(Hv),this.root.sharedNodes.clear()}}}function mA(n){n.updateLayout()}function gA(n){var e;const t=((e=n.resumeFrom)===null||e===void 0?void 0:e.snapshot)||n.snapshot;if(n.isLead()&&n.layout&&t&&n.hasListeners("didUpdate")){const{layoutBox:r,measuredBox:o}=n.layout,{animationType:l}=n.options,u=t.source!==n.layout.source;l==="size"?Ei(g=>{const v=u?t.measuredBox[g]:t.layoutBox[g],x=hi(v);v.min=r[g].min,v.max=v.min+x}):Oy(l,t.layoutBox,r)&&Ei(g=>{const v=u?t.measuredBox[g]:t.layoutBox[g],x=hi(r[g]);v.max=v.min+x,n.relativeTarget&&!n.currentAnimation&&(n.isProjectionDirty=!0,n.relativeTarget[g].max=n.relativeTarget[g].min+x)});const f=bo();qa(f,r,t.layoutBox);const h=bo();u?qa(h,n.applyTransform(o,!0),t.measuredBox):qa(h,r,t.layoutBox);const d=!Ny(f);let m=!1;if(!n.resumeFrom){const g=n.getClosestProjectingParent();if(g&&!g.resumeFrom){const{snapshot:v,layout:x}=g;if(v&&x){const E=dn();Ka(E,t.layoutBox,v.layoutBox);const T=dn();Ka(T,r,x.layoutBox),Iy(E,T)||(m=!0),g.options.layoutRoot&&(n.relativeTarget=T,n.relativeTargetOrigin=E,n.relativeParent=g)}}}n.notifyListeners("didUpdate",{layout:r,snapshot:t,delta:h,layoutDelta:f,hasLayoutChanged:d,hasRelativeTargetChanged:m})}else if(n.isLead()){const{onExitComplete:r}=n.options;r&&r()}n.options.transition=void 0}function vA(n){Ga&&Rs.totalNodes++,n.parent&&(n.isProjecting()||(n.isProjectionDirty=n.parent.isProjectionDirty),n.isSharedProjectionDirty||(n.isSharedProjectionDirty=!!(n.isProjectionDirty||n.parent.isProjectionDirty||n.parent.isSharedProjectionDirty)),n.isTransformDirty||(n.isTransformDirty=n.parent.isTransformDirty))}function _A(n){n.isProjectionDirty=n.isSharedProjectionDirty=n.isTransformDirty=!1}function xA(n){n.clearSnapshot()}function Hv(n){n.clearMeasurements()}function yA(n){n.isLayoutDirty=!1}function SA(n){const{visualElement:e}=n.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),n.resetTransform()}function Gv(n){n.finishAnimation(),n.targetDelta=n.relativeTarget=n.target=void 0,n.isProjectionDirty=!0}function MA(n){n.resolveTargetDelta()}function EA(n){n.calcProjection()}function TA(n){n.resetSkewAndRotation()}function wA(n){n.removeLeadSnapshot()}function Wv(n,e,t){n.translate=Qt(e.translate,0,t),n.scale=Qt(e.scale,1,t),n.origin=e.origin,n.originPoint=e.originPoint}function Xv(n,e,t,r){n.min=Qt(e.min,t.min,r),n.max=Qt(e.max,t.max,r)}function AA(n,e,t,r){Xv(n.x,e.x,t.x,r),Xv(n.y,e.y,t.y,r)}function RA(n){return n.animationValues&&n.animationValues.opacityExit!==void 0}const CA={duration:.45,ease:[.4,0,.1,1]},jv=n=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(n),Yv=jv("applewebkit/")&&!jv("chrome/")?Math.round:Yn;function qv(n){n.min=Yv(n.min),n.max=Yv(n.max)}function PA(n){qv(n.x),qv(n.y)}function Oy(n,e,t){return n==="position"||n==="preserve-aspect"&&!Dw(Bv(e),Bv(t),.2)}function bA(n){var e;return n!==n.root&&((e=n.scroll)===null||e===void 0?void 0:e.wasRoot)}const LA=Fy({attachResizeListener:(n,e)=>sl(n,"resize",e),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),Pd={current:void 0},ky=Fy({measureScroll:n=>({x:n.scrollLeft,y:n.scrollTop}),defaultParent:()=>{if(!Pd.current){const n=new LA({});n.mount(window),n.setOptions({layoutScroll:!0}),Pd.current=n}return Pd.current},resetTransform:(n,e)=>{n.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:n=>window.getComputedStyle(n).position==="fixed"}),DA={pan:{Feature:qw},drag:{Feature:Yw,ProjectionNode:ky,MeasureLayout:by}};function Kv(n,e,t){const{props:r}=n;n.animationState&&r.whileHover&&n.animationState.setActive("whileHover",t==="Start");const o="onHover"+t,l=r[o];l&&Nt.postRender(()=>l(e,ml(e)))}class NA extends ss{mount(){const{current:e}=this.node;e&&(this.unmount=NT(e,t=>(Kv(this.node,t,"Start"),r=>Kv(this.node,r,"End"))))}unmount(){}}class IA extends ss{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=pl(sl(this.node.current,"focus",()=>this.onFocus()),sl(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function $v(n,e,t){const{props:r}=n;n.animationState&&r.whileTap&&n.animationState.setActive("whileTap",t==="Start");const o="onTap"+(t==="End"?"":t),l=r[o];l&&Nt.postRender(()=>l(e,ml(e)))}class UA extends ss{mount(){const{current:e}=this.node;e&&(this.unmount=OT(e,t=>($v(this.node,t,"Start"),(r,{success:o})=>$v(this.node,r,o?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}}const Sh=new WeakMap,bd=new WeakMap,FA=n=>{const e=Sh.get(n.target);e&&e(n)},OA=n=>{n.forEach(FA)};function kA({root:n,...e}){const t=n||document;bd.has(t)||bd.set(t,{});const r=bd.get(t),o=JSON.stringify(e);return r[o]||(r[o]=new IntersectionObserver(OA,{root:n,...e})),r[o]}function BA(n,e,t){const r=kA(e);return Sh.set(n,t),r.observe(n),()=>{Sh.delete(n),r.unobserve(n)}}const zA={some:0,all:1};class VA extends ss{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:e={}}=this.node.getProps(),{root:t,margin:r,amount:o="some",once:l}=e,u={root:t?t.current:void 0,rootMargin:r,threshold:typeof o=="number"?o:zA[o]},f=h=>{const{isIntersecting:d}=h;if(this.isInView===d||(this.isInView=d,l&&!d&&this.hasEnteredView))return;d&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",d);const{onViewportEnter:m,onViewportLeave:g}=this.node.getProps(),v=d?m:g;v&&v(h)};return BA(this.node.current,u,f)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:t}=this.node;["amount","margin","root"].some(HA(e,t))&&this.startObserver()}unmount(){}}function HA({viewport:n={}},{viewport:e={}}={}){return t=>n[t]!==e[t]}const GA={inView:{Feature:VA},tap:{Feature:UA},focus:{Feature:IA},hover:{Feature:NA}},WA={layout:{ProjectionNode:ky,MeasureLayout:by}},Mh={current:null},By={current:!1};function XA(){if(By.current=!0,!!pp)if(window.matchMedia){const n=window.matchMedia("(prefers-reduced-motion)"),e=()=>Mh.current=n.matches;n.addListener(e),e()}else Mh.current=!1}const jA=[...ly,Gn,ns],YA=n=>jA.find(ay(n)),Zv=new WeakMap;function qA(n,e,t){for(const r in e){const o=e[r],l=t[r];if(bn(o))n.addValue(r,o);else if(bn(l))n.addValue(r,$i(o,{owner:n}));else if(l!==o)if(n.hasValue(r)){const u=n.getValue(r);u.liveStyle===!0?u.jump(o):u.hasAnimated||u.set(o)}else{const u=n.getStaticValue(r);n.addValue(r,$i(u!==void 0?u:o,{owner:n}))}}for(const r in t)e[r]===void 0&&n.removeValue(r);return e}const Jv=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];class KA{scrapeMotionValuesFromProps(e,t,r){return{}}constructor({parent:e,props:t,presenceContext:r,reducedMotionConfig:o,blockInitialAnimation:l,visualState:u},f={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=Hp,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const x=er.now();this.renderScheduledAt<x&&(this.renderScheduledAt=x,Nt.render(this.render,!1,!0))};const{latestValues:h,renderState:d,onUpdate:m}=u;this.onUpdate=m,this.latestValues=h,this.baseTarget={...h},this.initialValues=t.initial?{...h}:{},this.renderState=d,this.parent=e,this.props=t,this.presenceContext=r,this.depth=e?e.depth+1:0,this.reducedMotionConfig=o,this.options=f,this.blockInitialAnimation=!!l,this.isControllingVariants=Cc(t),this.isVariantNode=mx(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:g,...v}=this.scrapeMotionValuesFromProps(t,{},this);for(const x in v){const E=v[x];h[x]!==void 0&&bn(E)&&E.set(h[x],!1)}}mount(e){this.current=e,Zv.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((t,r)=>this.bindToMotionValue(r,t)),By.current||XA(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:Mh.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){Zv.delete(this.current),this.projection&&this.projection.unmount(),nr(this.notifyUpdate),nr(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(const e in this.events)this.events[e].clear();for(const e in this.features){const t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}bindToMotionValue(e,t){this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)();const r=ks.has(e),o=t.on("change",f=>{this.latestValues[e]=f,this.props.onUpdate&&Nt.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0)}),l=t.on("renderRequest",this.scheduleRender);let u;window.MotionCheckAppearSync&&(u=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{o(),l(),u&&u(),t.owner&&t.stop()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in Oo){const t=Oo[e];if(!t)continue;const{isEnabled:r,Feature:o}=t;if(!this.features[e]&&o&&r(this.props)&&(this.features[e]=new o(this)),this.features[e]){const l=this.features[e];l.isMounted?l.update():(l.mount(),l.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):dn()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let r=0;r<Jv.length;r++){const o=Jv[r];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);const l="on"+o,u=e[l];u&&(this.propEventSubscriptions[o]=this.on(o,u))}this.prevMotionValues=qA(this,this.scrapeMotionValuesFromProps(e,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue(),this.onUpdate&&this.onUpdate(this)}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){const r=this.values.get(e);t!==r&&(r&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);const t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let r=this.values.get(e);return r===void 0&&t!==void 0&&(r=$i(t===null?void 0:t,{owner:this}),this.addValue(e,r)),r}readValue(e,t){var r;let o=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:(r=this.getBaseTargetFromProps(this.props,e))!==null&&r!==void 0?r:this.readValueFromInstance(this.current,e,this.options);return o!=null&&(typeof o=="string"&&(sy(o)||$x(o))?o=parseFloat(o):!YA(o)&&ns.test(t)&&(o=ny(e,t)),this.setBaseTarget(e,bn(o)?o.get():o)),bn(o)?o.get():o}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){var t;const{initial:r}=this.props;let o;if(typeof r=="string"||typeof r=="object"){const u=Sp(this.props,r,(t=this.presenceContext)===null||t===void 0?void 0:t.custom);u&&(o=u[e])}if(r&&o!==void 0)return o;const l=this.getBaseTargetFromProps(this.props,e);return l!==void 0&&!bn(l)?l:this.initialValues[e]!==void 0&&o===void 0?void 0:this.baseTarget[e]}on(e,t){return this.events[e]||(this.events[e]=new Up),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}}class zy extends KA{constructor(){super(...arguments),this.KeyframeResolver=uy}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){return e.style?e.style[t]:void 0}removeValueFromRenderState(e,{vars:t,style:r}){delete t[e],delete r[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;bn(e)&&(this.childSubscription=e.on("change",t=>{this.current&&(this.current.textContent=`${t}`)}))}}function $A(n){return window.getComputedStyle(n)}class ZA extends zy{constructor(){super(...arguments),this.type="html",this.renderInstance=Tx}readValueFromInstance(e,t){if(ks.has(t)){const r=Vp(t);return r&&r.default||0}else{const r=$A(e),o=(Sx(t)?r.getPropertyValue(t):r[t])||0;return typeof o=="string"?o.trim():o}}measureInstanceViewportBox(e,{transformPagePoint:t}){return Cy(e,t)}build(e,t,r){Tp(e,t,r.transformTemplate)}scrapeMotionValuesFromProps(e,t,r){return Cp(e,t,r)}}class JA extends zy{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=dn}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(ks.has(t)){const r=Vp(t);return r&&r.default||0}return t=wx.has(t)?t:_p(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,r){return Cx(e,t,r)}build(e,t,r){wp(e,t,this.isSVGTag,r.transformTemplate)}renderInstance(e,t,r,o){Ax(e,t,r,o)}mount(e){this.isSVGTag=Rp(e.tagName),super.mount(e)}}const QA=(n,e)=>yp(n)?new JA(e):new ZA(e,{allowProjection:n!==De.Fragment}),eR=CT({...Ew,...GA,...DA,...WA},QA),pt=GE(eR);function Vy(n,e){let t;const r=()=>{const{currentTime:o}=e,u=(o===null?0:o.value)/100;t!==u&&n(u),t=u};return Nt.update(r,!0),()=>nr(r)}const Qu=new WeakMap;let Kr;function tR(n,e){if(e){const{inlineSize:t,blockSize:r}=e[0];return{width:t,height:r}}else return n instanceof SVGElement&&"getBBox"in n?n.getBBox():{width:n.offsetWidth,height:n.offsetHeight}}function nR({target:n,contentRect:e,borderBoxSize:t}){var r;(r=Qu.get(n))===null||r===void 0||r.forEach(o=>{o({target:n,contentSize:e,get size(){return tR(n,t)}})})}function iR(n){n.forEach(nR)}function rR(){typeof ResizeObserver>"u"||(Kr=new ResizeObserver(iR))}function sR(n,e){Kr||rR();const t=Ox(n);return t.forEach(r=>{let o=Qu.get(r);o||(o=new Set,Qu.set(r,o)),o.add(e),Kr==null||Kr.observe(r)}),()=>{t.forEach(r=>{const o=Qu.get(r);o==null||o.delete(e),o!=null&&o.size||Kr==null||Kr.unobserve(r)})}}const ec=new Set;let $a;function oR(){$a=()=>{const n={width:window.innerWidth,height:window.innerHeight},e={target:window,size:n,contentSize:n};ec.forEach(t=>t(e))},window.addEventListener("resize",$a)}function aR(n){return ec.add(n),$a||oR(),()=>{ec.delete(n),!ec.size&&$a&&($a=void 0)}}function lR(n,e){return typeof n=="function"?aR(n):sR(n,e)}const uR=50,Qv=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),cR=()=>({time:0,x:Qv(),y:Qv()}),fR={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function e_(n,e,t,r){const o=t[e],{length:l,position:u}=fR[e],f=o.current,h=t.time;o.current=n[`scroll${u}`],o.scrollLength=n[`scroll${l}`]-n[`client${l}`],o.offset.length=0,o.offset[0]=0,o.offset[1]=o.scrollLength,o.progress=Is(0,o.scrollLength,o.current);const d=r-h;o.velocity=d>uR?0:Fp(o.current-f,d)}function dR(n,e,t){e_(n,"x",e,t),e_(n,"y",e,t),e.time=t}function hR(n,e){const t={x:0,y:0};let r=n;for(;r&&r!==e;)if(r instanceof HTMLElement)t.x+=r.offsetLeft,t.y+=r.offsetTop,r=r.offsetParent;else if(r.tagName==="svg"){const o=r.getBoundingClientRect();r=r.parentElement;const l=r.getBoundingClientRect();t.x+=o.left-l.left,t.y+=o.top-l.top}else if(r instanceof SVGGraphicsElement){const{x:o,y:l}=r.getBBox();t.x+=o,t.y+=l;let u=null,f=r.parentNode;for(;!u;)f.tagName==="svg"&&(u=f),f=r.parentNode;r=u}else break;return t}const Eh={start:0,center:.5,end:1};function t_(n,e,t=0){let r=0;if(n in Eh&&(n=Eh[n]),typeof n=="string"){const o=parseFloat(n);n.endsWith("px")?r=o:n.endsWith("%")?n=o/100:n.endsWith("vw")?r=o/100*document.documentElement.clientWidth:n.endsWith("vh")?r=o/100*document.documentElement.clientHeight:n=o}return typeof n=="number"&&(r=e*n),t+r}const pR=[0,0];function mR(n,e,t,r){let o=Array.isArray(n)?n:pR,l=0,u=0;return typeof n=="number"?o=[n,n]:typeof n=="string"&&(n=n.trim(),n.includes(" ")?o=n.split(" "):o=[n,Eh[n]?n:"0"]),l=t_(o[0],t,r),u=t_(o[1],e),l-u}const gR={All:[[0,0],[1,1]]},vR={x:0,y:0};function _R(n){return"getBBox"in n&&n.tagName!=="svg"?n.getBBox():{width:n.clientWidth,height:n.clientHeight}}function xR(n,e,t){const{offset:r=gR.All}=t,{target:o=n,axis:l="y"}=t,u=l==="y"?"height":"width",f=o!==n?hR(o,n):vR,h=o===n?{width:n.scrollWidth,height:n.scrollHeight}:_R(o),d={width:n.clientWidth,height:n.clientHeight};e[l].offset.length=0;let m=!e[l].interpolate;const g=r.length;for(let v=0;v<g;v++){const x=mR(r[v],d[u],h[u],f[l]);!m&&x!==e[l].interpolatorOffsets[v]&&(m=!0),e[l].offset[v]=x}m&&(e[l].interpolate=gy(e[l].offset,vy(r),{clamp:!1}),e[l].interpolatorOffsets=[...e[l].offset]),e[l].progress=ir(0,1,e[l].interpolate(e[l].current))}function yR(n,e=n,t){if(t.x.targetOffset=0,t.y.targetOffset=0,e!==n){let r=e;for(;r&&r!==n;)t.x.targetOffset+=r.offsetLeft,t.y.targetOffset+=r.offsetTop,r=r.offsetParent}t.x.targetLength=e===n?e.scrollWidth:e.clientWidth,t.y.targetLength=e===n?e.scrollHeight:e.clientHeight,t.x.containerLength=n.clientWidth,t.y.containerLength=n.clientHeight}function SR(n,e,t,r={}){return{measure:()=>yR(n,r.target,t),update:o=>{dR(n,t,o),(r.offset||r.target)&&xR(n,t,r)},notify:()=>e(t)}}const Na=new WeakMap,n_=new WeakMap,Ld=new WeakMap,i_=n=>n===document.documentElement?window:n;function Xp(n,{container:e=document.documentElement,...t}={}){let r=Ld.get(e);r||(r=new Set,Ld.set(e,r));const o=cR(),l=SR(e,n,o,t);if(r.add(l),!Na.has(e)){const f=()=>{for(const v of r)v.measure()},h=()=>{for(const v of r)v.update(Mn.timestamp)},d=()=>{for(const v of r)v.notify()},m=()=>{Nt.read(f,!1,!0),Nt.read(h,!1,!0),Nt.update(d,!1,!0)};Na.set(e,m);const g=i_(e);window.addEventListener("resize",m,{passive:!0}),e!==document.documentElement&&n_.set(e,lR(e,m)),g.addEventListener("scroll",m,{passive:!0})}const u=Na.get(e);return Nt.read(u,!1,!0),()=>{var f;nr(u);const h=Ld.get(e);if(!h||(h.delete(l),h.size))return;const d=Na.get(e);Na.delete(e),d&&(i_(e).removeEventListener("scroll",d),(f=n_.get(e))===null||f===void 0||f(),window.removeEventListener("resize",d))}}function MR({source:n,container:e,axis:t="y"}){n&&(e=n);const r={value:0},o=Xp(l=>{r.value=l[t].progress*100},{container:e,axis:t});return{currentTime:r,cancel:o}}const Dd=new Map;function Hy({source:n,container:e=document.documentElement,axis:t="y"}={}){n&&(e=n),Dd.has(e)||Dd.set(e,{});const r=Dd.get(e);return r[t]||(r[t]=Lx()?new ScrollTimeline({source:e,axis:t}):MR({source:e,axis:t})),r[t]}function ER(n){return n.length===2}function Gy(n){return n&&(n.target||n.offset)}function TR(n,e){return ER(n)||Gy(e)?Xp(t=>{n(t[e.axis].progress,t)},e):Vy(n,Hy(e))}function wR(n,e){if(n.flatten(),Gy(e))return n.pause(),Xp(t=>{n.time=n.duration*t[e.axis].progress},e);{const t=Hy(e);return n.attachTimeline?n.attachTimeline(t,r=>(r.pause(),Vy(o=>{r.time=r.duration*o},t))):Yn}}function AR(n,{axis:e="y",...t}={}){const r={axis:e,...t};return typeof n=="function"?TR(n,r):wR(n,r)}function r_(n,e){UE(!!(!e||e.current))}const RR=()=>({scrollX:$i(0),scrollY:$i(0),scrollXProgress:$i(0),scrollYProgress:$i(0)});function CR({container:n,target:e,layoutEffect:t=!0,...r}={}){const o=Go(RR);return(t?wc:De.useEffect)(()=>(r_("target",e),r_("container",n),AR((u,{x:f,y:h})=>{o.scrollX.set(f.current),o.scrollXProgress.set(f.progress),o.scrollY.set(h.current),o.scrollYProgress.set(h.progress)},{...r,container:(n==null?void 0:n.current)||void 0,target:(e==null?void 0:e.current)||void 0})),[n,e,JSON.stringify(r.offset)]),o}function PR(n){const e=Go(()=>$i(n)),{isStatic:t}=De.useContext(Ns);if(t){const[,r]=De.useState(n);De.useEffect(()=>e.on("change",r),[])}return e}function s_(n){return typeof n=="number"?n:parseFloat(n)}function bR(n,e={}){const{isStatic:t}=De.useContext(Ns),r=De.useRef(null),o=PR(bn(n)?s_(n.get()):n),l=De.useRef(o.get()),u=De.useRef(()=>{}),f=()=>{const d=r.current;d&&d.time===0&&d.sample(Mn.delta),h(),r.current=$1({keyframes:[o.get(),l.current],velocity:o.getVelocity(),type:"spring",restDelta:.001,restSpeed:.01,...e,onUpdate:u.current})},h=()=>{r.current&&r.current.stop()};return De.useInsertionEffect(()=>o.attach((d,m)=>t?m(d):(l.current=d,u.current=m,Nt.update(f),o.get()),h),[JSON.stringify(e)]),wc(()=>{if(bn(n))return n.on("change",d=>o.set(s_(d)))},[o]),o}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LR=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Wy=(...n)=>n.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var DR={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NR=De.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...f},h)=>De.createElement("svg",{ref:h,...DR,width:e,height:e,stroke:n,strokeWidth:r?Number(t)*24/Number(e):t,className:Wy("lucide",o),...f},[...u.map(([d,m])=>De.createElement(d,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xt=(n,e)=>{const t=De.forwardRef(({className:r,...o},l)=>De.createElement(NR,{ref:l,iconNode:e,className:Wy(`lucide-${LR(n)}`,r),...o}));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IR=Xt("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UR=Xt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fo=Xt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FR=Xt("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OR=Xt("BadgeCheck",[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=Xt("BrainCircuit",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M9 13a4.5 4.5 0 0 0 3-4",key:"10igwf"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M12 13h4",key:"1ku699"}],["path",{d:"M12 18h6a2 2 0 0 1 2 2v1",key:"105ag5"}],["path",{d:"M12 8h8",key:"1lhi5i"}],["path",{d:"M16 8V5a2 2 0 0 1 2-2",key:"u6izg6"}],["circle",{cx:"16",cy:"13",r:".5",key:"ry7gng"}],["circle",{cx:"18",cy:"3",r:".5",key:"1aiba7"}],["circle",{cx:"20",cy:"21",r:".5",key:"yhc1fs"}],["circle",{cx:"20",cy:"8",r:".5",key:"1e43v0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kR=Xt("BriefcaseBusiness",[["path",{d:"M12 12h.01",key:"1mp3jc"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2",key:"1ksdt3"}],["path",{d:"M22 13a18.15 18.15 0 0 1-20 0",key:"12hx5q"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BR=Xt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Za=Xt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zR=Xt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VR=Xt("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HR=Xt("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o_=Xt("Github",[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jy=Xt("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GR=Xt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a_=Xt("Linkedin",[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nd=Xt("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WR=Xt("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XR=Xt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jR=Xt("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yy=Xt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YR=Xt("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gc=Xt("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l_=Xt("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qR=Xt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jp="187",KR=0,u_=1,$R=2,tc=1,ZR=2,Wa=3,Us=0,ni=1,xr=2,Io=0,Ja=1,c_=2,f_=3,d_=4,JR=5,Ro=100,QR=101,eC=102,tC=103,nC=104,iC=200,rC=201,sC=202,oC=203,qy=204,Ky=205,aC=206,lC=207,uC=208,cC=209,fC=210,dC=211,hC=212,pC=213,mC=214,Th=0,wh=1,Ah=2,ol=3,Rh=4,Ch=5,Ph=6,bh=7,$y=0,gC=1,vC=2,Er=0,Zy=1,Jy=2,Qy=3,Yp=4,eS=5,tS=6,nS=7,iS=300,Bo=301,al=302,Id=303,Ud=304,Lh=1e3,yr=1001,Dh=1002,Nn=1003,_C=1004,Cu=1005,ti=1006,Fd=1007,Qr=1008,di=1009,rS=1010,sS=1011,ll=1012,qp=1013,rr=1014,Zi=1015,sr=1016,Kp=1017,$p=1018,zo=1020,oS=35902,aS=35899,lS=1021,uS=1022,Ji=1023,is=1026,es=1027,cS=1028,Zp=1029,Fs=1030,Jp=1031,Qp=1033,nc=33776,ic=33777,rc=33778,sc=33779,Nh=35840,Ih=35841,Uh=35842,Fh=35843,Oh=36196,kh=37492,Bh=37496,zh=37488,Vh=37489,vc=37490,Hh=37491,Gh=37808,Wh=37809,Xh=37810,jh=37811,Yh=37812,qh=37813,Kh=37814,$h=37815,Zh=37816,Jh=37817,Qh=37818,ep=37819,tp=37820,np=37821,ip=36492,rp=36494,sp=36495,op=36283,ap=36284,_c=36285,lp=36286,xC=3200,up=0,yC=1,Jr="",fi="srgb",xc="srgb-linear",yc="linear",Ft="srgb",Od=7680,SC=519,MC=512,EC=513,TC=514,fS=515,wC=516,AC=517,dS=518,hS=519,RC=35044,h_="300 es",Oi=2e3,ul=2001;function CC(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Sc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function PC(){const n=Sc("canvas");return n.style.display="block",n}const p_={};function m_(...n){const e="THREE."+n.shift();console.log(e,...n)}function pS(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ot(...n){n=pS(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Dt(...n){n=pS(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Uo(...n){const e=n.join(" ");e in p_||(p_[e]=!0,ot(...n))}function bC(n,e,t){return new Promise(function(r,o){function l(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const LC={[Th]:Th,[Ah]:Ph,[Rh]:Rh,[ol]:Ch,[wh]:wh,[Ph]:Ah,[bh]:bh,[Ch]:ol};class Bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let g_=1234567;const Qa=Math.PI/180,cl=180/Math.PI;function jo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[r&255]+Vn[r>>8&255]+Vn[r>>16&255]+Vn[r>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function em(n,e){return(n%e+e)%e}function DC(n,e,t,r,o){return r+(n-e)*(o-r)/(t-e)}function NC(n,e,t){return n!==e?(t-n)/(e-n):0}function el(n,e,t){return(1-t)*n+t*e}function IC(n,e,t,r){return el(n,e,1-Math.exp(-t*r))}function UC(n,e=1){return e-Math.abs(em(n,e*2)-e)}function FC(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function OC(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function kC(n,e){return n+Math.floor(Math.random()*(e-n+1))}function BC(n,e){return n+Math.random()*(e-n)}function zC(n){return n*(.5-Math.random())}function VC(n){n!==void 0&&(g_=n);let e=g_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function HC(n){return n*Qa}function GC(n){return n*cl}function WC(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function XC(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mS(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jC(n,e,t,r,o){const l=Math.cos,u=Math.sin,f=l(t/2),h=u(t/2),d=l((e+r)/2),m=u((e+r)/2),g=l((e-r)/2),v=u((e-r)/2),x=l((r-e)/2),E=u((r-e)/2);switch(o){case"XYX":n.set(f*m,h*g,h*v,f*d);break;case"YZY":n.set(h*v,f*m,h*g,f*d);break;case"ZXZ":n.set(h*g,h*v,f*m,f*d);break;case"XZX":n.set(f*m,h*E,h*x,f*d);break;case"YXY":n.set(h*x,f*m,h*E,f*d);break;case"ZYZ":n.set(h*E,h*x,f*m,f*d);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function tm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gS(n,e){if(e.constructor===Float32Array)return n;const t=tm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function vS(n,e){if(e.constructor===Float32Array)return n;const t=tm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const li={DEG2RAD:Qa,RAD2DEG:cl,generateUUID:jo,clamp:_t,euclideanModulo:em,mapLinear:DC,inverseLerp:NC,lerp:el,damp:IC,pingpong:UC,smoothstep:FC,smootherstep:OC,randInt:kC,randFloat:BC,randFloatSpread:zC,seededRandom:VC,degToRad:HC,radToDeg:GC,isPowerOfTwo:WC,ceilPowerOfTwo:XC,floorPowerOfTwo:mS,setQuaternionFromProperEuler:jC,normalize:vS,denormalize:gS},am=class am{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(_t(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(_t(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};am.prototype.isVector2=!0;let Et=am;class Yo{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,f){let h=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3],v=l[u+0],x=l[u+1],E=l[u+2],T=l[u+3];if(g!==T||h!==v||d!==x||m!==E){let S=h*v+d*x+m*E+g*T;S<0&&(v=-v,x=-x,E=-E,T=-T,S=-S);let y=1-f;if(S<.9995){const w=Math.acos(S),N=Math.sin(w);y=Math.sin(y*w)/N,f=Math.sin(f*w)/N,h=h*y+v*f,d=d*y+x*f,m=m*y+E*f,g=g*y+T*f}else{h=h*y+v*f,d=d*y+x*f,m=m*y+E*f,g=g*y+T*f;const w=1/Math.sqrt(h*h+d*d+m*m+g*g);h*=w,d*=w,m*=w,g*=w}}e[t]=h,e[t+1]=d,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,o,l,u){const f=r[o],h=r[o+1],d=r[o+2],m=r[o+3],g=l[u],v=l[u+1],x=l[u+2],E=l[u+3];return e[t]=f*E+m*g+h*x-d*v,e[t+1]=h*E+m*v+d*g-f*x,e[t+2]=d*E+m*x+f*v-h*g,e[t+3]=m*E-f*g-h*v-d*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,f=Math.cos,h=Math.sin,d=f(r/2),m=f(o/2),g=f(l/2),v=h(r/2),x=h(o/2),E=h(l/2);switch(u){case"XYZ":this._x=v*m*g+d*x*E,this._y=d*x*g-v*m*E,this._z=d*m*E+v*x*g,this._w=d*m*g-v*x*E;break;case"YXZ":this._x=v*m*g+d*x*E,this._y=d*x*g-v*m*E,this._z=d*m*E-v*x*g,this._w=d*m*g+v*x*E;break;case"ZXY":this._x=v*m*g-d*x*E,this._y=d*x*g+v*m*E,this._z=d*m*E+v*x*g,this._w=d*m*g-v*x*E;break;case"ZYX":this._x=v*m*g-d*x*E,this._y=d*x*g+v*m*E,this._z=d*m*E-v*x*g,this._w=d*m*g+v*x*E;break;case"YZX":this._x=v*m*g+d*x*E,this._y=d*x*g+v*m*E,this._z=d*m*E-v*x*g,this._w=d*m*g-v*x*E;break;case"XZY":this._x=v*m*g-d*x*E,this._y=d*x*g-v*m*E,this._z=d*m*E+v*x*g,this._w=d*m*g+v*x*E;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],f=t[5],h=t[9],d=t[2],m=t[6],g=t[10],v=r+f+g;if(v>0){const x=.5/Math.sqrt(v+1);this._w=.25/x,this._x=(m-h)*x,this._y=(l-d)*x,this._z=(u-o)*x}else if(r>f&&r>g){const x=2*Math.sqrt(1+r-f-g);this._w=(m-h)/x,this._x=.25*x,this._y=(o+u)/x,this._z=(l+d)/x}else if(f>g){const x=2*Math.sqrt(1+f-r-g);this._w=(l-d)/x,this._x=(o+u)/x,this._y=.25*x,this._z=(h+m)/x}else{const x=2*Math.sqrt(1+g-r-f);this._w=(u-o)/x,this._x=(l+d)/x,this._y=(h+m)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,f=t._x,h=t._y,d=t._z,m=t._w;return this._x=r*m+u*f+o*d-l*h,this._y=o*m+u*h+l*f-r*d,this._z=l*m+u*d+r*h-o*f,this._w=u*m-r*f-o*h-l*d,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,u=e._w,f=this.dot(e);f<0&&(r=-r,o=-o,l=-l,u=-u,f=-f);let h=1-t;if(f<.9995){const d=Math.acos(f),m=Math.sin(d);h=Math.sin(h*d)/m,t=Math.sin(t*d)/m,this._x=this._x*h+r*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+u*t,this._onChangeCallback()}else this._x=this._x*h+r*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const lm=class lm{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(v_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(v_.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,f=e.z,h=e.w,d=2*(u*o-f*r),m=2*(f*t-l*o),g=2*(l*r-u*t);return this.x=t+h*d+u*g-f*m,this.y=r+h*m+f*d-l*g,this.z=o+h*g+l*m-u*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(_t(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,f=t.y,h=t.z;return this.x=o*h-l*f,this.y=l*u-r*h,this.z=r*f-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return kd.copy(this).projectOnVector(e),this.sub(kd)}reflect(e){return this.sub(kd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(_t(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lm.prototype.isVector3=!0;let oe=lm;const kd=new oe,v_=new Yo,um=class um{constructor(e,t,r,o,l,u,f,h,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,f,h,d)}set(e,t,r,o,l,u,f,h,d){const m=this.elements;return m[0]=e,m[1]=o,m[2]=f,m[3]=t,m[4]=l,m[5]=h,m[6]=r,m[7]=u,m[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],f=r[3],h=r[6],d=r[1],m=r[4],g=r[7],v=r[2],x=r[5],E=r[8],T=o[0],S=o[3],y=o[6],w=o[1],N=o[4],b=o[7],L=o[2],D=o[5],M=o[8];return l[0]=u*T+f*w+h*L,l[3]=u*S+f*N+h*D,l[6]=u*y+f*b+h*M,l[1]=d*T+m*w+g*L,l[4]=d*S+m*N+g*D,l[7]=d*y+m*b+g*M,l[2]=v*T+x*w+E*L,l[5]=v*S+x*N+E*D,l[8]=v*y+x*b+E*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],h=e[6],d=e[7],m=e[8];return t*u*m-t*f*d-r*l*m+r*f*h+o*l*d-o*u*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],h=e[6],d=e[7],m=e[8],g=m*u-f*d,v=f*h-m*l,x=d*l-u*h,E=t*g+r*v+o*x;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=g*T,e[1]=(o*d-m*r)*T,e[2]=(f*r-o*u)*T,e[3]=v*T,e[4]=(m*t-o*h)*T,e[5]=(o*l-f*t)*T,e[6]=x*T,e[7]=(r*h-d*t)*T,e[8]=(u*t-r*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,f){const h=Math.cos(l),d=Math.sin(l);return this.set(r*h,r*d,-r*(h*u+d*f)+u+e,-o*d,o*h,-o*(-d*u+h*f)+f+t,0,0,1),this}scale(e,t){return Uo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bd.makeScale(e,t)),this}rotate(e){return Uo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bd.makeRotation(-e)),this}translate(e,t){return Uo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};um.prototype.isMatrix3=!0;let ct=um;const Bd=new ct,__=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),x_=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function YC(){const n={enabled:!0,workingColorSpace:xc,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Ft&&(o.r=Tr(o.r),o.g=Tr(o.g),o.b=Tr(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ft&&(o.r=Fo(o.r),o.g=Fo(o.g),o.b=Fo(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Jr?yc:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return n.define({[xc]:{primaries:e,whitePoint:r,transfer:yc,toXYZ:__,fromXYZ:x_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:e,whitePoint:r,transfer:Ft,toXYZ:__,fromXYZ:x_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}}),n}const wt=YC();function Tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ho;class qC{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{ho===void 0&&(ho=Sc("canvas")),ho.width=e.width,ho.height=e.height;const o=ho.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=ho}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Sc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=Tr(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Tr(t[r]/255)*255):t[r]=Tr(t[r]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let KC=0;class nm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:KC++}),this.uuid=jo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?l.push(zd(o[u].image)):l.push(zd(o[u]))}else l=zd(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function zd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qC.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}let $C=0;const Vd=new oe;class qn extends Bs{constructor(e=qn.DEFAULT_IMAGE,t=qn.DEFAULT_MAPPING,r=yr,o=yr,l=ti,u=Qr,f=Ji,h=di,d=qn.DEFAULT_ANISOTROPY,m=Jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$C++}),this.uuid=jo(),this.name="",this.source=new nm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=d,this.format=f,this.internalFormat=null,this.type=h,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vd).x}get height(){return this.source.getSize(Vd).y}get depth(){return this.source.getSize(Vd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==iS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lh:e.x=e.x-Math.floor(e.x);break;case yr:e.x=e.x<0?0:1;break;case Dh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lh:e.y=e.y-Math.floor(e.y);break;case yr:e.y=e.y<0?0:1;break;case Dh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=iS;qn.DEFAULT_ANISOTROPY=1;const cm=class cm{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,d=h[0],m=h[4],g=h[8],v=h[1],x=h[5],E=h[9],T=h[2],S=h[6],y=h[10];if(Math.abs(m-v)<.01&&Math.abs(g-T)<.01&&Math.abs(E-S)<.01){if(Math.abs(m+v)<.1&&Math.abs(g+T)<.1&&Math.abs(E+S)<.1&&Math.abs(d+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const N=(d+1)/2,b=(x+1)/2,L=(y+1)/2,D=(m+v)/4,M=(g+T)/4,C=(E+S)/4;return N>b&&N>L?N<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(N),o=D/r,l=M/r):b>L?b<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(b),r=D/o,l=C/o):L<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(L),r=M/l,o=C/l),this.set(r,o,l,t),this}let w=Math.sqrt((S-E)*(S-E)+(g-T)*(g-T)+(v-m)*(v-m));return Math.abs(w)<.001&&(w=1),this.x=(S-E)/w,this.y=(g-T)/w,this.z=(v-m)/w,this.w=Math.acos((d+x+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(_t(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cm.prototype.isVector4=!0;let en=cm;class ZC extends Bs{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];const o=r.count;for(let l=0;l<o;l++)this.textures[l]=new qn({width:e,height:t,depth:r.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new nm(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tr extends ZC{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class _S extends qn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class JC extends qn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ec=class Ec{constructor(e,t,r,o,l,u,f,h,d,m,g,v,x,E,T,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,f,h,d,m,g,v,x,E,T,S)}set(e,t,r,o,l,u,f,h,d,m,g,v,x,E,T,S){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=o,y[1]=l,y[5]=u,y[9]=f,y[13]=h,y[2]=d,y[6]=m,y[10]=g,y[14]=v,y[3]=x,y[7]=E,y[11]=T,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ec().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/po.setFromMatrixColumn(e,0).length(),l=1/po.setFromMatrixColumn(e,1).length(),u=1/po.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),f=Math.sin(r),h=Math.cos(o),d=Math.sin(o),m=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const v=u*m,x=u*g,E=f*m,T=f*g;t[0]=h*m,t[4]=-h*g,t[8]=d,t[1]=x+E*d,t[5]=v-T*d,t[9]=-f*h,t[2]=T-v*d,t[6]=E+x*d,t[10]=u*h}else if(e.order==="YXZ"){const v=h*m,x=h*g,E=d*m,T=d*g;t[0]=v+T*f,t[4]=E*f-x,t[8]=u*d,t[1]=u*g,t[5]=u*m,t[9]=-f,t[2]=x*f-E,t[6]=T+v*f,t[10]=u*h}else if(e.order==="ZXY"){const v=h*m,x=h*g,E=d*m,T=d*g;t[0]=v-T*f,t[4]=-u*g,t[8]=E+x*f,t[1]=x+E*f,t[5]=u*m,t[9]=T-v*f,t[2]=-u*d,t[6]=f,t[10]=u*h}else if(e.order==="ZYX"){const v=u*m,x=u*g,E=f*m,T=f*g;t[0]=h*m,t[4]=E*d-x,t[8]=v*d+T,t[1]=h*g,t[5]=T*d+v,t[9]=x*d-E,t[2]=-d,t[6]=f*h,t[10]=u*h}else if(e.order==="YZX"){const v=u*h,x=u*d,E=f*h,T=f*d;t[0]=h*m,t[4]=T-v*g,t[8]=E*g+x,t[1]=g,t[5]=u*m,t[9]=-f*m,t[2]=-d*m,t[6]=x*g+E,t[10]=v-T*g}else if(e.order==="XZY"){const v=u*h,x=u*d,E=f*h,T=f*d;t[0]=h*m,t[4]=-g,t[8]=d*m,t[1]=v*g+T,t[5]=u*m,t[9]=x*g-E,t[2]=E*g-x,t[6]=f*m,t[10]=T*g+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(QC,e,eP)}lookAt(e,t,r){const o=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Gr.crossVectors(r,ui),Gr.lengthSq()===0&&(Math.abs(r.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Gr.crossVectors(r,ui)),Gr.normalize(),Pu.crossVectors(ui,Gr),o[0]=Gr.x,o[4]=Pu.x,o[8]=ui.x,o[1]=Gr.y,o[5]=Pu.y,o[9]=ui.y,o[2]=Gr.z,o[6]=Pu.z,o[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],f=r[4],h=r[8],d=r[12],m=r[1],g=r[5],v=r[9],x=r[13],E=r[2],T=r[6],S=r[10],y=r[14],w=r[3],N=r[7],b=r[11],L=r[15],D=o[0],M=o[4],C=o[8],V=o[12],F=o[1],W=o[5],K=o[9],re=o[13],z=o[2],se=o[6],fe=o[10],X=o[14],Z=o[3],q=o[7],$=o[11],U=o[15];return l[0]=u*D+f*F+h*z+d*Z,l[4]=u*M+f*W+h*se+d*q,l[8]=u*C+f*K+h*fe+d*$,l[12]=u*V+f*re+h*X+d*U,l[1]=m*D+g*F+v*z+x*Z,l[5]=m*M+g*W+v*se+x*q,l[9]=m*C+g*K+v*fe+x*$,l[13]=m*V+g*re+v*X+x*U,l[2]=E*D+T*F+S*z+y*Z,l[6]=E*M+T*W+S*se+y*q,l[10]=E*C+T*K+S*fe+y*$,l[14]=E*V+T*re+S*X+y*U,l[3]=w*D+N*F+b*z+L*Z,l[7]=w*M+N*W+b*se+L*q,l[11]=w*C+N*K+b*fe+L*$,l[15]=w*V+N*re+b*X+L*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],f=e[5],h=e[9],d=e[13],m=e[2],g=e[6],v=e[10],x=e[14],E=e[3],T=e[7],S=e[11],y=e[15],w=h*x-d*v,N=f*x-d*g,b=f*v-h*g,L=u*x-d*m,D=u*v-h*m,M=u*g-f*m;return t*(T*w-S*N+y*b)-r*(E*w-S*L+y*D)+o*(E*N-T*L+y*M)-l*(E*b-T*D+S*M)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],u=e[5],f=e[9],h=e[2],d=e[6],m=e[10];return t*(u*m-f*d)-r*(l*m-f*h)+o*(l*d-u*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],h=e[6],d=e[7],m=e[8],g=e[9],v=e[10],x=e[11],E=e[12],T=e[13],S=e[14],y=e[15],w=t*f-r*u,N=t*h-o*u,b=t*d-l*u,L=r*h-o*f,D=r*d-l*f,M=o*d-l*h,C=m*T-g*E,V=m*S-v*E,F=m*y-x*E,W=g*S-v*T,K=g*y-x*T,re=v*y-x*S,z=w*re-N*K+b*W+L*F-D*V+M*C;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const se=1/z;return e[0]=(f*re-h*K+d*W)*se,e[1]=(o*K-r*re-l*W)*se,e[2]=(T*M-S*D+y*L)*se,e[3]=(v*D-g*M-x*L)*se,e[4]=(h*F-u*re-d*V)*se,e[5]=(t*re-o*F+l*V)*se,e[6]=(S*b-E*M-y*N)*se,e[7]=(m*M-v*b+x*N)*se,e[8]=(u*K-f*F+d*C)*se,e[9]=(r*F-t*K-l*C)*se,e[10]=(E*D-T*b+y*w)*se,e[11]=(g*b-m*D-x*w)*se,e[12]=(f*V-u*W-h*C)*se,e[13]=(t*W-r*V+o*C)*se,e[14]=(T*N-E*L-S*w)*se,e[15]=(m*L-g*N+v*w)*se,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,f=e.y,h=e.z,d=l*u,m=l*f;return this.set(d*u+r,d*f-o*h,d*h+o*f,0,d*f+o*h,m*f+r,m*h-o*u,0,d*h-o*f,m*h+o*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,f=t._z,h=t._w,d=l+l,m=u+u,g=f+f,v=l*d,x=l*m,E=l*g,T=u*m,S=u*g,y=f*g,w=h*d,N=h*m,b=h*g,L=r.x,D=r.y,M=r.z;return o[0]=(1-(T+y))*L,o[1]=(x+b)*L,o[2]=(E-N)*L,o[3]=0,o[4]=(x-b)*D,o[5]=(1-(v+y))*D,o[6]=(S+w)*D,o[7]=0,o[8]=(E+N)*M,o[9]=(S-w)*M,o[10]=(1-(v+T))*M,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let u=po.set(o[0],o[1],o[2]).length();const f=po.set(o[4],o[5],o[6]).length(),h=po.set(o[8],o[9],o[10]).length();l<0&&(u=-u),Di.copy(this);const d=1/u,m=1/f,g=1/h;return Di.elements[0]*=d,Di.elements[1]*=d,Di.elements[2]*=d,Di.elements[4]*=m,Di.elements[5]*=m,Di.elements[6]*=m,Di.elements[8]*=g,Di.elements[9]*=g,Di.elements[10]*=g,t.setFromRotationMatrix(Di),r.x=u,r.y=f,r.z=h,this}makePerspective(e,t,r,o,l,u,f=Oi,h=!1){const d=this.elements,m=2*l/(t-e),g=2*l/(r-o),v=(t+e)/(t-e),x=(r+o)/(r-o);let E,T;if(h)E=l/(u-l),T=u*l/(u-l);else if(f===Oi)E=-(u+l)/(u-l),T=-2*u*l/(u-l);else if(f===ul)E=-u/(u-l),T=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return d[0]=m,d[4]=0,d[8]=v,d[12]=0,d[1]=0,d[5]=g,d[9]=x,d[13]=0,d[2]=0,d[6]=0,d[10]=E,d[14]=T,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,r,o,l,u,f=Oi,h=!1){const d=this.elements,m=2/(t-e),g=2/(r-o),v=-(t+e)/(t-e),x=-(r+o)/(r-o);let E,T;if(h)E=1/(u-l),T=u/(u-l);else if(f===Oi)E=-2/(u-l),T=-(u+l)/(u-l);else if(f===ul)E=-1/(u-l),T=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return d[0]=m,d[4]=0,d[8]=0,d[12]=v,d[1]=0,d[5]=g,d[9]=0,d[13]=x,d[2]=0,d[6]=0,d[10]=E,d[14]=T,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};Ec.prototype.isMatrix4=!0;let tn=Ec;const po=new oe,Di=new tn,QC=new oe(0,0,0),eP=new oe(1,1,1),Gr=new oe,Pu=new oe,ui=new oe,y_=new tn,S_=new Yo;class rs{constructor(e=0,t=0,r=0,o=rs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],f=o[8],h=o[1],d=o[5],m=o[9],g=o[2],v=o[6],x=o[10];switch(t){case"XYZ":this._y=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,x),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(v,d),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(f,x),this._z=Math.atan2(h,d)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(_t(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-u,d)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-_t(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,x),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,d));break;case"YZX":this._z=Math.asin(_t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,d),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(f,x));break;case"XZY":this._z=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,d),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-m,x),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return y_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(y_,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return S_.setFromEuler(this),this.setFromQuaternion(S_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rs.DEFAULT_ORDER="XYZ";class xS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tP=0;const M_=new oe,mo=new Yo,pr=new tn,bu=new oe,Ia=new oe,nP=new oe,iP=new Yo,E_=new oe(1,0,0),T_=new oe(0,1,0),w_=new oe(0,0,1),A_={type:"added"},rP={type:"removed"},go={type:"childadded",child:null},Hd={type:"childremoved",child:null};class In extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tP++}),this.uuid=jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const e=new oe,t=new rs,r=new Yo,o=new oe(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new tn},normalMatrix:{value:new ct}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.multiply(mo),this}rotateOnWorldAxis(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.premultiply(mo),this}rotateX(e){return this.rotateOnAxis(E_,e)}rotateY(e){return this.rotateOnAxis(T_,e)}rotateZ(e){return this.rotateOnAxis(w_,e)}translateOnAxis(e,t){return M_.copy(e).applyQuaternion(this.quaternion),this.position.add(M_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(E_,e)}translateY(e){return this.translateOnAxis(T_,e)}translateZ(e){return this.translateOnAxis(w_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?bu.copy(e):bu.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(Ia,bu,this.up):pr.lookAt(bu,Ia,this.up),this.quaternion.setFromRotationMatrix(pr),o&&(pr.extractRotation(o.matrixWorld),mo.setFromRotationMatrix(pr),this.quaternion.premultiply(mo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(A_),go.child=e,this.dispatchEvent(go),go.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rP),Hd.child=e,this.dispatchEvent(Hd),Hd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(A_),go.child=e,this.dispatchEvent(go),go.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,e,nP),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,iP,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let u=0,f=l.length;u<f;u++)l[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(f,h){return f[h.uuid]===void 0&&(f[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const h=f.shapes;if(Array.isArray(h))for(let d=0,m=h.length;d<m;d++){const g=h[d];l(e.shapes,g)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let h=0,d=this.material.length;h<d;h++)f.push(l(e.materials,this.material[h]));o.material=f}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const h=this.animations[f];o.animations.push(l(e.animations,h))}}if(t){const f=u(e.geometries),h=u(e.materials),d=u(e.textures),m=u(e.images),g=u(e.shapes),v=u(e.skeletons),x=u(e.animations),E=u(e.nodes);f.length>0&&(r.geometries=f),h.length>0&&(r.materials=h),d.length>0&&(r.textures=d),m.length>0&&(r.images=m),g.length>0&&(r.shapes=g),v.length>0&&(r.skeletons=v),x.length>0&&(r.animations=x),E.length>0&&(r.nodes=E)}return r.object=o,r;function u(f){const h=[];for(const d in f){const m=f[d];delete m.metadata,h.push(m)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}In.DEFAULT_UP=new oe(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ts extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sP={type:"move"};class Gd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const f=this._targetRay,h=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){u=!0;for(const T of e.hand.values()){const S=t.getJointPose(T,r),y=this._getHandJoint(d,T);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const m=d.joints["index-finger-tip"],g=d.joints["thumb-tip"],v=m.position.distanceTo(g.position),x=.02,E=.005;d.inputState.pinching&&v>x+E?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&v<=x-E&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));f!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(sP)))}return f!==null&&(f.visible=o!==null),h!==null&&(h.visible=l!==null),d!==null&&(d.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ts;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const yS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wr={h:0,s:0,l:0},Lu={h:0,s:0,l:0};function Wd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class xt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=wt.workingColorSpace){return this.r=e,this.g=t,this.b=r,wt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=wt.workingColorSpace){if(e=em(e,1),t=_t(t,0,1),r=_t(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Wd(u,l,e+1/3),this.g=Wd(u,l,e),this.b=Wd(u,l,e-1/3)}return wt.colorSpaceToWorking(this,o),this}setStyle(e,t=fi){function r(l){l!==void 0&&parseFloat(l)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fi){const r=yS[e.toLowerCase()];return r!==void 0?this.setHex(r,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}copyLinearToSRGB(e){return this.r=Fo(e.r),this.g=Fo(e.g),this.b=Fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fi){return wt.workingToColorSpace(Hn.copy(this),e),Math.round(_t(Hn.r*255,0,255))*65536+Math.round(_t(Hn.g*255,0,255))*256+Math.round(_t(Hn.b*255,0,255))}getHexString(e=fi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Hn.copy(this),t);const r=Hn.r,o=Hn.g,l=Hn.b,u=Math.max(r,o,l),f=Math.min(r,o,l);let h,d;const m=(f+u)/2;if(f===u)h=0,d=0;else{const g=u-f;switch(d=m<=.5?g/(u+f):g/(2-u-f),u){case r:h=(o-l)/g+(o<l?6:0);break;case o:h=(l-r)/g+2;break;case l:h=(r-o)/g+4;break}h/=6}return e.h=h,e.s=d,e.l=m,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=fi){wt.workingToColorSpace(Hn.copy(this),e);const t=Hn.r,r=Hn.g,o=Hn.b;return e!==fi?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Wr),this.setHSL(Wr.h+e,Wr.s+t,Wr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Wr),e.getHSL(Lu);const r=el(Wr.h,Lu.h,t),o=el(Wr.s,Lu.s,t),l=el(Wr.l,Lu.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new xt;xt.NAMES=yS;class oP extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ni=new oe,mr=new oe,Xd=new oe,gr=new oe,vo=new oe,_o=new oe,R_=new oe,jd=new oe,Yd=new oe,qd=new oe,Kd=new en,$d=new en,Zd=new en;class Fi{constructor(e=new oe,t=new oe,r=new oe){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Ni.subVectors(e,t),o.cross(Ni);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Ni.subVectors(o,t),mr.subVectors(r,t),Xd.subVectors(e,t);const u=Ni.dot(Ni),f=Ni.dot(mr),h=Ni.dot(Xd),d=mr.dot(mr),m=mr.dot(Xd),g=u*d-f*f;if(g===0)return l.set(0,0,0),null;const v=1/g,x=(d*h-f*m)*v,E=(u*m-f*h)*v;return l.set(1-x-E,E,x)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(e,t,r,o,l,u,f,h){return this.getBarycoord(e,t,r,o,gr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,gr.x),h.addScaledVector(u,gr.y),h.addScaledVector(f,gr.z),h)}static getInterpolatedAttribute(e,t,r,o,l,u){return Kd.setScalar(0),$d.setScalar(0),Zd.setScalar(0),Kd.fromBufferAttribute(e,t),$d.fromBufferAttribute(e,r),Zd.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Kd,l.x),u.addScaledVector($d,l.y),u.addScaledVector(Zd,l.z),u}static isFrontFacing(e,t,r,o){return Ni.subVectors(r,t),mr.subVectors(e,t),Ni.cross(mr).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Ni.cross(mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Fi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,f;vo.subVectors(o,r),_o.subVectors(l,r),jd.subVectors(e,r);const h=vo.dot(jd),d=_o.dot(jd);if(h<=0&&d<=0)return t.copy(r);Yd.subVectors(e,o);const m=vo.dot(Yd),g=_o.dot(Yd);if(m>=0&&g<=m)return t.copy(o);const v=h*g-m*d;if(v<=0&&h>=0&&m<=0&&h-m>0)return u=h/(h-m),t.copy(r).addScaledVector(vo,u);qd.subVectors(e,l);const x=vo.dot(qd),E=_o.dot(qd);if(E>=0&&x<=E)return t.copy(l);const T=x*d-h*E;if(T<=0&&d>=0&&E<=0)return f=d/(d-E),t.copy(r).addScaledVector(_o,f);const S=m*E-x*g;if(S<=0&&g-m>=0&&x-E>=0)return R_.subVectors(l,o),f=(g-m)/(g-m+(x-E)),t.copy(o).addScaledVector(R_,f);const y=1/(S+T+v);return u=T*y,f=v*y,t.copy(r).addScaledVector(vo,u).addScaledVector(_o,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class gl{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,f=l.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,Ii):Ii.fromBufferAttribute(l,u),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Du.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Du.copy(r.boundingBox)),Du.applyMatrix4(e.matrixWorld),this.union(Du)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ua),Nu.subVectors(this.max,Ua),xo.subVectors(e.a,Ua),yo.subVectors(e.b,Ua),So.subVectors(e.c,Ua),Xr.subVectors(yo,xo),jr.subVectors(So,yo),Ss.subVectors(xo,So);let t=[0,-Xr.z,Xr.y,0,-jr.z,jr.y,0,-Ss.z,Ss.y,Xr.z,0,-Xr.x,jr.z,0,-jr.x,Ss.z,0,-Ss.x,-Xr.y,Xr.x,0,-jr.y,jr.x,0,-Ss.y,Ss.x,0];return!Jd(t,xo,yo,So,Nu)||(t=[1,0,0,0,1,0,0,0,1],!Jd(t,xo,yo,So,Nu))?!1:(Iu.crossVectors(Xr,jr),t=[Iu.x,Iu.y,Iu.z],Jd(t,xo,yo,So,Nu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vr=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Ii=new oe,Du=new gl,xo=new oe,yo=new oe,So=new oe,Xr=new oe,jr=new oe,Ss=new oe,Ua=new oe,Nu=new oe,Iu=new oe,Ms=new oe;function Jd(n,e,t,r,o){for(let l=0,u=n.length-3;l<=u;l+=3){Ms.fromArray(n,l);const f=o.x*Math.abs(Ms.x)+o.y*Math.abs(Ms.y)+o.z*Math.abs(Ms.z),h=e.dot(Ms),d=t.dot(Ms),m=r.dot(Ms);if(Math.max(-Math.max(h,d,m),Math.min(h,d,m))>f)return!1}return!0}const gn=new oe,Uu=new Et;let aP=0;class Ds extends Bs{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:aP++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=RC,this.updateRanges=[],this.gpuType=Zi,this.version=0,this._normalizationScale=e!==void 0?tm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Uu.fromBufferAttribute(this,t),Uu.applyMatrix3(e),this.setXY(t,Uu.x,Uu.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gS(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):vS(e,this.array)}}class SS extends Ds{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class MS extends Ds{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class hn extends Ds{constructor(e,t,r){super(new Float32Array(e),t,r)}}const lP=new gl,Fa=new oe,Qd=new oe;class im{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):lP.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);const t=Fa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Fa,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(Qd)),this.expandByPoint(Fa.copy(e.center).sub(Qd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let uP=0;const Si=new tn,eh=new In,Mo=new oe,ci=new gl,Oa=new gl,Pn=new oe;class ki extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uP++}),this.uuid=jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(CC(e)?MS:SS)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ct().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,r){return Si.makeTranslation(e,t,r),this.applyMatrix4(Si),this}scale(e,t,r){return Si.makeScale(e,t,r),this.applyMatrix4(Si),this}lookAt(e){return eh.lookAt(e),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mo).negate(),this.translate(Mo.x,Mo.y,Mo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new hn(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];ci.setFromBufferAttribute(l),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new im);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){const r=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const f=t[l];Oa.setFromBufferAttribute(f),this.morphTargetsRelative?(Pn.addVectors(ci.min,Oa.min),ci.expandByPoint(Pn),Pn.addVectors(ci.max,Oa.max),ci.expandByPoint(Pn)):(ci.expandByPoint(Oa.min),ci.expandByPoint(Oa.max))}ci.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)Pn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(Pn));if(t)for(let l=0,u=t.length;l<u;l++){const f=t[l],h=this.morphTargetsRelative;for(let d=0,m=f.count;d<m;d++)Pn.fromBufferAttribute(f,d),h&&(Mo.fromBufferAttribute(e,d),Pn.add(Mo)),o=Math.max(o,r.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new Ds(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const f=[],h=[],d=new Uint8Array(r.count);for(let V=0;V<r.count;V++)f[V]=new oe,h[V]=new oe;const m=new oe,g=new oe,v=new oe,x=new Et,E=new Et,T=new Et,S=new oe,y=new oe;function w(V,F,W){d[V]=d[F]=d[W]=1,m.fromBufferAttribute(r,V),g.fromBufferAttribute(r,F),v.fromBufferAttribute(r,W),x.fromBufferAttribute(l,V),E.fromBufferAttribute(l,F),T.fromBufferAttribute(l,W),g.sub(m),v.sub(m),E.sub(x),T.sub(x);const K=1/(E.x*T.y-T.x*E.y);isFinite(K)&&(S.copy(g).multiplyScalar(T.y).addScaledVector(v,-E.y).multiplyScalar(K),y.copy(v).multiplyScalar(E.x).addScaledVector(g,-T.x).multiplyScalar(K),f[V].add(S),f[F].add(S),f[W].add(S),h[V].add(y),h[F].add(y),h[W].add(y))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let V=0,F=N.length;V<F;++V){const W=N[V],K=W.start,re=W.count;for(let z=K,se=K+re;z<se;z+=3)w(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const b=new oe,L=new oe,D=new oe,M=new oe;function C(V){D.fromBufferAttribute(o,V),M.copy(D);const F=f[V];b.copy(F),b.sub(D.multiplyScalar(D.dot(F))).normalize(),L.crossVectors(M,F);const K=L.dot(h[V])<0?-1:1;u.setXYZW(V,b.x,b.y,b.z,K)}for(let V=0,F=r.count;V<F;++V)d[V]&&C(V);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new Ds(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,x=r.count;v<x;v++)r.setXYZ(v,0,0,0);const o=new oe,l=new oe,u=new oe,f=new oe,h=new oe,d=new oe,m=new oe,g=new oe;if(e)for(let v=0,x=e.count;v<x;v+=3){const E=e.getX(v+0),T=e.getX(v+1),S=e.getX(v+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,T),u.fromBufferAttribute(t,S),m.subVectors(u,l),g.subVectors(o,l),m.cross(g),f.fromBufferAttribute(r,E),h.fromBufferAttribute(r,T),d.fromBufferAttribute(r,S),f.add(m),h.add(m),d.add(m),r.setXYZ(E,f.x,f.y,f.z),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(S,d.x,d.y,d.z)}else for(let v=0,x=t.count;v<x;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),m.subVectors(u,l),g.subVectors(o,l),m.cross(g),r.setXYZ(v+0,m.x,m.y,m.z),r.setXYZ(v+1,m.x,m.y,m.z),r.setXYZ(v+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Pn.fromBufferAttribute(e,t),Pn.normalize(),e.setXYZ(t,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function e(f,h){const d=f.array,m=f.itemSize,g=f.normalized,v=new d.constructor(h.length*m);let x=0,E=0;for(let T=0,S=h.length;T<S;T++){f.isInterleavedBufferAttribute?x=h[T]*f.data.stride+f.offset:x=h[T]*m;for(let y=0;y<m;y++)v[E++]=d[x++]}return new Ds(v,m,g)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ki,r=this.index.array,o=this.attributes;for(const f in o){const h=o[f],d=e(h,r);t.setAttribute(f,d)}const l=this.morphAttributes;for(const f in l){const h=[],d=l[f];for(let m=0,g=d.length;m<g;m++){const v=d[m],x=e(v,r);h.push(x)}t.morphAttributes[f]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,h=u.length;f<h;f++){const d=u[f];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const d in h)h[d]!==void 0&&(e[d]=h[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const d=r[h];e.data.attributes[h]=d.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const d=this.morphAttributes[h],m=[];for(let g=0,v=d.length;g<v;g++){const x=d[g];m.push(x.toJSON(e.data))}m.length>0&&(o[h]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const d in o){const m=o[d];this.setAttribute(d,m.clone(t))}const l=e.morphAttributes;for(const d in l){const m=[],g=l[d];for(let v=0,x=g.length;v<x;v++)m.push(g[v].clone(t));this.morphAttributes[d]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let d=0,m=u.length;d<m;d++){const g=u[d];this.addGroup(g.start,g.count,g.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const th=new oe,cP=new oe,fP=new ct;class $r{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=th.subVectors(r,t).cross(cP.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(th),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||fP.getNormalMatrix(e),o=this.coplanarPoint(th).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let dP=0;class vl extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dP++}),this.uuid=jo(),this.name="",this.type="Material",this.blending=Ja,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qy,this.blendDst=Ky,this.blendEquation=Ro,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=ol,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=SC,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Od,this.stencilZFail=Od,this.stencilZPass=Od,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const f in l){const h=l[f];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new $r().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Et().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const _r=new oe,nh=new oe,Fu=new oe,Ou=new oe;class hP{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_r)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_r.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_r.copy(this.origin).addScaledVector(this.direction,t),_r.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){nh.copy(e).add(t).multiplyScalar(.5),Fu.copy(t).sub(e).normalize(),Ou.copy(this.origin).sub(nh);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Fu),f=Ou.dot(this.direction),h=-Ou.dot(Fu),d=Ou.lengthSq(),m=Math.abs(1-u*u);let g,v,x,E;if(m>0)if(g=u*h-f,v=u*f-h,E=l*m,g>=0)if(v>=-E)if(v<=E){const T=1/m;g*=T,v*=T,x=g*(g+u*v+2*f)+v*(u*g+v+2*h)+d}else v=l,g=Math.max(0,-(u*v+f)),x=-g*g+v*(v+2*h)+d;else v=-l,g=Math.max(0,-(u*v+f)),x=-g*g+v*(v+2*h)+d;else v<=-E?(g=Math.max(0,-(-u*l+f)),v=g>0?-l:Math.min(Math.max(-l,-h),l),x=-g*g+v*(v+2*h)+d):v<=E?(g=0,v=Math.min(Math.max(-l,-h),l),x=v*(v+2*h)+d):(g=Math.max(0,-(u*l+f)),v=g>0?l:Math.min(Math.max(-l,-h),l),x=-g*g+v*(v+2*h)+d);else v=u>0?-l:l,g=Math.max(0,-(u*v+f)),x=-g*g+v*(v+2*h)+d;return r&&r.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(nh).addScaledVector(Fu,v),x}intersectSphere(e,t){if(e.radius<0)return null;_r.subVectors(e.center,this.origin);const r=_r.dot(this.direction),o=_r.dot(_r)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),f=r-u,h=r+u;return h<0?null:f<0?this.at(h,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,f,h;const d=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,v=this.origin;return d>=0?(r=(e.min.x-v.x)*d,o=(e.max.x-v.x)*d):(r=(e.max.x-v.x)*d,o=(e.min.x-v.x)*d),m>=0?(l=(e.min.y-v.y)*m,u=(e.max.y-v.y)*m):(l=(e.max.y-v.y)*m,u=(e.min.y-v.y)*m),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),g>=0?(f=(e.min.z-v.z)*g,h=(e.max.z-v.z)*g):(f=(e.max.z-v.z)*g,h=(e.min.z-v.z)*g),r>h||f>o)||((f>r||r!==r)&&(r=f),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,_r)!==null}intersectTriangle(e,t,r,o,l){const u=this.origin,f=this.direction,h=f.x,d=f.y,m=f.z,g=e.x-u.x,v=e.y-u.y,x=e.z-u.z,E=t.x-u.x,T=t.y-u.y,S=t.z-u.z,y=r.x-u.x,w=r.y-u.y,N=r.z-u.z,b=Math.abs(h),L=Math.abs(d),D=Math.abs(m);let M,C,V,F,W,K,re,z,se,fe,X,Z;if(b>=L&&b>=D?(V=h,K=g,se=E,Z=y,h>=0?(M=d,C=m,F=v,W=x,re=T,z=S,fe=w,X=N):(M=m,C=d,F=x,W=v,re=S,z=T,fe=N,X=w)):L>=D?(V=d,K=v,se=T,Z=w,d>=0?(M=m,C=h,F=x,W=g,re=S,z=E,fe=N,X=y):(M=h,C=m,F=g,W=x,re=E,z=S,fe=y,X=N)):(V=m,K=x,se=S,Z=N,m>=0?(M=h,C=d,F=g,W=v,re=E,z=T,fe=y,X=w):(M=d,C=h,F=v,W=g,re=T,z=E,fe=w,X=y)),V===0)return null;const q=M/V,$=C/V,U=1/V,te=F-q*K,Ne=W-$*K,ie=re-q*se,_e=z-$*se,Me=fe-q*Z,Fe=X-$*Z,ve=Me*_e-Fe*ie,ze=te*Fe-Ne*Me,yt=ie*Ne-_e*te;if(o){if(ve<0||ze<0||yt<0)return null}else if((ve<0||ze<0||yt<0)&&(ve>0||ze>0||yt>0))return null;const et=ve+ze+yt;if(et===0)return null;const St=U*(ve*K+ze*se+yt*Z);return(et>0?St<0:St>0)?null:this.at(St/et,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ES extends vl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=$y,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const C_=new tn,Es=new hP,ku=new im,P_=new oe,Bu=new oe,zu=new oe,Vu=new oe,ih=new oe,Hu=new oe,b_=new oe,Gu=new oe;class zt extends In{constructor(e=new ki,t=new ES){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const f=this.morphTargetInfluences;if(l&&f){Hu.set(0,0,0);for(let h=0,d=l.length;h<d;h++){const m=f[h],g=l[h];m!==0&&(ih.fromBufferAttribute(g,e),u?Hu.addScaledVector(ih,m):Hu.addScaledVector(ih.sub(t),m))}t.add(Hu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ku.copy(r.boundingSphere),ku.applyMatrix4(l),Es.copy(e.ray).recast(e.near),!(ku.containsPoint(Es.origin)===!1&&(Es.intersectSphere(ku,P_)===null||Es.origin.distanceToSquared(P_)>(e.far-e.near)**2))&&(C_.copy(l).invert(),Es.copy(e.ray).applyMatrix4(C_),!(r.boundingBox!==null&&Es.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,f=l.index,h=l.attributes.position,d=l.attributes.uv,m=l.attributes.uv1,g=l.attributes.normal,v=l.groups,x=l.drawRange;if(f!==null)if(Array.isArray(u))for(let E=0,T=v.length;E<T;E++){const S=v[E],y=u[S.materialIndex],w=Math.max(S.start,x.start),N=Math.min(f.count,Math.min(S.start+S.count,x.start+x.count));for(let b=w,L=N;b<L;b+=3){const D=f.getX(b),M=f.getX(b+1),C=f.getX(b+2);o=Wu(this,y,e,r,d,m,g,D,M,C),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const E=Math.max(0,x.start),T=Math.min(f.count,x.start+x.count);for(let S=E,y=T;S<y;S+=3){const w=f.getX(S),N=f.getX(S+1),b=f.getX(S+2);o=Wu(this,u,e,r,d,m,g,w,N,b),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let E=0,T=v.length;E<T;E++){const S=v[E],y=u[S.materialIndex],w=Math.max(S.start,x.start),N=Math.min(h.count,Math.min(S.start+S.count,x.start+x.count));for(let b=w,L=N;b<L;b+=3){const D=b,M=b+1,C=b+2;o=Wu(this,y,e,r,d,m,g,D,M,C),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const E=Math.max(0,x.start),T=Math.min(h.count,x.start+x.count);for(let S=E,y=T;S<y;S+=3){const w=S,N=S+1,b=S+2;o=Wu(this,u,e,r,d,m,g,w,N,b),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function pP(n,e,t,r,o,l,u,f){let h;if(e.side===ni?h=r.intersectTriangle(u,l,o,!0,f):h=r.intersectTriangle(o,l,u,e.side===Us,f),h===null)return null;Gu.copy(f),Gu.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(Gu);return d<t.near||d>t.far?null:{distance:d,point:Gu.clone(),object:n}}function Wu(n,e,t,r,o,l,u,f,h,d){n.getVertexPosition(f,Bu),n.getVertexPosition(h,zu),n.getVertexPosition(d,Vu);const m=pP(n,e,t,r,Bu,zu,Vu,b_);if(m){const g=new oe;Fi.getBarycoord(b_,Bu,zu,Vu,g),o&&(m.uv=Fi.getInterpolatedAttribute(o,f,h,d,g,new Et)),l&&(m.uv1=Fi.getInterpolatedAttribute(l,f,h,d,g,new Et)),u&&(m.normal=Fi.getInterpolatedAttribute(u,f,h,d,g,new oe),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const v={a:f,b:h,c:d,normal:new oe,materialIndex:0};Fi.getNormal(Bu,zu,Vu,v.normal),m.face=v,m.barycoord=g}return m}class mP extends qn{constructor(e=null,t=1,r=1,o,l,u,f,h,d=Nn,m=Nn,g,v){super(null,u,f,h,d,m,o,l,g,v),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ts=new im,gP=new Et(.5,.5),Xu=new oe;class fl{constructor(e=new $r,t=new $r,r=new $r,o=new $r,l=new $r,u=new $r){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(r),f[3].copy(o),f[4].copy(l),f[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Oi,r=!1){const o=this.planes,l=e.elements,u=l[0],f=l[1],h=l[2],d=l[3],m=l[4],g=l[5],v=l[6],x=l[7],E=l[8],T=l[9],S=l[10],y=l[11],w=l[12],N=l[13],b=l[14],L=l[15];if(o[0].setComponents(d-u,x-m,y-E,L-w).normalize(),o[1].setComponents(d+u,x+m,y+E,L+w).normalize(),o[2].setComponents(d+f,x+g,y+T,L+N).normalize(),o[3].setComponents(d-f,x-g,y-T,L-N).normalize(),r)o[4].setComponents(h,v,S,b).normalize(),o[5].setComponents(d-h,x-v,y-S,L-b).normalize();else if(o[4].setComponents(d-h,x-v,y-S,L-b).normalize(),t===Oi)o[5].setComponents(d+h,x+v,y+S,L+b).normalize();else if(t===ul)o[5].setComponents(h,v,S,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);const t=gP.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Xu.x=o.normal.x>0?e.max.x:e.min.x,Xu.y=o.normal.y>0?e.max.y:e.min.y,Xu.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Xu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const L_=new tn;class rm{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];L_.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r[o]===void 0&&(r[o]=new fl),r[o].setFromProjectionMatrix(L_,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new fl),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new rm().copy(this)}}class TS extends qn{constructor(e=[],t=Bo,r,o,l,u,f,h,d,m){super(e,t,r,o,l,u,f,h,d,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vo extends qn{constructor(e,t,r=rr,o,l,u,f=Nn,h=Nn,d,m=is,g=1){if(m!==is&&m!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:t,depth:g};super(v,o,l,u,f,h,m,r,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class wS extends Vo{constructor(e,t=rr,r=Bo,o,l,u=Nn,f=Nn,h,d=is){const m={width:e,height:e,depth:1},g=[m,m,m,m,m,m];super(e,e,t,r,o,l,u,f,h,d),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class AS extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qo extends ki{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const f=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],d=[],m=[],g=[];let v=0,x=0;E("z","y","x",-1,-1,r,t,e,u,l,0),E("z","y","x",1,-1,r,t,-e,u,l,1),E("x","z","y",1,1,e,r,t,o,u,2),E("x","z","y",1,-1,e,r,-t,o,u,3),E("x","y","z",1,-1,e,t,r,o,l,4),E("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new hn(d,3)),this.setAttribute("normal",new hn(m,3)),this.setAttribute("uv",new hn(g,2));function E(T,S,y,w,N,b,L,D,M,C,V){const F=b/M,W=L/C,K=b/2,re=L/2,z=D/2,se=M+1,fe=C+1;let X=0,Z=0;const q=new oe;for(let $=0;$<fe;$++){const U=$*W-re;for(let te=0;te<se;te++){const Ne=te*F-K;q[T]=Ne*w,q[S]=U*N,q[y]=z,d.push(q.x,q.y,q.z),q[T]=0,q[S]=0,q[y]=D>0?1:-1,m.push(q.x,q.y,q.z),g.push(te/M),g.push(1-$/C),X+=1}}for(let $=0;$<C;$++)for(let U=0;U<M;U++){const te=v+U+se*$,Ne=v+U+se*($+1),ie=v+(U+1)+se*($+1),_e=v+(U+1)+se*$;h.push(te,Ne,_e),h.push(Ne,ie,_e),Z+=6}f.addGroup(x,Z,V),x+=Z,v+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class sm extends ki{constructor(e=1,t=1,r=4,o=8,l=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:r,radialSegments:o,heightSegments:l},t=Math.max(0,t),r=Math.max(1,Math.floor(r)),o=Math.max(3,Math.floor(o)),l=Math.max(1,Math.floor(l));const u=[],f=[],h=[],d=[],m=t/2,g=Math.PI/2*e,v=t,x=2*g+v,E=r*2+l,T=o+1,S=new oe,y=new oe;for(let w=0;w<=E;w++){let N=0,b=0,L=0,D=0;if(w<=r){const V=w/r,F=V*Math.PI/2;b=-m-e*Math.cos(F),L=e*Math.sin(F),D=-e*Math.cos(F),N=V*g}else if(w<=r+l){const V=(w-r)/l;b=-m+V*t,L=e,D=0,N=g+V*v}else{const V=(w-r-l)/r,F=V*Math.PI/2;b=m+e*Math.sin(F),L=e*Math.cos(F),D=e*Math.sin(F),N=g+v+V*g}const M=Math.max(0,Math.min(1,N/x));let C=0;w===0?C=.5/o:w===E&&(C=-.5/o);for(let V=0;V<=o;V++){const F=V/o,W=F*Math.PI*2,K=Math.sin(W),re=Math.cos(W);y.x=-L*re,y.y=b,y.z=L*K,f.push(y.x,y.y,y.z),S.set(-L*re,D,L*K),S.normalize(),h.push(S.x,S.y,S.z),d.push(F+C,M)}if(w>0){const V=(w-1)*T;for(let F=0;F<o;F++){const W=V+F,K=V+F+1,re=w*T+F,z=w*T+F+1;u.push(W,K,re),u.push(K,z,re)}}}this.setIndex(u),this.setAttribute("position",new hn(f,3)),this.setAttribute("normal",new hn(h,3)),this.setAttribute("uv",new hn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sm(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Cs extends ki{constructor(e=1,t=1,r=1,o=32,l=1,u=!1,f=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:f,thetaLength:h};const d=this;o=Math.floor(o),l=Math.floor(l);const m=[],g=[],v=[],x=[];let E=0;const T=[],S=r/2;let y=0;w(),u===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(m),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(v,3)),this.setAttribute("uv",new hn(x,2));function w(){const b=new oe,L=new oe;let D=0;const M=(t-e)/r;for(let C=0;C<=l;C++){const V=[],F=C/l,W=F*(t-e)+e;for(let K=0;K<=o;K++){const re=K/o,z=re*h+f,se=Math.sin(z),fe=Math.cos(z);L.x=W*se,L.y=-F*r+S,L.z=W*fe,g.push(L.x,L.y,L.z),b.set(se,M,fe).normalize(),v.push(b.x,b.y,b.z),x.push(re,1-F),V.push(E++)}T.push(V)}for(let C=0;C<o;C++)for(let V=0;V<l;V++){const F=T[V][C],W=T[V+1][C],K=T[V+1][C+1],re=T[V][C+1];(e>0||V!==0)&&(m.push(F,W,re),D+=3),(t>0||V!==l-1)&&(m.push(W,K,re),D+=3)}d.addGroup(y,D,0),y+=D}function N(b){const L=E,D=new Et,M=new oe;let C=0;const V=b===!0?e:t,F=b===!0?1:-1;for(let K=1;K<=o;K++)g.push(0,S*F,0),v.push(0,F,0),x.push(.5,.5),E++;const W=E;for(let K=0;K<=o;K++){const z=K/o*h+f,se=Math.cos(z),fe=Math.sin(z);M.x=V*fe,M.y=S*F,M.z=V*se,g.push(M.x,M.y,M.z),v.push(0,F,0),D.x=se*.5+.5,D.y=fe*.5*F+.5,x.push(D.x,D.y),E++}for(let K=0;K<o;K++){const re=L+K,z=W+K;b===!0?m.push(z,z+1,re):m.push(z+1,z,re),C+=3}d.addGroup(y,C,b===!0?1:2),y+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dc extends ki{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,f=Math.floor(r),h=Math.floor(o),d=f+1,m=h+1,g=e/f,v=t/h,x=[],E=[],T=[],S=[];for(let y=0;y<m;y++){const w=y*v-u;for(let N=0;N<d;N++){const b=N*g-l;E.push(b,-w,0),T.push(0,0,1),S.push(N/f),S.push(1-y/h)}}for(let y=0;y<h;y++)for(let w=0;w<f;w++){const N=w+d*y,b=w+d*(y+1),L=w+1+d*(y+1),D=w+1+d*y;x.push(N,b,D),x.push(b,L,D)}this.setIndex(x),this.setAttribute("position",new hn(E,3)),this.setAttribute("normal",new hn(T,3)),this.setAttribute("uv",new hn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dc(e.width,e.height,e.widthSegments,e.heightSegments)}}class tl extends ki{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:f},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(u+f,Math.PI);let d=0;const m=[],g=new oe,v=new oe,x=[],E=[],T=[],S=[];for(let y=0;y<=r;y++){const w=[],N=y/r,b=u+N*f,L=e*Math.cos(b),D=Math.sqrt(e*e-L*L);let M=0;y===0&&u===0?M=.5/t:y===r&&h===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){const V=C/t,F=o+V*l;g.x=-D*Math.cos(F),g.y=L,g.z=D*Math.sin(F),E.push(g.x,g.y,g.z),v.copy(g).normalize(),T.push(v.x,v.y,v.z),S.push(V+M,1-N),w.push(d++)}m.push(w)}for(let y=0;y<r;y++)for(let w=0;w<t;w++){const N=m[y][w+1],b=m[y][w],L=m[y+1][w],D=m[y+1][w+1];(y!==0||u>0)&&x.push(N,b,D),(y!==r-1||h<Math.PI)&&x.push(b,L,D)}this.setIndex(x),this.setAttribute("position",new hn(E,3)),this.setAttribute("normal",new hn(T,3)),this.setAttribute("uv",new hn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zr extends ki{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2,u=0,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l,thetaStart:u,thetaLength:f},r=Math.floor(r),o=Math.floor(o);const h=[],d=[],m=[],g=[],v=new oe,x=new oe,E=new oe;for(let T=0;T<=r;T++){const S=u+T/r*f;for(let y=0;y<=o;y++){const w=y/o*l;x.x=(e+t*Math.cos(S))*Math.cos(w),x.y=(e+t*Math.cos(S))*Math.sin(w),x.z=t*Math.sin(S),d.push(x.x,x.y,x.z),v.x=e*Math.cos(w),v.y=e*Math.sin(w),E.subVectors(x,v).normalize(),m.push(E.x,E.y,E.z),g.push(y/o),g.push(T/r)}}for(let T=1;T<=r;T++)for(let S=1;S<=o;S++){const y=(o+1)*T+S-1,w=(o+1)*(T-1)+S-1,N=(o+1)*(T-1)+S,b=(o+1)*T+S;h.push(y,w,b),h.push(w,N,b)}this.setIndex(h),this.setAttribute("position",new hn(d,3)),this.setAttribute("normal",new hn(m,3)),this.setAttribute("uv",new hn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ho(n){const e={};for(const t in n){e[t]={};for(const r in n[t]){const o=n[t][r];if(D_(o))o.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(D_(o[0])){const l=[];for(let u=0,f=o.length;u<f;u++)l[u]=o[u].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function jn(n){const e={};for(let t=0;t<n.length;t++){const r=Ho(n[t]);for(const o in r)e[o]=r[o]}return e}function D_(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function vP(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function RS(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}const _P={clone:Ho,merge:jn};var xP=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yP=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Os extends vl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xP,this.fragmentShader=yP,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ho(e.uniforms),this.uniformsGroups=vP(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new xt().setHex(o.value);break;case"v2":this.uniforms[r].value=new Et().fromArray(o.value);break;case"v3":this.uniforms[r].value=new oe().fromArray(o.value);break;case"v4":this.uniforms[r].value=new en().fromArray(o.value);break;case"m3":this.uniforms[r].value=new ct().fromArray(o.value);break;case"m4":this.uniforms[r].value=new tn().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class SP extends Os{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class oc extends vl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=up,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class N_ extends oc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Uo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Uo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class MP extends vl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xC,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class EP extends vl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Nc extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class TP extends Nc{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const rh=new tn,I_=new oe,U_=new oe;class CS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fl,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;I_.setFromMatrixPosition(e.matrixWorld),t.position.copy(I_),U_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(U_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(rh,e.coordinateSystem,e.reversedDepth);const l=this._frameExtents,u=o?o.z/l.x:1,f=o?o.w/l.y:1,h=o?o.x/l.x:0,d=o?o.y/l.y:0;e.coordinateSystem===ul||e.reversedDepth?t.set(.5*u,0,0,.5*u+h,0,.5*f,0,.5*f+d,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+h,0,.5*f,0,.5*f+d,0,0,.5,.5,0,0,0,1),t.multiply(rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ju=new oe,Yu=new Yo,Yi=new oe;class PS extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ju,Yu,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ju,Yu,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(ju,Yu,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ju,Yu,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Yr=new oe,F_=new Et,O_=new Et;class Ti extends PS{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=cl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cl*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z),Yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z)}getViewSize(e,t){return this.getViewBounds(e,F_,O_),t.subVectors(O_,F_)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qa*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,d=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*r/d,o*=u.width/h,r*=u.height/d}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class wP extends CS{constructor(){super(new Ti(90,1,.5,500)),this.isPointLightShadow=!0}}class k_ extends Nc{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new wP}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class bS extends PS{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,f=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=d*this.view.offsetX,u=l+d*this.view.width,f-=m*this.view.offsetY,h=f-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,f,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class AP extends CS{constructor(){super(new bS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class RP extends Nc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new AP}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class CP extends Nc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Eo=-90,To=1;class cp extends In{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Ti(Eo,To,e,t);o.layers=this.layers,this.add(o);const l=new Ti(Eo,To,e,t);l.layers=this.layers,this.add(l);const u=new Ti(Eo,To,e,t);u.layers=this.layers,this.add(u);const f=new Ti(Eo,To,e,t);f.layers=this.layers,this.add(f);const h=new Ti(Eo,To,e,t);h.layers=this.layers,this.add(h);const d=new Ti(Eo,To,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,f,h]=t;for(const d of t)this.remove(d);if(e===Oi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ul)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,f,h,d,m]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,3,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(r,4,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),r.texture.mipmapsAutoUpdate=T,e.setRenderTarget(r,5,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(g,v,x),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class PP extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class bP{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ot("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function B_(n,e,t,r){const o=LP(r);switch(t){case lS:return n*e;case cS:return n*e/o.components*o.byteLength;case Zp:return n*e/o.components*o.byteLength;case Fs:return n*e*2/o.components*o.byteLength;case Jp:return n*e*2/o.components*o.byteLength;case uS:return n*e*3/o.components*o.byteLength;case Ji:return n*e*4/o.components*o.byteLength;case Qp:return n*e*4/o.components*o.byteLength;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rc:case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ih:case Fh:return Math.max(n,16)*Math.max(e,8)/4;case Nh:case Uh:return Math.max(n,8)*Math.max(e,8)/2;case Oh:case kh:case zh:case Vh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bh:case vc:case Hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case jh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $h:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ep:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case np:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ip:case rp:case sp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case op:case ap:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _c:case lp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function LP(n){switch(n){case di:case rS:return{byteLength:1,components:1};case ll:case sS:case sr:return{byteLength:2,components:1};case Kp:case $p:return{byteLength:2,components:4};case rr:case qp:case Zi:return{byteLength:4,components:1};case oS:case aS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jp}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function LS(){let n=null,e=!1,t=null,r=null;function o(l,u){r=n.requestAnimationFrame(o),t(l,u)}return{start:function(){e!==!0&&t!==null&&n!==null&&(r=n.requestAnimationFrame(o),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){n=l}}}function DP(n){const e=new WeakMap;function t(f,h){const d=f.array,m=f.usage,g=d.byteLength,v=n.createBuffer();n.bindBuffer(h,v),n.bufferData(h,d,m),f.onUploadCallback();let x;if(d instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=n.HALF_FLOAT;else if(d instanceof Uint16Array)f.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=n.SHORT;else if(d instanceof Uint32Array)x=n.UNSIGNED_INT;else if(d instanceof Int32Array)x=n.INT;else if(d instanceof Int8Array)x=n.BYTE;else if(d instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:f.version,size:g}}function r(f,h,d){const m=h.array,g=h.updateRanges;if(n.bindBuffer(d,f),g.length===0)n.bufferSubData(d,0,m);else{g.sort((x,E)=>x.start-E.start);let v=0;for(let x=1;x<g.length;x++){const E=g[v],T=g[x];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++v,g[v]=T)}g.length=v+1;for(let x=0,E=g.length;x<E;x++){const T=g[x];n.bufferSubData(d,T.start*m.BYTES_PER_ELEMENT,m,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function l(f){f.isInterleavedBufferAttribute&&(f=f.data);const h=e.get(f);h&&(n.deleteBuffer(h.buffer),e.delete(f))}function u(f,h){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const m=e.get(f);(!m||m.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const d=e.get(f);if(d===void 0)e.set(f,t(f,h));else if(d.version<f.version){if(d.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,f,h),d.version=f.version}}return{get:o,remove:l,update:u}}var NP=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,IP=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,UP=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,FP=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OP=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kP=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,BP=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zP=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VP=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,HP=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,GP=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,WP=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,XP=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,jP=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,YP=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qP=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,KP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$P=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ZP=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,JP=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,QP=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,nb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ib=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,rb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ob=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ab=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lb="gl_FragColor = linearToOutputTexel( gl_FragColor );",ub=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,db=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,hb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,mb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_b=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Tb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ab=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,bb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Db=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ib=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ub=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ob=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Hb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Kb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$b=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,n2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,l2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,m2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,g2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,v2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,y2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,M2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,A2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,R2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,C2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,P2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,L2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const D2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,B2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,z2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,V2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,H2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,X2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Y2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Z2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Q2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,eL=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tL=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nL=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,iL=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rL=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sL=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oL=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,aL=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lL=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uL=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cL=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fL=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,mt={alphahash_fragment:NP,alphahash_pars_fragment:IP,alphamap_fragment:UP,alphamap_pars_fragment:FP,alphatest_fragment:OP,alphatest_pars_fragment:kP,aomap_fragment:BP,aomap_pars_fragment:zP,batching_pars_vertex:VP,batching_vertex:HP,begin_vertex:GP,beginnormal_vertex:WP,bsdfs:XP,iridescence_fragment:jP,bumpmap_pars_fragment:YP,clipping_planes_fragment:qP,clipping_planes_pars_fragment:KP,clipping_planes_pars_vertex:$P,clipping_planes_vertex:ZP,color_fragment:JP,color_pars_fragment:QP,color_pars_vertex:eb,color_vertex:tb,common:nb,defaultnormal_vertex:ib,displacementmap_pars_vertex:rb,displacementmap_vertex:sb,emissivemap_fragment:ob,emissivemap_pars_fragment:ab,colorspace_fragment:lb,colorspace_pars_fragment:ub,envmap_fragment:cb,envmap_common_pars_fragment:fb,envmap_pars_fragment:db,envmap_pars_vertex:hb,envmap_physical_pars_fragment:Tb,envmap_vertex:pb,fog_vertex:mb,fog_pars_vertex:gb,fog_fragment:vb,fog_pars_fragment:_b,gradientmap_pars_fragment:xb,lightmap_pars_fragment:yb,lights_lambert_fragment:Sb,lights_lambert_pars_fragment:Mb,lights_pars_begin:Eb,lights_toon_fragment:wb,lights_toon_pars_fragment:Ab,lights_phong_fragment:Rb,lights_phong_pars_fragment:Cb,lights_physical_fragment:Pb,lights_physical_pars_fragment:bb,lights_fragment_begin:Lb,lights_fragment_maps:Db,lights_fragment_end:Nb,lightprobes_pars_fragment:Ib,logdepthbuf_fragment:Ub,logdepthbuf_pars_fragment:Fb,logdepthbuf_pars_vertex:Ob,logdepthbuf_vertex:kb,map_fragment:Bb,map_pars_fragment:zb,map_particle_fragment:Vb,map_particle_pars_fragment:Hb,metalnessmap_fragment:Gb,metalnessmap_pars_fragment:Wb,morphinstance_vertex:Xb,morphcolor_vertex:jb,morphnormal_vertex:Yb,morphtarget_pars_vertex:qb,morphtarget_vertex:Kb,normal_fragment_begin:$b,normal_fragment_maps:Zb,normal_pars_fragment:Jb,normal_pars_vertex:Qb,normal_vertex:e2,normalmap_pars_fragment:t2,clearcoat_normal_fragment_begin:n2,clearcoat_normal_fragment_maps:i2,clearcoat_pars_fragment:r2,iridescence_pars_fragment:s2,opaque_fragment:o2,packing:a2,premultiplied_alpha_fragment:l2,project_vertex:u2,dithering_fragment:c2,dithering_pars_fragment:f2,roughnessmap_fragment:d2,roughnessmap_pars_fragment:h2,shadowmap_pars_fragment:p2,shadowmap_pars_vertex:m2,shadowmap_vertex:g2,shadowmask_pars_fragment:v2,skinbase_vertex:_2,skinning_pars_vertex:x2,skinning_vertex:y2,skinnormal_vertex:S2,specularmap_fragment:M2,specularmap_pars_fragment:E2,tonemapping_fragment:T2,tonemapping_pars_fragment:w2,transmission_fragment:A2,transmission_pars_fragment:R2,uv_pars_fragment:C2,uv_pars_vertex:P2,uv_vertex:b2,worldpos_vertex:L2,background_vert:D2,background_frag:N2,backgroundCube_vert:I2,backgroundCube_frag:U2,cube_vert:F2,cube_frag:O2,depth_vert:k2,depth_frag:B2,distance_vert:z2,distance_frag:V2,equirect_vert:H2,equirect_frag:G2,linedashed_vert:W2,linedashed_frag:X2,meshbasic_vert:j2,meshbasic_frag:Y2,meshlambert_vert:q2,meshlambert_frag:K2,meshmatcap_vert:$2,meshmatcap_frag:Z2,meshnormal_vert:J2,meshnormal_frag:Q2,meshphong_vert:eL,meshphong_frag:tL,meshphysical_vert:nL,meshphysical_frag:iL,meshtoon_vert:rL,meshtoon_frag:sL,points_vert:oL,points_frag:aL,shadow_vert:lL,shadow_frag:uL,sprite_vert:cL,sprite_frag:fL},Be={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Ki={basic:{uniforms:jn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:jn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:jn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:jn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:jn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new xt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:jn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:jn([Be.points,Be.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:jn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:jn([Be.common,Be.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:jn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:jn([Be.sprite,Be.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:jn([Be.common,Be.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:jn([Be.lights,Be.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Ki.physical={uniforms:jn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const qu={r:0,b:0,g:0},dL=new tn,DS=new ct;DS.set(-1,0,0,0,1,0,0,0,1);function hL(n,e,t,r,o,l){const u=new xt(0);let f=o===!0?0:1,h,d,m=null,g=0,v=null;function x(w){let N=w.isScene===!0?w.background:null;if(N&&N.isTexture){const b=w.backgroundBlurriness>0;N=e.get(N,b)}return N}function E(w){let N=!1;const b=x(w);b===null?S(u,f):b&&b.isColor&&(S(b,1),N=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,l):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(n.autoClear||N)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(w,N){const b=x(N);b&&b.isCubeTexture?(d===void 0&&(d=new zt(new qo(1,1,1),new Os({name:"BackgroundCubeMaterial",uniforms:Ho(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,D,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),d.material.uniforms.envMap.value=b,d.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(dL.makeRotationFromEuler(N.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(DS),d.material.toneMapped=wt.getTransfer(b.colorSpace)!==Ft,(m!==b||g!==b.version||v!==n.toneMapping)&&(d.material.needsUpdate=!0,m=b,g=b.version,v=n.toneMapping),d.layers.enableAll(),w.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new zt(new Dc(2,2),new Os({name:"BackgroundMaterial",uniforms:Ho(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,h.material.toneMapped=wt.getTransfer(b.colorSpace)!==Ft,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(m!==b||g!==b.version||v!==n.toneMapping)&&(h.material.needsUpdate=!0,m=b,g=b.version,v=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null))}function S(w,N){w.getRGB(qu,RS(n)),t.buffers.color.setClear(qu.r,qu.g,qu.b,N,l)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return u},setClearColor:function(w,N=1){u.set(w),f=N,S(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(w){f=w,S(u,f)},render:E,addToRenderList:T,dispose:y}}function pL(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},o=v(null);let l=o,u=!1;function f(W,K,re,z,se){let fe=!1;const X=g(W,z,re,K);l!==X&&(l=X,d(l.object)),fe=x(W,z,re,se),fe&&E(W,z,re,se),se!==null&&e.update(se,n.ELEMENT_ARRAY_BUFFER),(fe||u)&&(u=!1,b(W,K,re,z),se!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function h(){return n.createVertexArray()}function d(W){return n.bindVertexArray(W)}function m(W){return n.deleteVertexArray(W)}function g(W,K,re,z){const se=z.wireframe===!0;let fe=r[K.id];fe===void 0&&(fe={},r[K.id]=fe);const X=W.isInstancedMesh===!0?W.id:0;let Z=fe[X];Z===void 0&&(Z={},fe[X]=Z);let q=Z[re.id];q===void 0&&(q={},Z[re.id]=q);let $=q[se];return $===void 0&&($=v(h()),q[se]=$),$}function v(W){const K=[],re=[],z=[];for(let se=0;se<t;se++)K[se]=0,re[se]=0,z[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:re,attributeDivisors:z,object:W,attributes:{},index:null}}function x(W,K,re,z){const se=l.attributes,fe=K.attributes;let X=0;const Z=re.getAttributes();for(const q in Z)if(Z[q].location>=0){const U=se[q];let te=fe[q];if(te===void 0&&(q==="instanceMatrix"&&W.instanceMatrix&&(te=W.instanceMatrix),q==="instanceColor"&&W.instanceColor&&(te=W.instanceColor)),U===void 0||U.attribute!==te||te&&U.data!==te.data)return!0;X++}return l.attributesNum!==X||l.index!==z}function E(W,K,re,z){const se={},fe=K.attributes;let X=0;const Z=re.getAttributes();for(const q in Z)if(Z[q].location>=0){let U=fe[q];U===void 0&&(q==="instanceMatrix"&&W.instanceMatrix&&(U=W.instanceMatrix),q==="instanceColor"&&W.instanceColor&&(U=W.instanceColor));const te={};te.attribute=U,U&&U.data&&(te.data=U.data),se[q]=te,X++}l.attributes=se,l.attributesNum=X,l.index=z}function T(){const W=l.newAttributes;for(let K=0,re=W.length;K<re;K++)W[K]=0}function S(W){y(W,0)}function y(W,K){const re=l.newAttributes,z=l.enabledAttributes,se=l.attributeDivisors;re[W]=1,z[W]===0&&(n.enableVertexAttribArray(W),z[W]=1),se[W]!==K&&(n.vertexAttribDivisor(W,K),se[W]=K)}function w(){const W=l.newAttributes,K=l.enabledAttributes;for(let re=0,z=K.length;re<z;re++)K[re]!==W[re]&&(n.disableVertexAttribArray(re),K[re]=0)}function N(W,K,re,z,se,fe,X){X===!0?n.vertexAttribIPointer(W,K,re,se,fe):n.vertexAttribPointer(W,K,re,z,se,fe)}function b(W,K,re,z){T();const se=z.attributes,fe=re.getAttributes(),X=K.defaultAttributeValues;for(const Z in fe){const q=fe[Z];if(q.location>=0){let $=se[Z];if($===void 0&&(Z==="instanceMatrix"&&W.instanceMatrix&&($=W.instanceMatrix),Z==="instanceColor"&&W.instanceColor&&($=W.instanceColor)),$!==void 0){const U=$.normalized,te=$.itemSize,Ne=e.get($);if(Ne===void 0)continue;const ie=Ne.buffer,_e=Ne.type,Me=Ne.bytesPerElement,Fe=_e===n.INT||_e===n.UNSIGNED_INT||$.gpuType===qp;if($.isInterleavedBufferAttribute){const ve=$.data,ze=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,yt=$.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let et=0;et<q.locationSize;et++)y(q.location+et,ve.meshPerAttribute);W.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let et=0;et<q.locationSize;et++)S(q.location+et);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let et=0;et<q.locationSize;et++)N(q.location+et,te/q.locationSize,_e,U,ze*Me,(yt+te/q.locationSize*et)*Me,Fe)}else{if($.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)y(q.location+ve,$.meshPerAttribute);W.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ve=0;ve<q.locationSize;ve++)S(q.location+ve);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let ve=0;ve<q.locationSize;ve++)N(q.location+ve,te/q.locationSize,_e,U,te*Me,te/q.locationSize*ve*Me,Fe)}}else if(X!==void 0){const U=X[Z];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(q.location,U);break;case 3:n.vertexAttrib3fv(q.location,U);break;case 4:n.vertexAttrib4fv(q.location,U);break;default:n.vertexAttrib1fv(q.location,U)}}}}w()}function L(){V();for(const W in r){const K=r[W];for(const re in K){const z=K[re];for(const se in z){const fe=z[se];for(const X in fe)m(fe[X].object),delete fe[X];delete z[se]}}delete r[W]}}function D(W){if(r[W.id]===void 0)return;const K=r[W.id];for(const re in K){const z=K[re];for(const se in z){const fe=z[se];for(const X in fe)m(fe[X].object),delete fe[X];delete z[se]}}delete r[W.id]}function M(W){for(const K in r){const re=r[K];for(const z in re){const se=re[z];if(se[W.id]===void 0)continue;const fe=se[W.id];for(const X in fe)m(fe[X].object),delete fe[X];delete se[W.id]}}}function C(W){for(const K in r){const re=r[K],z=W.isInstancedMesh===!0?W.id:0,se=re[z];if(se!==void 0){for(const fe in se){const X=se[fe];for(const Z in X)m(X[Z].object),delete X[Z];delete se[fe]}delete re[z],Object.keys(re).length===0&&delete r[K]}}}function V(){F(),u=!0,l!==o&&(l=o,d(l.object))}function F(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:V,resetDefaultState:F,dispose:L,releaseStatesOfGeometry:D,releaseStatesOfObject:C,releaseStatesOfProgram:M,initAttributes:T,enableAttribute:S,disableUnusedAttributes:w}}function mL(n,e,t){let r;function o(h){r=h}function l(h,d){n.drawArrays(r,h,d),t.update(d,r,1)}function u(h,d,m){m!==0&&(n.drawArraysInstanced(r,h,d,m),t.update(d,r,m))}function f(h,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,d,0,m);let v=0;for(let x=0;x<m;x++)v+=d[x];t.update(v,r,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function gL(n,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(M){return!(M!==Ji&&r.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(M){const C=M===sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==di&&M!==Zi&&!C&&r.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const m=h(d);m!==d&&(ot("WebGLRenderer:",d,"not supported, using",m,"instead."),d=m);const g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),S=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),N=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),D=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:f,precision:d,logarithmicDepthBuffer:v,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:w,maxVaryings:N,maxFragmentUniforms:b,maxSamples:L,samples:D}}function vL(n){const e=this;let t=null,r=0,o=!1,l=!1;const u=new $r,f=new ct,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const x=g.length!==0||v||r!==0||o;return o=v,r=g.length,x},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,v){t=m(g,v,0)},this.setState=function(g,v,x){const E=g.clippingPlanes,T=g.clipIntersection,S=g.clipShadows,y=n.get(g);if(!o||E===null||E.length===0||l&&!S)l?m(null):d();else{const w=l?0:r,N=w*4;let b=y.clippingState||null;h.value=b,b=m(E,v,N,x);for(let L=0;L!==N;++L)b[L]=t[L];y.clippingState=b,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=w}};function d(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(g,v,x,E){const T=g!==null?g.length:0;let S=null;if(T!==0){if(S=h.value,E!==!0||S===null){const y=x+T*4,w=v.matrixWorldInverse;f.getNormalMatrix(w),(S===null||S.length<y)&&(S=new Float32Array(y));for(let N=0,b=x;N!==T;++N,b+=4)u.copy(g[N]).applyMatrix4(w,f),u.normal.toArray(S,b),S[b+3]=u.constant}h.value=S,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,S}}class om extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new TS(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new qo(5,5,5),l=new Os({name:"CubemapFromEquirect",uniforms:Ho(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ni,blending:Io});l.uniforms.tEquirect.value=t;const u=new zt(o,l),f=t.minFilter;return t.minFilter===Qr&&(t.minFilter=ti),new cp(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const z_=256,_L=3,xL=20,NS=256,IS=16,yL=3,SL=new oe,ML=new xt;class Mc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cp(1,10,null),this._boxMesh=new zt(new qo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:u=256,position:f=SL}=l,h=this._renderer;this._setSize(u);const d=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);const g=h.autoClear,v=h.autoClearColor,x=h.autoClearDepth,E=h.autoClearStencil,T=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,T===null&&(e.background=h.getClearColor(ML));const S=new cp(r,o,m);return S.position.copy(f),S.update(h,e),h.autoClear=g,h.autoClearColor=v,h.autoClearDepth=x,h.autoClearStencil=E,e.background=T,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=H_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(z_,mS(e))}_fromTexture(e,t){e.mapping===Bo||e.mapping===al?this._setSize(e.image.length===0?z_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=V_(e,!1,!1),r=Math.log2(e)-_L;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=V_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){const o=this._boxMesh,l=this._cubeCamera;o.material=r,l.renderTarget=e,l.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Bo||e.mapping===al?(this._cubemapMaterial===null&&(this._cubemapMaterial=G_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=H_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=EL(),this._integrationMaterial=TL());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/IS);for(let u=0;u<=r;u++){const f=Mc.lodToRoughness(u,r);if(u>r-yL)l.roughness.value=f,this._renderCube(e,u,this._integrationMaterial);else{const h=f>0?Math.log2(t)+.5*Math.log2(6/(NS*Math.pow(f,4)))+.5:0;o.roughness.value=f,o.lodBias.value=h,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wL());const r=this._blurMaterial,o=r.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(l,0,r)}}function V_(n,e,t){return new om(n,{minFilter:Qr,generateMipmaps:e,type:sr,colorSpace:xc,depthBuffer:t})}function _l(n,e,t){return new Os({name:n,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:ni,blending:Io,depthTest:!1,depthWrite:!1})}function EL(){return _l("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${NS}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function TL(){return _l("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:IS}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wL(){return _l("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xL}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function H_(){return _l("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function G_(){return _l("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function AL(n){let e=new WeakMap,t=new WeakMap,r=null;function o(v,x=!1){return v==null?null:x?u(v):l(v)}function l(v){if(v&&v.isTexture){const x=v.mapping;if(x===Id||x===Ud)if(e.has(v)){const E=e.get(v).texture;return f(E,v.mapping)}else{const E=v.image;if(E&&E.height>0){const T=new om(E.height);return T.fromEquirectangularTexture(n,v),e.set(v,T),v.addEventListener("dispose",d),f(T.texture,v.mapping)}else return null}}return v}function u(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const x=v.mapping,E=x===Id||x===Ud,T=x===Bo||x===al;if(E||T){let S=t.get(v);const y=S!==void 0?S.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==y)return r===null&&(r=new Mc(n)),S=E?r.fromEquirectangular(v,S):r.fromCubemap(v,S),S.texture.pmremVersion=v.pmremVersion,t.set(v,S),S.texture;if(S!==void 0)return S.texture;{const w=v.image;return E&&w&&w.height>0||T&&w&&h(w)?(r===null&&(r=new Mc(n)),S=E?r.fromEquirectangular(v):r.fromCubemap(v),S.texture.pmremVersion=v.pmremVersion,t.set(v,S),v.addEventListener("dispose",m),S.texture):null}}}return v}function f(v,x){return x===Id?v.mapping=Bo:x===Ud&&(v.mapping=al),v}function h(v){let x=0;const E=6;for(let T=0;T<E;T++)v[T]!==void 0&&x++;return x===E}function d(v){const x=v.target;x.removeEventListener("dispose",d);const E=e.get(x);E!==void 0&&(e.delete(x),E.dispose())}function m(v){const x=v.target;x.removeEventListener("dispose",m);const E=t.get(x);E!==void 0&&(t.delete(x),E.dispose())}function g(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:g}}function RL(n){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=n.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Uo("WebGLRenderer: "+r+" extension not supported."),o}}}function CL(n,e,t,r){const o={},l=new WeakMap,u=new FinalizationRegistry(E=>delete o[E]);function f(E){h(E.target)}function h(E){E.index!==null&&e.remove(E.index);for(const S in E.attributes)e.remove(E.attributes[S]);E.removeEventListener("dispose",f),delete o[E.id],u.unregister(E);const T=l.get(E);T&&(e.remove(T),l.delete(E)),r.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function d(E,T){return o[T.id]!==void 0||(T.addEventListener("dispose",f),o[T.id]=new WeakRef(T),u.register(T,T.id,T),t.memory.geometries++),T}function m(E){const T=E.attributes;for(const S in T)e.update(T[S],n.ARRAY_BUFFER)}function g(E){const T=E.index,S=E.attributes.position;let y=0;if(S===void 0)return;const w=T!==null?T.array.length:S.array.length/3-1,N=S.count>=65535?MS:SS,b=new N(Math.ceil(w/3)*6,1),L=b.array;if(T!==null){const M=T.array;y=T.version;for(let C=0,V=0;C<w;C+=3){const F=M[C+0],W=M[C+1],K=M[C+2];L[V++]=F,L[V++]=W,L[V++]=W,L[V++]=K,L[V++]=K,L[V++]=F}}else{y=S.version;for(let M=0,C=0;M<w;M+=3){const V=M+0,F=M+1,W=M+2;L[C++]=V,L[C++]=F,L[C++]=F,L[C++]=W,L[C++]=W,L[C++]=V}}b.version=y;const D=l.get(E);D&&e.remove(D),l.set(E,b)}function v(E){const T=l.get(E);if(T){const S=E.index;S!==null&&T.version<S.version&&g(E)}else g(E);return l.get(E)}function x(){for(const E in o){const T=o[E].deref();T!==void 0&&h(T)}}return{get:d,update:m,getWireframeAttribute:v,dispose:x}}function PL(n,e,t){let r;function o(g){r=g}let l,u;function f(g){l=g.type,u=g.bytesPerElement}function h(g,v){n.drawElements(r,v,l,g*u),t.update(v,r,1)}function d(g,v,x){x!==0&&(n.drawElementsInstanced(r,v,l,g*u,x),t.update(v,r,x))}function m(g,v,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,v,0,l,g,0,x);let T=0;for(let S=0;S<x;S++)T+=v[S];t.update(T,r,1)}this.setMode=o,this.setIndex=f,this.render=h,this.renderInstances=d,this.renderMultiDraw=m}function bL(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,f){switch(t.calls++,u){case n.TRIANGLES:t.triangles+=f*(l/3);break;case n.LINES:t.lines+=f*(l/2);break;case n.LINE_STRIP:t.lines+=f*(l-1);break;case n.LINE_LOOP:t.lines+=f*l;break;case n.POINTS:t.points+=f*l;break;default:Dt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function LL(n,e,t){const r=new WeakMap,o=new en;function l(u,f,h){const d=u.morphTargetInfluences,m=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,g=m!==void 0?m.length:0;let v=r.get(f);if(v===void 0||v.count!==g){let F=function(){C.dispose(),r.delete(f),f.removeEventListener("dispose",F)};var x=F;v!==void 0&&v.texture.dispose();const E=f.morphAttributes.position!==void 0,T=f.morphAttributes.normal!==void 0,S=f.morphAttributes.color!==void 0,y=f.morphAttributes.position||[],w=f.morphAttributes.normal||[],N=f.morphAttributes.color||[];let b=0;E===!0&&(b=1),T===!0&&(b=2),S===!0&&(b=3);let L=f.attributes.position.count*b,D=1;L>e.maxTextureSize&&(D=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const M=new Float32Array(L*D*4*g),C=new _S(M,L,D,g);C.type=Zi,C.needsUpdate=!0;const V=b*4;for(let W=0;W<g;W++){const K=y[W],re=w[W],z=N[W],se=L*D*4*W;for(let fe=0;fe<K.count;fe++){const X=fe*V;E===!0&&(o.fromBufferAttribute(K,fe),M[se+X+0]=o.x,M[se+X+1]=o.y,M[se+X+2]=o.z,M[se+X+3]=0),T===!0&&(o.fromBufferAttribute(re,fe),M[se+X+4]=o.x,M[se+X+5]=o.y,M[se+X+6]=o.z,M[se+X+7]=0),S===!0&&(o.fromBufferAttribute(z,fe),M[se+X+8]=o.x,M[se+X+9]=o.y,M[se+X+10]=o.z,M[se+X+11]=z.itemSize===4?o.w:1)}}v={count:g,texture:C,size:new Et(L,D)},r.set(f,v),f.addEventListener("dispose",F)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",u.morphTexture,t);else{let E=0;for(let S=0;S<d.length;S++)E+=d[S];const T=f.morphTargetsRelative?1:1-E;h.getUniforms().setValue(n,"morphTargetBaseInfluence",T),h.getUniforms().setValue(n,"morphTargetInfluences",d)}h.getUniforms().setValue(n,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}return{update:l}}function DL(n,e,t,r,o){let l=new WeakMap;function u(d){const m=o.render.frame,g=d.geometry,v=e.get(d,g);if(l.get(v)!==m&&(e.update(v),l.set(v,m)),d.isInstancedMesh&&(d.hasEventListener("dispose",h)===!1&&d.addEventListener("dispose",h),l.get(d)!==m&&(t.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,n.ARRAY_BUFFER),l.set(d,m))),d.isSkinnedMesh){const x=d.skeleton;l.get(x)!==m&&(x.update(),l.set(x,m))}return v}function f(){l=new WeakMap}function h(d){const m=d.target;m.removeEventListener("dispose",h),r.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:u,dispose:f}}const NL={[Zy]:"LINEAR_TONE_MAPPING",[Jy]:"REINHARD_TONE_MAPPING",[Qy]:"CINEON_TONE_MAPPING",[Yp]:"ACES_FILMIC_TONE_MAPPING",[tS]:"AGX_TONE_MAPPING",[nS]:"NEUTRAL_TONE_MAPPING",[eS]:"CUSTOM_TONE_MAPPING"};function IL(n,e,t,r,o,l){const u=new tr(e,t,{type:n,depthBuffer:o,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let f=null,h=null,d=null;const m=new ki;m.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new hn([0,2,0,0,2,0],2));const g=new SP({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),v=new zt(m,g),x=new bS(-1,1,1,-1,0,1);let E=null,T=null,S=!1,y,w=null,N=[],b=!1;this.setSize=function(L,D){u.setSize(L,D),f!==null&&f.setSize(L,D),h!==null&&h.setSize(L,D);for(let M=0;M<N.length;M++){const C=N[M];C.setSize&&C.setSize(L,D)}},this.setEffects=function(L){N=L,b=N.length>0&&N[0].isRenderPass===!0;const D=u.width,M=u.height;N.length>0&&f===null&&(f=new tr(D,M,{type:sr,depthBuffer:!1,stencilBuffer:!1}),h=new tr(D,M,{type:sr,depthBuffer:!1,stencilBuffer:!1}));const C=o===!0&&N.some(V=>V.needsDepthTexture===!0);C!==(u.depthTexture!==null)&&(C===!0&&d===null&&(d=new Vo(D,M),l===!0&&(d.format=es,d.type=zo)),u.dispose(),u.depthTexture=C?d:null,u.resolveDepthBuffer=C,u.storeMultisampledDepthBuffer=C);for(let V=0;V<N.length;V++){const F=N[V];F.setSize&&F.setSize(D,M),C&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(d)}},this.begin=function(L,D){if(S||L.toneMapping===Er&&N.length===0)return!1;if(w=D,D!==null){const M=D.width,C=D.height;(u.width!==M||u.height!==C)&&this.setSize(M,C)}return b===!1&&L.setRenderTarget(u),y=L.toneMapping,L.toneMapping=Er,!0},this.hasRenderPass=function(){return b},this.end=function(L,D){L.toneMapping=y,S=!0;let M=u,C=f;for(let V=0;V<N.length;V++){const F=N[V];F.enabled!==!1&&(F.render(L,C,M,D),F.needsSwap!==!1&&(M=C,C=C===f?h:f))}if(E!==L.outputColorSpace||T!==L.toneMapping){E=L.outputColorSpace,T=L.toneMapping,g.defines={},wt.getTransfer(E)===Ft&&(g.defines.SRGB_TRANSFER="");const V=NL[T];V&&(g.defines[V]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=M.texture,L.setRenderTarget(w),L.render(v,x),w=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){u.dispose(),f!==null&&f.dispose(),h!==null&&h.dispose(),m.dispose(),g.dispose()}}const US=new qn,FS=new Vo(1,1),OS=new wS(1),kS=new _S,BS=new JC,zS=new TS,W_=[],X_=[],j_=new Float32Array(16),Y_=new Float32Array(9),q_=new Float32Array(4);function Ko(n,e,t){const r=n[0];if(r<=0||r>0)return n;const o=e*t;let l=W_[o];if(l===void 0&&(l=new Float32Array(o),W_[o]=l),e!==0){r.toArray(l,0);for(let u=1,f=0;u!==e;++u)f+=t,n[u].toArray(l,f)}return l}function En(n,e){if(n.length!==e.length)return!1;for(let t=0,r=n.length;t<r;t++)if(n[t]!==e[t])return!1;return!0}function Tn(n,e){for(let t=0,r=e.length;t<r;t++)n[t]=e[t]}function Ic(n,e){let t=X_[e];t===void 0&&(t=new Int32Array(e),X_[e]=t);for(let r=0;r!==e;++r)t[r]=n.allocateTextureUnit();return t}function UL(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function FL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2fv(this.addr,e),Tn(t,e)}}function OL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;n.uniform3fv(this.addr,e),Tn(t,e)}}function kL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4fv(this.addr,e),Tn(t,e)}}function BL(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(En(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,r))return;q_.set(r),n.uniformMatrix2fv(this.addr,!1,q_),Tn(t,r)}}function zL(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(En(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,r))return;Y_.set(r),n.uniformMatrix3fv(this.addr,!1,Y_),Tn(t,r)}}function VL(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(En(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,r))return;j_.set(r),n.uniformMatrix4fv(this.addr,!1,j_),Tn(t,r)}}function HL(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function GL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2iv(this.addr,e),Tn(t,e)}}function WL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3iv(this.addr,e),Tn(t,e)}}function XL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4iv(this.addr,e),Tn(t,e)}}function jL(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function YL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2uiv(this.addr,e),Tn(t,e)}}function qL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3uiv(this.addr,e),Tn(t,e)}}function KL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4uiv(this.addr,e),Tn(t,e)}}function Uc(n){return n.version===0&&(n.compareFunction=hS,n.needsUpdate=!0),n}function $L(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let l;this.type===n.SAMPLER_2D_SHADOW?l=Uc(FS):l=US,t.setTexture2D(e||l,o)}function ZL(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||BS,o)}function JL(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let l;this.type===n.SAMPLER_CUBE_SHADOW?l=Uc(OS):l=zS,t.setTextureCube(e||l,o)}function QL(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||kS,o)}function e3(n){switch(n){case 5126:return UL;case 35664:return FL;case 35665:return OL;case 35666:return kL;case 35674:return BL;case 35675:return zL;case 35676:return VL;case 5124:case 35670:return HL;case 35667:case 35671:return GL;case 35668:case 35672:return WL;case 35669:case 35673:return XL;case 5125:return jL;case 36294:return YL;case 36295:return qL;case 36296:return KL;case 35678:case 36198:case 36298:case 36306:case 35682:return $L;case 35679:case 36299:case 36307:return ZL;case 35680:case 36300:case 36308:case 36293:return JL;case 36289:case 36303:case 36311:case 36292:return QL}}function t3(n,e){n.uniform1fv(this.addr,e)}function n3(n,e){const t=Ko(e,this.size,2);n.uniform2fv(this.addr,t)}function i3(n,e){const t=Ko(e,this.size,3);n.uniform3fv(this.addr,t)}function r3(n,e){const t=Ko(e,this.size,4);n.uniform4fv(this.addr,t)}function s3(n,e){const t=Ko(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function o3(n,e){const t=Ko(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function a3(n,e){const t=Ko(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function l3(n,e){n.uniform1iv(this.addr,e)}function u3(n,e){n.uniform2iv(this.addr,e)}function c3(n,e){n.uniform3iv(this.addr,e)}function f3(n,e){n.uniform4iv(this.addr,e)}function d3(n,e){n.uniform1uiv(this.addr,e)}function h3(n,e){n.uniform2uiv(this.addr,e)}function p3(n,e){n.uniform3uiv(this.addr,e)}function m3(n,e){n.uniform4uiv(this.addr,e)}function g3(n,e,t){const r=this.cache,o=e.length,l=Ic(t,o);En(r,l)||(n.uniform1iv(this.addr,l),Tn(r,l));let u;this.type===n.SAMPLER_2D_SHADOW?u=Uc(FS):u=US;for(let f=0;f!==o;++f)t.setTexture2D(e[f]||u,l[f])}function v3(n,e,t){const r=this.cache,o=e.length,l=Ic(t,o);En(r,l)||(n.uniform1iv(this.addr,l),Tn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||BS,l[u])}function _3(n,e,t){const r=this.cache,o=e.length,l=Ic(t,o);En(r,l)||(n.uniform1iv(this.addr,l),Tn(r,l));let u;this.type===n.SAMPLER_CUBE_SHADOW?u=Uc(OS):u=zS;for(let f=0;f!==o;++f)t.setTextureCube(e[f]||u,l[f])}function x3(n,e,t){const r=this.cache,o=e.length,l=Ic(t,o);En(r,l)||(n.uniform1iv(this.addr,l),Tn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||kS,l[u])}function y3(n){switch(n){case 5126:return t3;case 35664:return n3;case 35665:return i3;case 35666:return r3;case 35674:return s3;case 35675:return o3;case 35676:return a3;case 5124:case 35670:return l3;case 35667:case 35671:return u3;case 35668:case 35672:return c3;case 35669:case 35673:return f3;case 5125:return d3;case 36294:return h3;case 36295:return p3;case 36296:return m3;case 35678:case 36198:case 36298:case 36306:case 35682:return g3;case 35679:case 36299:case 36307:return v3;case 35680:case 36300:case 36308:case 36293:return _3;case 36289:case 36303:case 36311:case 36292:return x3}}class S3{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=e3(t.type)}}class M3{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y3(t.type)}}class E3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const f=o[l];f.setValue(e,t[f.id],r)}}}const sh=/(\w+)(\])?(\[|\.)?/g;function K_(n,e){n.seq.push(e),n.map[e.id]=e}function T3(n,e,t){const r=n.name,o=r.length;for(sh.lastIndex=0;;){const l=sh.exec(r),u=sh.lastIndex;let f=l[1];const h=l[2]==="]",d=l[3];if(h&&(f=f|0),d===void 0||d==="["&&u+2===o){K_(t,d===void 0?new S3(f,n,e):new M3(f,n,e));break}else{let g=t.map[f];g===void 0&&(g=new E3(f),K_(t,g)),t=g}}}class ac{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const f=e.getActiveUniform(t,u),h=e.getUniformLocation(t,f.name);T3(f,h,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const f=t[l],h=r[f.id];h.needsUpdate!==!1&&f.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function $_(n,e,t){const r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}const w3=37297;let A3=0;function R3(n,e){const t=n.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const f=u+1;r.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return r.join(`
`)}const Z_=new ct;function C3(n){wt._getMatrix(Z_,wt.workingColorSpace,n);const e=`mat3( ${Z_.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(n)){case yc:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function J_(n,e,t){const r=n.getShaderParameter(e,n.COMPILE_STATUS),l=(n.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const f=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+R3(n.getShaderSource(e),f)}else return l}function P3(n,e){const t=C3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const b3={[Zy]:"Linear",[Jy]:"Reinhard",[Qy]:"Cineon",[Yp]:"ACESFilmic",[tS]:"AgX",[nS]:"Neutral",[eS]:"Custom"};function L3(n,e){const t=b3[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ku=new oe;function D3(){wt.getLuminanceCoefficients(Ku);const n=Ku.x.toFixed(4),e=Ku.y.toFixed(4),t=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function I3(n){const e=[];for(const t in n){const r=n[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function U3(n,e){const t={},r=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=n.getActiveAttrib(e,o),u=l.name;let f=1;l.type===n.FLOAT_MAT2&&(f=2),l.type===n.FLOAT_MAT3&&(f=3),l.type===n.FLOAT_MAT4&&(f=4),t[u]={type:l.type,location:n.getAttribLocation(e,u),locationSize:f}}return t}function Xa(n){return n!==""}function Q_(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ex(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const F3=/^[ \t]*#include +<([\w\d./]+)>/gm;function fp(n){return n.replace(F3,O3)}function O3(n,e){const t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fp(t)}const k3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tx(n){return n.replace(k3,B3)}function B3(n,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function nx(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const z3={[tc]:"SHADOWMAP_TYPE_PCF",[Wa]:"SHADOWMAP_TYPE_VSM"};function V3(n){return z3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const H3={[al]:"ENVMAP_MODE_REFRACTION"};function G3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":H3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const W3={[$y]:"ENVMAP_BLENDING_MULTIPLY",[gC]:"ENVMAP_BLENDING_MIX",[vC]:"ENVMAP_BLENDING_ADD"};function X3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":W3[n.combine]||"ENVMAP_BLENDING_NONE"}function j3(n,e,t,r){const o=n.getContext(),l=t.defines;let u=t.vertexShader,f=t.fragmentShader;const h=V3(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=G3(t),g=X3(t),v=N3(t),x=I3(l),E=o.createProgram();let T,S,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Xa).join(`
`),T.length>0&&(T+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Xa).join(`
`),S.length>0&&(S+=`
`)):(T=[nx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),S=[nx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Er?"#define TONE_MAPPING":"",t.toneMapping!==Er?mt.tonemapping_pars_fragment:"",t.toneMapping!==Er?L3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,P3("linearToOutputTexel",t.outputColorSpace),D3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xa).join(`
`)),u=fp(u),u=Q_(u,t),u=ex(u,t),f=fp(f),f=Q_(f,t),f=ex(f,t),u=tx(u),f=tx(f),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,T=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,S=["#define varying in",t.glslVersion===h_?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===h_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const w=y+T+u,N=y+S+f,b=$_(o,o.VERTEX_SHADER,w),L=$_(o,o.FRAGMENT_SHADER,N);o.attachShader(E,b),o.attachShader(E,L),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function D(F){if(n.debug.checkShaderErrors){const W=o.getProgramInfoLog(E)||"",K=o.getShaderInfoLog(b)||"",re=o.getShaderInfoLog(L)||"",z=W.trim(),se=K.trim(),fe=re.trim();let X=!0,Z=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,E,b,L);else{const q=J_(o,b,"vertex"),$=J_(o,L,"fragment");Dt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+z+`
`+q+`
`+$)}else z!==""?ot("WebGLProgram: Program Info Log:",z):(se===""||fe==="")&&(Z=!1);Z&&(F.diagnostics={runnable:X,programLog:z,vertexShader:{log:se,prefix:T},fragmentShader:{log:fe,prefix:S}})}o.deleteShader(b),o.deleteShader(L),M=new ac(o,E),C=U3(o,E)}let M;this.getUniforms=function(){return M===void 0&&D(this),M};let C;this.getAttributes=function(){return C===void 0&&D(this),C};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=o.getProgramParameter(E,w3)),V},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A3++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=b,this.fragmentShader=L,this}let Y3=0;class q3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new K3(e),t.set(e,r)),r}}class K3{constructor(e){this.id=Y3++,this.code=e,this.usedTimes=0}}function $3(n){return n===Fs||n===vc||n===_c}function Z3(n,e,t,r,o,l){const u=new xS,f=new q3,h=new Set,d=[],m=new Map,g=r.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return h.add(M),M===0?"uv":`uv${M}`}function E(M,C,V,F,W,K){const re=F.fog,z=W.geometry,se=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,fe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,X=e.get(M.envMap||se,fe),Z=v[M.type];let q=r.precision;M.precision!==null&&(q=r.getMaxPrecision(M.precision),q!==M.precision&&ot("WebGLProgram.getParameters:",M.precision,"not supported, using",q,"instead."));const $=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,U=$!==void 0?$.length:0;let te=0;z.morphAttributes.position!==void 0&&(te=1),z.morphAttributes.normal!==void 0&&(te=2),z.morphAttributes.color!==void 0&&(te=3);let Ne,ie,_e,Me;if(Z){const ke=Ki[Z];Ne=ke.vertexShader,ie=ke.fragmentShader}else{Ne=M.vertexShader,ie=M.fragmentShader;const ke=f.getVertexShaderStage(M),Tt=f.getFragmentShaderStage(M);f.update(M,ke,Tt),_e=ke.id,Me=Tt.id}const Fe=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),ze=W.isInstancedMesh===!0,yt=W.isBatchedMesh===!0,et=!!M.map,St=!!M.matcap,At=!!X,ft=At&&X.isPMREMTexture===!0,nn=!!M.aoMap,Vt=!!M.lightMap,pn=!!M.bumpMap&&M.wireframe===!1,It=!!M.normalMap,Un=!!M.displacementMap,Ot=!!M.emissiveMap,rn=!!M.metalnessMap,vn=!!M.roughnessMap,jt=M.anisotropy>0,Y=M.clearcoat>0,ln=M.diffuseRoughness>0,Rt=M.dispersion>0,ut=M.retroreflectivity>0,Pe=M.iridescence>0,kt=M.sheen>0,Ze=M.transmission>0,tt=jt&&!!M.anisotropyMap,I=Y&&!!M.clearcoatMap,R=Y&&!!M.clearcoatNormalMap,Q=Y&&!!M.clearcoatRoughnessMap,Se=ln&&!!M.diffuseRoughnessMap,me=Pe&&!!M.iridescenceMap,Ae=Pe&&!!M.iridescenceThicknessMap,Le=kt&&!!M.sheenColorMap,he=kt&&!!M.sheenRoughnessMap,ue=!!M.specularMap,ge=!!M.specularColorMap,O=!!M.specularIntensityMap,pe=Ze&&!!M.transmissionMap,de=Ze&&!!M.thicknessMap,Ce=!!M.gradientMap,Te=!!M.alphaMap,Re=M.alphaTest>0,He=!!M.alphaHash,dt=!!M.extensions;let Ee=Er;M.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(Ee=n.toneMapping);const Qe=ft?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,at={shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:Ne,fragmentShader:ie,defines:M.defines,customVertexShaderID:_e,customFragmentShaderID:Me,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:q,batching:yt,batchingColor:yt&&W._colorsTexture!==null,instancing:ze,instancingColor:ze&&W.instanceColor!==null,instancingMorph:ze&&W.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:et,matcap:St,envMap:At,envMapMode:At&&X.mapping,envMapPMREM:ft,envMapMaxLod:ft?Qe.length-1:null,envMapSize:ft?Qe[0].width:null,aoMap:nn,lightMap:Vt,bumpMap:pn,normalMap:It,displacementMap:Un,emissiveMap:Ot,normalMapObjectSpace:It&&M.normalMapType===yC,normalMapTangentSpace:It&&M.normalMapType===up,packedNormalMap:It&&M.normalMapType===up&&$3(M.normalMap.format),metalnessMap:rn,roughnessMap:vn,anisotropy:jt,anisotropyMap:tt,clearcoat:Y,clearcoatMap:I,clearcoatNormalMap:R,clearcoatRoughnessMap:Q,diffuseRoughness:ln,diffuseRoughnessMap:Se,dispersion:Rt,retroreflection:ut,iridescence:Pe,iridescenceMap:me,iridescenceThicknessMap:Ae,sheen:kt,sheenColorMap:Le,sheenRoughnessMap:he,specularMap:ue,specularColorMap:ge,specularIntensityMap:O,transmission:Ze,transmissionMap:pe,thicknessMap:de,gradientMap:Ce,opaque:M.transparent===!1&&M.blending===Ja&&M.alphaToCoverage===!1,alphaMap:Te,alphaTest:Re,alphaHash:He,combine:M.combine,mapUv:et&&x(M.map.channel),aoMapUv:nn&&x(M.aoMap.channel),lightMapUv:Vt&&x(M.lightMap.channel),bumpMapUv:pn&&x(M.bumpMap.channel),normalMapUv:It&&x(M.normalMap.channel),displacementMapUv:Un&&x(M.displacementMap.channel),emissiveMapUv:Ot&&x(M.emissiveMap.channel),metalnessMapUv:rn&&x(M.metalnessMap.channel),roughnessMapUv:vn&&x(M.roughnessMap.channel),anisotropyMapUv:tt&&x(M.anisotropyMap.channel),clearcoatMapUv:I&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:R&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&x(M.diffuseRoughnessMap.channel),iridescenceMapUv:me&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:he&&x(M.sheenRoughnessMap.channel),specularMapUv:ue&&x(M.specularMap.channel),specularColorMapUv:ge&&x(M.specularColorMap.channel),specularIntensityMapUv:O&&x(M.specularIntensityMap.channel),transmissionMapUv:pe&&x(M.transmissionMap.channel),thicknessMapUv:de&&x(M.thicknessMap.channel),alphaMapUv:Te&&x(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(It||jt),vertexNormals:!!z.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!z.attributes.uv&&(et||Te),fog:!!re,useFog:M.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||z.attributes.normal===void 0&&It===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ve,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:te,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:K.filter(ke=>ke.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&V.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ee,decodeVideoTexture:et&&M.map.isVideoTexture===!0&&wt.getTransfer(M.map.colorSpace)===Ft,decodeVideoTextureEmissive:Ot&&M.emissiveMap.isVideoTexture===!0&&wt.getTransfer(M.emissiveMap.colorSpace)===Ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xr,flipSided:M.side===ni,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:dt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&M.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return at.vertexUv1s=h.has(1),at.vertexUv2s=h.has(2),at.vertexUv3s=h.has(3),h.clear(),at}function T(M){const C=[];if(M.shaderID?C.push(M.shaderID):(C.push(M.customVertexShaderID),C.push(M.customFragmentShaderID)),M.defines!==void 0)for(const V in M.defines)C.push(V),C.push(M.defines[V]);return M.isRawShaderMaterial===!1&&(S(C,M),y(C,M),C.push(n.outputColorSpace)),C.push(M.customProgramCacheKey),C.join()}function S(M,C){M.push(C.precision),M.push(C.outputColorSpace),M.push(C.envMapMode),M.push(C.envMapPMREM),M.push(C.envMapMaxLod),M.push(C.envMapSize),M.push(C.mapUv),M.push(C.alphaMapUv),M.push(C.lightMapUv),M.push(C.aoMapUv),M.push(C.bumpMapUv),M.push(C.normalMapUv),M.push(C.displacementMapUv),M.push(C.emissiveMapUv),M.push(C.metalnessMapUv),M.push(C.roughnessMapUv),M.push(C.anisotropyMapUv),M.push(C.clearcoatMapUv),M.push(C.clearcoatNormalMapUv),M.push(C.clearcoatRoughnessMapUv),M.push(C.diffuseRoughnessMapUv),M.push(C.iridescenceMapUv),M.push(C.iridescenceThicknessMapUv),M.push(C.sheenColorMapUv),M.push(C.sheenRoughnessMapUv),M.push(C.specularMapUv),M.push(C.specularColorMapUv),M.push(C.specularIntensityMapUv),M.push(C.transmissionMapUv),M.push(C.thicknessMapUv),M.push(C.combine),M.push(C.fogExp2),M.push(C.sizeAttenuation),M.push(C.morphTargetsCount),M.push(C.numSunLights),M.push(C.numDirLights),M.push(C.numPointLights),M.push(C.numSpotLights),M.push(C.numSpotLightMaps),M.push(C.numHemiLights),M.push(C.numRectAreaLights),M.push(C.numSunLightShadows),M.push(C.numDirLightShadows),M.push(C.numPointLightShadows),M.push(C.numSpotLightShadows),M.push(C.numSpotLightShadowsWithMaps),M.push(C.numLightProbes),M.push(C.numLightProbeGrids),M.push(C.shadowMapType),M.push(C.toneMapping),M.push(C.numClippingPlanes),M.push(C.numClipIntersection),M.push(C.depthPacking)}function y(M,C){u.disableAll(),C.instancing&&u.enable(0),C.instancingColor&&u.enable(1),C.instancingMorph&&u.enable(2),C.matcap&&u.enable(3),C.envMap&&u.enable(4),C.normalMapObjectSpace&&u.enable(5),C.normalMapTangentSpace&&u.enable(6),C.clearcoat&&u.enable(7),C.iridescence&&u.enable(8),C.alphaTest&&u.enable(9),C.vertexColors&&u.enable(10),C.vertexAlphas&&u.enable(11),C.vertexUv1s&&u.enable(12),C.vertexUv2s&&u.enable(13),C.vertexUv3s&&u.enable(14),C.vertexTangents&&u.enable(15),C.anisotropy&&u.enable(16),C.alphaHash&&u.enable(17),C.batching&&u.enable(18),C.dispersion&&u.enable(19),C.retroreflection&&u.enable(24),C.diffuseRoughness&&u.enable(25),C.batchingColor&&u.enable(20),C.gradientMap&&u.enable(21),C.packedNormalMap&&u.enable(22),C.vertexNormals&&u.enable(23),M.push(u.mask),u.disableAll(),C.fog&&u.enable(0),C.useFog&&u.enable(1),C.flatShading&&u.enable(2),C.logarithmicDepthBuffer&&u.enable(3),C.reversedDepthBuffer&&u.enable(4),C.skinning&&u.enable(5),C.morphTargets&&u.enable(6),C.morphNormals&&u.enable(7),C.morphColors&&u.enable(8),C.premultipliedAlpha&&u.enable(9),C.shadowMapEnabled&&u.enable(10),C.doubleSided&&u.enable(11),C.flipSided&&u.enable(12),C.useDepthPacking&&u.enable(13),C.dithering&&u.enable(14),C.transmission&&u.enable(15),C.sheen&&u.enable(16),C.opaque&&u.enable(17),C.pointsUvs&&u.enable(18),C.decodeVideoTexture&&u.enable(19),C.decodeVideoTextureEmissive&&u.enable(20),C.alphaToCoverage&&u.enable(21),C.numLightProbeGrids>0&&u.enable(22),C.hasPositionAttribute&&u.enable(23),M.push(u.mask)}function w(M){const C=v[M.type];let V;if(C){const F=Ki[C];V=_P.clone(F.uniforms)}else V=M.uniforms;return V}function N(M,C){let V=m.get(C);return V!==void 0?++V.usedTimes:(V=new j3(n,C,M,o),d.push(V),m.set(C,V)),V}function b(M){if(--M.usedTimes===0){const C=d.indexOf(M);d[C]=d[d.length-1],d.pop(),m.delete(M.cacheKey),M.destroy()}}function L(M){f.remove(M)}function D(){f.dispose()}return{getParameters:E,getProgramCacheKey:T,getUniforms:w,acquireProgram:N,releaseProgram:b,releaseShaderCache:L,programs:d,dispose:D}}function J3(){let n=new WeakMap;function e(u){return n.has(u)}function t(u){let f=n.get(u);return f===void 0&&(f={},n.set(u,f)),f}function r(u){n.delete(u)}function o(u,f,h){n.get(u)[f]=h}function l(){n=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function Q3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ix(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rx(){const n=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(v){let x=0;return v.isInstancedMesh&&(x+=2),v.isSkinnedMesh&&(x+=1),x}function f(v,x,E,T,S,y){let w=n[e];return w===void 0?(w={id:v.id,object:v,geometry:x,material:E,materialVariant:u(v),groupOrder:T,renderOrder:v.renderOrder,z:S,group:y},n[e]=w):(w.id=v.id,w.object=v,w.geometry=x,w.material=E,w.materialVariant=u(v),w.groupOrder=T,w.renderOrder=v.renderOrder,w.z=S,w.group=y),e++,w}function h(v,x,E,T,S,y,w){w.reversedDepth===!0&&(S=-S);const N=f(v,x,E,T,S,y);E.transmission>0?r.push(N):E.transparent===!0?o.push(N):t.push(N)}function d(v,x,E,T,S,y){const w=f(v,x,E,T,S,y);E.transmission>0?r.unshift(w):E.transparent===!0?o.unshift(w):t.unshift(w)}function m(v,x){t.length>1&&t.sort(v||Q3),r.length>1&&r.sort(x||ix),o.length>1&&o.sort(x||ix)}function g(){for(let v=e,x=n.length;v<x;v++){const E=n[v];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:h,unshift:d,finish:g,sort:m}}function eD(){let n=new WeakMap;function e(r,o){const l=n.get(r);let u;return l===void 0?(u=new rx,n.set(r,[u])):o>=l.length?(u=new rx,l.push(u)):u=l[o],u}function t(){n=new WeakMap}return{get:e,dispose:t}}function tD(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new oe,color:new xt};break;case"SpotLight":t={position:new oe,direction:new oe,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return n[e.id]=t,t}}}function nD(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let iD=0;function rD(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function sD(n){const e=new tD,t=nD(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new oe);const o=new oe,l=new tn,u=new tn;function f(d){let m=0,g=0,v=0;for(let K=0;K<9;K++)r.probe[K].set(0,0,0);let x=0,E=0,T=0,S=0,y=0,w=0,N=0,b=0,L=0,D=0,M=0,C=0,V=0,F=0;d.sort(rD);for(let K=0,re=d.length;K<re;K++){const z=d[K],se=z.color,fe=z.intensity,X=z.distance;let Z=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Fs?Z=z.shadow.map.texture:Z=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)m+=se.r*fe,g+=se.g*fe,v+=se.b*fe;else if(z.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(z.sh.coefficients[q],fe);F++}else if(z.isSunLight){const q=e.get(z);if(q.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const $=z.shadow,U=t.get(z);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),r.sunShadow[E]=U,r.sunShadowMap[E]=Z;const te=$.getViewportCount();for(let Ne=0;Ne<te;Ne++)r.sunShadowMatrix[T+Ne]=$.getMatrix(Ne),r.sunShadowCascade[T+Ne]=$._cascadeData[Ne];T+=te,E++}r.sun[x]=q,x++}else if(z.isDirectionalLight){const q=e.get(z);if(q.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const $=z.shadow,U=t.get(z);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,r.directionalShadow[S]=U,r.directionalShadowMap[S]=Z,r.directionalShadowMatrix[S]=z.shadow.matrix,L++}r.directional[S]=q,S++}else if(z.isSpotLight){const q=e.get(z);q.position.setFromMatrixPosition(z.matrixWorld),q.color.copy(se).multiplyScalar(fe),q.distance=X,q.coneCos=Math.cos(z.angle),q.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),q.decay=z.decay,r.spot[w]=q;const $=z.shadow;if(z.map&&(r.spotLightMap[C]=z.map,C++,$.updateMatrices(z),z.castShadow&&V++),r.spotLightMatrix[w]=$.matrix,z.castShadow){const U=t.get(z);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,r.spotShadow[w]=U,r.spotShadowMap[w]=Z,M++}w++}else if(z.isRectAreaLight){const q=e.get(z);q.color.copy(se).multiplyScalar(fe),q.halfWidth.set(z.width*.5,0,0),q.halfHeight.set(0,z.height*.5,0),r.rectArea[N]=q,N++}else if(z.isPointLight){const q=e.get(z);if(q.color.copy(z.color).multiplyScalar(z.intensity),q.distance=z.distance,q.decay=z.decay,z.castShadow){const $=z.shadow,U=t.get(z);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,U.shadowCameraNear=$.camera.near,U.shadowCameraFar=$.camera.far,r.pointShadow[y]=U,r.pointShadowMap[y]=Z,r.pointShadowMatrix[y]=z.shadow.matrix,D++}r.point[y]=q,y++}else if(z.isHemisphereLight){const q=e.get(z);q.skyColor.copy(z.color).multiplyScalar(fe),q.groundColor.copy(z.groundColor).multiplyScalar(fe),r.hemi[b]=q,b++}}N>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Be.LTC_FLOAT_1,r.rectAreaLTC2=Be.LTC_FLOAT_2):(r.rectAreaLTC1=Be.LTC_HALF_1,r.rectAreaLTC2=Be.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=g,r.ambient[2]=v;const W=r.hash;(W.sunLength!==x||W.directionalLength!==S||W.pointLength!==y||W.spotLength!==w||W.rectAreaLength!==N||W.hemiLength!==b||W.numSunShadows!==E||W.numDirectionalShadows!==L||W.numPointShadows!==D||W.numSpotShadows!==M||W.numSpotMaps!==C||W.numLightProbes!==F)&&(r.sun.length=x,r.directional.length=S,r.spot.length=w,r.rectArea.length=N,r.point.length=y,r.hemi.length=b,r.sunShadow.length=E,r.sunShadowMap.length=E,r.sunShadowMatrix.length=T,r.sunShadowCascade.length=T,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.directionalShadowMatrix.length=L,r.pointShadow.length=D,r.pointShadowMap.length=D,r.pointShadowMatrix.length=D,r.spotShadow.length=M,r.spotShadowMap.length=M,r.spotLightMatrix.length=M+C-V,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=V,r.numLightProbes=F,W.sunLength=x,W.directionalLength=S,W.pointLength=y,W.spotLength=w,W.rectAreaLength=N,W.hemiLength=b,W.numSunShadows=E,W.numDirectionalShadows=L,W.numPointShadows=D,W.numSpotShadows=M,W.numSpotMaps=C,W.numLightProbes=F,r.version=iD++)}function h(d,m){let g=0,v=0,x=0,E=0,T=0,S=0;const y=m.matrixWorldInverse;for(let w=0,N=d.length;w<N;w++){const b=d[w];if(b.isSunLight){const L=r.sun[g];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(y),g++}else if(b.isDirectionalLight){const L=r.directional[v];L.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(o),L.direction.transformDirection(y),v++}else if(b.isSpotLight){const L=r.spot[E];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(y),L.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(o),L.direction.transformDirection(y),E++}else if(b.isRectAreaLight){const L=r.rectArea[T];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(y),u.identity(),l.copy(b.matrixWorld),l.premultiply(y),u.extractRotation(l),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),L.halfWidth.applyMatrix4(u),L.halfHeight.applyMatrix4(u),T++}else if(b.isPointLight){const L=r.point[x];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(y),x++}else if(b.isHemisphereLight){const L=r.hemi[S];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(y),S++}}}return{setup:f,setupView:h,state:r}}function sx(n){const e=new sD(n),t=[],r=[],o=[];function l(g){m.camera=g,t.length=0,r.length=0,o.length=0}function u(g){g.isLightProbeGrid?o.push(g):t.push(g)}function f(g){r.push(g)}function h(){e.setup(t),o.sort((g,v)=>g.priority-v.priority||g.id-v.id)}function d(g){e.setupView(t,g)}const m={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:m,setupLights:h,setupLightsView:d,pushLight:u,pushShadow:f}}function oD(n){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let f;return u===void 0?(f=new sx(n),e.set(o,[f])):l>=u.length?(f=new sx(n),u.push(f)):f=u[l],f}function r(){e=new WeakMap}return{get:t,dispose:r}}const aD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lD=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uD=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],cD=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],ox=new tn,ka=new oe,oh=new oe;function fD(n,e,t){let r=new fl;const o=new Et,l=new Et,u=new en,f=new MP,h=new EP,d={},m=t.maxTextureSize,g={[Us]:ni,[ni]:Us,[xr]:xr},v=new Os({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:aD,fragmentShader:lD}),x=v.clone();x.defines.HORIZONTAL_PASS=1;const E=new ki;E.setAttribute("position",new Ds(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new zt(E,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tc;let y=this.type;this.render=function(D,M,C){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||D.length===0)return;this.type===ZR&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tc);const V=n.getRenderTarget(),F=n.getActiveCubeFace(),W=n.getActiveMipmapLevel(),K=n.state;K.setBlending(Io),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const re=y!==this.type;re&&M.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(se=>se.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,se=D.length;z<se;z++){const fe=D[z],X=fe.shadow;if(X===void 0){ot("WebGLShadowMap:",fe,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;o.copy(X.mapSize);const Z=X.getFrameExtents();o.multiply(Z),l.copy(X.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/Z.x),o.x=l.x*Z.x,X.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/Z.y),o.y=l.y*Z.y,X.mapSize.y=l.y));const q=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=q,X.map===null||re===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Wa){if(fe.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new tr(o.x,o.y,{format:Fs,type:sr,minFilter:ti,magFilter:ti,generateMipmaps:!1}),X.map.texture.name=fe.name+".shadowMap",X.map.depthTexture=new Vo(o.x,o.y,Zi),X.map.depthTexture.name=fe.name+".shadowMapDepth",X.map.depthTexture.format=is,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Nn,X.map.depthTexture.magFilter=Nn}else fe.isPointLight?(X.map=new om(o.x),X.map.depthTexture=new wS(o.x,rr)):(X.map=new tr(o.x,o.y),X.map.depthTexture=new Vo(o.x,o.y,rr)),X.map.depthTexture.name=fe.name+".shadowMap",X.map.depthTexture.format=is,this.type===tc?(X.map.depthTexture.compareFunction=q?dS:fS,X.map.depthTexture.minFilter=ti,X.map.depthTexture.magFilter=ti):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Nn,X.map.depthTexture.magFilter=Nn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==o.x||X.map.height!==o.y)&&X.map.setSize(o.x,o.y);const $=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();fe.isPointLight!==!0&&X.updateMatrices(fe,C);const U=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:C.layers;for(let te=0;te<$;te++){const Ne=X.getCamera(te);if(fe.isPointLight){const ie=X.camera,_e=X.matrix,Me=fe.distance||ie.far;Me!==ie.far&&(ie.far=Me,ie.updateProjectionMatrix()),ka.setFromMatrixPosition(fe.matrixWorld),ie.position.copy(ka),oh.copy(ie.position),oh.add(uD[te]),ie.up.copy(cD[te]),ie.lookAt(oh),ie.updateMatrixWorld(),_e.makeTranslation(-ka.x,-ka.y,-ka.z),ox.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),X._frustum.setFromProjectionMatrix(ox,ie.coordinateSystem,ie.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,te),n.clear();else{te===0&&(n.setRenderTarget(X.map),n.clear());const ie=X.getViewport(te);u.set(l.x*ie.x,l.y*ie.y,l.x*ie.z,l.y*ie.w),K.viewport(u)}r=X.getFrustum(te),b(M,C,Ne,fe,U,this.type)}X.isPointLightShadow!==!0&&this.type===Wa&&w(X,C),X.needsUpdate=!1}y=this.type,S.needsUpdate=!1,n.setRenderTarget(V,F,W)};function w(D,M){const C=e.update(T);v.defines.VSM_SAMPLES!==D.blurSamples&&(v.defines.VSM_SAMPLES=D.blurSamples,x.defines.VSM_SAMPLES=D.blurSamples,v.needsUpdate=!0,x.needsUpdate=!0),D.mapPass===null?D.mapPass=new tr(o.x,o.y,{format:Fs,type:sr}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),v.uniforms.shadow_pass.value=D.map.depthTexture,v.uniforms.resolution.value.set(D.map.width,D.map.height),v.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(M,null,C,v,T,null),x.uniforms.shadow_pass.value=D.mapPass.texture,x.uniforms.resolution.value.set(D.map.width,D.map.height),x.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(M,null,C,x,T,null)}function N(D,M,C,V){let F=null;const W=C.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(W!==void 0)F=W;else if(F=C.isPointLight===!0?h:f,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const K=F.uuid,re=M.uuid;let z=d[K];z===void 0&&(z={},d[K]=z);let se=z[re];se===void 0&&(se=F.clone(),z[re]=se,M.addEventListener("dispose",L)),F=se}if(F.visible=M.visible,F.wireframe=M.wireframe,V===Wa?F.side=M.shadowSide!==null?M.shadowSide:M.side:F.side=M.shadowSide!==null?M.shadowSide:g[M.side],F.alphaMap=M.alphaMap,F.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,F.map=M.map,F.clipShadows=M.clipShadows,F.clippingPlanes=M.clippingPlanes,F.clipIntersection=M.clipIntersection,F.displacementMap=M.displacementMap,F.displacementScale=M.displacementScale,F.displacementBias=M.displacementBias,F.wireframeLinewidth=M.wireframeLinewidth,F.linewidth=M.linewidth,C.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const K=n.properties.get(F);K.light=C}return F}function b(D,M,C,V,F,W){if(D.visible===!1)return;if(D.layers.test(F)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&W===Wa)&&(!D.frustumCulled||D.intersectsFrustum(r))){D.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,D.matrixWorld);const z=e.update(D),se=D.material;if(Array.isArray(se)){const fe=z.groups;for(let X=0,Z=fe.length;X<Z;X++){const q=fe[X],$=se[q.materialIndex];if($&&$.visible){const U=N(D,$,V,W);D.onBeforeShadow(n,D,M,C,z,U,q),n.renderBufferDirect(C,null,z,U,D,q),D.onAfterShadow(n,D,M,C,z,U,q)}}}else if(se.visible){const fe=N(D,se,V,W);D.onBeforeShadow(n,D,M,C,z,fe,null),n.renderBufferDirect(C,null,z,fe,D,null),D.onAfterShadow(n,D,M,C,z,fe,null)}}const re=D.children;for(let z=0,se=re.length;z<se;z++)b(re[z],M,C,V,F,W)}function L(D){D.target.removeEventListener("dispose",L);for(const C in d){const V=d[C],F=D.target.uuid;F in V&&(V[F].dispose(),delete V[F])}}}function dD(n,e){function t(){let O=!1;const pe=new en;let de=null;const Ce=new en(0,0,0,0);return{setMask:function(Te){de!==Te&&!O&&(n.colorMask(Te,Te,Te,Te),de=Te)},setLocked:function(Te){O=Te},setClear:function(Te,Re,He,dt,Ee){Ee===!0&&(Te*=dt,Re*=dt,He*=dt),pe.set(Te,Re,He,dt),Ce.equals(pe)===!1&&(n.clearColor(Te,Re,He,dt),Ce.copy(pe))},reset:function(){O=!1,de=null,Ce.set(-1,0,0,0)}}}function r(){let O=!1,pe=!1,de=null,Ce=null,Te=null;return{setReversed:function(Re){if(pe!==Re){const He=e.get("EXT_clip_control");Re?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),pe=Re;const dt=Te;Te=null,this.setClear(dt)}},getReversed:function(){return pe},setTest:function(Re){Re?ve(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(Re){de!==Re&&!O&&(n.depthMask(Re),de=Re)},setFunc:function(Re){if(pe&&(Re=LC[Re]),Ce!==Re){switch(Re){case Th:n.depthFunc(n.NEVER);break;case wh:n.depthFunc(n.ALWAYS);break;case Ah:n.depthFunc(n.LESS);break;case ol:n.depthFunc(n.LEQUAL);break;case Rh:n.depthFunc(n.EQUAL);break;case Ch:n.depthFunc(n.GEQUAL);break;case Ph:n.depthFunc(n.GREATER);break;case bh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=Re}},setLocked:function(Re){O=Re},setClear:function(Re){Te!==Re&&(Te=Re,pe&&(Re=1-Re),n.clearDepth(Re))},reset:function(){O=!1,de=null,Ce=null,Te=null,pe=!1}}}function o(){let O=!1,pe=null,de=null,Ce=null,Te=null,Re=null,He=null,dt=null,Ee=null;return{setTest:function(Qe){O||(Qe?ve(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(Qe){pe!==Qe&&!O&&(n.stencilMask(Qe),pe=Qe)},setFunc:function(Qe,at,ke){(de!==Qe||Ce!==at||Te!==ke)&&(n.stencilFunc(Qe,at,ke),de=Qe,Ce=at,Te=ke)},setOp:function(Qe,at,ke){(Re!==Qe||He!==at||dt!==ke)&&(n.stencilOp(Qe,at,ke),Re=Qe,He=at,dt=ke)},setLocked:function(Qe){O=Qe},setClear:function(Qe){Ee!==Qe&&(n.clearStencil(Qe),Ee=Qe)},reset:function(){O=!1,pe=null,de=null,Ce=null,Te=null,Re=null,He=null,dt=null,Ee=null}}}const l=new t,u=new r,f=new o;let h={};const d=new WeakMap;let m={},g={},v={},x=new WeakMap,E=[],T=null,S=!1,y=null,w=null,N=null,b=null,L=null,D=null,M=null,C=new xt(0,0,0),V=0,F=!1,W=null,K=null,re=null,z=null,se=null;const fe=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Z=0;const q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=Z>=2);let $=null,U={};const te=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),ie=new en().fromArray(te),_e=new en().fromArray(Ne);function Me(O,pe,de,Ce){const Te=new Uint8Array(4),Re=n.createTexture();n.bindTexture(O,Re),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<de;He++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(pe+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Re}const Fe={};Fe[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),f.setClear(0),ve(n.DEPTH_TEST),u.setFunc(ol),pn(!1),It(u_),ve(n.CULL_FACE),nn(Io);function ve(O){m[O]!==!0&&(n.enable(O),m[O]=!0)}function ze(O){m[O]!==!1&&(n.disable(O),m[O]=!1)}function yt(O,pe){return v[O]!==pe?(n.bindFramebuffer(O,pe),v[O]=pe,O===n.DRAW_FRAMEBUFFER&&(v[n.FRAMEBUFFER]=pe),O===n.FRAMEBUFFER&&(v[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function et(O,pe){let de=E,Ce=!1;if(O){de=x.get(pe),de===void 0&&(de=[],x.set(pe,de));const Te=O.textures;if(de.length!==Te.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,He=Te.length;Re<He;Re++)de[Re]=n.COLOR_ATTACHMENT0+Re;de.length=Te.length,Ce=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(de)}function St(O){return T!==O?(n.useProgram(O),T=O,!0):!1}const At={[Ro]:n.FUNC_ADD,[QR]:n.FUNC_SUBTRACT,[eC]:n.FUNC_REVERSE_SUBTRACT};At[tC]=n.MIN,At[nC]=n.MAX;const ft={[iC]:n.ZERO,[rC]:n.ONE,[sC]:n.SRC_COLOR,[qy]:n.SRC_ALPHA,[fC]:n.SRC_ALPHA_SATURATE,[uC]:n.DST_COLOR,[aC]:n.DST_ALPHA,[oC]:n.ONE_MINUS_SRC_COLOR,[Ky]:n.ONE_MINUS_SRC_ALPHA,[cC]:n.ONE_MINUS_DST_COLOR,[lC]:n.ONE_MINUS_DST_ALPHA,[dC]:n.CONSTANT_COLOR,[hC]:n.ONE_MINUS_CONSTANT_COLOR,[pC]:n.CONSTANT_ALPHA,[mC]:n.ONE_MINUS_CONSTANT_ALPHA};function nn(O,pe,de,Ce,Te,Re,He,dt,Ee,Qe){if(O===Io){S===!0&&(ze(n.BLEND),S=!1);return}if(S===!1&&(ve(n.BLEND),S=!0),O!==JR){if(O!==y||Qe!==F){if((w!==Ro||L!==Ro)&&(n.blendEquation(n.FUNC_ADD),w=Ro,L=Ro),Qe)switch(O){case Ja:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case c_:n.blendFunc(n.ONE,n.ONE);break;case f_:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case d_:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Dt("WebGLState: Invalid blending: ",O);break}else switch(O){case Ja:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case c_:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case f_:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case d_:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",O);break}N=null,b=null,D=null,M=null,C.set(0,0,0),V=0,y=O,F=Qe}return}Te=Te||pe,Re=Re||de,He=He||Ce,(pe!==w||Te!==L)&&(n.blendEquationSeparate(At[pe],At[Te]),w=pe,L=Te),(de!==N||Ce!==b||Re!==D||He!==M)&&(n.blendFuncSeparate(ft[de],ft[Ce],ft[Re],ft[He]),N=de,b=Ce,D=Re,M=He),(dt.equals(C)===!1||Ee!==V)&&(n.blendColor(dt.r,dt.g,dt.b,Ee),C.copy(dt),V=Ee),y=O,F=!1}function Vt(O,pe){O.side===xr?ze(n.CULL_FACE):ve(n.CULL_FACE);let de=O.side===ni;pe&&(de=!de),pn(de),O.blending===Ja&&O.transparent===!1?nn(Io):nn(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),u.setFunc(O.depthFunc),u.setTest(O.depthTest),u.setMask(O.depthWrite),l.setMask(O.colorWrite);const Ce=O.stencilWrite;f.setTest(Ce),Ce&&(f.setMask(O.stencilWriteMask),f.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),f.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ot(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function pn(O){W!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),W=O)}function It(O){O!==KR?(ve(n.CULL_FACE),O!==K&&(O===u_?n.cullFace(n.BACK):O===$R?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),K=O}function Un(O){O!==re&&(X&&n.lineWidth(O),re=O)}function Ot(O,pe,de){O?(ve(n.POLYGON_OFFSET_FILL),(z!==pe||se!==de)&&(z=pe,se=de,u.getReversed()&&(pe=-pe,de=-de),n.polygonOffset(pe,de))):ze(n.POLYGON_OFFSET_FILL)}function rn(O){O?ve(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function vn(O){O===void 0&&(O=n.TEXTURE0+fe-1),$!==O&&(n.activeTexture(O),$=O)}function jt(O,pe,de){de===void 0&&($===null?de=n.TEXTURE0+fe-1:de=$);let Ce=U[de];Ce===void 0&&(Ce={type:void 0,texture:void 0},U[de]=Ce),(Ce.type!==O||Ce.texture!==pe)&&($!==de&&(n.activeTexture(de),$=de),n.bindTexture(O,pe||Fe[O]),Ce.type=O,Ce.texture=pe)}function Y(){const O=U[$];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ln(){try{n.compressedTexImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function Rt(){try{n.compressedTexImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function ut(){try{n.texSubImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function Pe(){try{n.texSubImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function kt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function Ze(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function tt(){try{n.texStorage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function I(){try{n.texStorage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function R(){try{n.texImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function Q(){try{n.texImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function Se(O){return g[O]!==void 0?g[O]:n.getParameter(O)}function me(O,pe){g[O]!==pe&&(n.pixelStorei(O,pe),g[O]=pe)}function Ae(O){ie.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ie.copy(O))}function Le(O){_e.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),_e.copy(O))}function he(O,pe){let de=d.get(pe);de===void 0&&(de=new WeakMap,d.set(pe,de));let Ce=de.get(O);Ce===void 0&&(Ce=n.getUniformBlockIndex(pe,O.name),n.uniformBlockBinding(pe,Ce,Ce),de.set(O,Ce))}function ue(O,pe,de){const Te=d.get(pe).get(O);h[Te]!==de&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,de),h[Te]=de)}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),u.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),m={},g={},$=null,U={},v={},h={},x=new WeakMap,E=[],T=null,S=!1,y=null,w=null,N=null,b=null,L=null,D=null,M=null,C=new xt(0,0,0),V=0,F=!1,W=null,K=null,re=null,z=null,se=null,ie.set(0,0,n.canvas.width,n.canvas.height),_e.set(0,0,n.canvas.width,n.canvas.height),l.reset(),u.reset(),f.reset()}return{buffers:{color:l,depth:u,stencil:f},enable:ve,disable:ze,bindFramebuffer:yt,drawBuffers:et,useProgram:St,setBlending:nn,setMaterial:Vt,setFlipSided:pn,setCullFace:It,setLineWidth:Un,setPolygonOffset:Ot,setScissorTest:rn,activeTexture:vn,bindTexture:jt,unbindTexture:Y,compressedTexImage2D:ln,compressedTexImage3D:Rt,texImage2D:R,texImage3D:Q,pixelStorei:me,getParameter:Se,updateUBOMapping:he,uniformBlockBinding:ue,texStorage2D:tt,texStorage3D:I,texSubImage2D:ut,texSubImage3D:Pe,compressedTexSubImage2D:kt,compressedTexSubImage3D:Ze,scissor:Ae,viewport:Le,reset:ge}}function hD(n,e,t,r,o,l,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Et,m=new WeakMap,g=new Set;let v;const x=new WeakMap,E=new Set,T=new FinalizationRegistry(I=>E.delete(I));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,R){return S?new OffscreenCanvas(I,R):Sc("canvas")}function w(I,R,Q){let Se=1;const me=tt(I);if((me.width>Q||me.height>Q)&&(Se=Q/Math.max(me.width,me.height)),Se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Ae=Math.floor(Se*me.width),Le=Math.floor(Se*me.height);v===void 0&&(v=y(Ae,Le));const he=R?y(Ae,Le):v;return he.width=Ae,he.height=Le,he.getContext("2d").drawImage(I,0,0,Ae,Le),ot("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ae+"x"+Le+")."),he}else return"data"in I&&ot("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),I;return I}function N(I){return I.generateMipmaps}function b(I){n.generateMipmap(I)}function L(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function D(I,R,Q,Se,me,Ae=!1){if(I!==null){if(n[I]!==void 0)return n[I];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Le;Se&&(Le=e.get("EXT_texture_norm16"),Le||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=R;if(R===n.RED&&(Q===n.FLOAT&&(he=n.R32F),Q===n.HALF_FLOAT&&(he=n.R16F),Q===n.UNSIGNED_BYTE&&(he=n.R8),Q===n.UNSIGNED_SHORT&&Le&&(he=Le.R16_EXT),Q===n.SHORT&&Le&&(he=Le.R16_SNORM_EXT)),R===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(he=n.R8UI),Q===n.UNSIGNED_SHORT&&(he=n.R16UI),Q===n.UNSIGNED_INT&&(he=n.R32UI),Q===n.BYTE&&(he=n.R8I),Q===n.SHORT&&(he=n.R16I),Q===n.INT&&(he=n.R32I)),R===n.RG&&(Q===n.FLOAT&&(he=n.RG32F),Q===n.HALF_FLOAT&&(he=n.RG16F),Q===n.UNSIGNED_BYTE&&(he=n.RG8),Q===n.UNSIGNED_SHORT&&Le&&(he=Le.RG16_EXT),Q===n.SHORT&&Le&&(he=Le.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(he=n.RG8UI),Q===n.UNSIGNED_SHORT&&(he=n.RG16UI),Q===n.UNSIGNED_INT&&(he=n.RG32UI),Q===n.BYTE&&(he=n.RG8I),Q===n.SHORT&&(he=n.RG16I),Q===n.INT&&(he=n.RG32I)),R===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(he=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(he=n.RGB16UI),Q===n.UNSIGNED_INT&&(he=n.RGB32UI),Q===n.BYTE&&(he=n.RGB8I),Q===n.SHORT&&(he=n.RGB16I),Q===n.INT&&(he=n.RGB32I)),R===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),Q===n.UNSIGNED_INT&&(he=n.RGBA32UI),Q===n.BYTE&&(he=n.RGBA8I),Q===n.SHORT&&(he=n.RGBA16I),Q===n.INT&&(he=n.RGBA32I)),R===n.RGB&&(Q===n.UNSIGNED_SHORT&&Le&&(he=Le.RGB16_EXT),Q===n.SHORT&&Le&&(he=Le.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(he=n.R11F_G11F_B10F)),R===n.RGBA){const ue=Ae?yc:wt.getTransfer(me);Q===n.FLOAT&&(he=n.RGBA32F),Q===n.HALF_FLOAT&&(he=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(he=ue===Ft?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&Le&&(he=Le.RGBA16_EXT),Q===n.SHORT&&Le&&(he=Le.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function M(I,R){let Q;return I?R===null||R===rr||R===zo?Q=n.DEPTH24_STENCIL8:R===Zi?Q=n.DEPTH32F_STENCIL8:R===ll&&(Q=n.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===rr||R===zo?Q=n.DEPTH_COMPONENT24:R===Zi?Q=n.DEPTH_COMPONENT32F:R===ll&&(Q=n.DEPTH_COMPONENT16),Q}function C(I,R){return N(I)===!0||I.isFramebufferTexture&&I.minFilter!==Nn&&I.minFilter!==ti?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function V(I){const R=new WeakRef(I);r.get(I).__ref=R,E.add(R),T.register(I,R,R)}function F(I){const R=r.get(I).__ref;R!==void 0&&(E.delete(R),T.unregister(R))}function W(I){re(I.target)}function K(I){z(I.target)}function re(I){I.removeEventListener("dispose",W),F(I),fe(I),I.isVideoTexture&&m.delete(I),I.isHTMLTexture&&g.delete(I)}function z(I){I.removeEventListener("dispose",K),F(I),Z(I)}function se(){for(const I of E){const R=I.deref();R!==void 0&&(R.isRenderTarget===!0?z(R):re(R))}E.clear(),g.clear()}function fe(I){const R=r.get(I);if(R.__webglInit===void 0)return;const Q=I.source,Se=x.get(Q);if(Se){const me=Se[R.__cacheKey];me.usedTimes--,me.usedTimes===0&&X(I),Object.keys(Se).length===0&&x.delete(Q)}r.remove(I)}function X(I){const R=r.get(I);n.deleteTexture(R.__webglTexture);const Q=I.source,Se=x.get(Q);delete Se[R.__cacheKey],u.memory.textures--}function Z(I){const R=r.get(I);R.__depthDisposeCallback&&R.__depthDisposeCallback();const Q=I.depthTexture;if(Q&&Q.renderTarget===I&&re(Q),I.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(R.__webglFramebuffer[me]))for(let Ae=0;Ae<R.__webglFramebuffer[me].length;Ae++)n.deleteFramebuffer(R.__webglFramebuffer[me][Ae]);else n.deleteFramebuffer(R.__webglFramebuffer[me]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[me])}else{if(Array.isArray(R.__webglFramebuffer))for(let me=0;me<R.__webglFramebuffer.length;me++)n.deleteFramebuffer(R.__webglFramebuffer[me]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let me=0;me<R.__webglColorRenderbuffer.length;me++)R.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[me]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Se=I.textures;for(let me=0,Ae=Se.length;me<Ae;me++){const Le=r.get(Se[me]);Le.__webglTexture&&(n.deleteTexture(Le.__webglTexture),u.memory.textures--),r.remove(Se[me])}r.remove(I)}let q=0;function $(){q=0}function U(){return q}function te(I){q=I}function Ne(){const I=q;return I>=o.maxTextures&&ot("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+o.maxTextures),q+=1,I}function ie(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.mipmapsAutoUpdate),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function _e(I,R){const Q=r.get(I);if(I.isVideoTexture&&kt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Q.__version!==I.version){const Se=I.image;if(Se===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(Q,I,R);return}}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+R)}function Me(I,R){const Q=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){Vt(Q,I,R);return}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+R)}function Fe(I,R){const Q=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){Vt(Q,I,R);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+R)}function ve(I,R){const Q=r.get(I);if(I.version>0&&Q.__version!==I.version){pn(Q,I,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+R)}const ze={[Lh]:n.REPEAT,[yr]:n.CLAMP_TO_EDGE,[Dh]:n.MIRRORED_REPEAT},yt={[Nn]:n.NEAREST,[_C]:n.NEAREST_MIPMAP_NEAREST,[Cu]:n.NEAREST_MIPMAP_LINEAR,[ti]:n.LINEAR,[Fd]:n.LINEAR_MIPMAP_NEAREST,[Qr]:n.LINEAR_MIPMAP_LINEAR},et={[MC]:n.NEVER,[hS]:n.ALWAYS,[EC]:n.LESS,[fS]:n.LEQUAL,[TC]:n.EQUAL,[dS]:n.GEQUAL,[wC]:n.GREATER,[AC]:n.NOTEQUAL};function St(I,R){if(R.type===Zi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===ti||R.magFilter===Fd||R.magFilter===Cu||R.magFilter===Qr||R.minFilter===ti||R.minFilter===Fd||R.minFilter===Cu||R.minFilter===Qr)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,ze[R.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ze[R.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ze[R.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,yt[R.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,yt[R.minFilter]),R.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,et[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Nn||R.minFilter!==Cu&&R.minFilter!==Qr||R.type===Zi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function At(I,R){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",W),V(R));const Se=R.source;let me=x.get(Se);me===void 0&&(me={},x.set(Se,me));const Ae=ie(R);if(Ae!==I.__cacheKey){me[Ae]===void 0&&(me[Ae]={texture:n.createTexture(),usedTimes:0},u.memory.textures++,Q=!0),me[Ae].usedTimes++;const Le=me[I.__cacheKey];Le!==void 0&&(me[I.__cacheKey].usedTimes--,Le.usedTimes===0&&X(R)),I.__cacheKey=Ae,I.__webglTexture=me[Ae].texture}return Q}function ft(I,R,Q){return Math.floor(Math.floor(I/Q)/R)}function nn(I,R,Q,Se){const Ae=I.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,Q,Se,R.data);else{Ae.sort((O,pe)=>O.start-pe.start);let Le=0;for(let O=1;O<Ae.length;O++){const pe=Ae[Le],de=Ae[O],Ce=pe.start+pe.count,Te=ft(de.start,R.width,4),Re=ft(pe.start,R.width,4);de.start<=Ce+1&&Te===Re&&ft(de.start+de.count-1,R.width,4)===Te?pe.count=Math.max(pe.count,de.start+de.count-pe.start):(++Le,Ae[Le]=de)}Ae.length=Le+1;const he=t.getParameter(n.UNPACK_ROW_LENGTH),ue=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let O=0,pe=Ae.length;O<pe;O++){const de=Ae[O],Ce=Math.floor(de.start/4),Te=Math.ceil(de.count/4),Re=Ce%R.width,He=Math.floor(Ce/R.width),dt=Te,Ee=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(n.UNPACK_SKIP_ROWS,He),t.texSubImage2D(n.TEXTURE_2D,0,Re,He,dt,Ee,Q,Se,R.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,he),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function Vt(I,R,Q){let Se=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Se=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Se=n.TEXTURE_3D);const me=At(I,R),Ae=R.source;t.bindTexture(Se,I.__webglTexture,n.TEXTURE0+Q);const Le=r.get(Ae);if(Ae.version!==Le.__version||me===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const Ee=wt.getPrimaries(wt.workingColorSpace),Qe=R.colorSpace===Jr?null:wt.getPrimaries(R.colorSpace),at=R.colorSpace===Jr||Ee===Qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let ue=w(R.image,!1,o.maxTextureSize);ue=Ze(R,ue);const ge=l.convert(R.format,R.colorSpace),O=l.convert(R.type);let pe=D(R.internalFormat,ge,O,R.normalized,R.colorSpace,R.isVideoTexture);St(Se,R);let de;const Ce=R.mipmaps,Te=R.isVideoTexture!==!0,Re=Le.__version===void 0||me===!0,He=Ae.dataReady,dt=C(R,ue);if(R.isDepthTexture)pe=M(R.format===es,R.type),Re&&(Te?t.texStorage2D(n.TEXTURE_2D,1,pe,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,pe,ue.width,ue.height,0,ge,O,null));else if(R.isDataTexture)if(Ce.length>0){Te&&Re&&t.texStorage2D(n.TEXTURE_2D,dt,pe,Ce[0].width,Ce[0].height);for(let Ee=0,Qe=Ce.length;Ee<Qe;Ee++)de=Ce[Ee],Te?He&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,de.width,de.height,ge,O,de.data):t.texImage2D(n.TEXTURE_2D,Ee,pe,de.width,de.height,0,ge,O,de.data);R.generateMipmaps=!1}else Te?(Re&&t.texStorage2D(n.TEXTURE_2D,dt,pe,ue.width,ue.height),He&&nn(R,ue,ge,O)):t.texImage2D(n.TEXTURE_2D,0,pe,ue.width,ue.height,0,ge,O,ue.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Te&&Re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,pe,Ce[0].width,Ce[0].height,ue.depth);for(let Ee=0,Qe=Ce.length;Ee<Qe;Ee++)if(de=Ce[Ee],R.format!==Ji)if(ge!==null)if(Te){if(He)if(R.layerUpdates.size>0){const at=B_(de.width,de.height,R.format,R.type);for(const ke of R.layerUpdates){const Tt=de.data.subarray(ke*at/de.data.BYTES_PER_ELEMENT,(ke+1)*at/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,ke,de.width,de.height,1,ge,Tt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,ue.depth,ge,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ee,pe,de.width,de.height,ue.depth,0,de.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?He&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,ue.depth,ge,O,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ee,pe,de.width,de.height,ue.depth,0,ge,O,de.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Te&&Re&&t.texStorage2D(n.TEXTURE_2D,dt,pe,Ce[0].width,Ce[0].height);for(let Ee=0,Qe=Ce.length;Ee<Qe;Ee++)de=Ce[Ee],R.format!==Ji?ge!==null?Te?He&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ee,0,0,de.width,de.height,ge,de.data):t.compressedTexImage2D(n.TEXTURE_2D,Ee,pe,de.width,de.height,0,de.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?He&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,de.width,de.height,ge,O,de.data):t.texImage2D(n.TEXTURE_2D,Ee,pe,de.width,de.height,0,ge,O,de.data)}else if(R.isDataArrayTexture)if(Te){if(Re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,pe,ue.width,ue.height,ue.depth),He)if(R.layerUpdates.size>0){const Ee=B_(ue.width,ue.height,R.format,R.type);for(const Qe of R.layerUpdates){const at=ue.data.subarray(Qe*Ee/ue.data.BYTES_PER_ELEMENT,(Qe+1)*Ee/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qe,ue.width,ue.height,1,ge,O,at)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ge,O,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,pe,ue.width,ue.height,ue.depth,0,ge,O,ue.data);else if(R.isData3DTexture)Te?(Re&&t.texStorage3D(n.TEXTURE_3D,dt,pe,ue.width,ue.height,ue.depth),He&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ge,O,ue.data)):t.texImage3D(n.TEXTURE_3D,0,pe,ue.width,ue.height,ue.depth,0,ge,O,ue.data);else if(R.isFramebufferTexture){if(Re)if(Te)t.texStorage2D(n.TEXTURE_2D,dt,pe,ue.width,ue.height);else{let Ee=ue.width,Qe=ue.height;for(let at=0;at<dt;at++)t.texImage2D(n.TEXTURE_2D,at,pe,Ee,Qe,0,ge,O,null),Ee>>=1,Qe>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){const Ee=n.canvas;if(Ee.hasAttribute("layoutsubtree")||Ee.setAttribute("layoutsubtree","true"),ue.parentNode!==Ee){Ee.appendChild(ue),g.add(R),Ee.onpaint=Qe=>{const at=Qe.changedElements;for(const ke of g)at.includes(ke.image)&&(ke.needsUpdate=!0)},Ee.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ue);else{const at=n.RGBA,ke=n.RGBA,Tt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,at,ke,Tt,ue)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Te&&Re){const Ee=tt(Ce[0]);t.texStorage2D(n.TEXTURE_2D,dt,pe,Ee.width,Ee.height)}for(let Ee=0,Qe=Ce.length;Ee<Qe;Ee++)de=Ce[Ee],Te?He&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,ge,O,de):t.texImage2D(n.TEXTURE_2D,Ee,pe,ge,O,de);R.generateMipmaps=!1}else if(Te){if(Re){const Ee=tt(ue);t.texStorage2D(n.TEXTURE_2D,dt,pe,Ee.width,Ee.height)}He&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,O,ue)}else t.texImage2D(n.TEXTURE_2D,0,pe,ge,O,ue);N(R)&&R.mipmapsAutoUpdate===!0&&b(Se),Le.__version=Ae.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function pn(I,R,Q){if(R.image.length!==6)return;const Se=At(I,R),me=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Q);const Ae=r.get(me);if(me.version!==Ae.__version||Se===!0){t.activeTexture(n.TEXTURE0+Q);const Le=wt.getPrimaries(wt.workingColorSpace),he=R.colorSpace===Jr?null:wt.getPrimaries(R.colorSpace),ue=R.colorSpace===Jr||Le===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const ge=R.isCompressedTexture||R.image[0].isCompressedTexture,O=R.image[0]&&R.image[0].isDataTexture,pe=[];for(let ke=0;ke<6;ke++)!ge&&!O?pe[ke]=w(R.image[ke],!0,o.maxCubemapSize):pe[ke]=O?R.image[ke].image:R.image[ke],pe[ke]=Ze(R,pe[ke]);const de=pe[0],Ce=l.convert(R.format,R.colorSpace),Te=l.convert(R.type);let Re=D(R.internalFormat,Ce,Te,R.normalized,R.colorSpace);const He=R.isVideoTexture!==!0,dt=Ae.__version===void 0||Se===!0,Ee=me.dataReady;let Qe=C(R,de);St(n.TEXTURE_CUBE_MAP,R);let at;if(R.isDepthTexture){if(Re=M(R.format===es,R.type),dt)if(He)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Re,de.width,de.height);else for(let ke=0;ke<6;ke++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Re,de.width,de.height,0,Ce,Te,null)}else if(ge){He&&dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,Re,de.width,de.height);for(let ke=0;ke<6;ke++){at=pe[ke].mipmaps;for(let Tt=0;Tt<at.length;Tt++){const $t=at[Tt];R.format!==Ji?Ce!==null?He?Ee&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Tt,0,0,$t.width,$t.height,Ce,$t.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Tt,Re,$t.width,$t.height,0,$t.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Tt,0,0,$t.width,$t.height,Ce,Te,$t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Tt,Re,$t.width,$t.height,0,Ce,Te,$t.data)}}}else{if(at=R.mipmaps,He&&dt){at.length>0&&Qe++;const ke=tt(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,Re,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(O){He?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,pe[ke].width,pe[ke].height,Ce,Te,pe[ke].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Re,pe[ke].width,pe[ke].height,0,Ce,Te,pe[ke].data);for(let Tt=0;Tt<at.length;Tt++){const ii=at[Tt].image[ke].image;He?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Tt+1,0,0,ii.width,ii.height,Ce,Te,ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Tt+1,Re,ii.width,ii.height,0,Ce,Te,ii.data)}}else{He?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Ce,Te,pe[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Re,Ce,Te,pe[ke]);for(let Tt=0;Tt<at.length;Tt++){const $t=at[Tt];He?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Tt+1,0,0,Ce,Te,$t.image[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Tt+1,Re,Ce,Te,$t.image[ke])}}}N(R)&&R.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Ae.__version=me.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function It(I,R,Q,Se,me,Ae){const Le=l.convert(Q.format,Q.colorSpace),he=l.convert(Q.type),ue=D(Q.internalFormat,Le,he,Q.normalized,Q.colorSpace),ge=r.get(R),O=r.get(Q);if(O.__renderTarget=R,!ge.__hasExternalTextures){const pe=Math.max(1,R.width>>Ae),de=Math.max(1,R.height>>Ae);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,Ae,ue,pe,de,R.depth,0,Le,he,null):t.texImage2D(me,Ae,ue,pe,de,0,Le,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Pe(R)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,me,O.__webglTexture,0,ut(R)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Se,me,O.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Un(I,R,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,I),R.depthBuffer){const Se=R.depthTexture,me=Se&&Se.isDepthTexture?Se.type:null,Ae=M(R.stencilBuffer,me),Le=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Pe(R)?f.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(R),Ae,R.width,R.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(R),Ae,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,I)}else{const Se=R.textures;for(let me=0;me<Se.length;me++){const Ae=Se[me],Le=l.convert(Ae.format,Ae.colorSpace),he=l.convert(Ae.type),ue=D(Ae.internalFormat,Le,he,Ae.normalized,Ae.colorSpace);Pe(R)?f.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(R),ue,R.width,R.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(R),ue,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ue,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(I,R,Q){const Se=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=r.get(R.depthTexture);me.__renderTarget=R;const Ae=Se?R.depthTexture.image[0]:R.depthTexture.image;(!me.__webglTexture||Ae.width!==R.width||Ae.height!==R.height)&&(Ae.width=R.width,Ae.height=R.height,R.depthTexture.needsUpdate=!0),Se?ve(R.depthTexture,0):_e(R.depthTexture,0);const Le=me.__webglTexture,he=ut(R),ue=Se?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,ge=R.depthTexture.format===es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===is)Pe(R)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,ue,Le,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,ge,ue,Le,0);else if(R.depthTexture.format===es)Pe(R)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,ue,Le,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,ge,ue,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rn(I){const R=r.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const Se=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Se){const me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Se.removeEventListener("dispose",me)};Se.addEventListener("dispose",me),R.__depthDisposeCallback=me}R.__boundDepthTexture=Se}if(I.depthTexture&&!R.__autoAllocateDepthBuffer)if(Q)for(let Se=0;Se<6;Se++)Ot(R.__webglFramebuffer[Se],I,Se);else I.texture.mipmaps.length>0?Ot(R.__webglFramebuffer[0],I,0):Ot(R.__webglFramebuffer,I,0);else if(Q){R.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[Se]),R.__webglDepthbuffer[Se]===void 0)R.__webglDepthbuffer[Se]=n.createRenderbuffer(),Un(R.__webglDepthbuffer[Se],I,!1);else{const me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=R.__webglDepthbuffer[Se];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Ae)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Un(R.__webglDepthbuffer,I,!1);else{const me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function vn(I,R,Q){const Se=r.get(I);R!==void 0&&It(Se.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&rn(I)}function jt(I){const R=I.texture,Q=r.get(I),Se=r.get(R);I.addEventListener("dispose",K),V(I);const me=I.textures,Ae=I.isWebGLCubeRenderTarget===!0,Le=me.length>1;if(Le||(Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture()),Se.__version=R.version,u.memory.textures++),Ae){Q.__webglFramebuffer=[];for(let he=0;he<6;he++)if(R.mipmaps.length>0){Q.__webglFramebuffer[he]=[];for(let ue=0;ue<R.mipmaps.length;ue++)Q.__webglFramebuffer[he][ue]=n.createFramebuffer()}else Q.__webglFramebuffer[he]=n.createFramebuffer()}else{if(R.mipmaps.length>0){Q.__webglFramebuffer=[];for(let he=0;he<R.mipmaps.length;he++)Q.__webglFramebuffer[he]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Le)for(let he=0,ue=me.length;he<ue;he++){const ge=r.get(me[he]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),u.memory.textures++)}if(I.samples>0&&Pe(I)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let he=0;he<me.length;he++){const ue=me[he];Q.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[he]);const ge=l.convert(ue.format,ue.colorSpace),O=l.convert(ue.type),pe=D(ue.internalFormat,ge,O,ue.normalized,ue.colorSpace,I.isXRRenderTarget===!0),de=ut(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,de,pe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,Q.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),Un(Q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,Se.__webglTexture),St(n.TEXTURE_CUBE_MAP,R);for(let he=0;he<6;he++)if(R.mipmaps.length>0)for(let ue=0;ue<R.mipmaps.length;ue++)It(Q.__webglFramebuffer[he][ue],I,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ue);else It(Q.__webglFramebuffer[he],I,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);N(R)?b(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let he=0,ue=me.length;he<ue;he++){const ge=me[he],O=r.get(ge);let pe=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,O.__webglTexture),St(pe,ge),It(Q.__webglFramebuffer,I,ge,n.COLOR_ATTACHMENT0+he,pe,0),N(ge)&&b(pe)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(he=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,Se.__webglTexture),St(he,R),R.mipmaps.length>0)for(let ue=0;ue<R.mipmaps.length;ue++)It(Q.__webglFramebuffer[ue],I,R,n.COLOR_ATTACHMENT0,he,ue);else It(Q.__webglFramebuffer,I,R,n.COLOR_ATTACHMENT0,he,0);N(R)?b(he):R.mipmaps.length>0&&n.texParameteri(he,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&rn(I)}function Y(I){const R=I.textures;for(let Q=0,Se=R.length;Q<Se;Q++){const me=R[Q];if(N(me)&&me.mipmapsAutoUpdate===!0){const Ae=L(I),Le=r.get(me).__webglTexture;t.bindTexture(Ae,Le),b(Ae),t.unbindTexture()}}}const ln=[];function Rt(I){if(I.samples>0){if(Pe(I)===!1){const R=I.textures,Q=I.width,Se=I.height;let me=n.COLOR_BUFFER_BIT;const Ae=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=r.get(I),he=R.length>1;if(he)for(let ge=0;ge<R.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let ge=0;ge<R.length;ge++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[ge]);const O=r.get(R[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,Q,Se,0,0,Q,Se,me,n.NEAREST),h===!0&&(ln.length=0,ln.push(n.COLOR_ATTACHMENT0+ge),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ln.push(Ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ln))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let ge=0;ge<R.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,Le.__webglColorRenderbuffer[ge]);const O=r.get(R[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&h){const R=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function ut(I){return Math.min(o.maxSamples,I.samples)}function Pe(I){const R=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function kt(I){const R=u.render.frame;m.get(I)!==R&&(m.set(I,R),I.update())}function Ze(I,R){const Q=I.colorSpace,Se=I.format,me=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Q!==xc&&Q!==Jr&&(wt.getTransfer(Q)===Ft?(Se!==Ji||me!==di)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",Q)),R}function tt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(d.width=I.naturalWidth||I.width,d.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(d.width=I.displayWidth,d.height=I.displayHeight):(d.width=I.width,d.height=I.height),d}this.allocateTextureUnit=Ne,this.resetTextureUnits=$,this.getTextureUnits=U,this.setTextureUnits=te,this.setTexture2D=_e,this.setTexture2DArray=Me,this.setTexture3D=Fe,this.setTextureCube=ve,this.rebindTextures=vn,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=rn,this.setupFrameBufferTexture=It,this.useMultisampledRTT=Pe,this.dispose=se}function pD(n,e){function t(r,o=Jr){let l;const u=wt.getTransfer(o);if(r===di)return n.UNSIGNED_BYTE;if(r===Kp)return n.UNSIGNED_SHORT_4_4_4_4;if(r===$p)return n.UNSIGNED_SHORT_5_5_5_1;if(r===oS)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===aS)return n.UNSIGNED_INT_10F_11F_11F_REV;if(r===rS)return n.BYTE;if(r===sS)return n.SHORT;if(r===ll)return n.UNSIGNED_SHORT;if(r===qp)return n.INT;if(r===rr)return n.UNSIGNED_INT;if(r===Zi)return n.FLOAT;if(r===sr)return n.HALF_FLOAT;if(r===lS)return n.ALPHA;if(r===uS)return n.RGB;if(r===Ji)return n.RGBA;if(r===is)return n.DEPTH_COMPONENT;if(r===es)return n.DEPTH_STENCIL;if(r===cS)return n.RED;if(r===Zp)return n.RED_INTEGER;if(r===Fs)return n.RG;if(r===Jp)return n.RG_INTEGER;if(r===Qp)return n.RGBA_INTEGER;if(r===nc||r===ic||r===rc||r===sc)if(u===Ft)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===nc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ic)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===rc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===sc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===nc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ic)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===rc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===sc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Nh||r===Ih||r===Uh||r===Fh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Nh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ih)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Uh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Fh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Oh||r===kh||r===Bh||r===zh||r===Vh||r===vc||r===Hh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Oh||r===kh)return u===Ft?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Bh)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===zh)return l.COMPRESSED_R11_EAC;if(r===Vh)return l.COMPRESSED_SIGNED_R11_EAC;if(r===vc)return l.COMPRESSED_RG11_EAC;if(r===Hh)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Gh||r===Wh||r===Xh||r===jh||r===Yh||r===qh||r===Kh||r===$h||r===Zh||r===Jh||r===Qh||r===ep||r===tp||r===np)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Gh)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Wh)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Xh)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===jh)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Yh)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===qh)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Kh)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===$h)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Zh)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Jh)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Qh)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ep)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===tp)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===np)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ip||r===rp||r===sp)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===ip)return u===Ft?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===rp)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===sp)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===op||r===ap||r===_c||r===lp)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===op)return l.COMPRESSED_RED_RGTC1_EXT;if(r===ap)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_c)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===lp)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===zo?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:t}}const mD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gD=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class vD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new AS(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Os({vertexShader:mD,fragmentShader:gD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Dc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _D extends Bs{constructor(e,t){super();const r=this;let o=null,l=1,u=null,f="local-floor",h=1,d=null,m=null,g=null,v=null,x=null,E=null;const T=typeof XRWebGLBinding<"u",S=new vD,y={},w=t.getContextAttributes();let N=null,b=null;const L=[],D=[],M=new Et;let C=null,V=null;const F=new Ti;F.viewport=new en;const W=new Ti;W.viewport=new en;const K=[F,W],re=new PP;let z=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let _e=L[ie];return _e===void 0&&(_e=new Gd,L[ie]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(ie){let _e=L[ie];return _e===void 0&&(_e=new Gd,L[ie]=_e),_e.getGripSpace()},this.getHand=function(ie){let _e=L[ie];return _e===void 0&&(_e=new Gd,L[ie]=_e),_e.getHandSpace()};function fe(ie){const _e=D.indexOf(ie.inputSource);if(_e===-1)return;const Me=L[_e];Me!==void 0&&(Me.update(ie.inputSource,ie.frame,d||u),Me.dispatchEvent({type:ie.type,data:ie.inputSource}))}function X(){o.removeEventListener("select",fe),o.removeEventListener("selectstart",fe),o.removeEventListener("selectend",fe),o.removeEventListener("squeeze",fe),o.removeEventListener("squeezestart",fe),o.removeEventListener("squeezeend",fe),o.removeEventListener("end",X),o.removeEventListener("inputsourceschange",Z);for(let ie=0;ie<L.length;ie++){const _e=D[ie];_e!==null&&(D[ie]=null,L[ie].disconnect(_e))}z=null,se=null,S.reset();for(const ie in y)delete y[ie];if(e.setRenderTarget(N),x=null,v=null,g=null,o=null,b=null,Ne.stop(),r.isPresenting=!1,e.setPixelRatio(C),e.setSize(M.width,M.height,!1),V!==null){const ie=V.camera;ie.fov=V.fov,ie.zoom=V.zoom,ie.updateProjectionMatrix(),V=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){l=ie,r.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){f=ie,r.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||u},this.setReferenceSpace=function(ie){d=ie},this.getBaseLayer=function(){return v!==null?v:x},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(o,t)),g},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(ie){if(o=ie,o!==null){if(N=e.getRenderTarget(),o.addEventListener("select",fe),o.addEventListener("selectstart",fe),o.addEventListener("selectend",fe),o.addEventListener("squeeze",fe),o.addEventListener("squeezestart",fe),o.addEventListener("squeezeend",fe),o.addEventListener("end",X),o.addEventListener("inputsourceschange",Z),w.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(M),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Fe=null,ve=null;w.depth&&(ve=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=w.stencil?es:is,Fe=w.stencil?zo:rr);const ze={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:l};g=this.getBinding(),v=g.createProjectionLayer(ze),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),b=new tr(v.textureWidth,v.textureHeight,{format:Ji,type:di,depthTexture:new Vo(v.textureWidth,v.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const Me={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:l};x=new XRWebGLLayer(o,t,Me),o.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),b=new tr(x.framebufferWidth,x.framebufferHeight,{format:Ji,type:di,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(h),d=null,u=await o.requestReferenceSpace(f),Ne.setContext(o),Ne.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function Z(ie){for(let _e=0;_e<ie.removed.length;_e++){const Me=ie.removed[_e],Fe=D.indexOf(Me);Fe>=0&&(D[Fe]=null,L[Fe].disconnect(Me))}for(let _e=0;_e<ie.added.length;_e++){const Me=ie.added[_e];let Fe=D.indexOf(Me);if(Fe===-1){for(let ze=0;ze<L.length;ze++)if(ze>=D.length){D.push(Me),Fe=ze;break}else if(D[ze]===null){D[ze]=Me,Fe=ze;break}if(Fe===-1)break}const ve=L[Fe];ve&&ve.connect(Me)}}function q(ie,_e){_e===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(_e.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(o===null)return;let _e=ie.near,Me=ie.far;S.texture!==null&&(S.depthNear>0&&(_e=S.depthNear),S.depthFar>0&&(Me=S.depthFar)),re.near=W.near=F.near=_e,re.far=W.far=F.far=Me,(z!==re.near||se!==re.far)&&(o.updateRenderState({depthNear:re.near,depthFar:re.far}),z=re.near,se=re.far),re.layers.mask=ie.layers.mask|6,F.layers.mask=re.layers.mask&-5,W.layers.mask=re.layers.mask&-3;const Fe=ie.parent,ve=re.cameras;q(re,Fe);for(let ze=0;ze<ve.length;ze++)q(ve[ze],Fe);re.projectionMatrix.copy(F.projectionMatrix),re.projectionMatrixInverse.copy(F.projectionMatrixInverse),V===null&&ie.isPerspectiveCamera&&(V={camera:ie,fov:ie.fov,zoom:ie.zoom}),$(ie,re,Fe)};function $(ie,_e,Me){Me===null?ie.matrix.copy(_e.matrixWorld):(ie.matrix.copy(Me.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(_e.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(_e.projectionMatrix),ie.projectionMatrixInverse.copy(_e.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=cl*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return re},this.getFoveation=function(){if(!(v===null&&x===null))return h},this.setFoveation=function(ie){h=ie,v!==null&&(v.fixedFoveation=ie),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ie)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(re)},this.getCameraTexture=function(ie){return y[ie]};let U=null;function te(ie,_e){if(m=_e.getViewerPose(d||u),E=_e,m!==null){const Me=m.views;x!==null&&(e.setRenderTargetFramebuffer(b,x.framebuffer),e.setRenderTarget(b));let Fe=!1;Me.length!==re.cameras.length&&(re.cameras.length=0,Fe=!0);for(let et=0;et<Me.length;et++){const St=Me[et];let At=null;if(x!==null)At=x.getViewport(St);else{const nn=g.getViewSubImage(v,St);At=nn.viewport,et===0&&(e.setRenderTargetTextures(b,nn.colorTexture,nn.depthStencilTexture),e.setRenderTarget(b))}let ft=K[et];ft===void 0&&(ft=new Ti,ft.layers.enable(et),ft.viewport=new en,K[et]=ft),ft.matrix.fromArray(St.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(St.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(At.x,At.y,At.width,At.height),et===0&&(re.matrix.copy(ft.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale)),Fe===!0&&re.cameras.push(ft)}const ve=o.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&T){g=r.getBinding();const et=g.getDepthInformation(Me[0]);et&&et.isValid&&et.texture&&S.init(et,o.renderState)}if(ve&&ve.includes("camera-access")&&T){e.state.unbindTexture(),g=r.getBinding();for(let et=0;et<Me.length;et++){const St=Me[et].camera;if(St){let At=y[St];At||(At=new AS,y[St]=At);const ft=g.getCameraImage(St);At.sourceTexture=ft}}}}for(let Me=0;Me<L.length;Me++){const Fe=D[Me],ve=L[Me];Fe!==null&&ve!==void 0&&ve.update(Fe,_e,d||u)}U&&U(ie,_e),_e.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:_e}),E=null}const Ne=new LS;Ne.setAnimationLoop(te),this.setAnimationLoop=function(ie){U=ie},this.dispose=function(){}}}const xD=new tn,VS=new ct;VS.set(-1,0,0,0,1,0,0,0,1);function yD(n,e){function t(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function r(S,y){y.color.getRGB(S.fogColor.value,RS(n)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function o(S,y,w,N,b){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?l(S,y):y.isMeshLambertMaterial?(l(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(l(S,y),g(S,y)):y.isMeshPhongMaterial?(l(S,y),m(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(l(S,y),v(S,y),y.isMeshPhysicalMaterial&&x(S,y,b)):y.isMeshMatcapMaterial?(l(S,y),E(S,y)):y.isMeshDepthMaterial?l(S,y):y.isMeshDistanceMaterial?(l(S,y),T(S,y)):y.isMeshNormalMaterial?l(S,y):y.isLineBasicMaterial?(u(S,y),y.isLineDashedMaterial&&f(S,y)):y.isPointsMaterial?h(S,y,w,N):y.isSpriteMaterial?d(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,t(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===ni&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,t(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===ni&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,t(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,t(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const w=e.get(y),N=w.envMap,b=w.envMapRotation;N&&(S.envMap.value=N,S.envMapRotation.value.setFromMatrix4(xD.makeRotationFromEuler(b)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(VS),S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,S.aoMapTransform))}function u(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform))}function f(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function h(S,y,w,N){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*w,S.scale.value=N*.5,y.map&&(S.map.value=y.map,t(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function d(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function m(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function g(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function v(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function x(S,y,w){S.ior.value=y.ior,y.diffuseRoughness>0&&(S.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ni&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.retroreflectivity>0&&(S.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=w.texture,S.transmissionSamplerSize.value.set(w.width,w.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,y){y.matcap&&(S.matcap.value=y.matcap)}function T(S,y){const w=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(w.matrixWorld),S.nearDistance.value=w.shadow.camera.near,S.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function SD(n,e,t,r){let o={},l={};function u(w,N){const b=N.program;r.uniformBlockBinding(w,b,o[w.id])}function f(w,N){let b=o[w.id];b===void 0&&(E(w),b=h(w),o[w.id]=b,w.addEventListener("dispose",S));const L=N.program;r.updateUBOMapping(w,L);const D=e.render.frame;l[w.id]!==D&&(d(w),l[w.id]=D)}function h(w){const N=n.createBuffer(),b=w.__size,L=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,N),n.bufferData(n.UNIFORM_BUFFER,b,L),n.bindBuffer(n.UNIFORM_BUFFER,null),N}function d(w){const N=o[w.id],b=w.uniforms,L=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,N);for(let D=0,M=b.length;D<M;D++){const C=b[D];if(Array.isArray(C))for(let V=0,F=C.length;V<F;V++)m(C[V],D,V,L);else m(C,D,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,N,b,L){if(v(w,N,b,L)===!0){const D=w.__offset,M=w.value;if(Array.isArray(M)){let C=0;for(let V=0;V<M.length;V++){const F=M[V],W=T(F,!0);g(F,w.__data,C),C+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else g(M,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,D,w.__data)}}function g(w,N,b){typeof w=="number"||typeof w=="boolean"?N[b]=w:w.isMatrix3?(N[b]=w.elements[0],N[b+1]=w.elements[1],N[b+2]=w.elements[2],N[b+3]=0,N[b+4]=w.elements[3],N[b+5]=w.elements[4],N[b+6]=w.elements[5],N[b+7]=0,N[b+8]=w.elements[6],N[b+9]=w.elements[7],N[b+10]=w.elements[8],N[b+11]=0):ArrayBuffer.isView(w)?N.set(w.subarray(0,N.length-b),b):w.toArray(N,b)}function v(w,N,b,L){const D=w.value,M=N+"_"+b;if(Array.isArray(D)){L[M]===void 0&&(L[M]=[]);const C=L[M];let V=!1;for(let F=0;F<D.length;F++)x(D[F],C,F)===!0&&(V=!0);return V}return x(D,L,M)}function x(w,N,b){if(N[b]===void 0)return typeof w=="number"||typeof w=="boolean"?N[b]=w:ArrayBuffer.isView(w)?N[b]=w.slice():N[b]=w.clone(),!0;{const L=N[b];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return N[b]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(L.equals(w)===!1)return L.copy(w),!0}}return!1}function E(w){const N=w.uniforms;let b=0;const L=16;for(let M=0,C=N.length;M<C;M++){const V=Array.isArray(N[M])?N[M]:[N[M]];for(let F=0,W=V.length;F<W;F++){const K=V[F],re=Array.isArray(K.value)?K.value:[K.value],z=Array.isArray(N[M])||Array.isArray(K.value);let se=b;for(let X=0,Z=re.length;X<Z;X++){const q=re[X],$=T(q,z),U=b%L,te=U%$.boundary,Ne=U+te;b+=te,Ne!==0&&L-Ne<$.storage&&(b+=L-Ne),X===0&&(se=b),b+=$.storage}const fe=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new fe((b-se)/Float32Array.BYTES_PER_ELEMENT),K.__offset=se}}const D=b%L;return D>0&&(b+=L-D),w.__size=b,w.__cache={},this}function T(w,N){const b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=16,b.storage=48):w.isMatrix4?(b.boundary=16,b.storage=64):w.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(b.boundary=16,b.storage=w.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",w),N===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function S(w){const N=w.target;N.removeEventListener("dispose",S),n.deleteBuffer(o[N.id]),delete o[N.id],delete l[N.id]}function y(){for(const w in o)n.deleteBuffer(o[w]);o={},l={}}return{bind:u,update:f,dispose:y}}const MD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let qi=null;function ED(){return qi===null&&(qi=new mP(MD,16,16,Fs,sr),qi.name="DFG_LUT",qi.minFilter=ti,qi.magFilter=ti,qi.wrapS=yr,qi.wrapT=yr,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}class TD{constructor(e={}){const{canvas:t=PC(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:d=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1,outputBufferType:x=di}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=u;const T=x,S=new Set([Qp,Jp,Zp]),y=new Set([di,rr,ll,zo,Kp,$p]),w=new Uint32Array(4),N=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let L=null,D=null;const M=[],C=[];let V=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let W=!1,K=null,re=null,z=null,se=null;this._outputColorSpace=fi;let fe=0,X=0,Z=null,q=-1,$=null;const U=new en,te=new en;let Ne=null;const ie=new xt(0);let _e=0,Me=t.width,Fe=t.height,ve=1,ze=null,yt=null;const et=new en(0,0,Me,Fe),St=new en(0,0,Me,Fe);let At=!1;const ft=new fl,nn=new rm;let Vt=!1,pn=!1;const It=new tn,Un=new oe,Ot=new en,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vn=!1;function jt(){return Z===null?ve:1}let Y=r;function ln(P,H){return t.getContext(P,H)}let Rt,ut,Pe,kt,Ze,tt,I,R,Q,Se,me,Ae,Le,he,ue,ge,O,pe,de,Ce,Te,Re,He;try{const P={alpha:!0,depth:o,stencil:l,antialias:f,premultipliedAlpha:h,preserveDrawingBuffer:d,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jp}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",ke,!1),Y===null){const H="webgl2";if(Y=ln(H,P),Y===null)throw ln(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(P){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Dt("WebGLRenderer: "+P.message),P}function dt(){Rt=new RL(Y),Rt.init(),Te=new pD(Y,Rt),ut=new gL(Y,Rt,e,Te),Pe=new dD(Y,Rt),ut.reversedDepthBuffer&&v&&Pe.buffers.depth.setReversed(!0),re=Y.createFramebuffer(),z=Y.createFramebuffer(),se=Y.createFramebuffer(),kt=new bL(Y),Ze=new J3,tt=new hD(Y,Rt,Pe,Ze,ut,Te,kt),I=new AL(F),R=new DP(Y),Re=new pL(Y,R),Q=new CL(Y,R,kt,Re),Se=new DL(Y,Q,R,Re,kt),pe=new LL(Y,ut,tt),ue=new vL(Ze),me=new Z3(F,I,Rt,ut,Re,ue),Ae=new yD(F,Ze),Le=new eD,he=new oD(Rt),O=new hL(F,I,Pe,Se,E,h),ge=new fD(F,Se,ut),He=new SD(Y,kt,ut,Pe),de=new mL(Y,Rt,kt),Ce=new PL(Y,Rt,kt),kt.programs=me.programs,F.capabilities=ut,F.extensions=Rt,F.properties=Ze,F.renderLists=Le,F.shadowMap=ge,F.state=Pe,F.info=kt}T!==di&&(V=new IL(T,t.width,t.height,f,o,l));const Ee=new _D(F,Y);this.xr=Ee,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const P=Rt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Rt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(P){P!==void 0&&(ve=P,this.setSize(Me,Fe,!1))},this.getSize=function(P){return P.set(Me,Fe)},this.setSize=function(P,H,ae=!0){if(Ee.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=P,Fe=H,t.width=Math.floor(P*ve),t.height=Math.floor(H*ve),ae===!0&&(t.style.width=P+"px",t.style.height=H+"px"),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(Me*ve,Fe*ve).floor()},this.setDrawingBufferSize=function(P,H,ae){Me=P,Fe=H,ve=ae,t.width=Math.floor(P*ae),t.height=Math.floor(H*ae),this.setViewport(0,0,P,H)},this.setEffects=function(P){if(T===di){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let H=0;H<P.length;H++)if(P[H].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(U)},this.getViewport=function(P){return P.copy(et)},this.setViewport=function(P,H,ae,ee){P.isVector4?et.set(P.x,P.y,P.z,P.w):et.set(P,H,ae,ee),Pe.viewport(U.copy(et).multiplyScalar(jt()).round())},this.getScissor=function(P){return P.copy(St)},this.setScissor=function(P,H,ae,ee){P.isVector4?St.set(P.x,P.y,P.z,P.w):St.set(P,H,ae,ee),Pe.scissor(te.copy(St).multiplyScalar(jt()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(P){Pe.setScissorTest(At=P)},this.setOpaqueSort=function(P){ze=P},this.setTransparentSort=function(P){yt=P},this.getClearColor=function(P){return P.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,ae=!0){let ee=0;if(P){let J=!1;if(Z!==null){const Ue=Z.texture.format;J=S.has(Ue)}if(J){const Ue=Z.texture.type,Ge=y.has(Ue),Ie=O.getClearColor(),Oe=O.getClearAlpha(),Xe=Ie.r,rt=Ie.g,ht=Ie.b;Ge?(w[0]=Xe,w[1]=rt,w[2]=ht,w[3]=Oe,Y.clearBufferuiv(Y.COLOR,0,w)):(N[0]=Xe,N[1]=rt,N[2]=ht,N[3]=Oe,Y.clearBufferiv(Y.COLOR,0,N))}else ee|=Y.COLOR_BUFFER_BIT}H&&(ee|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ee|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&Y.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),K=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),O.dispose(),Le.dispose(),he.dispose(),tt.dispose(),Ze.dispose(),I.dispose(),Se.dispose(),Q.dispose(),Re.dispose(),He.dispose(),me.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",xl),Ee.removeEventListener("sessionend",Bi),zi.stop()};function Qe(P){P.preventDefault(),m_("WebGLRenderer: Context Lost."),W=!0}function at(){m_("WebGLRenderer: Context Restored."),W=!1;const P=kt.autoReset,H=ge.enabled,ae=ge.autoUpdate,ee=ge.needsUpdate,J=ge.type;dt(),kt.autoReset=P,ge.enabled=H,ge.autoUpdate=ae,ge.needsUpdate=ee,ge.type=J}function ke(P){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Tt(P){const H=P.target;H.removeEventListener("dispose",Tt),$t(H)}function $t(P){ii(P),Ze.remove(P)}function ii(P){const H=Ze.get(P).programs;H!==void 0&&(H.forEach(function(ae){me.releaseProgram(ae)}),P.isShaderMaterial&&me.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,ae,ee,J,Ue){H===null&&(H=rn);const Ge=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ie=ea(P,H,ae,ee,J);Pe.setMaterial(ee,Ge);let Oe=ae.index,Xe=1;if(ee.wireframe===!0){if(Oe=Q.getWireframeAttribute(ae),Oe===void 0)return;Xe=2}const rt=ae.drawRange,ht=ae.attributes.position;let je=rt.start*Xe,gt=(rt.start+rt.count)*Xe;Ue!==null&&(je=Math.max(je,Ue.start*Xe),gt=Math.min(gt,(Ue.start+Ue.count)*Xe)),Oe!==null?(je=Math.max(je,0),gt=Math.min(gt,Oe.count)):ht!=null&&(je=Math.max(je,0),gt=Math.min(gt,ht.count));const qt=gt-je;if(qt<0||qt===1/0)return;Re.setup(J,ee,Ie,ae,Oe);let Ut,Lt=de;if(Oe!==null&&(Ut=R.get(Oe),Lt=Ce,Lt.setIndex(Ut)),J.isMesh)ee.wireframe===!0?(Pe.setLineWidth(ee.wireframeLinewidth*jt()),Lt.setMode(Y.LINES)):Lt.setMode(Y.TRIANGLES);else if(J.isLine){let sn=ee.linewidth;sn===void 0&&(sn=1),Pe.setLineWidth(sn*jt()),J.isLineSegments?Lt.setMode(Y.LINES):J.isLineLoop?Lt.setMode(Y.LINE_LOOP):Lt.setMode(Y.LINE_STRIP)}else J.isPoints?Lt.setMode(Y.POINTS):J.isSprite&&Lt.setMode(Y.TRIANGLES);if(J.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const sn=J._multiDrawStarts,Ye=J._multiDrawCounts,_n=J._multiDrawCount,$e=Oe?R.get(Oe).bytesPerElement:1,Vi=Ze.get(ee).currentProgram.getUniforms();for(let xn=0;xn<_n;xn++)Vi.setValue(Y,"_gl_DrawID",xn),Lt.render(sn[xn]/$e,Ye[xn])}else if(J.isInstancedMesh)Lt.renderInstances(je,qt,J.count);else if(ae.isInstancedBufferGeometry){const sn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ye=Math.min(ae.instanceCount,sn);Lt.renderInstances(je,qt,Ye)}else Lt.render(je,qt)};function zs(P,H,ae,ee){K!==null&&P.isNodeMaterial&&K.setObject(ee,P),Vt===!0&&ue.setState(P,ae,!1),P.transparent===!0&&P.side===xr&&P.forceSinglePass===!1?(P.side=ni,P.needsUpdate=!0,as(P,H,ee),P.side=Us,P.needsUpdate=!0,as(P,H,ee),P.side=xr):as(P,H,ee)}this.compile=function(P,H,ae=null){ae===null&&(ae=P),K!==null&&K.renderStart(P,H,ae),D=he.get(ae),D.init(H),C.push(D),ae.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(D.pushLight(J),J.castShadow&&D.pushShadow(J))}),P!==ae&&P.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(D.pushLight(J),J.castShadow&&D.pushShadow(J))}),D.setupLights(),K!==null&&K.updateLights(D.state.lightsArray),pn=this.localClippingEnabled,Vt=ue.init(this.clippingPlanes,pn),Vt===!0&&ue.setGlobalState(this.clippingPlanes,H),K!==null&&ge.render(D.state.shadowsArray,ae,H);const ee=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Ue=J.material;if(Ue)if(Array.isArray(Ue))for(let Ge=0;Ge<Ue.length;Ge++){const Ie=Ue[Ge];zs(Ie,ae,H,J),ee.add(Ie)}else zs(Ue,ae,H,J),ee.add(Ue)}),D=C.pop(),K!==null&&K.renderEnd(),ee},this.compileAsync=function(P,H,ae=null){const ee=this.compile(P,H,ae);return new Promise(J=>{function Ue(){if(ee.forEach(function(Ge){const Oe=Ze.get(Ge).currentProgram;(Oe===void 0||Oe.isReady())&&ee.delete(Ge)}),ee.size===0){J(P);return}setTimeout(Ue,10)}Rt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let $o=null;function Fc(P){$o&&$o(P)}function xl(){zi.stop()}function Bi(){zi.start()}const zi=new LS;zi.setAnimationLoop(Fc),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(P){$o=P,Ee.setAnimationLoop(P),P===null?zi.stop():zi.start()},Ee.addEventListener("sessionstart",xl),Ee.addEventListener("sessionend",Bi),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;K!==null&&K.renderStart(P,H);const ae=Ee.enabled===!0&&Ee.isPresenting===!0,ee=V!==null&&(Z===null||ae)&&V.begin(F,Z);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(H),H=Ee.getCamera()),P.isScene===!0&&P.onBeforeRender(F,P,H,Z),D=he.get(P,C.length),D.init(H),D.state.textureUnits=tt.getTextureUnits(),C.push(D),It.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?nn.setFromArrayCamera(H):ft.setFromProjectionMatrix(It,Oi,H.reversedDepth),pn=this.localClippingEnabled,Vt=ue.init(this.clippingPlanes,pn),L=Le.get(P,M.length),L.init(),M.push(L),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){const Ge=F.xr.getDepthSensingMesh();Ge!==null&&Vs(Ge,H,-1/0,F.sortObjects)}Vs(P,H,0,F.sortObjects),L.finish(),K!==null&&K.updateLights(D.state.lightsArray),F.sortObjects===!0&&L.sort(ze,yt),vn=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,vn&&O.addToRenderList(L,P),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&ue.beginShadows();const J=D.state.shadowsArray;if(ge.render(J,P,H),Vt===!0&&ue.endShadows(),(ee&&V.hasRenderPass())===!1){const Ge=L.opaque,Ie=L.transmissive;if(D.setupLights(),H.isArrayCamera){const Oe=H.cameras;if(Ie.length>0)for(let Xe=0,rt=Oe.length;Xe<rt;Xe++){const ht=Oe[Xe];Zo(Ge,Ie,P,ht)}vn&&O.render(P);for(let Xe=0,rt=Oe.length;Xe<rt;Xe++){const ht=Oe[Xe];yl(L,P,ht,ht.viewport)}}else Ie.length>0&&Zo(Ge,Ie,P,H),vn&&O.render(P),yl(L,P,H)}Z!==null&&X===0&&(tt.updateMultisampleRenderTarget(Z),tt.updateRenderTargetMipmap(Z)),ee&&V.end(F),P.isScene===!0&&P.onAfterRender(F,P,H),Re.resetDefaultState(),q=-1,$=null,C.pop(),C.length>0?(D=C[C.length-1],tt.setTextureUnits(D.state.textureUnits),Vt===!0&&ue.setGlobalState(F.clippingPlanes,D.state.camera)):D=null,M.pop(),M.length>0?L=M[M.length-1]:L=null,K!==null&&K.renderEnd()};function Vs(P,H,ae,ee){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)ae=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)D.pushLight(P),P.castShadow&&D.pushShadow(P);else if(P.isSprite){const Ge=H.isArrayCamera?nn:ft;if(!P.frustumCulled||P.intersectsFrustum(Ge)){ee&&Ot.setFromMatrixPosition(P.matrixWorld).applyMatrix4(It);const Ie=Se.update(P),Oe=P.material;Oe.visible&&L.push(P,Ie,Oe,ae,Ot.z,null,H)}}else if(P.isMesh||P.isLine||P.isPoints){const Ge=H.isArrayCamera?nn:ft;if(!P.frustumCulled||P.intersectsFrustum(Ge)){const Ie=Se.update(P),Oe=P.material;if(ee&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ot.copy(P.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Ot.copy(Ie.boundingSphere.center)),Ot.applyMatrix4(P.matrixWorld).applyMatrix4(It)),Array.isArray(Oe)){const Xe=Ie.groups;for(let rt=0,ht=Xe.length;rt<ht;rt++){const je=Xe[rt],gt=Oe[je.materialIndex];gt&&gt.visible&&L.push(P,Ie,gt,ae,Ot.z,je,H)}}else Oe.visible&&L.push(P,Ie,Oe,ae,Ot.z,null,H)}}}const Ue=P.children;for(let Ge=0,Ie=Ue.length;Ge<Ie;Ge++)Vs(Ue[Ge],H,ae,ee)}function yl(P,H,ae,ee){const{opaque:J,transmissive:Ue,transparent:Ge}=P;D.setupLightsView(ae),Vt===!0&&ue.setGlobalState(F.clippingPlanes,ae),ee&&Pe.viewport(U.copy(ee)),J.length>0&&os(J,H,ae),Ue.length>0&&os(Ue,H,ae),Ge.length>0&&os(Ge,H,ae),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Zo(P,H,ae,ee){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[ee.id]===void 0){const je=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[ee.id]=new tr(1,1,{generateMipmaps:!0,type:je?sr:di,minFilter:Qr,samples:Math.max(4,ut.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}const Ue=D.state.transmissionRenderTarget[ee.id],Ge=ee.viewport||U;Ue.setSize(Ge.z*F.transmissionResolutionScale,Ge.w*F.transmissionResolutionScale);const Ie=F.getRenderTarget(),Oe=F.getActiveCubeFace(),Xe=F.getActiveMipmapLevel();F.setRenderTarget(Ue),F.getClearColor(ie),_e=F.getClearAlpha(),_e<1&&F.setClearColor(16777215,.5),F.clear(),vn&&O.render(ae);const rt=F.toneMapping;F.toneMapping=Er;const ht=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),D.setupLightsView(ee),Vt===!0&&ue.setGlobalState(F.clippingPlanes,ee),os(P,ae,ee),tt.updateMultisampleRenderTarget(Ue),tt.updateRenderTargetMipmap(Ue),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let gt=0,qt=H.length;gt<qt;gt++){const Ut=H[gt],{object:Lt,geometry:sn,material:Ye,group:_n}=Ut;if(Ye.side===xr&&Lt.layers.test(ee.layers)){const $e=Ye.side;Ye.side=ni,Ye.needsUpdate=!0,Jo(Lt,ae,ee,sn,Ye,_n),Ye.side=$e,Ye.needsUpdate=!0,je=!0}}je===!0&&(tt.updateMultisampleRenderTarget(Ue),tt.updateRenderTargetMipmap(Ue))}F.setRenderTarget(Ie,Oe,Xe),F.setClearColor(ie,_e),ht!==void 0&&(ee.viewport=ht),F.toneMapping=rt}function os(P,H,ae){const ee=H.isScene===!0?H.overrideMaterial:null;for(let J=0,Ue=P.length;J<Ue;J++){const Ge=P[J],{object:Ie,geometry:Oe,group:Xe}=Ge;let rt=Ge.material;rt.allowOverride===!0&&ee!==null&&(rt=ee),Ie.layers.test(ae.layers)&&Jo(Ie,H,ae,Oe,rt,Xe)}}function Jo(P,H,ae,ee,J,Ue){K!==null&&J.isNodeMaterial&&K.setObject(P,J),P.onBeforeRender(F,H,ae,ee,J,Ue),P.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(F,H,ae,ee,P,Ue),J.transparent===!0&&J.side===xr&&J.forceSinglePass===!1?(J.side=ni,J.needsUpdate=!0,F.renderBufferDirect(ae,H,ee,J,P,Ue),J.side=Us,J.needsUpdate=!0,F.renderBufferDirect(ae,H,ee,J,P,Ue),J.side=xr):F.renderBufferDirect(ae,H,ee,J,P,Ue),P.onAfterRender(F,H,ae,ee,J,Ue)}function Qo(P){let H=0;for(const ae of P)ae.texture!==null&&H++;return H}function as(P,H,ae){H.isScene!==!0&&(H=rn);const ee=Ze.get(P),J=D.state.lights,Ue=D.state.shadowsArray,Ge=J.state.version,Ie=me.getParameters(P,J.state,Ue,H,ae,D.state.lightProbeGridArray),Oe=me.getProgramCacheKey(Ie);let Xe=ee.programs;ee.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?H.environment:null,ee.fog=H.fog;const rt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ee.envMap=I.get(P.envMap||ee.environment,rt),ee.envMapRotation=ee.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,Xe===void 0&&(P.addEventListener("dispose",Tt),Xe=new Map,ee.programs=Xe,ee.programVariants=new Map);let ht=Xe.get(Oe);if(ht!==void 0){if(ee.currentProgram===ht&&ee.lightsStateVersion===Ge)return Sl(P,Ie),ht}else Ie.uniforms=me.getUniforms(P),K!==null&&P.isNodeMaterial&&K.build(P,ae,Ie),P.onBeforeCompile(Ie,F),ht=me.acquireProgram(Ie,Oe),Xe.set(Oe,ht),ee.uniforms=Ie.uniforms;const je=ee.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(je.clippingPlanes=ue.uniform),Sl(P,Ie),ee.needsLights=Hs(P),ee.lightsStateVersion=Ge,ee.needsLights&&(je.ambientLightColor.value=J.state.ambient,je.lightProbe.value=J.state.probe,je.sunLights.value=J.state.sun,je.sunLightShadows.value=J.state.sunShadow,je.directionalLights.value=J.state.directional,je.directionalLightShadows.value=J.state.directionalShadow,je.spotLights.value=J.state.spot,je.spotLightShadows.value=J.state.spotShadow,je.rectAreaLights.value=J.state.rectArea,je.ltc_1.value=J.state.rectAreaLTC1,je.ltc_2.value=J.state.rectAreaLTC2,je.pointLights.value=J.state.point,je.pointLightShadows.value=J.state.pointShadow,je.hemisphereLights.value=J.state.hemi,je.sunShadowMatrix.value=J.state.sunShadowMatrix,je.sunShadowCascade.value=J.state.sunShadowCascade,je.directionalShadowMatrix.value=J.state.directionalShadowMatrix,je.spotLightMatrix.value=J.state.spotLightMatrix,je.spotLightMap.value=J.state.spotLightMap,je.pointShadowMatrix.value=J.state.pointShadowMatrix),ee.numLightProbeGrids=Qo(D.state.lightProbeGridArray),ee.currentProgram=ht,ee.uniformsList=null,ht}function Oc(P,H,ae,ee,J){const Ue=Ze.get(P),Ge=Ue.currentProgram.id+","+ee+","+J;let Ie=Ue.programVariants.get(Ge);return Ie===void 0?(Ie=as(P,H,ae),Ue.programVariants.set(Ge,Ie)):(Ue.currentProgram=Ie,Ue.uniformsList=null,Ue.outputColorSpace=ee,Ue.toneMapping=J),Ie}function Yt(P){if(P.uniformsList===null){const H=P.currentProgram.getUniforms();P.uniformsList=ac.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function Sl(P,H){const ae=Ze.get(P);ae.outputColorSpace=H.outputColorSpace,ae.batching=H.batching,ae.batchingColor=H.batchingColor,ae.instancing=H.instancing,ae.instancingColor=H.instancingColor,ae.instancingMorph=H.instancingMorph,ae.skinning=H.skinning,ae.morphTargets=H.morphTargets,ae.morphNormals=H.morphNormals,ae.morphColors=H.morphColors,ae.morphTargetsCount=H.morphTargetsCount,ae.numClippingPlanes=H.numClippingPlanes,ae.numIntersection=H.numClipIntersection,ae.vertexAlphas=H.vertexAlphas,ae.vertexTangents=H.vertexTangents,ae.toneMapping=H.toneMapping}function ea(P,H,ae,ee,J){H.isScene!==!0&&(H=rn),tt.resetTextureUnits();const Ue=H.fog,Ge=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?H.environment:null,Ie=Z===null?F.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:wt.workingColorSpace,Oe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Xe=I.get(ee.envMap||Ge,Oe),rt=ee.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ht=!!ae.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),je=!!ae.morphAttributes.position,gt=!!ae.morphAttributes.normal,qt=!!ae.morphAttributes.color;let Ut=Er;ee.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ut=F.toneMapping);const Lt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,sn=Lt!==void 0?Lt.length:0,Ye=Ze.get(ee),_n=D.state.lights;if(Vt===!0&&(pn===!0||P!==$)){const Pt=P===$&&ee.id===q;ue.setState(ee,P,Pt)}let $e=!1,Vi=!1;ee.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==_n.state.version||J.isBatchedMesh&&Ye.batching===!1||!J.isBatchedMesh&&Ye.batching===!0||J.isBatchedMesh&&Ye.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ye.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ye.instancing===!1||!J.isInstancedMesh&&Ye.instancing===!0||J.isSkinnedMesh&&Ye.skinning===!1||!J.isSkinnedMesh&&Ye.skinning===!0||J.isInstancedMesh&&Ye.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ye.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ye.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ye.instancingMorph===!1&&J.morphTexture!==null||Ye.envMap!==Xe||ee.fog===!0&&Ye.fog!==Ue||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ue.numPlanes||Ye.numIntersection!==ue.numIntersection)||Ye.vertexAlphas!==rt||Ye.vertexTangents!==ht||Ye.morphTargets!==je||Ye.morphNormals!==gt||Ye.morphColors!==qt||Ye.morphTargetsCount!==sn||Ye.numLightProbeGrids!==Qo(D.state.lightProbeGridArray)?$e=!0:(Ye.outputColorSpace!==Ie||Ye.toneMapping!==Ut)&&(Vi=!0):($e=!0,Ye.__version=ee.version);let xn=Ye.currentProgram;($e===!0||Vi===!0)&&(xn=Vi===!0?Oc(ee,H,J,Ie,Ut):as(ee,H,J),K&&ee.isNodeMaterial&&K.onUpdateProgram(ee,xn,Ye));let wr=!1,wi=!1,Hi=!1;const Mt=xn.getUniforms(),un=Ye.uniforms;if(Pe.useProgram(xn.program)&&(wr=!0,wi=!0,Hi=!0),ee.id!==q&&(q=ee.id,wi=!0),wr||$!==P){Pe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Mt.setValue(Y,"projectionMatrix",P.projectionMatrix),Mt.setValue(Y,"viewMatrix",P.matrixWorldInverse);const Bt=Mt.map.cameraPosition;Bt!==void 0&&Bt.setValue(Y,Un.setFromMatrixPosition(P.matrixWorld)),ut.logarithmicDepthBuffer&&Mt.setValue(Y,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Mt.setValue(Y,"isOrthographic",P.isOrthographicCamera===!0),$!==P&&($=P,wi=!0,Hi=!0)}if(Ye.needsLights&&(_n.state.sunShadowMap.length>0&&Mt.setValue(Y,"sunShadowMap",_n.state.sunShadowMap,tt),_n.state.directionalShadowMap.length>0&&Mt.setValue(Y,"directionalShadowMap",_n.state.directionalShadowMap,tt),_n.state.spotShadowMap.length>0&&Mt.setValue(Y,"spotShadowMap",_n.state.spotShadowMap,tt),_n.state.pointShadowMap.length>0&&Mt.setValue(Y,"pointShadowMap",_n.state.pointShadowMap,tt)),J.isSkinnedMesh){Mt.setOptional(Y,J,"bindMatrix"),Mt.setOptional(Y,J,"bindMatrixInverse");const Pt=J.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),Mt.setValue(Y,"boneTexture",Pt.boneTexture,tt))}J.isBatchedMesh&&(Mt.setOptional(Y,J,"batchingTexture"),Mt.setValue(Y,"batchingTexture",J._matricesTexture,tt),Mt.setOptional(Y,J,"batchingIdTexture"),Mt.setValue(Y,"batchingIdTexture",J._indirectTexture,tt),Mt.setOptional(Y,J,"batchingColorTexture"),J._colorsTexture!==null&&Mt.setValue(Y,"batchingColorTexture",J._colorsTexture,tt));const Fn=ae.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&pe.update(J,ae,xn),(wi||Ye.receiveShadow!==J.receiveShadow)&&(Ye.receiveShadow=J.receiveShadow,Mt.setValue(Y,"receiveShadow",J.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&H.environment!==null&&(un.envMapIntensity.value=H.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=ED()),wi){if(Mt.setValue(Y,"toneMappingExposure",F.toneMappingExposure),Ye.needsLights&&Ml(un,Hi),Ue&&ee.fog===!0&&Ae.refreshFogUniforms(un,Ue),Ae.refreshMaterialUniforms(un,ee,ve,Fe,D.state.transmissionRenderTarget[P.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){const Pt=b;let Bt=0;for(const wn of D.state.lightProbeGridArray)wn.texture!==null&&(Pt.textures[Bt]=wn.texture,Pt.min[Bt]=wn.boundingBox.min,Pt.max[Bt]=wn.boundingBox.max,Pt.resolution[Bt]=wn.resolution,Bt++);for(const wn in Pt)Pt[wn].length=Bt;un.probesSH.value=Pt.textures,un.probesMin.value=Pt.min,un.probesMax.value=Pt.max,un.probesResolution.value=Pt.resolution}ac.upload(Y,Yt(Ye),un,tt)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ac.upload(Y,Yt(Ye),un,tt),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Mt.setValue(Y,"center",J.center),Mt.setValue(Y,"modelViewMatrix",J.modelViewMatrix),Mt.setValue(Y,"normalMatrix",J.normalMatrix),Mt.setValue(Y,"modelMatrix",J.matrixWorld),ee.uniformsGroups!==void 0){const Pt=ee.uniformsGroups;for(let Bt=0,wn=Pt.length;Bt<wn;Bt++){const Ar=Pt[Bt];He.update(Ar,xn),He.bind(Ar,xn)}}return xn}function Ml(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.sunLights.needsUpdate=H,P.sunLightShadows.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function Hs(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(P,H,ae){const ee=Ze.get(P);ee.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ze.get(P.texture).__webglTexture=H,Ze.get(P.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ae,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){const ae=Ze.get(P);ae.__webglFramebuffer=H,ae.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(P,H=0,ae=0){Z=P,fe=H,X=ae;let ee=null,J=!1,Ue=!1;if(P){const Ie=Ze.get(P);if(Ie.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(Y.FRAMEBUFFER,Ie.__webglFramebuffer),U.copy(P.viewport),te.copy(P.scissor),Ne=P.scissorTest,Pe.viewport(U),Pe.scissor(te),Pe.setScissorTest(Ne),q=-1;return}else if(Ie.__webglFramebuffer===void 0)tt.setupRenderTarget(P);else if(Ie.__hasExternalTextures)tt.rebindTextures(P,Ze.get(P.texture).__webglTexture,Ze.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const rt=P.depthTexture;if(Ie.__boundDepthTexture!==rt){if(rt!==null&&Ze.has(rt)&&(P.width!==rt.image.width||P.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(P)}}const Oe=P.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ue=!0);const Xe=Ze.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Xe[H])?ee=Xe[H][ae]:ee=Xe[H],J=!0):P.samples>0&&tt.useMultisampledRTT(P)===!1?ee=Ze.get(P).__webglMultisampledFramebuffer:Array.isArray(Xe)?ee=Xe[ae]:ee=Xe,U.copy(P.viewport),te.copy(P.scissor),Ne=P.scissorTest}else U.copy(et).multiplyScalar(ve).floor(),te.copy(St).multiplyScalar(ve).floor(),Ne=At;if(ae!==0&&(ee=re),Pe.bindFramebuffer(Y.FRAMEBUFFER,ee)&&Pe.drawBuffers(P,ee),Pe.viewport(U),Pe.scissor(te),Pe.setScissorTest(Ne),J){const Ie=Ze.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ie.__webglTexture,ae)}else if(Ue){const Ie=H;for(let Oe=0;Oe<P.textures.length;Oe++){const Xe=Ze.get(P.textures[Oe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Oe,Xe.__webglTexture,ae,Ie)}}else if(P!==null&&ae!==0){const Ie=Ze.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ie.__webglTexture,ae)}q=-1};function El(P){const H=Ze.get(P);return(H.__readFormat!==P.format||H.__readType!==P.type)&&(H.__readFormat=P.format,H.__readType=P.type,H.__formatReadable=ut.textureFormatReadable(P.format),H.__typeReadable=ut.textureTypeReadable(P.type)),H}this.readRenderTargetPixels=function(P,H,ae,ee,J,Ue,Ge,Ie=0){if(!(P&&P.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ze.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){Pe.bindFramebuffer(Y.FRAMEBUFFER,Oe);try{const Xe=P.textures[Ie],rt=Xe.format,ht=Xe.type;P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ie);const je=El(Xe);if(je.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-ee&&ae>=0&&ae<=P.height-J&&Y.readPixels(H,ae,ee,J,Te.convert(rt),Te.convert(ht),Ue)}finally{const Xe=Z!==null?Ze.get(Z).__webglFramebuffer:null;Pe.bindFramebuffer(Y.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(P,H,ae,ee,J,Ue,Ge,Ie=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ze.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(H>=0&&H<=P.width-ee&&ae>=0&&ae<=P.height-J){Pe.bindFramebuffer(Y.FRAMEBUFFER,Oe);const Xe=P.textures[Ie],rt=Xe.format,ht=Xe.type;P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ie);const je=El(Xe);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const gt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,gt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ue.byteLength,Y.STREAM_READ),Y.readPixels(H,ae,ee,J,Te.convert(rt),Te.convert(ht),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const qt=Z!==null?Ze.get(Z).__webglFramebuffer:null;Pe.bindFramebuffer(Y.FRAMEBUFFER,qt);const Ut=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await bC(Y,Ut,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,gt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ue),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(gt),Y.deleteSync(Ut),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,ae=0){const ee=Math.pow(2,-ae),J=Math.floor(P.image.width*ee),Ue=Math.floor(P.image.height*ee),Ge=H!==null?H.x:0,Ie=H!==null?H.y:0;tt.setTexture2D(P,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ae,0,0,Ge,Ie,J,Ue),Pe.unbindTexture()},this.copyTextureToTexture=function(P,H,ae=null,ee=null,J=0,Ue=0){let Ge,Ie,Oe,Xe,rt,ht,je,gt,qt;const Ut=P.isCompressedTexture?P.mipmaps[Ue]:P.image;if(ae!==null)Ge=ae.max.x-ae.min.x,Ie=ae.max.y-ae.min.y,Oe=ae.isBox3?ae.max.z-ae.min.z:1,Xe=ae.min.x,rt=ae.min.y,ht=ae.isBox3?ae.min.z:0;else{const Mt=Math.pow(2,-J);Ge=Math.floor(Ut.width*Mt),Ie=Math.floor(Ut.height*Mt),P.isDataArrayTexture?Oe=Ut.depth:P.isData3DTexture?Oe=Math.floor(Ut.depth*Mt):Oe=1,Xe=0,rt=0,ht=0}ee!==null?(je=ee.x,gt=ee.y,qt=ee.z):(je=0,gt=0,qt=0);const Lt=Te.convert(H.format),sn=Te.convert(H.type);let Ye;H.isData3DTexture?(tt.setTexture3D(H,0),Ye=Y.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(tt.setTexture2DArray(H,0),Ye=Y.TEXTURE_2D_ARRAY):(tt.setTexture2D(H,0),Ye=Y.TEXTURE_2D),Pe.activeTexture(Y.TEXTURE0),Pe.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,H.flipY),Pe.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Pe.pixelStorei(Y.UNPACK_ALIGNMENT,H.unpackAlignment);const _n=Pe.getParameter(Y.UNPACK_ROW_LENGTH),$e=Pe.getParameter(Y.UNPACK_IMAGE_HEIGHT),Vi=Pe.getParameter(Y.UNPACK_SKIP_PIXELS),xn=Pe.getParameter(Y.UNPACK_SKIP_ROWS),wr=Pe.getParameter(Y.UNPACK_SKIP_IMAGES);Pe.pixelStorei(Y.UNPACK_ROW_LENGTH,Ut.width),Pe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ut.height),Pe.pixelStorei(Y.UNPACK_SKIP_PIXELS,Xe),Pe.pixelStorei(Y.UNPACK_SKIP_ROWS,rt),Pe.pixelStorei(Y.UNPACK_SKIP_IMAGES,ht);const wi=P.isDataArrayTexture||P.isData3DTexture,Hi=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){const Mt=Ze.get(P),un=Ze.get(H),Fn=Ze.get(Mt.__renderTarget),Pt=Ze.get(un.__renderTarget);Pe.bindFramebuffer(Y.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Bt=0;Bt<Oe;Bt++)wi&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ze.get(P).__webglTexture,J,ht+Bt),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ze.get(H).__webglTexture,Ue,qt+Bt)),Y.blitFramebuffer(Xe,rt,Xe+Ge,rt+Ie,je,gt,je+Ge,gt+Ie,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Pe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||Ze.has(P)){const Mt=Ze.get(P),un=Ze.get(H);Pe.bindFramebuffer(Y.READ_FRAMEBUFFER,z),Pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,se);for(let Fn=0;Fn<Oe;Fn++)wi?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Mt.__webglTexture,J,ht+Fn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Mt.__webglTexture,J),Hi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,un.__webglTexture,Ue,qt+Fn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,un.__webglTexture,Ue),J!==0?Y.blitFramebuffer(Xe,rt,Xe+Ge,rt+Ie,je,gt,je+Ge,gt+Ie,Y.COLOR_BUFFER_BIT,Y.NEAREST):Hi?Y.copyTexSubImage3D(Ye,Ue,je,gt,qt+Fn,Xe,rt,Ge,Ie):Y.copyTexSubImage2D(Ye,Ue,je,gt,Xe,rt,Ge,Ie);Pe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Hi?P.isDataTexture||P.isData3DTexture?Y.texSubImage3D(Ye,Ue,je,gt,qt,Ge,Ie,Oe,Lt,sn,Ut.data):H.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ye,Ue,je,gt,qt,Ge,Ie,Oe,Lt,Ut.data):Y.texSubImage3D(Ye,Ue,je,gt,qt,Ge,Ie,Oe,Lt,sn,Ut):P.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ue,je,gt,Ge,Ie,Lt,sn,Ut.data):P.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ue,je,gt,Ut.width,Ut.height,Lt,Ut.data):Y.texSubImage2D(Y.TEXTURE_2D,Ue,je,gt,Ge,Ie,Lt,sn,Ut);Pe.pixelStorei(Y.UNPACK_ROW_LENGTH,_n),Pe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,$e),Pe.pixelStorei(Y.UNPACK_SKIP_PIXELS,Vi),Pe.pixelStorei(Y.UNPACK_SKIP_ROWS,xn),Pe.pixelStorei(Y.UNPACK_SKIP_IMAGES,wr),Ue===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&Y.generateMipmap(Ye),Pe.unbindTexture()},this.initRenderTarget=function(P){Ze.get(P).__webglFramebuffer===void 0&&tt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?tt.setTextureCube(P,0):P.isData3DTexture?tt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?tt.setTexture2DArray(P,0):tt.setTexture2D(P,0),Pe.unbindTexture()},this.resetState=function(){fe=0,X=0,Z=null,Pe.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}}const Ba=new oe;function Mi(n,e,t,r,o,l){const u=2*Math.PI*o/4,f=Math.max(l-2*o,0),h=Math.PI/4;Ba.copy(e),Ba[r]=0,Ba.normalize();const d=.5*u/(u+f),m=1-Ba.angleTo(n)/h;return Math.sign(Ba[t])===1?m*d:f/(u+f)+d+d*(1-m)}class No extends qo{constructor(e=1,t=1,r=1,o=2,l=.1){const u=o*2+1;if(l=Math.min(e/2,t/2,r/2,l),super(1,1,1,u,u,u),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:r,segments:o,radius:l},u===1)return;const f=this.toNonIndexed();this.index=null,this.attributes.position=f.attributes.position,this.attributes.normal=f.attributes.normal,this.attributes.uv=f.attributes.uv;const h=new oe,d=new oe,m=new oe(e,t,r).divideScalar(2).subScalar(l),g=this.attributes.position.array,v=this.attributes.normal.array,x=this.attributes.uv.array,E=g.length/6,T=new oe,S=.5/u;for(let y=0,w=0;y<g.length;y+=3,w+=2)switch(h.fromArray(g,y),d.copy(h),d.x-=Math.sign(d.x)*S,d.y-=Math.sign(d.y)*S,d.z-=Math.sign(d.z)*S,d.normalize(),g[y+0]=m.x*Math.sign(h.x)+d.x*l,g[y+1]=m.y*Math.sign(h.y)+d.y*l,g[y+2]=m.z*Math.sign(h.z)+d.z*l,v[y+0]=d.x,v[y+1]=d.y,v[y+2]=d.z,Math.floor(y/E)){case 0:T.set(1,0,0),x[w+0]=Mi(T,d,"z","y",l,r),x[w+1]=1-Mi(T,d,"y","z",l,t);break;case 1:T.set(-1,0,0),x[w+0]=1-Mi(T,d,"z","y",l,r),x[w+1]=1-Mi(T,d,"y","z",l,t);break;case 2:T.set(0,1,0),x[w+0]=1-Mi(T,d,"x","z",l,e),x[w+1]=Mi(T,d,"z","x",l,r);break;case 3:T.set(0,-1,0),x[w+0]=1-Mi(T,d,"x","z",l,e),x[w+1]=1-Mi(T,d,"z","x",l,r);break;case 4:T.set(0,0,1),x[w+0]=1-Mi(T,d,"x","y",l,e),x[w+1]=1-Mi(T,d,"y","x",l,t);break;case 5:T.set(0,0,-1),x[w+0]=Mi(T,d,"x","y",l,e),x[w+1]=1-Mi(T,d,"y","x",l,t);break}}static fromJSON(e){return new No(e.width,e.height,e.depth,e.segments,e.radius)}}function wD({theme:n="light"}){const e=De.useRef(null),t=De.useRef(n),[r,o]=De.useState(!1),[l,u]=De.useState(!1);return De.useEffect(()=>{t.current=n},[n]),De.useEffect(()=>{var he;const f=e.current;if(!f)return;const h=typeof window<"u"&&((he=window.matchMedia)==null?void 0:he.call(window,"(prefers-reduced-motion: reduce)").matches);let d;try{d=new TD({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{o(!0);return}if(!d||!d.getContext()){o(!0);return}d.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),d.outputColorSpace=fi,d.toneMapping=Yp,d.toneMappingExposure=1.08,f.appendChild(d.domElement);const m=new oP,g=new Ti(36,1,.1,100);g.position.set(0,.35,6.1);const v=new CP(14412542,.95);m.add(v);const x=new TP(15792639,3886458,.95);m.add(x);const E=new RP(16777215,1.9);E.position.set(3.5,5,4.5),m.add(E);const T=new k_(3718648,5.5,14);T.position.set(-3.2,1.4,2.2),m.add(T);const S=new k_(6514417,4.8,14);S.position.set(3.2,-.6,-2.2),m.add(S);const y=new N_({color:16054527,roughness:.22,metalness:.1,clearcoat:.65,clearcoatRoughness:.18}),w=new oc({color:1976635,roughness:.35,metalness:.55}),N=new N_({color:396314,roughness:.08,metalness:.16,clearcoat:1,clearcoatRoughness:.04}),b=new oc({color:3718648,emissive:3718648,emissiveIntensity:1.9,roughness:.15}),L=new oc({color:8490232,emissive:6514417,emissiveIntensity:1.5,roughness:.2}),D=new ES({color:3718648,transparent:!0,opacity:.38}),M=[y,w,N,b,L,D],C=ue=>(M.push(ue),ue),V=new ts;V.position.y=-.1,m.add(V);const F=new ts;F.position.set(0,.98,0),V.add(F);const W=C(new No(1.56,1.18,1.18,6,.32)),K=new zt(W,y);F.add(K);const re=C(new No(1.24,.72,.18,5,.16)),z=new zt(re,N);z.position.set(0,.02,.53),F.add(z);const se=C(new No(.22,.3,.08,4,.09)),fe=new zt(se,b);fe.position.set(-.27,.04,.61);const X=new zt(se,b);X.position.set(.27,.04,.61),F.add(fe,X);const Z=C(new Zr(.11,.022,12,24,Math.PI)),q=new zt(Z,b);q.rotation.z=Math.PI,q.position.set(0,-.15,.61),F.add(q);const $=C(new Cs(.24,.24,.16,28)),U=C(new Zr(.21,.028,12,28));[-1,1].forEach(ue=>{const ge=new zt($,w);ge.rotation.z=Math.PI/2,ge.position.set(ue*.81,.02,0),F.add(ge);const O=new zt(U,b);O.rotation.y=Math.PI/2,O.position.set(ue*.89,.02,0),F.add(O)});const te=C(new Cs(.032,.045,.34,16)),Ne=new zt(te,w);Ne.position.set(0,.72,0),F.add(Ne);const ie=C(new tl(.095,24,24)),_e=new zt(ie,b);_e.position.set(0,.92,0),F.add(_e);const Me=C(new Cs(.24,.3,.24,24)),Fe=new zt(Me,w);Fe.position.set(0,.3,0),V.add(Fe);const ve=new ts;ve.position.set(0,-.38,0),V.add(ve);const ze=C(new No(1.24,1.24,.92,6,.3)),yt=new zt(ze,y);ve.add(yt);const et=C(new Cs(.27,.27,.08,32)),St=new zt(et,w);St.rotation.x=Math.PI/2,St.position.set(0,.12,.45),ve.add(St);const At=C(new Zr(.21,.034,16,36)),ft=new zt(At,b);ft.position.set(0,.12,.49),ve.add(ft);const nn=C(new tl(.1,24,24)),Vt=new zt(nn,L);Vt.position.set(0,.12,.48),ve.add(Vt);const pn=C(new Cs(.36,.24,.22,28)),It=new zt(pn,w);It.position.set(0,-.68,0),ve.add(It);const Un=C(new Zr(.25,.032,14,32)),Ot=new zt(Un,b);Ot.rotation.x=Math.PI/2,Ot.position.set(0,-.78,0),ve.add(Ot);const rn=ue=>{const ge=new ts;ge.position.set(ue*.84,.25,0);const O=C(new tl(.15,20,20)),pe=new zt(O,w);ge.add(pe);const de=C(new sm(.15,.48,12,20)),Ce=new zt(de,y);Ce.position.set(ue*.05,-.34,0),Ce.rotation.z=ue*.12,ge.add(Ce);const Te=C(new Zr(.145,.025,12,24)),Re=new zt(Te,b);return Re.rotation.x=Math.PI/2,Re.position.set(ue*.08,-.52,0),ge.add(Re),ve.add(ge),ge},vn=rn(-1),jt=rn(1),Y=C(new Zr(1.55,.018,12,64)),ln=new zt(Y,D);ln.rotation.x=Math.PI/2.2,ln.rotation.y=.22,ln.position.y=-1.25,V.add(ln);const Rt={x:0,y:0},ut={active:!1,startX:0,rotOffset:0,targetOffset:0,moved:!1};let Pe=.8,kt=0;const Ze=ue=>{const ge=ue.clientX/Math.max(window.innerWidth,1)*2-1,O=ue.clientY/Math.max(window.innerHeight,1)*2-1;if(Rt.x=li.clamp(ge,-1,1),Rt.y=li.clamp(O,-1,1),ut.active){const pe=ue.clientX-ut.startX;Math.abs(pe)>4&&(ut.moved=!0),ut.targetOffset=li.clamp(pe*.012,-1.6,1.6)}},tt=ue=>{ut.active=!0,ut.startX=ue.clientX,ut.moved=!1},I=()=>{ut.active&&!ut.moved&&(Pe=1,kt=Math.PI*2,u(!0),window.setTimeout(()=>u(!1),1400)),ut.active=!1,ut.targetOffset=0};window.addEventListener("pointermove",Ze,{passive:!0}),d.domElement.addEventListener("pointerdown",tt),window.addEventListener("pointerup",I);const R=()=>{const ue=f.clientWidth||360,ge=f.clientHeight||360;g.aspect=ue/ge,g.updateProjectionMatrix(),d.setSize(ue,ge,!1)};R();const Q=new ResizeObserver(R);Q.observe(f);const Se=new bP;let me=0,Ae=1.6;const Le=()=>{me=requestAnimationFrame(Le);const ue=Math.min(Se.getDelta(),.05),ge=Se.getElapsedTime(),O=t.current==="dark";if(v.intensity=O?.65:1.02,x.intensity=O?.72:.98,T.intensity=O?7.2:5.2,S.intensity=O?6:4.2,D.opacity=O?.45:.3,!h){V.position.y=-.08+Math.sin(ge*2)*.11,ut.rotOffset=li.lerp(ut.rotOffset,ut.targetOffset,.1),kt=li.lerp(kt,0,.07);const pe=Rt.x*.42+ut.rotOffset*.4,de=Rt.y*.22;F.rotation.y=li.lerp(F.rotation.y,pe,.09),F.rotation.x=li.lerp(F.rotation.x,de,.09);const Ce=Rt.x*.18+ut.rotOffset+kt;V.rotation.y=li.lerp(V.rotation.y,Ce,.08),ve.rotation.z=li.lerp(ve.rotation.z,-Rt.x*.05,.06),Ae-=ue;let Te=1;if(Ae<0){const He=-Ae;He<.16?Te=Math.max(.08,Math.abs(Math.cos(He/.16*Math.PI))):Ae=2.8+Math.random()*1.8}if(fe.scale.y=Te,X.scale.y=Te,vn.rotation.z=-.14+Math.sin(ge*2.1)*.06,vn.rotation.x=Math.sin(ge*1.6)*.06,Pe>.02){Pe=Math.max(0,Pe-ue*.55);const He=Math.sin(ge*12)*.34*Pe;jt.rotation.z=li.lerp(jt.rotation.z,2.25+He,.2),jt.rotation.x=li.lerp(jt.rotation.x,-.25,.15)}else jt.rotation.z=li.lerp(jt.rotation.z,.14-Math.sin(ge*2.1)*.06,.08),jt.rotation.x=li.lerp(jt.rotation.x,-Math.sin(ge*1.6)*.06,.08);const Re=1+Math.sin(ge*3.2)*.08;Vt.scale.setScalar(Re),b.emissiveIntensity=(O?2.1:1.75)+Math.sin(ge*3.2)*.25,ln.rotation.z=ge*.45}d.render(m,g)};return Le(),()=>{cancelAnimationFrame(me),Q.disconnect(),window.removeEventListener("pointermove",Ze),d.domElement.removeEventListener("pointerdown",tt),window.removeEventListener("pointerup",I),M.forEach(ue=>{var ge;return(ge=ue.dispose)==null?void 0:ge.call(ue)}),d.dispose(),d.domElement.parentNode===f&&f.removeChild(d.domElement)}},[]),r?B.jsxs("div",{className:"robot-fallback","aria-label":"Interactive AI Robot",children:[B.jsx("div",{className:"robot-fallback-head",children:B.jsxs("div",{className:"robot-fallback-visor",children:[B.jsx("span",{}),B.jsx("span",{})]})}),B.jsx("div",{className:"robot-fallback-body"})]}):B.jsx("div",{className:`robot-stage ${l?"is-waving":""}`,ref:e,role:"img","aria-label":"Interactive 3D AI Robot companion — move cursor to interact or click to wave",title:"Move cursor to interact · Click to wave · Drag to rotate"})}const fn={name:"Anuj Kumar",title:"AI/ML Engineer",email:"anujkumar181609@gmail.com",location:"Punjab, India",github:"https://github.com/anujkumar181609",linkedin:"https://www.linkedin.com/in/anujkumar2005/",leetcode:"https://leetcode.com/u/anujkumar181609/",gfg:"https://www.geeksforgeeks.org/profile/anujkumar181609",resume:"/Anuj-Kumar-Resume.pdf"},AD=[{number:"01",name:"SwiftVisa",type:"AI · RAG · NLP",description:"An AI-powered visa eligibility screening agent that retrieves relevant information from official immigration documents and generates grounded answers.",stack:["Python","FAISS","Sentence Transformers","FLAN-T5","Streamlit"],href:"https://github.com/anujkumar181609/AI-Visa-Eligibility-Screening-Agent",image:"/projects/swiftvisa.jpg",imageAlt:"SwiftVisa AI RAG document retrieval visual",featured:!0},{number:"02",name:"Telco Customer Churn Prediction",type:"MACHINE LEARNING",description:"A customer churn prediction workflow comparing six classification models, evaluating performance, and serving predictions through an interactive app.",stack:["Python","Scikit-learn","XGBoost","Pandas","Streamlit"],href:"https://github.com/anujkumar181609/Telco-Customer-Churn-Prediction",image:"/projects/telco-churn.jpg",imageAlt:"Telco Customer Churn Prediction analytics visual"},{number:"03",name:"Spotify Hybrid Music Recommendation",type:"RECOMMENDER SYSTEM",description:"A music recommendation experience using clustering and cosine similarity across Spotify audio features, with an interactive dashboard.",stack:["Python","K-Means","Cosine Similarity","Scikit-learn","Streamlit"],href:"https://github.com/anujkumar181609/Spotify-Hybrid-Music-Recommendation-System",image:"/projects/spotify-recsys.jpg",imageAlt:"Spotify Hybrid Music Recommendation audio cluster visual"},{number:"04",name:"Car Price Prediction Model 2.0",type:"MACHINE LEARNING",description:"A machine learning project focused on estimating vehicle prices from relevant input features.",stack:["Python","Machine Learning","Scikit-learn"],href:"https://github.com/anujkumar181609/Car-Price-Prediction-Model-2.0",image:"/projects/car-price.jpg",imageAlt:"Car Price Prediction regression wireframe visual"},{number:"05",name:"Blood Donation Network",type:"FULL-STACK · SMART MATCHING",description:"A blood donation platform designed to connect donation requests with suitable donors through a smart-matching workflow.",stack:["Full Stack","Python","Smart Matching"],href:"https://github.com/anujkumar181609/Blood-Donation-Network-Smart-Matching",image:"/projects/blood-network.jpg",imageAlt:"Blood Donation Network smart-matching graph visual"},{number:"06",name:"EMI Calculator",type:"WEB APPLICATION",description:"A focused utility application for calculating estimated loan instalments from principal, interest rate, and tenure.",stack:["Web Development"],href:"https://github.com/anujkumar181609/EMI-Calculator",image:"/projects/emi-calc.jpg",imageAlt:"EMI Calculator financial breakdown visual"},{number:"07",name:"BMI Calculator",type:"WEB APPLICATION",description:"A simple BMI calculator that turns height and weight inputs into a body-mass-index estimate.",stack:["Web Development"],href:"https://github.com/anujkumar181609/BMI-Calculator",image:"/projects/bmi-calc.svg",imageAlt:"BMI Calculator biometric gauge visual"}],RD=[{icon:Za,title:"Programming",items:"Python · C++ · Dart · SQL"},{icon:Xy,title:"Machine Learning",items:"Scikit-learn · XGBoost · Supervised Learning · Feature Engineering"},{icon:VR,title:"AI, Deep Learning & NLP",items:"LLMs · RAG · FAISS · Semantic Search · Transformers · Neural Networks"},{icon:HR,title:"Data Science",items:"Pandas · NumPy · Matplotlib · Seaborn · EDA · Data Cleaning"},{icon:GR,title:"Tools & Development",items:"Streamlit · Git · GitHub · Joblib · Model Deployment"},{icon:gc,title:"Core Computer Science",items:"Data Structures & Algorithms · OOP · DBMS"}],CD=[["70","GeeksforGeeks institute rank"],["750+","DSA problems solved"],["1st","Code Trinity coding competition"],["3×","Class Representative"]],PD=[{icon:FR,title:"Smart India Hackathon (SIH) 2026",description:'Cleared the internal university round with team "git happens" — built RetinEx for a biotechnology-domain problem statement.',badge:"NATIONAL HACKATHON",featured:!0},{icon:l_,title:"Code Trinity",description:"1st Position · Coding Competition"},{icon:l_,title:"NEP Quiz 2025",description:"Reached the final round"},{icon:jy,title:"Campus Leadership",description:"Class Representative 3 times · TPP CR 2 times"},{icon:Yy,title:"Hackathons & Ideation",description:"AlgoLympia 2026 · University Ideathon"}],ax=[{title:"Microsoft Azure AI-901",issuer:"Microsoft",featured:!0},{title:"Fundamentals of Deep Learning",issuer:"NVIDIA"},{title:"Foundations of AI & ML",issuer:"Microsoft"},{title:"Generative AI",issuer:"IBM SkillsBuild"},{title:"Python for Data Science",issuer:"IBM"},{title:"Software Foundation (C++)",issuer:"IBM"},{title:"Data Analytics Job Simulation",issuer:"Deloitte · Forage"}],bD=["RAG","FAISS","Sentence Transformers","FLAN-T5","Streamlit"],LD=[{icon:Za,platform:"LeetCode",handle:"leetcode.com/u/anujkumar181609",tag:"ALGORITHMS · INTERVIEW PREP",description:"Practicing data structures, dynamic programming, trees, graphs, and algorithmic problem solving in C++ and Python.",href:fn.leetcode,cta:"Open LeetCode Profile",accent:"leetcode"},{icon:gc,platform:"GeeksforGeeks",handle:"geeksforgeeks.org/profile/anujkumar181609",tag:"DSA · INSTITUTE LEADERBOARD",description:"Consistent competitive programming and core CS problem solving across arrays, recursion, trees, and greedy algorithms.",href:fn.gfg,cta:"Open GeeksforGeeks Profile",accent:"gfg"}],bs=[.22,1,.36,1],lc={hidden:{opacity:0,y:24},show:{opacity:1,y:0,transition:{duration:.65,ease:bs}}},DD={hidden:{},show:{transition:{staggerChildren:.08,delayChildren:.05}}},ws={hidden:{opacity:0,y:18},show:{opacity:1,y:0,transition:{duration:.55,ease:bs}}},za={hidden:{},show:{transition:{staggerChildren:.07}}},wo={hidden:{opacity:0,y:20,scale:.98},show:{opacity:1,y:0,scale:1,transition:{duration:.5,ease:bs}}};function Ao({eyebrow:n,title:e,text:t}){return B.jsxs(pt.div,{className:"section-heading",initial:"hidden",whileInView:"show",viewport:{once:!0,amount:.4},variants:lc,children:[B.jsx("span",{className:"eyebrow",children:n}),B.jsx("h2",{children:e}),t&&B.jsx("p",{children:t})]})}function ND(){const[n,e]=De.useState(!1),[t,r]=De.useState(!1),[o,l]=De.useState(()=>typeof window>"u"?"light":localStorage.getItem("portfolio-theme")||"light"),u=()=>e(!1);De.useEffect(()=>{document.documentElement.setAttribute("data-theme",o),localStorage.setItem("portfolio-theme",o);const g=document.querySelector('meta[name="theme-color"]');g&&g.setAttribute("content",o==="dark"?"#050811":"#f4f8fc")},[o]);const f=()=>l(g=>g==="light"?"dark":"light"),{scrollYProgress:h}=CR(),d=bR(h,{stiffness:200,damping:28,restDelta:.001}),m=async()=>{try{await navigator.clipboard.writeText(fn.email),r(!0),setTimeout(()=>r(!1),2e3)}catch{window.location.href=`mailto:${fn.email}`}};return B.jsx(HE,{reducedMotion:"user",children:B.jsxs("div",{className:"site-shell",children:[B.jsx(pt.div,{className:"scroll-progress",style:{scaleX:d},"aria-hidden":"true"}),B.jsx("div",{className:"ambient ambient-one"}),B.jsx("div",{className:"ambient ambient-two"}),B.jsxs("header",{className:"navbar-wrap",children:[B.jsxs("div",{className:"navbar",children:[B.jsxs("a",{className:"brand",href:"#home",onClick:u,children:[B.jsx("span",{className:"brand-mark",children:"AK"}),B.jsxs("span",{children:["ANUJ KUMAR",B.jsx("span",{className:"brand-dot",children:"."})]})]}),B.jsxs("div",{className:"nav-right",children:[B.jsxs("nav",{className:n?"nav-links open":"nav-links",children:[["About","Skills","Projects","Experience","Coding","Contact"].map(g=>B.jsx("a",{href:`#${g.toLowerCase()}`,onClick:u,children:g},g)),B.jsxs("a",{className:"nav-cta",href:fn.resume,target:"_blank",rel:"noreferrer",children:["Resume ",B.jsx(fo,{size:15})]})]}),B.jsx(pt.button,{type:"button",className:"theme-toggle",onClick:f,"aria-label":`Switch to ${o==="light"?"dark":"light"} mode`,title:`Switch to ${o==="light"?"dark":"light"} mode`,whileHover:{y:-2},whileTap:{scale:.94},children:B.jsx(k0,{mode:"wait",initial:!1,children:B.jsx(pt.span,{className:"theme-toggle-icon",initial:{opacity:0,rotate:-45,scale:.7},animate:{opacity:1,rotate:0,scale:1},exit:{opacity:0,rotate:45,scale:.7},transition:{duration:.2},children:o==="light"?B.jsx(jR,{size:16}):B.jsx(YR,{size:16})},o)})}),B.jsx("button",{className:"mobile-menu","aria-label":"Toggle navigation","aria-expanded":n,onClick:()=>e(!n),children:n?B.jsx(qR,{}):B.jsx(XR,{})})]})]}),B.jsx(k0,{children:n&&B.jsx(pt.div,{className:"mobile-backdrop",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:u})})]}),B.jsxs("main",{children:[B.jsxs("section",{className:"hero section-wrap",id:"home",children:[B.jsxs(pt.div,{className:"hero-copy",initial:"hidden",animate:"show",variants:DD,children:[B.jsxs(pt.div,{className:"availability",variants:ws,children:[B.jsx("span",{className:"status-pulse"})," OPEN TO LEARNING & OPPORTUNITIES"]}),B.jsx(pt.p,{className:"hero-kicker",variants:ws,children:"HELLO, I'M"}),B.jsxs(pt.h1,{variants:ws,children:["Anuj Kumar",B.jsx("span",{className:"blue-period",children:"."})]}),B.jsxs(pt.div,{className:"hero-role",variants:ws,children:[B.jsx("span",{className:"role-line"})," AI/ML Engineer"]}),B.jsx(pt.p,{className:"hero-description",variants:ws,children:"I build intelligent, data-driven applications — from machine learning systems and recommendation engines to retrieval-augmented AI experiences."}),B.jsxs(pt.div,{className:"hero-actions",variants:ws,children:[B.jsxs(pt.a,{className:"button button-primary",href:"#projects",whileHover:{y:-3},whileTap:{scale:.98},children:["Explore my work ",B.jsx(fo,{size:17})]}),B.jsxs(pt.a,{className:"button button-ghost",href:`mailto:${fn.email}`,whileHover:{y:-3},whileTap:{scale:.98},children:["Get in touch ",B.jsx(UR,{size:16})]})]}),B.jsxs(pt.div,{className:"hero-socials",variants:ws,children:[B.jsx(pt.a,{href:fn.github,target:"_blank",rel:"noreferrer","aria-label":"GitHub",title:"GitHub",whileHover:{y:-3},whileTap:{scale:.95},children:B.jsx(o_,{})}),B.jsx(pt.a,{href:fn.linkedin,target:"_blank",rel:"noreferrer","aria-label":"LinkedIn",title:"LinkedIn",whileHover:{y:-3},whileTap:{scale:.95},children:B.jsx(a_,{})}),B.jsx(pt.a,{href:fn.leetcode,target:"_blank",rel:"noreferrer","aria-label":"LeetCode",title:"LeetCode",whileHover:{y:-3},whileTap:{scale:.95},children:B.jsx(Za,{})}),B.jsx(pt.a,{href:fn.gfg,target:"_blank",rel:"noreferrer","aria-label":"GeeksforGeeks",title:"GeeksforGeeks",whileHover:{y:-3},whileTap:{scale:.95},children:B.jsx(gc,{})}),B.jsx(pt.a,{href:`mailto:${fn.email}`,"aria-label":"Email",title:"Email",whileHover:{y:-3},whileTap:{scale:.95},children:B.jsx(Nd,{})})]})]}),B.jsxs(pt.div,{className:"hero-visual",initial:{opacity:0,scale:.9,y:18},animate:{opacity:1,scale:1,y:0},transition:{duration:.85,delay:.15,ease:bs},children:[B.jsx("div",{className:"orbit orbit-a"}),B.jsx("div",{className:"orbit orbit-b"}),B.jsx("div",{className:"robot-aura"}),B.jsx(wD,{theme:o}),B.jsxs(pt.div,{className:"float-chip chip-top",initial:{opacity:0,x:20},animate:{opacity:1,x:0},transition:{duration:.6,delay:.45,ease:bs},children:[B.jsx(Xy,{size:16})," Building with AI"]}),B.jsxs(pt.div,{className:"float-chip chip-bottom",initial:{opacity:0,x:-20},animate:{opacity:1,x:0},transition:{duration:.6,delay:.55,ease:bs},children:[B.jsx(Yy,{size:16})," Curious by default"]}),B.jsxs("div",{className:"robot-hint",children:[B.jsx("span",{className:"robot-hint-dot"})," LIVE 3D · CLICK TO WAVE · DRAG TO ROTATE"]}),B.jsx("div",{className:"visual-cross cross-one",children:"+"}),B.jsx("div",{className:"visual-cross cross-two",children:"+"})]}),B.jsxs(pt.a,{href:"#about",className:"scroll-cue",initial:{opacity:0},animate:{opacity:1},transition:{delay:.85,duration:.6},children:[B.jsx("span",{className:"scroll-wheel"})," SCROLL TO EXPLORE ",B.jsx(IR,{size:13})]})]}),B.jsxs("section",{className:"about section-wrap section-space",id:"about",children:[B.jsx(Ao,{eyebrow:"01 / ABOUT",title:"A little about me.",text:"Curiosity drives the work. Building useful things keeps me going."}),B.jsxs("div",{className:"about-grid",children:[B.jsxs(pt.div,{className:"about-copy",initial:"hidden",whileInView:"show",viewport:{once:!0,amount:.2},variants:lc,children:[B.jsxs("p",{className:"lead",children:["I'm an AI/ML undergraduate at ",B.jsx("strong",{children:"Chandigarh University"}),", focused on turning data and ideas into practical intelligent systems."]}),B.jsx("p",{children:"My work spans supervised machine learning, recommendation systems, NLP, and Retrieval-Augmented Generation. I enjoy understanding how systems work end-to-end — from preparing data and training models to building interfaces people can actually use."}),B.jsx("p",{children:"I'm currently in my third year of B.Tech in Computer Science Engineering (AI & ML), expected to graduate in 2028."}),B.jsxs("div",{className:"about-meta",children:[B.jsxs("span",{children:[B.jsx(jy,{size:16})," Chandigarh University · Class of 2028"]}),B.jsxs("span",{children:[B.jsx(Za,{size:16})," Python · C++ · SQL"]}),B.jsxs("span",{children:[B.jsx(WR,{size:16})," ",fn.location]})]})]}),B.jsxs(pt.div,{className:"stats-grid",initial:"hidden",whileInView:"show",viewport:{once:!0,amount:.2},variants:za,children:[B.jsxs(pt.div,{className:"stat-card stat-large",variants:wo,whileHover:{y:-4},children:[B.jsxs("span",{className:"stat-number",children:["8.87",B.jsx("span",{children:"/10"})]}),B.jsx("span",{className:"stat-label",children:"CURRENT CGPA · B.TECH CSE (AI & ML)"})]}),CD.map(([g,v])=>B.jsxs(pt.div,{className:"stat-card",variants:wo,whileHover:{y:-4},children:[B.jsx("span",{className:"stat-number",children:g}),B.jsx("span",{className:"stat-label",children:v})]},v))]})]})]}),B.jsxs("section",{className:"skills section-wrap section-space",id:"skills",children:[B.jsx(Ao,{eyebrow:"02 / TOOLKIT",title:"Tools I work with.",text:"A growing toolkit for building, evaluating, and shipping intelligent applications."}),B.jsx(pt.div,{className:"skills-grid",initial:"hidden",whileInView:"show",viewport:{once:!0,amount:.15},variants:za,children:RD.map(({icon:g,title:v,items:x})=>B.jsxs(pt.div,{className:"skill-card",variants:wo,whileHover:{y:-5,transition:{duration:.22}},children:[B.jsx("div",{className:"skill-icon",children:B.jsx(g,{size:20})}),B.jsx("h3",{children:v}),B.jsx("p",{children:x})]},v))})]}),B.jsxs("section",{className:"projects section-wrap section-space",id:"projects",children:[B.jsx(Ao,{eyebrow:"03 / SELECTED WORK",title:"Projects in practice.",text:"A selection of projects where I explore machine learning, AI, and useful software."}),B.jsx("div",{className:"projects-grid",children:AD.map((g,v)=>B.jsxs(pt.article,{className:`project-card ${g.featured?"project-featured":""}`,initial:{opacity:0,y:24},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.12},transition:{duration:.52,delay:v%3*.06,ease:bs},children:[B.jsxs("div",{className:"project-art",children:[B.jsx("img",{src:g.image,alt:g.imageAlt,className:"project-image"}),B.jsx("div",{className:"project-art-overlay"}),B.jsx("span",{className:"project-art-badge",children:g.type})]}),B.jsxs("div",{className:"project-body",children:[B.jsxs("div",{className:"project-top",children:[B.jsxs("span",{className:"project-number",children:[g.number," / 07"]}),g.featured&&B.jsx("span",{className:"featured-pill",children:"FEATURED"})]}),B.jsx("h3",{children:g.name}),B.jsx("p",{className:"project-description",children:g.description}),B.jsx("div",{className:"tag-list",children:g.stack.map(x=>B.jsx("span",{children:x},x))}),B.jsxs("a",{className:"project-link",href:g.href,target:"_blank",rel:"noreferrer",children:["View on GitHub ",B.jsx(fo,{size:16})]})]})]},g.number))})]}),B.jsxs("section",{className:"experience section-wrap section-space",id:"experience",children:[B.jsx(Ao,{eyebrow:"04 / EXPERIENCE",title:"Learning by building.",text:"Applied learning through a structured industry internship."}),B.jsxs(pt.div,{className:"experience-card",initial:"hidden",whileInView:"show",viewport:{once:!0,amount:.2},variants:lc,children:[B.jsx("div",{className:"experience-icon",children:B.jsx(kR,{size:22})}),B.jsxs("div",{className:"experience-main",children:[B.jsxs("div",{className:"experience-heading",children:[B.jsxs("div",{children:[B.jsx("h3",{children:"AI Intern"}),B.jsx("p",{children:"Infosys Springboard 6.0"})]}),B.jsxs("div",{className:"experience-badges",children:[B.jsx("span",{className:"role-pill",children:"INTERNSHIP"}),B.jsx("span",{className:"date-pill",children:"AUG 2025 — OCT 2025"})]})]}),B.jsx("p",{children:"Developed SwiftVisa, an AI-powered visa eligibility screening agent using RAG, semantic search, FAISS, Sentence Transformers, and FLAN-T5 to answer visa-policy questions from official PDF documents."}),B.jsxs("ul",{children:[B.jsx("li",{children:"Built a document-to-answer pipeline covering PDF extraction, chunking, embeddings, vector indexing, retrieval, and grounded response generation."}),B.jsx("li",{children:"Implemented a Streamlit interface for document upload, indexing, conversational querying, and source references."})]}),B.jsx("div",{className:"tag-list experience-tags",children:bD.map(g=>B.jsx("span",{children:g},g))}),B.jsxs("a",{className:"text-link",href:"https://github.com/anujkumar181609/AI-Visa-Eligibility-Screening-Agent",target:"_blank",rel:"noreferrer",children:["Explore SwiftVisa ",B.jsx(fo,{size:15})]})]})]})]}),B.jsxs("section",{className:"achievements section-wrap section-space",children:[B.jsx(Ao,{eyebrow:"05 / HIGHLIGHTS & CREDENTIALS",title:"Milestones that matter.",text:"Competitive engineering milestones, leadership roles, and verified technical certifications."}),B.jsx(pt.div,{className:"achievement-grid",initial:"hidden",whileInView:"show",viewport:{once:!0,amount:.15},variants:za,children:PD.map(({icon:g,title:v,description:x,badge:E,featured:T})=>B.jsxs(pt.div,{className:`achievement-card ${T?"achievement-featured":""}`,variants:wo,whileHover:{y:-3,transition:{duration:.2}},children:[B.jsx("div",{className:"achievement-icon",children:B.jsx(g,{size:20})}),B.jsxs("div",{className:"achievement-content",children:[B.jsxs("div",{className:"achievement-header",children:[B.jsx("h3",{children:v}),E&&B.jsx("span",{className:"milestone-badge",children:E})]}),B.jsx("p",{children:x})]})]},v))}),B.jsxs("div",{className:"cert-section",children:[B.jsxs("div",{className:"cert-header",children:[B.jsx("span",{className:"eyebrow",children:"CERTIFICATIONS"}),B.jsxs("span",{className:"cert-count",children:[ax.length," VERIFIED CREDENTIALS"]})]}),B.jsx(pt.div,{className:"cert-grid",initial:"hidden",whileInView:"show",viewport:{once:!0,amount:.15},variants:za,children:ax.map(g=>B.jsxs(pt.div,{className:`cert-card ${g.featured?"cert-featured":""}`,variants:wo,whileHover:{y:-3,transition:{duration:.2}},children:[B.jsxs("div",{className:"cert-top",children:[B.jsx("span",{className:"cert-issuer",children:g.issuer}),B.jsx(OR,{size:15,className:"cert-icon"})]}),B.jsx("h4",{children:g.title})]},g.title))})]})]}),B.jsxs("section",{className:"coding section-wrap section-space",id:"coding",children:[B.jsx(Ao,{eyebrow:"06 / CODING PROFILES",title:"Problem solving in practice.",text:"750+ DSA problems solved across LeetCode and GeeksforGeeks using Python and C++."}),B.jsx(pt.div,{className:"coding-grid",initial:"hidden",whileInView:"show",viewport:{once:!0,amount:.2},variants:za,children:LD.map(({icon:g,platform:v,handle:x,tag:E,description:T,href:S,cta:y,accent:w})=>B.jsxs(pt.a,{href:S,target:"_blank",rel:"noreferrer",className:`coding-card coding-${w}`,variants:wo,whileHover:{y:-4,transition:{duration:.22}},whileTap:{scale:.99},children:[B.jsxs("div",{className:"coding-card-top",children:[B.jsx("div",{className:"coding-icon",children:B.jsx(g,{size:21})}),B.jsx("span",{className:"coding-tag",children:E})]}),B.jsx("h3",{children:v}),B.jsx("p",{className:"coding-handle",children:x}),B.jsx("p",{className:"coding-desc",children:T}),B.jsxs("span",{className:"project-link coding-cta",children:[y," ",B.jsx(fo,{size:16})]})]},v))})]}),B.jsx("section",{className:"contact section-wrap section-space",id:"contact",children:B.jsxs(pt.div,{className:"contact-panel",initial:"hidden",whileInView:"show",viewport:{once:!0,amount:.2},variants:lc,children:[B.jsx("div",{className:"contact-glow"}),B.jsx("span",{className:"eyebrow",children:"07 / CONTACT"}),B.jsxs("h2",{children:["Have a problem",B.jsx("br",{}),"worth ",B.jsx("span",{children:"solving?"})]}),B.jsx("p",{children:"I'm always interested in learning, collaborating, and exploring meaningful opportunities in AI and machine learning."}),B.jsxs("div",{className:"contact-actions",children:[B.jsxs(pt.a,{className:"button button-primary",href:`mailto:${fn.email}`,whileHover:{y:-3},whileTap:{scale:.98},children:["Let's talk ",B.jsx(fo,{size:17})]}),B.jsx(pt.button,{type:"button",className:"button button-ghost",onClick:m,whileHover:{y:-3},whileTap:{scale:.98},children:t?B.jsxs(B.Fragment,{children:[B.jsx(BR,{size:16})," Email copied"]}):B.jsxs(B.Fragment,{children:[B.jsx(zR,{size:16})," Copy email"]})})]}),B.jsxs("div",{className:"contact-details",children:[B.jsxs("a",{href:`mailto:${fn.email}`,children:[B.jsx(Nd,{size:16}),fn.email]}),B.jsxs("span",{children:[B.jsx("span",{className:"location-dot"})," ",fn.location]})]})]})})]}),B.jsxs("footer",{className:"footer section-wrap",children:[B.jsxs("a",{className:"brand",href:"#home",children:[B.jsx("span",{className:"brand-mark",children:"AK"}),B.jsxs("span",{children:["ANUJ KUMAR",B.jsx("span",{className:"brand-dot",children:"."})]})]}),B.jsxs("span",{children:["Designed & built with curiosity. © ",new Date().getFullYear()," Anuj Kumar."]}),B.jsxs("div",{className:"footer-socials",children:[B.jsx("a",{href:fn.github,target:"_blank",rel:"noreferrer","aria-label":"GitHub",title:"GitHub",children:B.jsx(o_,{})}),B.jsx("a",{href:fn.linkedin,target:"_blank",rel:"noreferrer","aria-label":"LinkedIn",title:"LinkedIn",children:B.jsx(a_,{})}),B.jsx("a",{href:fn.leetcode,target:"_blank",rel:"noreferrer","aria-label":"LeetCode",title:"LeetCode",children:B.jsx(Za,{})}),B.jsx("a",{href:fn.gfg,target:"_blank",rel:"noreferrer","aria-label":"GeeksforGeeks",title:"GeeksforGeeks",children:B.jsx(gc,{})}),B.jsx("a",{href:`mailto:${fn.email}`,"aria-label":"Email",title:"Email",children:B.jsx(Nd,{})})]})]})]})})}bE.createRoot(document.getElementById("root")).render(B.jsx(EE.StrictMode,{children:B.jsx(ND,{})}));
