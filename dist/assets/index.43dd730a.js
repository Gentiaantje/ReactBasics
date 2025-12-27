function Qw(e,t){for(var n=0;n<t.length;n++){const r=t[n];if(typeof r!="string"&&!Array.isArray(r)){for(const o in r)if(o!=="default"&&!(o in e)){const a=Object.getOwnPropertyDescriptor(r,o);a&&Object.defineProperty(e,o,a.get?a:{enumerable:!0,get:()=>r[o]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerpolicy&&(a.referrerPolicy=o.referrerpolicy),o.crossorigin==="use-credentials"?a.credentials="include":o.crossorigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();var qi=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Jw(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var k={exports:{}},W={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fi=Symbol.for("react.element"),e3=Symbol.for("react.portal"),t3=Symbol.for("react.fragment"),n3=Symbol.for("react.strict_mode"),r3=Symbol.for("react.profiler"),o3=Symbol.for("react.provider"),a3=Symbol.for("react.context"),i3=Symbol.for("react.forward_ref"),s3=Symbol.for("react.suspense"),l3=Symbol.for("react.memo"),u3=Symbol.for("react.lazy"),gp=Symbol.iterator;function c3(e){return e===null||typeof e!="object"?null:(e=gp&&e[gp]||e["@@iterator"],typeof e=="function"?e:null)}var Oh={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Dh=Object.assign,$h={};function Ro(e,t,n){this.props=e,this.context=t,this.refs=$h,this.updater=n||Oh}Ro.prototype.isReactComponent={};Ro.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Ro.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Wh(){}Wh.prototype=Ro.prototype;function Jd(e,t,n){this.props=e,this.context=t,this.refs=$h,this.updater=n||Oh}var ef=Jd.prototype=new Wh;ef.constructor=Jd;Dh(ef,Ro.prototype);ef.isPureReactComponent=!0;var hp=Array.isArray,Hh=Object.prototype.hasOwnProperty,tf={current:null},Uh={key:!0,ref:!0,__self:!0,__source:!0};function Gh(e,t,n){var r,o={},a=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(a=""+t.key),t)Hh.call(t,r)&&!Uh.hasOwnProperty(r)&&(o[r]=t[r]);var s=arguments.length-2;if(s===1)o.children=n;else if(1<s){for(var l=Array(s),u=0;u<s;u++)l[u]=arguments[u+2];o.children=l}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)o[r]===void 0&&(o[r]=s[r]);return{$$typeof:fi,type:e,key:a,ref:i,props:o,_owner:tf.current}}function d3(e,t){return{$$typeof:fi,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function nf(e){return typeof e=="object"&&e!==null&&e.$$typeof===fi}function f3(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var yp=/\/+/g;function _u(e,t){return typeof e=="object"&&e!==null&&e.key!=null?f3(""+e.key):t.toString(36)}function us(e,t,n,r,o){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(a){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case fi:case e3:i=!0}}if(i)return i=e,o=o(i),e=r===""?"."+_u(i,0):r,hp(o)?(n="",e!=null&&(n=e.replace(yp,"$&/")+"/"),us(o,t,n,"",function(u){return u})):o!=null&&(nf(o)&&(o=d3(o,n+(!o.key||i&&i.key===o.key?"":(""+o.key).replace(yp,"$&/")+"/")+e)),t.push(o)),1;if(i=0,r=r===""?".":r+":",hp(e))for(var s=0;s<e.length;s++){a=e[s];var l=r+_u(a,s);i+=us(a,t,n,l,o)}else if(l=c3(e),typeof l=="function")for(e=l.call(e),s=0;!(a=e.next()).done;)a=a.value,l=r+_u(a,s++),i+=us(a,t,n,l,o);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function Ii(e,t,n){if(e==null)return e;var r=[],o=0;return us(e,r,"","",function(a){return t.call(n,a,o++)}),r}function m3(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Qe={current:null},cs={transition:null},p3={ReactCurrentDispatcher:Qe,ReactCurrentBatchConfig:cs,ReactCurrentOwner:tf};W.Children={map:Ii,forEach:function(e,t,n){Ii(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Ii(e,function(){t++}),t},toArray:function(e){return Ii(e,function(t){return t})||[]},only:function(e){if(!nf(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};W.Component=Ro;W.Fragment=t3;W.Profiler=r3;W.PureComponent=Jd;W.StrictMode=n3;W.Suspense=s3;W.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=p3;W.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Dh({},e.props),o=e.key,a=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,i=tf.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(l in t)Hh.call(t,l)&&!Uh.hasOwnProperty(l)&&(r[l]=t[l]===void 0&&s!==void 0?s[l]:t[l])}var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){s=Array(l);for(var u=0;u<l;u++)s[u]=arguments[u+2];r.children=s}return{$$typeof:fi,type:e.type,key:o,ref:a,props:r,_owner:i}};W.createContext=function(e){return e={$$typeof:a3,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:o3,_context:e},e.Consumer=e};W.createElement=Gh;W.createFactory=function(e){var t=Gh.bind(null,e);return t.type=e,t};W.createRef=function(){return{current:null}};W.forwardRef=function(e){return{$$typeof:i3,render:e}};W.isValidElement=nf;W.lazy=function(e){return{$$typeof:u3,_payload:{_status:-1,_result:e},_init:m3}};W.memo=function(e,t){return{$$typeof:l3,type:e,compare:t===void 0?null:t}};W.startTransition=function(e){var t=cs.transition;cs.transition={};try{e()}finally{cs.transition=t}};W.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")};W.useCallback=function(e,t){return Qe.current.useCallback(e,t)};W.useContext=function(e){return Qe.current.useContext(e)};W.useDebugValue=function(){};W.useDeferredValue=function(e){return Qe.current.useDeferredValue(e)};W.useEffect=function(e,t){return Qe.current.useEffect(e,t)};W.useId=function(){return Qe.current.useId()};W.useImperativeHandle=function(e,t,n){return Qe.current.useImperativeHandle(e,t,n)};W.useInsertionEffect=function(e,t){return Qe.current.useInsertionEffect(e,t)};W.useLayoutEffect=function(e,t){return Qe.current.useLayoutEffect(e,t)};W.useMemo=function(e,t){return Qe.current.useMemo(e,t)};W.useReducer=function(e,t,n){return Qe.current.useReducer(e,t,n)};W.useRef=function(e){return Qe.current.useRef(e)};W.useState=function(e){return Qe.current.useState(e)};W.useSyncExternalStore=function(e,t,n){return Qe.current.useSyncExternalStore(e,t,n)};W.useTransition=function(){return Qe.current.useTransition()};W.version="18.2.0";(function(e){e.exports=W})(k);const I=Jw(k.exports),bp=Qw({__proto__:null,default:I},[k.exports]);var za=Boolean(globalThis==null?void 0:globalThis.document)?k.exports.useLayoutEffect:k.exports.useEffect,vl={exports:{}},wl={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g3=k.exports,h3=Symbol.for("react.element"),y3=Symbol.for("react.fragment"),b3=Object.prototype.hasOwnProperty,v3=g3.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,w3={key:!0,ref:!0,__self:!0,__source:!0};function Kh(e,t,n){var r,o={},a=null,i=null;n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)b3.call(t,r)&&!w3.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:h3,type:e,key:a,ref:i,props:o,_owner:v3.current}}wl.Fragment=y3;wl.jsx=Kh;wl.jsxs=Kh;(function(e){e.exports=wl})(vl);const Ma=vl.exports.Fragment,F=vl.exports.jsx,ve=vl.exports.jsxs;var rf=k.exports.createContext({});rf.displayName="ColorModeContext";function of(){const e=k.exports.useContext(rf);if(e===void 0)throw new Error("useColorMode must be used within a ColorModeProvider");return e}var Ri={light:"chakra-ui-light",dark:"chakra-ui-dark"};function S3(e={}){const{preventTransition:t=!0}=e,n={setDataset:r=>{const o=t?n.preventTransition():void 0;document.documentElement.dataset.theme=r,document.documentElement.style.colorScheme=r,o==null||o()},setClassName(r){document.body.classList.add(r?Ri.dark:Ri.light),document.body.classList.remove(r?Ri.light:Ri.dark)},query(){return window.matchMedia("(prefers-color-scheme: dark)")},getSystemTheme(r){var a;return((a=n.query().matches)!=null?a:r==="dark")?"dark":"light"},addListener(r){const o=n.query(),a=i=>{r(i.matches?"dark":"light")};return typeof o.addListener=="function"?o.addListener(a):o.addEventListener("change",a),()=>{typeof o.removeListener=="function"?o.removeListener(a):o.removeEventListener("change",a)}},preventTransition(){const r=document.createElement("style");return r.appendChild(document.createTextNode("*{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}")),document.head.appendChild(r),()=>{window.getComputedStyle(document.body),requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.head.removeChild(r)})})}}};return n}var x3="chakra-ui-color-mode";function C3(e){return{ssr:!1,type:"localStorage",get(t){if(!(globalThis!=null&&globalThis.document))return t;let n;try{n=localStorage.getItem(e)||t}catch{}return n||t},set(t){try{localStorage.setItem(e,t)}catch{}}}}var k3=C3(x3),vp=()=>{};function wp(e,t){return e.type==="cookie"&&e.ssr?e.get(t):t}function Yh(e){const{value:t,children:n,options:{useSystemColorMode:r,initialColorMode:o,disableTransitionOnChange:a}={},colorModeManager:i=k3}=e,s=o==="dark"?"dark":"light",[l,u]=k.exports.useState(()=>wp(i,s)),[c,d]=k.exports.useState(()=>wp(i)),{getSystemTheme:f,setClassName:m,setDataset:b,addListener:v}=k.exports.useMemo(()=>S3({preventTransition:a}),[a]),C=o==="system"&&!l?c:l,h=k.exports.useCallback(x=>{const T=x==="system"?f():x;u(T),m(T==="dark"),b(T),i.set(T)},[i,f,m,b]);za(()=>{o==="system"&&d(f())},[]),k.exports.useEffect(()=>{const x=i.get();if(x){h(x);return}if(o==="system"){h("system");return}h(s)},[i,s,o,h]);const p=k.exports.useCallback(()=>{h(C==="dark"?"light":"dark")},[C,h]);k.exports.useEffect(()=>{if(!!r)return v(h)},[r,v,h]);const g=k.exports.useMemo(()=>({colorMode:t!=null?t:C,toggleColorMode:t?vp:p,setColorMode:t?vp:h,forced:t!==void 0}),[C,p,h,t]);return F(rf.Provider,{value:g,children:n})}Yh.displayName="ColorModeProvider";var Tc={exports:{}};(function(e,t){var n=200,r="__lodash_hash_undefined__",o=800,a=16,i=9007199254740991,s="[object Arguments]",l="[object Array]",u="[object AsyncFunction]",c="[object Boolean]",d="[object Date]",f="[object Error]",m="[object Function]",b="[object GeneratorFunction]",v="[object Map]",C="[object Number]",h="[object Null]",p="[object Object]",g="[object Proxy]",x="[object RegExp]",T="[object Set]",A="[object String]",E="[object Undefined]",q="[object WeakMap]",B="[object ArrayBuffer]",j="[object DataView]",_e="[object Float32Array]",Ve="[object Float64Array]",wt="[object Int8Array]",Wt="[object Int16Array]",Ht="[object Int32Array]",Se="[object Uint8Array]",qt="[object Uint8ClampedArray]",R="[object Uint16Array]",D="[object Uint32Array]",$=/[\\^$.*+?()[\]{}|]/g,pe=/^\[object .+?Constructor\]$/,Te=/^(?:0|[1-9]\d*)$/,Q={};Q[_e]=Q[Ve]=Q[wt]=Q[Wt]=Q[Ht]=Q[Se]=Q[qt]=Q[R]=Q[D]=!0,Q[s]=Q[l]=Q[B]=Q[c]=Q[j]=Q[d]=Q[f]=Q[m]=Q[v]=Q[C]=Q[p]=Q[x]=Q[T]=Q[A]=Q[q]=!1;var Ut=typeof qi=="object"&&qi&&qi.Object===Object&&qi,Oo=typeof self=="object"&&self&&self.Object===Object&&self,lt=Ut||Oo||Function("return this")(),ir=t&&!t.nodeType&&t,Do=ir&&!0&&e&&!e.nodeType&&e,Gm=Do&&Do.exports===ir,mu=Gm&&Ut.process,Km=function(){try{var y=Do&&Do.require&&Do.require("util").types;return y||mu&&mu.binding&&mu.binding("util")}catch{}}(),Ym=Km&&Km.isTypedArray;function N2(y,w,_){switch(_.length){case 0:return y.call(w);case 1:return y.call(w,_[0]);case 2:return y.call(w,_[0],_[1]);case 3:return y.call(w,_[0],_[1],_[2])}return y.apply(w,_)}function B2(y,w){for(var _=-1,M=Array(y);++_<y;)M[_]=w(_);return M}function O2(y){return function(w){return y(w)}}function D2(y,w){return y==null?void 0:y[w]}function $2(y,w){return function(_){return y(w(_))}}var W2=Array.prototype,H2=Function.prototype,Ci=Object.prototype,pu=lt["__core-js_shared__"],ki=H2.toString,dn=Ci.hasOwnProperty,Zm=function(){var y=/[^.]+$/.exec(pu&&pu.keys&&pu.keys.IE_PROTO||"");return y?"Symbol(src)_1."+y:""}(),Xm=Ci.toString,U2=ki.call(Object),G2=RegExp("^"+ki.call(dn).replace($,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$"),_i=Gm?lt.Buffer:void 0,Qm=lt.Symbol,Jm=lt.Uint8Array,ep=_i?_i.allocUnsafe:void 0,tp=$2(Object.getPrototypeOf,Object),np=Object.create,K2=Ci.propertyIsEnumerable,Y2=W2.splice,sr=Qm?Qm.toStringTag:void 0,Ti=function(){try{var y=yu(Object,"defineProperty");return y({},"",{}),y}catch{}}(),Z2=_i?_i.isBuffer:void 0,rp=Math.max,X2=Date.now,op=yu(lt,"Map"),$o=yu(Object,"create"),Q2=function(){function y(){}return function(w){if(!ur(w))return{};if(np)return np(w);y.prototype=w;var _=new y;return y.prototype=void 0,_}}();function lr(y){var w=-1,_=y==null?0:y.length;for(this.clear();++w<_;){var M=y[w];this.set(M[0],M[1])}}function J2(){this.__data__=$o?$o(null):{},this.size=0}function ew(y){var w=this.has(y)&&delete this.__data__[y];return this.size-=w?1:0,w}function tw(y){var w=this.__data__;if($o){var _=w[y];return _===r?void 0:_}return dn.call(w,y)?w[y]:void 0}function nw(y){var w=this.__data__;return $o?w[y]!==void 0:dn.call(w,y)}function rw(y,w){var _=this.__data__;return this.size+=this.has(y)?0:1,_[y]=$o&&w===void 0?r:w,this}lr.prototype.clear=J2,lr.prototype.delete=ew,lr.prototype.get=tw,lr.prototype.has=nw,lr.prototype.set=rw;function fn(y){var w=-1,_=y==null?0:y.length;for(this.clear();++w<_;){var M=y[w];this.set(M[0],M[1])}}function ow(){this.__data__=[],this.size=0}function aw(y){var w=this.__data__,_=Fi(w,y);if(_<0)return!1;var M=w.length-1;return _==M?w.pop():Y2.call(w,_,1),--this.size,!0}function iw(y){var w=this.__data__,_=Fi(w,y);return _<0?void 0:w[_][1]}function sw(y){return Fi(this.__data__,y)>-1}function lw(y,w){var _=this.__data__,M=Fi(_,y);return M<0?(++this.size,_.push([y,w])):_[M][1]=w,this}fn.prototype.clear=ow,fn.prototype.delete=aw,fn.prototype.get=iw,fn.prototype.has=sw,fn.prototype.set=lw;function Nr(y){var w=-1,_=y==null?0:y.length;for(this.clear();++w<_;){var M=y[w];this.set(M[0],M[1])}}function uw(){this.size=0,this.__data__={hash:new lr,map:new(op||fn),string:new lr}}function cw(y){var w=Ai(this,y).delete(y);return this.size-=w?1:0,w}function dw(y){return Ai(this,y).get(y)}function fw(y){return Ai(this,y).has(y)}function mw(y,w){var _=Ai(this,y),M=_.size;return _.set(y,w),this.size+=_.size==M?0:1,this}Nr.prototype.clear=uw,Nr.prototype.delete=cw,Nr.prototype.get=dw,Nr.prototype.has=fw,Nr.prototype.set=mw;function Br(y){var w=this.__data__=new fn(y);this.size=w.size}function pw(){this.__data__=new fn,this.size=0}function gw(y){var w=this.__data__,_=w.delete(y);return this.size=w.size,_}function hw(y){return this.__data__.get(y)}function yw(y){return this.__data__.has(y)}function bw(y,w){var _=this.__data__;if(_ instanceof fn){var M=_.__data__;if(!op||M.length<n-1)return M.push([y,w]),this.size=++_.size,this;_=this.__data__=new Nr(M)}return _.set(y,w),this.size=_.size,this}Br.prototype.clear=pw,Br.prototype.delete=gw,Br.prototype.get=hw,Br.prototype.has=yw,Br.prototype.set=bw;function vw(y,w){var _=wu(y),M=!_&&vu(y),U=!_&&!M&&up(y),oe=!_&&!M&&!U&&dp(y),de=_||M||U||oe,H=de?B2(y.length,String):[],fe=H.length;for(var St in y)(w||dn.call(y,St))&&!(de&&(St=="length"||U&&(St=="offset"||St=="parent")||oe&&(St=="buffer"||St=="byteLength"||St=="byteOffset")||sp(St,fe)))&&H.push(St);return H}function gu(y,w,_){(_!==void 0&&!Pi(y[w],_)||_===void 0&&!(w in y))&&hu(y,w,_)}function ww(y,w,_){var M=y[w];(!(dn.call(y,w)&&Pi(M,_))||_===void 0&&!(w in y))&&hu(y,w,_)}function Fi(y,w){for(var _=y.length;_--;)if(Pi(y[_][0],w))return _;return-1}function hu(y,w,_){w=="__proto__"&&Ti?Ti(y,w,{configurable:!0,enumerable:!0,value:_,writable:!0}):y[w]=_}var Sw=zw();function Ei(y){return y==null?y===void 0?E:h:sr&&sr in Object(y)?Mw(y):Ow(y)}function ap(y){return Wo(y)&&Ei(y)==s}function xw(y){if(!ur(y)||Nw(y))return!1;var w=xu(y)?G2:pe;return w.test(Hw(y))}function Cw(y){return Wo(y)&&cp(y.length)&&!!Q[Ei(y)]}function kw(y){if(!ur(y))return Bw(y);var w=lp(y),_=[];for(var M in y)M=="constructor"&&(w||!dn.call(y,M))||_.push(M);return _}function ip(y,w,_,M,U){y!==w&&Sw(w,function(oe,de){if(U||(U=new Br),ur(oe))_w(y,w,de,_,ip,M,U);else{var H=M?M(bu(y,de),oe,de+"",y,w,U):void 0;H===void 0&&(H=oe),gu(y,de,H)}},fp)}function _w(y,w,_,M,U,oe,de){var H=bu(y,_),fe=bu(w,_),St=de.get(fe);if(St){gu(y,_,St);return}var ut=oe?oe(H,fe,_+"",y,w,de):void 0,Ho=ut===void 0;if(Ho){var Cu=wu(fe),ku=!Cu&&up(fe),pp=!Cu&&!ku&&dp(fe);ut=fe,Cu||ku||pp?wu(H)?ut=H:Uw(H)?ut=qw(H):ku?(Ho=!1,ut=Ew(fe,!0)):pp?(Ho=!1,ut=Pw(fe,!0)):ut=[]:Gw(fe)||vu(fe)?(ut=H,vu(H)?ut=Kw(H):(!ur(H)||xu(H))&&(ut=Vw(fe))):Ho=!1}Ho&&(de.set(fe,ut),U(ut,fe,M,oe,de),de.delete(fe)),gu(y,_,ut)}function Tw(y,w){return $w(Dw(y,w,mp),y+"")}var Fw=Ti?function(y,w){return Ti(y,"toString",{configurable:!0,enumerable:!1,value:Zw(w),writable:!0})}:mp;function Ew(y,w){if(w)return y.slice();var _=y.length,M=ep?ep(_):new y.constructor(_);return y.copy(M),M}function Aw(y){var w=new y.constructor(y.byteLength);return new Jm(w).set(new Jm(y)),w}function Pw(y,w){var _=w?Aw(y.buffer):y.buffer;return new y.constructor(_,y.byteOffset,y.length)}function qw(y,w){var _=-1,M=y.length;for(w||(w=Array(M));++_<M;)w[_]=y[_];return w}function Iw(y,w,_,M){var U=!_;_||(_={});for(var oe=-1,de=w.length;++oe<de;){var H=w[oe],fe=M?M(_[H],y[H],H,_,y):void 0;fe===void 0&&(fe=y[H]),U?hu(_,H,fe):ww(_,H,fe)}return _}function Rw(y){return Tw(function(w,_){var M=-1,U=_.length,oe=U>1?_[U-1]:void 0,de=U>2?_[2]:void 0;for(oe=y.length>3&&typeof oe=="function"?(U--,oe):void 0,de&&Lw(_[0],_[1],de)&&(oe=U<3?void 0:oe,U=1),w=Object(w);++M<U;){var H=_[M];H&&y(w,H,M,oe)}return w})}function zw(y){return function(w,_,M){for(var U=-1,oe=Object(w),de=M(w),H=de.length;H--;){var fe=de[y?H:++U];if(_(oe[fe],fe,oe)===!1)break}return w}}function Ai(y,w){var _=y.__data__;return jw(w)?_[typeof w=="string"?"string":"hash"]:_.map}function yu(y,w){var _=D2(y,w);return xw(_)?_:void 0}function Mw(y){var w=dn.call(y,sr),_=y[sr];try{y[sr]=void 0;var M=!0}catch{}var U=Xm.call(y);return M&&(w?y[sr]=_:delete y[sr]),U}function Vw(y){return typeof y.constructor=="function"&&!lp(y)?Q2(tp(y)):{}}function sp(y,w){var _=typeof y;return w=w==null?i:w,!!w&&(_=="number"||_!="symbol"&&Te.test(y))&&y>-1&&y%1==0&&y<w}function Lw(y,w,_){if(!ur(_))return!1;var M=typeof w;return(M=="number"?Su(_)&&sp(w,_.length):M=="string"&&w in _)?Pi(_[w],y):!1}function jw(y){var w=typeof y;return w=="string"||w=="number"||w=="symbol"||w=="boolean"?y!=="__proto__":y===null}function Nw(y){return!!Zm&&Zm in y}function lp(y){var w=y&&y.constructor,_=typeof w=="function"&&w.prototype||Ci;return y===_}function Bw(y){var w=[];if(y!=null)for(var _ in Object(y))w.push(_);return w}function Ow(y){return Xm.call(y)}function Dw(y,w,_){return w=rp(w===void 0?y.length-1:w,0),function(){for(var M=arguments,U=-1,oe=rp(M.length-w,0),de=Array(oe);++U<oe;)de[U]=M[w+U];U=-1;for(var H=Array(w+1);++U<w;)H[U]=M[U];return H[w]=_(de),N2(y,this,H)}}function bu(y,w){if(!(w==="constructor"&&typeof y[w]=="function")&&w!="__proto__")return y[w]}var $w=Ww(Fw);function Ww(y){var w=0,_=0;return function(){var M=X2(),U=a-(M-_);if(_=M,U>0){if(++w>=o)return arguments[0]}else w=0;return y.apply(void 0,arguments)}}function Hw(y){if(y!=null){try{return ki.call(y)}catch{}try{return y+""}catch{}}return""}function Pi(y,w){return y===w||y!==y&&w!==w}var vu=ap(function(){return arguments}())?ap:function(y){return Wo(y)&&dn.call(y,"callee")&&!K2.call(y,"callee")},wu=Array.isArray;function Su(y){return y!=null&&cp(y.length)&&!xu(y)}function Uw(y){return Wo(y)&&Su(y)}var up=Z2||Xw;function xu(y){if(!ur(y))return!1;var w=Ei(y);return w==m||w==b||w==u||w==g}function cp(y){return typeof y=="number"&&y>-1&&y%1==0&&y<=i}function ur(y){var w=typeof y;return y!=null&&(w=="object"||w=="function")}function Wo(y){return y!=null&&typeof y=="object"}function Gw(y){if(!Wo(y)||Ei(y)!=p)return!1;var w=tp(y);if(w===null)return!0;var _=dn.call(w,"constructor")&&w.constructor;return typeof _=="function"&&_ instanceof _&&ki.call(_)==U2}var dp=Ym?O2(Ym):Cw;function Kw(y){return Iw(y,fp(y))}function fp(y){return Su(y)?vw(y,!0):kw(y)}var Yw=Rw(function(y,w,_,M){ip(y,w,_,M)});function Zw(y){return function(){return y}}function mp(y){return y}function Xw(){return!1}e.exports=Yw})(Tc,Tc.exports);const tn=Tc.exports;function Bt(e){const t=typeof e;return e!=null&&(t==="object"||t==="function")&&!Array.isArray(e)}function yr(e,...t){return _3(e)?e(...t):e}var _3=e=>typeof e=="function",T3=e=>/!(important)?$/.test(e),Sp=e=>typeof e=="string"?e.replace(/!(important)?$/,"").trim():e,Fc=(e,t)=>n=>{const r=String(t),o=T3(r),a=Sp(r),i=e?`${e}.${a}`:a;let s=Bt(n.__cssMap)&&i in n.__cssMap?n.__cssMap[i].varRef:t;return s=Sp(s),o?`${s} !important`:s};function Va(e){const{scale:t,transform:n,compose:r}=e;return(a,i)=>{var u;const s=Fc(t,a)(i);let l=(u=n==null?void 0:n(s,i))!=null?u:s;return r&&(l=r(l,i)),l}}var zi=(...e)=>t=>e.reduce((n,r)=>r(n),t);function It(e,t){return n=>{const r={property:n,scale:e};return r.transform=Va({scale:e,transform:t}),r}}var F3=({rtl:e,ltr:t})=>n=>n.direction==="rtl"?e:t;function E3(e){const{property:t,scale:n,transform:r}=e;return{scale:n,property:F3(t),transform:n?Va({scale:n,compose:r}):r}}var Zh=["rotate(var(--chakra-rotate, 0))","scaleX(var(--chakra-scale-x, 1))","scaleY(var(--chakra-scale-y, 1))","skewX(var(--chakra-skew-x, 0))","skewY(var(--chakra-skew-y, 0))"];function A3(){return["translateX(var(--chakra-translate-x, 0))","translateY(var(--chakra-translate-y, 0))",...Zh].join(" ")}function P3(){return["translate3d(var(--chakra-translate-x, 0), var(--chakra-translate-y, 0), 0)",...Zh].join(" ")}var q3={"--chakra-blur":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-brightness":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-contrast":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-grayscale":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-hue-rotate":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-invert":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-saturate":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-sepia":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-drop-shadow":"var(--chakra-empty,/*!*/ /*!*/)",filter:["var(--chakra-blur)","var(--chakra-brightness)","var(--chakra-contrast)","var(--chakra-grayscale)","var(--chakra-hue-rotate)","var(--chakra-invert)","var(--chakra-saturate)","var(--chakra-sepia)","var(--chakra-drop-shadow)"].join(" ")},I3={backdropFilter:["var(--chakra-backdrop-blur)","var(--chakra-backdrop-brightness)","var(--chakra-backdrop-contrast)","var(--chakra-backdrop-grayscale)","var(--chakra-backdrop-hue-rotate)","var(--chakra-backdrop-invert)","var(--chakra-backdrop-opacity)","var(--chakra-backdrop-saturate)","var(--chakra-backdrop-sepia)"].join(" "),"--chakra-backdrop-blur":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-backdrop-brightness":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-backdrop-contrast":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-backdrop-grayscale":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-backdrop-hue-rotate":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-backdrop-invert":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-backdrop-opacity":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-backdrop-saturate":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-backdrop-sepia":"var(--chakra-empty,/*!*/ /*!*/)"};function R3(e){return{"--chakra-ring-offset-shadow":"var(--chakra-ring-inset) 0 0 0 var(--chakra-ring-offset-width) var(--chakra-ring-offset-color)","--chakra-ring-shadow":"var(--chakra-ring-inset) 0 0 0 calc(var(--chakra-ring-width) + var(--chakra-ring-offset-width)) var(--chakra-ring-color)","--chakra-ring-width":e,boxShadow:["var(--chakra-ring-offset-shadow)","var(--chakra-ring-shadow)","var(--chakra-shadow, 0 0 #0000)"].join(", ")}}var z3={"row-reverse":{space:"--chakra-space-x-reverse",divide:"--chakra-divide-x-reverse"},"column-reverse":{space:"--chakra-space-y-reverse",divide:"--chakra-divide-y-reverse"}},Xh="& > :not(style) ~ :not(style)",M3={[Xh]:{marginInlineStart:"calc(var(--chakra-space-x) * calc(1 - var(--chakra-space-x-reverse)))",marginInlineEnd:"calc(var(--chakra-space-x) * var(--chakra-space-x-reverse))"}},V3={[Xh]:{marginTop:"calc(var(--chakra-space-y) * calc(1 - var(--chakra-space-y-reverse)))",marginBottom:"calc(var(--chakra-space-y) * var(--chakra-space-y-reverse))"}},Ec={"to-t":"to top","to-tr":"to top right","to-r":"to right","to-br":"to bottom right","to-b":"to bottom","to-bl":"to bottom left","to-l":"to left","to-tl":"to top left"},L3=new Set(Object.values(Ec)),Qh=new Set(["none","-moz-initial","inherit","initial","revert","unset"]),j3=e=>e.trim();function N3(e,t){var d;var n;if(e==null||Qh.has(e))return e;const r=/(?<type>^[a-z-A-Z]+)\((?<values>(.*))\)/g,{type:o,values:a}=(d=(n=r.exec(e))==null?void 0:n.groups)!=null?d:{};if(!o||!a)return e;const i=o.includes("-gradient")?o:`${o}-gradient`,[s,...l]=a.split(",").map(j3).filter(Boolean);if((l==null?void 0:l.length)===0)return e;const u=s in Ec?Ec[s]:s;l.unshift(u);const c=l.map(f=>{if(L3.has(f))return f;const m=f.indexOf(" "),[b,v]=m!==-1?[f.substr(0,m),f.substr(m+1)]:[f],C=Jh(v)?v:v&&v.split(" "),h=`colors.${b}`,p=h in t.__cssMap?t.__cssMap[h].varRef:b;return C?[p,...Array.isArray(C)?C:[C]].join(" "):p});return`${i}(${c.join(", ")})`}var Jh=e=>typeof e=="string"&&e.includes("(")&&e.includes(")"),B3=(e,t)=>N3(e,t!=null?t:{});function O3(e){return/^var\(--.+\)$/.test(e)}var D3=e=>{const t=parseFloat(e.toString()),n=e.toString().replace(String(t),"");return{unitless:!n,value:t,unit:n}},Gt=e=>t=>`${e}(${t})`,G={filter(e){return e!=="auto"?e:q3},backdropFilter(e){return e!=="auto"?e:I3},ring(e){return R3(G.px(e))},bgClip(e){return e==="text"?{color:"transparent",backgroundClip:"text"}:{backgroundClip:e}},transform(e){return e==="auto"?A3():e==="auto-gpu"?P3():e},vh(e){return e==="$100vh"?"var(--chakra-vh)":e},px(e){if(e==null)return e;const{unitless:t}=D3(e);return t||typeof e=="number"?`${e}px`:e},fraction(e){return typeof e!="number"||e>1?e:`${e*100}%`},float(e,t){const n={left:"right",right:"left"};return t.direction==="rtl"?n[e]:e},degree(e){if(O3(e)||e==null)return e;const t=typeof e=="string"&&!e.endsWith("deg");return typeof e=="number"||t?`${e}deg`:e},gradient:B3,blur:Gt("blur"),opacity:Gt("opacity"),brightness:Gt("brightness"),contrast:Gt("contrast"),dropShadow:Gt("drop-shadow"),grayscale:Gt("grayscale"),hueRotate:Gt("hue-rotate"),invert:Gt("invert"),saturate:Gt("saturate"),sepia:Gt("sepia"),bgImage(e){return e==null||Jh(e)||Qh.has(e)?e:`url(${e})`},outline(e){const t=String(e)==="0"||String(e)==="none";return e!==null&&t?{outline:"2px solid transparent",outlineOffset:"2px"}:{outline:e}},flexDirection(e){var o;const{space:t,divide:n}=(o=z3[e])!=null?o:{},r={flexDirection:e};return t&&(r[t]=1),n&&(r[n]=1),r}},S={borderWidths:It("borderWidths"),borderStyles:It("borderStyles"),colors:It("colors"),borders:It("borders"),radii:It("radii",G.px),space:It("space",zi(G.vh,G.px)),spaceT:It("space",zi(G.vh,G.px)),degreeT(e){return{property:e,transform:G.degree}},prop(e,t,n){return{property:e,scale:t,...t&&{transform:Va({scale:t,transform:n})}}},propT(e,t){return{property:e,transform:t}},sizes:It("sizes",zi(G.vh,G.px)),sizesT:It("sizes",zi(G.vh,G.fraction)),shadows:It("shadows"),logical:E3,blur:It("blur",G.blur)},ds={background:S.colors("background"),backgroundColor:S.colors("backgroundColor"),backgroundImage:S.propT("backgroundImage",G.bgImage),backgroundSize:!0,backgroundPosition:!0,backgroundRepeat:!0,backgroundAttachment:!0,backgroundClip:{transform:G.bgClip},bgSize:S.prop("backgroundSize"),bgPosition:S.prop("backgroundPosition"),bg:S.colors("background"),bgColor:S.colors("backgroundColor"),bgPos:S.prop("backgroundPosition"),bgRepeat:S.prop("backgroundRepeat"),bgAttachment:S.prop("backgroundAttachment"),bgGradient:S.propT("backgroundImage",G.gradient),bgClip:{transform:G.bgClip}};Object.assign(ds,{bgImage:ds.backgroundImage,bgImg:ds.backgroundImage});var Y={border:S.borders("border"),borderWidth:S.borderWidths("borderWidth"),borderStyle:S.borderStyles("borderStyle"),borderColor:S.colors("borderColor"),borderRadius:S.radii("borderRadius"),borderTop:S.borders("borderTop"),borderBlockStart:S.borders("borderBlockStart"),borderTopLeftRadius:S.radii("borderTopLeftRadius"),borderStartStartRadius:S.logical({scale:"radii",property:{ltr:"borderTopLeftRadius",rtl:"borderTopRightRadius"}}),borderEndStartRadius:S.logical({scale:"radii",property:{ltr:"borderBottomLeftRadius",rtl:"borderBottomRightRadius"}}),borderTopRightRadius:S.radii("borderTopRightRadius"),borderStartEndRadius:S.logical({scale:"radii",property:{ltr:"borderTopRightRadius",rtl:"borderTopLeftRadius"}}),borderEndEndRadius:S.logical({scale:"radii",property:{ltr:"borderBottomRightRadius",rtl:"borderBottomLeftRadius"}}),borderRight:S.borders("borderRight"),borderInlineEnd:S.borders("borderInlineEnd"),borderBottom:S.borders("borderBottom"),borderBlockEnd:S.borders("borderBlockEnd"),borderBottomLeftRadius:S.radii("borderBottomLeftRadius"),borderBottomRightRadius:S.radii("borderBottomRightRadius"),borderLeft:S.borders("borderLeft"),borderInlineStart:{property:"borderInlineStart",scale:"borders"},borderInlineStartRadius:S.logical({scale:"radii",property:{ltr:["borderTopLeftRadius","borderBottomLeftRadius"],rtl:["borderTopRightRadius","borderBottomRightRadius"]}}),borderInlineEndRadius:S.logical({scale:"radii",property:{ltr:["borderTopRightRadius","borderBottomRightRadius"],rtl:["borderTopLeftRadius","borderBottomLeftRadius"]}}),borderX:S.borders(["borderLeft","borderRight"]),borderInline:S.borders("borderInline"),borderY:S.borders(["borderTop","borderBottom"]),borderBlock:S.borders("borderBlock"),borderTopWidth:S.borderWidths("borderTopWidth"),borderBlockStartWidth:S.borderWidths("borderBlockStartWidth"),borderTopColor:S.colors("borderTopColor"),borderBlockStartColor:S.colors("borderBlockStartColor"),borderTopStyle:S.borderStyles("borderTopStyle"),borderBlockStartStyle:S.borderStyles("borderBlockStartStyle"),borderBottomWidth:S.borderWidths("borderBottomWidth"),borderBlockEndWidth:S.borderWidths("borderBlockEndWidth"),borderBottomColor:S.colors("borderBottomColor"),borderBlockEndColor:S.colors("borderBlockEndColor"),borderBottomStyle:S.borderStyles("borderBottomStyle"),borderBlockEndStyle:S.borderStyles("borderBlockEndStyle"),borderLeftWidth:S.borderWidths("borderLeftWidth"),borderInlineStartWidth:S.borderWidths("borderInlineStartWidth"),borderLeftColor:S.colors("borderLeftColor"),borderInlineStartColor:S.colors("borderInlineStartColor"),borderLeftStyle:S.borderStyles("borderLeftStyle"),borderInlineStartStyle:S.borderStyles("borderInlineStartStyle"),borderRightWidth:S.borderWidths("borderRightWidth"),borderInlineEndWidth:S.borderWidths("borderInlineEndWidth"),borderRightColor:S.colors("borderRightColor"),borderInlineEndColor:S.colors("borderInlineEndColor"),borderRightStyle:S.borderStyles("borderRightStyle"),borderInlineEndStyle:S.borderStyles("borderInlineEndStyle"),borderTopRadius:S.radii(["borderTopLeftRadius","borderTopRightRadius"]),borderBottomRadius:S.radii(["borderBottomLeftRadius","borderBottomRightRadius"]),borderLeftRadius:S.radii(["borderTopLeftRadius","borderBottomLeftRadius"]),borderRightRadius:S.radii(["borderTopRightRadius","borderBottomRightRadius"])};Object.assign(Y,{rounded:Y.borderRadius,roundedTop:Y.borderTopRadius,roundedTopLeft:Y.borderTopLeftRadius,roundedTopRight:Y.borderTopRightRadius,roundedTopStart:Y.borderStartStartRadius,roundedTopEnd:Y.borderStartEndRadius,roundedBottom:Y.borderBottomRadius,roundedBottomLeft:Y.borderBottomLeftRadius,roundedBottomRight:Y.borderBottomRightRadius,roundedBottomStart:Y.borderEndStartRadius,roundedBottomEnd:Y.borderEndEndRadius,roundedLeft:Y.borderLeftRadius,roundedRight:Y.borderRightRadius,roundedStart:Y.borderInlineStartRadius,roundedEnd:Y.borderInlineEndRadius,borderStart:Y.borderInlineStart,borderEnd:Y.borderInlineEnd,borderTopStartRadius:Y.borderStartStartRadius,borderTopEndRadius:Y.borderStartEndRadius,borderBottomStartRadius:Y.borderEndStartRadius,borderBottomEndRadius:Y.borderEndEndRadius,borderStartRadius:Y.borderInlineStartRadius,borderEndRadius:Y.borderInlineEndRadius,borderStartWidth:Y.borderInlineStartWidth,borderEndWidth:Y.borderInlineEndWidth,borderStartColor:Y.borderInlineStartColor,borderEndColor:Y.borderInlineEndColor,borderStartStyle:Y.borderInlineStartStyle,borderEndStyle:Y.borderInlineEndStyle});var $3={color:S.colors("color"),textColor:S.colors("color"),fill:S.colors("fill"),stroke:S.colors("stroke")},Ac={boxShadow:S.shadows("boxShadow"),mixBlendMode:!0,blendMode:S.prop("mixBlendMode"),backgroundBlendMode:!0,bgBlendMode:S.prop("backgroundBlendMode"),opacity:!0};Object.assign(Ac,{shadow:Ac.boxShadow});var W3={filter:{transform:G.filter},blur:S.blur("--chakra-blur"),brightness:S.propT("--chakra-brightness",G.brightness),contrast:S.propT("--chakra-contrast",G.contrast),hueRotate:S.degreeT("--chakra-hue-rotate"),invert:S.propT("--chakra-invert",G.invert),saturate:S.propT("--chakra-saturate",G.saturate),dropShadow:S.propT("--chakra-drop-shadow",G.dropShadow),backdropFilter:{transform:G.backdropFilter},backdropBlur:S.blur("--chakra-backdrop-blur"),backdropBrightness:S.propT("--chakra-backdrop-brightness",G.brightness),backdropContrast:S.propT("--chakra-backdrop-contrast",G.contrast),backdropHueRotate:S.degreeT("--chakra-backdrop-hue-rotate"),backdropInvert:S.propT("--chakra-backdrop-invert",G.invert),backdropSaturate:S.propT("--chakra-backdrop-saturate",G.saturate)},Ps={alignItems:!0,alignContent:!0,justifyItems:!0,justifyContent:!0,flexWrap:!0,flexDirection:{transform:G.flexDirection},experimental_spaceX:{static:M3,transform:Va({scale:"space",transform:e=>e!==null?{"--chakra-space-x":e}:null})},experimental_spaceY:{static:V3,transform:Va({scale:"space",transform:e=>e!=null?{"--chakra-space-y":e}:null})},flex:!0,flexFlow:!0,flexGrow:!0,flexShrink:!0,flexBasis:S.sizes("flexBasis"),justifySelf:!0,alignSelf:!0,order:!0,placeItems:!0,placeContent:!0,placeSelf:!0,gap:S.space("gap"),rowGap:S.space("rowGap"),columnGap:S.space("columnGap")};Object.assign(Ps,{flexDir:Ps.flexDirection});var ey={gridGap:S.space("gridGap"),gridColumnGap:S.space("gridColumnGap"),gridRowGap:S.space("gridRowGap"),gridColumn:!0,gridRow:!0,gridAutoFlow:!0,gridAutoColumns:!0,gridColumnStart:!0,gridColumnEnd:!0,gridRowStart:!0,gridRowEnd:!0,gridAutoRows:!0,gridTemplate:!0,gridTemplateColumns:!0,gridTemplateRows:!0,gridTemplateAreas:!0,gridArea:!0},H3={appearance:!0,cursor:!0,resize:!0,userSelect:!0,pointerEvents:!0,outline:{transform:G.outline},outlineOffset:!0,outlineColor:S.colors("outlineColor")},xt={width:S.sizesT("width"),inlineSize:S.sizesT("inlineSize"),height:S.sizes("height"),blockSize:S.sizes("blockSize"),boxSize:S.sizes(["width","height"]),minWidth:S.sizes("minWidth"),minInlineSize:S.sizes("minInlineSize"),minHeight:S.sizes("minHeight"),minBlockSize:S.sizes("minBlockSize"),maxWidth:S.sizes("maxWidth"),maxInlineSize:S.sizes("maxInlineSize"),maxHeight:S.sizes("maxHeight"),maxBlockSize:S.sizes("maxBlockSize"),overflow:!0,overflowX:!0,overflowY:!0,overscrollBehavior:!0,overscrollBehaviorX:!0,overscrollBehaviorY:!0,display:!0,verticalAlign:!0,boxSizing:!0,boxDecorationBreak:!0,float:S.propT("float",G.float),objectFit:!0,objectPosition:!0,visibility:!0,isolation:!0};Object.assign(xt,{w:xt.width,h:xt.height,minW:xt.minWidth,maxW:xt.maxWidth,minH:xt.minHeight,maxH:xt.maxHeight,overscroll:xt.overscrollBehavior,overscrollX:xt.overscrollBehaviorX,overscrollY:xt.overscrollBehaviorY});var U3={listStyleType:!0,listStylePosition:!0,listStylePos:S.prop("listStylePosition"),listStyleImage:!0,listStyleImg:S.prop("listStyleImage")};function G3(e,t,n,r){const o=typeof t=="string"?t.split("."):[t];for(r=0;r<o.length&&e;r+=1)e=e[o[r]];return e===void 0?n:e}var K3=e=>{const t=new WeakMap;return(r,o,a,i)=>{if(typeof r>"u")return e(r,o,a);t.has(r)||t.set(r,new Map);const s=t.get(r);if(s.has(o))return s.get(o);const l=e(r,o,a,i);return s.set(o,l),l}},Y3=K3(G3),Z3={border:"0px",clip:"rect(0, 0, 0, 0)",width:"1px",height:"1px",margin:"-1px",padding:"0px",overflow:"hidden",whiteSpace:"nowrap",position:"absolute"},X3={position:"static",width:"auto",height:"auto",clip:"auto",padding:"0",margin:"0",overflow:"visible",whiteSpace:"normal"},Tu=(e,t,n)=>{const r={},o=Y3(e,t,{});for(const a in o)a in n&&n[a]!=null||(r[a]=o[a]);return r},Q3={srOnly:{transform(e){return e===!0?Z3:e==="focusable"?X3:{}}},layerStyle:{processResult:!0,transform:(e,t,n)=>Tu(t,`layerStyles.${e}`,n)},textStyle:{processResult:!0,transform:(e,t,n)=>Tu(t,`textStyles.${e}`,n)},apply:{processResult:!0,transform:(e,t,n)=>Tu(t,e,n)}},fa={position:!0,pos:S.prop("position"),zIndex:S.prop("zIndex","zIndices"),inset:S.spaceT("inset"),insetX:S.spaceT(["left","right"]),insetInline:S.spaceT("insetInline"),insetY:S.spaceT(["top","bottom"]),insetBlock:S.spaceT("insetBlock"),top:S.spaceT("top"),insetBlockStart:S.spaceT("insetBlockStart"),bottom:S.spaceT("bottom"),insetBlockEnd:S.spaceT("insetBlockEnd"),left:S.spaceT("left"),insetInlineStart:S.logical({scale:"space",property:{ltr:"left",rtl:"right"}}),right:S.spaceT("right"),insetInlineEnd:S.logical({scale:"space",property:{ltr:"right",rtl:"left"}})};Object.assign(fa,{insetStart:fa.insetInlineStart,insetEnd:fa.insetInlineEnd});var J3={ring:{transform:G.ring},ringColor:S.colors("--chakra-ring-color"),ringOffset:S.prop("--chakra-ring-offset-width"),ringOffsetColor:S.colors("--chakra-ring-offset-color"),ringInset:S.prop("--chakra-ring-inset")},le={margin:S.spaceT("margin"),marginTop:S.spaceT("marginTop"),marginBlockStart:S.spaceT("marginBlockStart"),marginRight:S.spaceT("marginRight"),marginInlineEnd:S.spaceT("marginInlineEnd"),marginBottom:S.spaceT("marginBottom"),marginBlockEnd:S.spaceT("marginBlockEnd"),marginLeft:S.spaceT("marginLeft"),marginInlineStart:S.spaceT("marginInlineStart"),marginX:S.spaceT(["marginInlineStart","marginInlineEnd"]),marginInline:S.spaceT("marginInline"),marginY:S.spaceT(["marginTop","marginBottom"]),marginBlock:S.spaceT("marginBlock"),padding:S.space("padding"),paddingTop:S.space("paddingTop"),paddingBlockStart:S.space("paddingBlockStart"),paddingRight:S.space("paddingRight"),paddingBottom:S.space("paddingBottom"),paddingBlockEnd:S.space("paddingBlockEnd"),paddingLeft:S.space("paddingLeft"),paddingInlineStart:S.space("paddingInlineStart"),paddingInlineEnd:S.space("paddingInlineEnd"),paddingX:S.space(["paddingInlineStart","paddingInlineEnd"]),paddingInline:S.space("paddingInline"),paddingY:S.space(["paddingTop","paddingBottom"]),paddingBlock:S.space("paddingBlock")};Object.assign(le,{m:le.margin,mt:le.marginTop,mr:le.marginRight,me:le.marginInlineEnd,marginEnd:le.marginInlineEnd,mb:le.marginBottom,ml:le.marginLeft,ms:le.marginInlineStart,marginStart:le.marginInlineStart,mx:le.marginX,my:le.marginY,p:le.padding,pt:le.paddingTop,py:le.paddingY,px:le.paddingX,pb:le.paddingBottom,pl:le.paddingLeft,ps:le.paddingInlineStart,paddingStart:le.paddingInlineStart,pr:le.paddingRight,pe:le.paddingInlineEnd,paddingEnd:le.paddingInlineEnd});var e5={textDecorationColor:S.colors("textDecorationColor"),textDecoration:!0,textDecor:{property:"textDecoration"},textDecorationLine:!0,textDecorationStyle:!0,textDecorationThickness:!0,textUnderlineOffset:!0,textShadow:S.shadows("textShadow")},t5={clipPath:!0,transform:S.propT("transform",G.transform),transformOrigin:!0,translateX:S.spaceT("--chakra-translate-x"),translateY:S.spaceT("--chakra-translate-y"),skewX:S.degreeT("--chakra-skew-x"),skewY:S.degreeT("--chakra-skew-y"),scaleX:S.prop("--chakra-scale-x"),scaleY:S.prop("--chakra-scale-y"),scale:S.prop(["--chakra-scale-x","--chakra-scale-y"]),rotate:S.degreeT("--chakra-rotate")},n5={transition:!0,transitionDelay:!0,animation:!0,willChange:!0,transitionDuration:S.prop("transitionDuration","transition.duration"),transitionProperty:S.prop("transitionProperty","transition.property"),transitionTimingFunction:S.prop("transitionTimingFunction","transition.easing")},r5={fontFamily:S.prop("fontFamily","fonts"),fontSize:S.prop("fontSize","fontSizes",G.px),fontWeight:S.prop("fontWeight","fontWeights"),lineHeight:S.prop("lineHeight","lineHeights"),letterSpacing:S.prop("letterSpacing","letterSpacings"),textAlign:!0,fontStyle:!0,textIndent:!0,wordBreak:!0,overflowWrap:!0,textOverflow:!0,textTransform:!0,whiteSpace:!0,noOfLines:{static:{overflow:"hidden",textOverflow:"ellipsis",display:"-webkit-box",WebkitBoxOrient:"vertical",WebkitLineClamp:"var(--chakra-line-clamp)"},property:"--chakra-line-clamp"}},o5={scrollBehavior:!0,scrollSnapAlign:!0,scrollSnapStop:!0,scrollSnapType:!0,scrollMargin:S.spaceT("scrollMargin"),scrollMarginTop:S.spaceT("scrollMarginTop"),scrollMarginBottom:S.spaceT("scrollMarginBottom"),scrollMarginLeft:S.spaceT("scrollMarginLeft"),scrollMarginRight:S.spaceT("scrollMarginRight"),scrollMarginX:S.spaceT(["scrollMarginLeft","scrollMarginRight"]),scrollMarginY:S.spaceT(["scrollMarginTop","scrollMarginBottom"]),scrollPadding:S.spaceT("scrollPadding"),scrollPaddingTop:S.spaceT("scrollPaddingTop"),scrollPaddingBottom:S.spaceT("scrollPaddingBottom"),scrollPaddingLeft:S.spaceT("scrollPaddingLeft"),scrollPaddingRight:S.spaceT("scrollPaddingRight"),scrollPaddingX:S.spaceT(["scrollPaddingLeft","scrollPaddingRight"]),scrollPaddingY:S.spaceT(["scrollPaddingTop","scrollPaddingBottom"])};function ty(e){return Bt(e)&&e.reference?e.reference:String(e)}var Sl=(e,...t)=>t.map(ty).join(` ${e} `).replace(/calc/g,""),xp=(...e)=>`calc(${Sl("+",...e)})`,Cp=(...e)=>`calc(${Sl("-",...e)})`,Pc=(...e)=>`calc(${Sl("*",...e)})`,kp=(...e)=>`calc(${Sl("/",...e)})`,_p=e=>{const t=ty(e);return t!=null&&!Number.isNaN(parseFloat(t))?String(t).startsWith("-")?String(t).slice(1):`-${t}`:Pc(t,-1)},gr=Object.assign(e=>({add:(...t)=>gr(xp(e,...t)),subtract:(...t)=>gr(Cp(e,...t)),multiply:(...t)=>gr(Pc(e,...t)),divide:(...t)=>gr(kp(e,...t)),negate:()=>gr(_p(e)),toString:()=>e.toString()}),{add:xp,subtract:Cp,multiply:Pc,divide:kp,negate:_p});function a5(e,t="-"){return e.replace(/\s+/g,t)}function i5(e){const t=a5(e.toString());return l5(s5(t))}function s5(e){return e.includes("\\.")?e:!Number.isInteger(parseFloat(e.toString()))?e.replace(".","\\."):e}function l5(e){return e.replace(/[!-,/:-@[-^`{-~]/g,"\\$&")}function u5(e,t=""){return[t,e].filter(Boolean).join("-")}function c5(e,t){return`var(${e}${t?`, ${t}`:""})`}function d5(e,t=""){return i5(`--${u5(e,t)}`)}function re(e,t,n){const r=d5(e,n);return{variable:r,reference:c5(r,t)}}function f5(e){const t=e==null?0:e.length;return t?e[t-1]:void 0}function m5(e){const t=parseFloat(e.toString()),n=e.toString().replace(String(t),"");return{unitless:!n,value:t,unit:n}}function qc(e){if(e==null)return e;const{unitless:t}=m5(e);return t||typeof e=="number"?`${e}px`:e}var ny=(e,t)=>parseInt(e[1],10)>parseInt(t[1],10)?1:-1,af=e=>Object.fromEntries(Object.entries(e).sort(ny));function Tp(e){const t=af(e);return Object.assign(Object.values(t),t)}function p5(e){const t=Object.keys(af(e));return new Set(t)}function Fp(e){var n;if(!e)return e;e=(n=qc(e))!=null?n:e;const t=e.endsWith("px")?-1:-.0625;return typeof e=="number"?`${e+t}`:e.replace(/(\d+\.?\d*)/u,r=>`${parseFloat(r)+t}`)}function aa(e,t){const n=["@media screen"];return e&&n.push("and",`(min-width: ${qc(e)})`),t&&n.push("and",`(max-width: ${qc(t)})`),n.join(" ")}function g5(e){var a;if(!e)return null;e.base=(a=e.base)!=null?a:"0px";const t=Tp(e),n=Object.entries(e).sort(ny).map(([i,s],l,u)=>{var d;let[,c]=(d=u[l+1])!=null?d:[];return c=parseFloat(c)>0?Fp(c):void 0,{_minW:Fp(s),breakpoint:i,minW:s,maxW:c,maxWQuery:aa(null,c),minWQuery:aa(s),minMaxQuery:aa(s,c)}}),r=p5(e),o=Array.from(r.values());return{keys:r,normalized:t,isResponsive(i){const s=Object.keys(i);return s.length>0&&s.every(l=>r.has(l))},asObject:af(e),asArray:Tp(e),details:n,media:[null,...t.map(i=>aa(i)).slice(1)],toArrayValue(i){if(!Bt(i))throw new Error("toArrayValue: value must be an object");const s=o.map(l=>{var u;return(u=i[l])!=null?u:null});for(;f5(s)===null;)s.pop();return s},toObjectValue(i){if(!Array.isArray(i))throw new Error("toObjectValue: value must be an array");return i.reduce((s,l,u)=>{const c=o[u];return c!=null&&l!=null&&(s[c]=l),s},{})}}}var Le={hover:(e,t)=>`${e}:hover ${t}, ${e}[data-hover] ${t}`,focus:(e,t)=>`${e}:focus ${t}, ${e}[data-focus] ${t}`,focusVisible:(e,t)=>`${e}:focus-visible ${t}`,focusWithin:(e,t)=>`${e}:focus-within ${t}`,active:(e,t)=>`${e}:active ${t}, ${e}[data-active] ${t}`,disabled:(e,t)=>`${e}:disabled ${t}, ${e}[data-disabled] ${t}`,invalid:(e,t)=>`${e}:invalid ${t}, ${e}[data-invalid] ${t}`,checked:(e,t)=>`${e}:checked ${t}, ${e}[data-checked] ${t}`,indeterminate:(e,t)=>`${e}:indeterminate ${t}, ${e}[aria-checked=mixed] ${t}, ${e}[data-indeterminate] ${t}`,readOnly:(e,t)=>`${e}:read-only ${t}, ${e}[readonly] ${t}, ${e}[data-read-only] ${t}`,expanded:(e,t)=>`${e}:read-only ${t}, ${e}[aria-expanded=true] ${t}, ${e}[data-expanded] ${t}`,placeholderShown:(e,t)=>`${e}:placeholder-shown ${t}`},Pn=e=>ry(t=>e(t,"&"),"[role=group]","[data-group]",".group"),mn=e=>ry(t=>e(t,"~ &"),"[data-peer]",".peer"),ry=(e,...t)=>t.map(e).join(", "),xl={_hover:"&:hover, &[data-hover]",_active:"&:active, &[data-active]",_focus:"&:focus, &[data-focus]",_highlighted:"&[data-highlighted]",_focusWithin:"&:focus-within",_focusVisible:"&:focus-visible, &[data-focus-visible]",_disabled:"&:disabled, &[disabled], &[aria-disabled=true], &[data-disabled]",_readOnly:"&[aria-readonly=true], &[readonly], &[data-readonly]",_before:"&::before",_after:"&::after",_empty:"&:empty",_expanded:"&[aria-expanded=true], &[data-expanded]",_checked:"&[aria-checked=true], &[data-checked]",_grabbed:"&[aria-grabbed=true], &[data-grabbed]",_pressed:"&[aria-pressed=true], &[data-pressed]",_invalid:"&[aria-invalid=true], &[data-invalid]",_valid:"&[data-valid], &[data-state=valid]",_loading:"&[data-loading], &[aria-busy=true]",_selected:"&[aria-selected=true], &[data-selected]",_hidden:"&[hidden], &[data-hidden]",_autofill:"&:-webkit-autofill",_even:"&:nth-of-type(even)",_odd:"&:nth-of-type(odd)",_first:"&:first-of-type",_last:"&:last-of-type",_notFirst:"&:not(:first-of-type)",_notLast:"&:not(:last-of-type)",_visited:"&:visited",_activeLink:"&[aria-current=page]",_activeStep:"&[aria-current=step]",_indeterminate:"&:indeterminate, &[aria-checked=mixed], &[data-indeterminate]",_groupHover:Pn(Le.hover),_peerHover:mn(Le.hover),_groupFocus:Pn(Le.focus),_peerFocus:mn(Le.focus),_groupFocusVisible:Pn(Le.focusVisible),_peerFocusVisible:mn(Le.focusVisible),_groupActive:Pn(Le.active),_peerActive:mn(Le.active),_groupDisabled:Pn(Le.disabled),_peerDisabled:mn(Le.disabled),_groupInvalid:Pn(Le.invalid),_peerInvalid:mn(Le.invalid),_groupChecked:Pn(Le.checked),_peerChecked:mn(Le.checked),_groupFocusWithin:Pn(Le.focusWithin),_peerFocusWithin:mn(Le.focusWithin),_peerPlaceholderShown:mn(Le.placeholderShown),_placeholder:"&::placeholder",_placeholderShown:"&:placeholder-shown",_fullScreen:"&:fullscreen",_selection:"&::selection",_rtl:"[dir=rtl] &, &[dir=rtl]",_ltr:"[dir=ltr] &, &[dir=ltr]",_mediaDark:"@media (prefers-color-scheme: dark)",_mediaReduceMotion:"@media (prefers-reduced-motion: reduce)",_dark:".chakra-ui-dark &:not([data-theme]),[data-theme=dark] &:not([data-theme]),&[data-theme=dark]",_light:".chakra-ui-light &:not([data-theme]),[data-theme=light] &:not([data-theme]),&[data-theme=light]"},h5=Object.keys(xl);function Ep(e,t){return re(String(e).replace(/\./g,"-"),void 0,t)}function y5(e,t){let n={};const r={};for(const[o,a]of Object.entries(e)){const{isSemantic:i,value:s}=a,{variable:l,reference:u}=Ep(o,t==null?void 0:t.cssVarPrefix);if(!i){if(o.startsWith("space")){const f=o.split("."),[m,...b]=f,v=`${m}.-${b.join(".")}`,C=gr.negate(s),h=gr.negate(u);r[v]={value:C,var:l,varRef:h}}n[l]=s,r[o]={value:s,var:l,varRef:u};continue}const c=f=>{const b=[String(o).split(".")[0],f].join(".");if(!e[b])return f;const{reference:C}=Ep(b,t==null?void 0:t.cssVarPrefix);return C},d=Bt(s)?s:{default:s};n=tn(n,Object.entries(d).reduce((f,[m,b])=>{var p;var v;const C=c(b);if(m==="default")return f[l]=C,f;const h=(p=(v=xl)==null?void 0:v[m])!=null?p:m;return f[h]={[l]:C},f},{})),r[o]={value:u,var:l,varRef:u}}return{cssVars:n,cssMap:r}}function b5(e,t=[]){const n=Object.assign({},e);for(const r of t)r in n&&delete n[r];return n}function v5(e,t){const n={};for(const r of t)r in e&&(n[r]=e[r]);return n}var w5=["colors","borders","borderWidths","borderStyles","fonts","fontSizes","fontWeights","letterSpacings","lineHeights","radii","space","shadows","sizes","zIndices","transition","blur"];function S5(e){return v5(e,w5)}function x5(e){return e.semanticTokens}function C5(e){const{__cssMap:t,__cssVars:n,__breakpoints:r,...o}=e;return o}function k5({tokens:e,semanticTokens:t}){var o,a;const n=Object.entries((o=Ic(e))!=null?o:{}).map(([i,s])=>[i,{isSemantic:!1,value:s}]),r=Object.entries((a=Ic(t,1))!=null?a:{}).map(([i,s])=>[i,{isSemantic:!0,value:s}]);return Object.fromEntries([...n,...r])}function Ic(e,t=1/0){return!Bt(e)&&!Array.isArray(e)||!t?e:Object.entries(e).reduce((n,[r,o])=>(Bt(o)||Array.isArray(o)?Object.entries(Ic(o,t-1)).forEach(([a,i])=>{n[`${r}.${a}`]=i}):n[r]=o,n),{})}function _5(e){var t;const n=C5(e),r=S5(n),o=x5(n),a=k5({tokens:r,semanticTokens:o}),i=(t=n.config)==null?void 0:t.cssVarPrefix,{cssMap:s,cssVars:l}=y5(a,{cssVarPrefix:i});return Object.assign(n,{__cssVars:{...{"--chakra-ring-inset":"var(--chakra-empty,/*!*/ /*!*/)","--chakra-ring-offset-width":"0px","--chakra-ring-offset-color":"#fff","--chakra-ring-color":"rgba(66, 153, 225, 0.6)","--chakra-ring-offset-shadow":"0 0 #0000","--chakra-ring-shadow":"0 0 #0000","--chakra-space-x-reverse":"0","--chakra-space-y-reverse":"0"},...l},__cssMap:s,__breakpoints:g5(n.breakpoints)}),n}var sf=tn({},ds,Y,$3,Ps,xt,W3,J3,H3,ey,Q3,fa,Ac,le,o5,r5,e5,t5,U3,n5);Object.assign({},le,xt,Ps,ey,fa);var T5=[...Object.keys(sf),...h5],F5={...sf,...xl},E5=e=>e in F5,A5=e=>t=>{if(!t.__breakpoints)return e;const{isResponsive:n,toArrayValue:r,media:o}=t.__breakpoints,a={};for(const i in e){let s=yr(e[i],t);if(s==null)continue;if(s=Bt(s)&&n(s)?r(s):s,!Array.isArray(s)){a[i]=s;continue}const l=s.slice(0,o.length).length;for(let u=0;u<l;u+=1){const c=o==null?void 0:o[u];if(!c){a[i]=s[u];continue}a[c]=a[c]||{},s[u]!=null&&(a[c][i]=s[u])}}return a};function P5(e){const t=[];let n="",r=!1;for(let o=0;o<e.length;o++){const a=e[o];a==="("?(r=!0,n+=a):a===")"?(r=!1,n+=a):a===","&&!r?(t.push(n),n=""):n+=a}return n=n.trim(),n&&t.push(n),t}function q5(e){return/^var\(--.+\)$/.test(e)}var I5=(e,t)=>e.startsWith("--")&&typeof t=="string"&&!q5(t),R5=(e,t)=>{var i,s;if(t==null)return t;const n=l=>{var u,c;return(c=(u=e.__cssMap)==null?void 0:u[l])==null?void 0:c.varRef},r=l=>{var u;return(u=n(l))!=null?u:l},[o,a]=P5(t);return t=(s=(i=n(o))!=null?i:r(a))!=null?s:r(t),t};function z5(e){const{configs:t={},pseudos:n={},theme:r}=e,o=(a,i=!1)=>{var d,f;var s;const l=yr(a,r),u=A5(l)(r);let c={};for(let m in u){const b=u[m];let v=yr(b,r);m in n&&(m=n[m]),I5(m,v)&&(v=R5(r,v));let C=t[m];if(C===!0&&(C={property:m}),Bt(v)){c[m]=(d=c[m])!=null?d:{},c[m]=tn({},c[m],o(v,!0));continue}let h=(f=(s=C==null?void 0:C.transform)==null?void 0:s.call(C,v,r,l))!=null?f:v;h=C!=null&&C.processResult?o(h,!0):h;const p=yr(C==null?void 0:C.property,r);if(!i&&(C==null?void 0:C.static)){const g=yr(C.static,r);c=tn({},c,g)}if(p&&Array.isArray(p)){for(const g of p)c[g]=h;continue}if(p){p==="&"&&Bt(h)?c=tn({},c,h):c[p]=h;continue}if(Bt(h)){c=tn({},c,h);continue}c[m]=h}return c};return o}var oy=e=>t=>z5({theme:t,pseudos:xl,configs:sf})(e);function ce(e){return{definePartsStyle(t){return t},defineMultiStyleConfig(t){return{parts:e,...t}}}}function M5(e,t){if(Array.isArray(e))return e;if(Bt(e))return t(e);if(e!=null)return[e]}function V5(e,t){for(let n=t+1;n<e.length;n++)if(e[n]!=null)return n;return-1}function L5(e){const t=e.__breakpoints;return function(r,o,a,i){var s,l;if(!t)return;const u={},c=M5(a,t.toArrayValue);if(!c)return u;const d=c.length,f=d===1,m=!!r.parts;for(let b=0;b<d;b++){const v=t.details[b],C=t.details[V5(c,b)],h=aa(v.minW,C==null?void 0:C._minW),p=yr((s=r[o])==null?void 0:s[c[b]],i);if(!!p){if(m){(l=r.parts)==null||l.forEach(g=>{tn(u,{[g]:f?p[g]:{[h]:p[g]}})});continue}if(!m){f?tn(u,p):u[h]=p;continue}u[h]=p}}return u}}function j5(e){return t=>{var i;const{variant:n,size:r,theme:o}=t,a=L5(o);return tn({},yr((i=e.baseStyle)!=null?i:{},t),a(e,"sizes",r,t),a(e,"variants",n,t))}}function Ce(e){return b5(e,["styleConfig","size","variant","colorScheme"])}function N5(e){if(e.sheet)return e.sheet;for(var t=0;t<document.styleSheets.length;t++)if(document.styleSheets[t].ownerNode===e)return document.styleSheets[t]}function B5(e){var t=document.createElement("style");return t.setAttribute("data-emotion",e.key),e.nonce!==void 0&&t.setAttribute("nonce",e.nonce),t.appendChild(document.createTextNode("")),t.setAttribute("data-s",""),t}var O5=function(){function e(n){var r=this;this._insertTag=function(o){var a;r.tags.length===0?r.insertionPoint?a=r.insertionPoint.nextSibling:r.prepend?a=r.container.firstChild:a=r.before:a=r.tags[r.tags.length-1].nextSibling,r.container.insertBefore(o,a),r.tags.push(o)},this.isSpeedy=n.speedy===void 0?!0:n.speedy,this.tags=[],this.ctr=0,this.nonce=n.nonce,this.key=n.key,this.container=n.container,this.prepend=n.prepend,this.insertionPoint=n.insertionPoint,this.before=null}var t=e.prototype;return t.hydrate=function(r){r.forEach(this._insertTag)},t.insert=function(r){this.ctr%(this.isSpeedy?65e3:1)===0&&this._insertTag(B5(this));var o=this.tags[this.tags.length-1];if(this.isSpeedy){var a=N5(o);try{a.insertRule(r,a.cssRules.length)}catch{}}else o.appendChild(document.createTextNode(r));this.ctr++},t.flush=function(){this.tags.forEach(function(r){return r.parentNode&&r.parentNode.removeChild(r)}),this.tags=[],this.ctr=0},e}(),We="-ms-",qs="-moz-",Z="-webkit-",ay="comm",lf="rule",uf="decl",D5="@import",iy="@keyframes",$5=Math.abs,Cl=String.fromCharCode,W5=Object.assign;function H5(e,t){return Ne(e,0)^45?(((t<<2^Ne(e,0))<<2^Ne(e,1))<<2^Ne(e,2))<<2^Ne(e,3):0}function sy(e){return e.trim()}function U5(e,t){return(e=t.exec(e))?e[0]:e}function J(e,t,n){return e.replace(t,n)}function Rc(e,t){return e.indexOf(t)}function Ne(e,t){return e.charCodeAt(t)|0}function La(e,t,n){return e.slice(t,n)}function Qt(e){return e.length}function cf(e){return e.length}function Mi(e,t){return t.push(e),e}function G5(e,t){return e.map(t).join("")}var kl=1,Co=1,ly=0,it=0,Fe=0,zo="";function _l(e,t,n,r,o,a,i){return{value:e,root:t,parent:n,type:r,props:o,children:a,line:kl,column:Co,length:i,return:""}}function Uo(e,t){return W5(_l("",null,null,"",null,null,0),e,{length:-e.length},t)}function K5(){return Fe}function Y5(){return Fe=it>0?Ne(zo,--it):0,Co--,Fe===10&&(Co=1,kl--),Fe}function ft(){return Fe=it<ly?Ne(zo,it++):0,Co++,Fe===10&&(Co=1,kl++),Fe}function rn(){return Ne(zo,it)}function fs(){return it}function mi(e,t){return La(zo,e,t)}function ja(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function uy(e){return kl=Co=1,ly=Qt(zo=e),it=0,[]}function cy(e){return zo="",e}function ms(e){return sy(mi(it-1,zc(e===91?e+2:e===40?e+1:e)))}function Z5(e){for(;(Fe=rn())&&Fe<33;)ft();return ja(e)>2||ja(Fe)>3?"":" "}function X5(e,t){for(;--t&&ft()&&!(Fe<48||Fe>102||Fe>57&&Fe<65||Fe>70&&Fe<97););return mi(e,fs()+(t<6&&rn()==32&&ft()==32))}function zc(e){for(;ft();)switch(Fe){case e:return it;case 34:case 39:e!==34&&e!==39&&zc(Fe);break;case 40:e===41&&zc(e);break;case 92:ft();break}return it}function Q5(e,t){for(;ft()&&e+Fe!==47+10;)if(e+Fe===42+42&&rn()===47)break;return"/*"+mi(t,it-1)+"*"+Cl(e===47?e:ft())}function J5(e){for(;!ja(rn());)ft();return mi(e,it)}function e9(e){return cy(ps("",null,null,null,[""],e=uy(e),0,[0],e))}function ps(e,t,n,r,o,a,i,s,l){for(var u=0,c=0,d=i,f=0,m=0,b=0,v=1,C=1,h=1,p=0,g="",x=o,T=a,A=r,E=g;C;)switch(b=p,p=ft()){case 40:if(b!=108&&Ne(E,d-1)==58){Rc(E+=J(ms(p),"&","&\f"),"&\f")!=-1&&(h=-1);break}case 34:case 39:case 91:E+=ms(p);break;case 9:case 10:case 13:case 32:E+=Z5(b);break;case 92:E+=X5(fs()-1,7);continue;case 47:switch(rn()){case 42:case 47:Mi(t9(Q5(ft(),fs()),t,n),l);break;default:E+="/"}break;case 123*v:s[u++]=Qt(E)*h;case 125*v:case 59:case 0:switch(p){case 0:case 125:C=0;case 59+c:m>0&&Qt(E)-d&&Mi(m>32?Pp(E+";",r,n,d-1):Pp(J(E," ","")+";",r,n,d-2),l);break;case 59:E+=";";default:if(Mi(A=Ap(E,t,n,u,c,o,s,g,x=[],T=[],d),a),p===123)if(c===0)ps(E,t,A,A,x,a,d,s,T);else switch(f===99&&Ne(E,3)===110?100:f){case 100:case 109:case 115:ps(e,A,A,r&&Mi(Ap(e,A,A,0,0,o,s,g,o,x=[],d),T),o,T,d,s,r?x:T);break;default:ps(E,A,A,A,[""],T,0,s,T)}}u=c=m=0,v=h=1,g=E="",d=i;break;case 58:d=1+Qt(E),m=b;default:if(v<1){if(p==123)--v;else if(p==125&&v++==0&&Y5()==125)continue}switch(E+=Cl(p),p*v){case 38:h=c>0?1:(E+="\f",-1);break;case 44:s[u++]=(Qt(E)-1)*h,h=1;break;case 64:rn()===45&&(E+=ms(ft())),f=rn(),c=d=Qt(g=E+=J5(fs())),p++;break;case 45:b===45&&Qt(E)==2&&(v=0)}}return a}function Ap(e,t,n,r,o,a,i,s,l,u,c){for(var d=o-1,f=o===0?a:[""],m=cf(f),b=0,v=0,C=0;b<r;++b)for(var h=0,p=La(e,d+1,d=$5(v=i[b])),g=e;h<m;++h)(g=sy(v>0?f[h]+" "+p:J(p,/&\f/g,f[h])))&&(l[C++]=g);return _l(e,t,n,o===0?lf:s,l,u,c)}function t9(e,t,n){return _l(e,t,n,ay,Cl(K5()),La(e,2,-2),0)}function Pp(e,t,n,r){return _l(e,t,n,uf,La(e,0,r),La(e,r+1,-1),r)}function io(e,t){for(var n="",r=cf(e),o=0;o<r;o++)n+=t(e[o],o,e,t)||"";return n}function n9(e,t,n,r){switch(e.type){case D5:case uf:return e.return=e.return||e.value;case ay:return"";case iy:return e.return=e.value+"{"+io(e.children,r)+"}";case lf:e.value=e.props.join(",")}return Qt(n=io(e.children,r))?e.return=e.value+"{"+n+"}":""}function r9(e){var t=cf(e);return function(n,r,o,a){for(var i="",s=0;s<t;s++)i+=e[s](n,r,o,a)||"";return i}}function o9(e){return function(t){t.root||(t=t.return)&&e(t)}}var qp=function(t){var n=new WeakMap;return function(r){if(n.has(r))return n.get(r);var o=t(r);return n.set(r,o),o}};function dy(e){var t=Object.create(null);return function(n){return t[n]===void 0&&(t[n]=e(n)),t[n]}}var a9=function(t,n,r){for(var o=0,a=0;o=a,a=rn(),o===38&&a===12&&(n[r]=1),!ja(a);)ft();return mi(t,it)},i9=function(t,n){var r=-1,o=44;do switch(ja(o)){case 0:o===38&&rn()===12&&(n[r]=1),t[r]+=a9(it-1,n,r);break;case 2:t[r]+=ms(o);break;case 4:if(o===44){t[++r]=rn()===58?"&\f":"",n[r]=t[r].length;break}default:t[r]+=Cl(o)}while(o=ft());return t},s9=function(t,n){return cy(i9(uy(t),n))},Ip=new WeakMap,l9=function(t){if(!(t.type!=="rule"||!t.parent||t.length<1)){for(var n=t.value,r=t.parent,o=t.column===r.column&&t.line===r.line;r.type!=="rule";)if(r=r.parent,!r)return;if(!(t.props.length===1&&n.charCodeAt(0)!==58&&!Ip.get(r))&&!o){Ip.set(t,!0);for(var a=[],i=s9(n,a),s=r.props,l=0,u=0;l<i.length;l++)for(var c=0;c<s.length;c++,u++)t.props[u]=a[l]?i[l].replace(/&\f/g,s[c]):s[c]+" "+i[l]}}},u9=function(t){if(t.type==="decl"){var n=t.value;n.charCodeAt(0)===108&&n.charCodeAt(2)===98&&(t.return="",t.value="")}};function fy(e,t){switch(H5(e,t)){case 5103:return Z+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return Z+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Z+e+qs+e+We+e+e;case 6828:case 4268:return Z+e+We+e+e;case 6165:return Z+e+We+"flex-"+e+e;case 5187:return Z+e+J(e,/(\w+).+(:[^]+)/,Z+"box-$1$2"+We+"flex-$1$2")+e;case 5443:return Z+e+We+"flex-item-"+J(e,/flex-|-self/,"")+e;case 4675:return Z+e+We+"flex-line-pack"+J(e,/align-content|flex-|-self/,"")+e;case 5548:return Z+e+We+J(e,"shrink","negative")+e;case 5292:return Z+e+We+J(e,"basis","preferred-size")+e;case 6060:return Z+"box-"+J(e,"-grow","")+Z+e+We+J(e,"grow","positive")+e;case 4554:return Z+J(e,/([^-])(transform)/g,"$1"+Z+"$2")+e;case 6187:return J(J(J(e,/(zoom-|grab)/,Z+"$1"),/(image-set)/,Z+"$1"),e,"")+e;case 5495:case 3959:return J(e,/(image-set\([^]*)/,Z+"$1$`$1");case 4968:return J(J(e,/(.+:)(flex-)?(.*)/,Z+"box-pack:$3"+We+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+Z+e+e;case 4095:case 3583:case 4068:case 2532:return J(e,/(.+)-inline(.+)/,Z+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Qt(e)-1-t>6)switch(Ne(e,t+1)){case 109:if(Ne(e,t+4)!==45)break;case 102:return J(e,/(.+:)(.+)-([^]+)/,"$1"+Z+"$2-$3$1"+qs+(Ne(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~Rc(e,"stretch")?fy(J(e,"stretch","fill-available"),t)+e:e}break;case 4949:if(Ne(e,t+1)!==115)break;case 6444:switch(Ne(e,Qt(e)-3-(~Rc(e,"!important")&&10))){case 107:return J(e,":",":"+Z)+e;case 101:return J(e,/(.+:)([^;!]+)(;|!.+)?/,"$1"+Z+(Ne(e,14)===45?"inline-":"")+"box$3$1"+Z+"$2$3$1"+We+"$2box$3")+e}break;case 5936:switch(Ne(e,t+11)){case 114:return Z+e+We+J(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return Z+e+We+J(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return Z+e+We+J(e,/[svh]\w+-[tblr]{2}/,"lr")+e}return Z+e+We+e+e}return e}var c9=function(t,n,r,o){if(t.length>-1&&!t.return)switch(t.type){case uf:t.return=fy(t.value,t.length);break;case iy:return io([Uo(t,{value:J(t.value,"@","@"+Z)})],o);case lf:if(t.length)return G5(t.props,function(a){switch(U5(a,/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":return io([Uo(t,{props:[J(a,/:(read-\w+)/,":"+qs+"$1")]})],o);case"::placeholder":return io([Uo(t,{props:[J(a,/:(plac\w+)/,":"+Z+"input-$1")]}),Uo(t,{props:[J(a,/:(plac\w+)/,":"+qs+"$1")]}),Uo(t,{props:[J(a,/:(plac\w+)/,We+"input-$1")]})],o)}return""})}},d9=[c9],f9=function(t){var n=t.key;if(n==="css"){var r=document.querySelectorAll("style[data-emotion]:not([data-s])");Array.prototype.forEach.call(r,function(v){var C=v.getAttribute("data-emotion");C.indexOf(" ")!==-1&&(document.head.appendChild(v),v.setAttribute("data-s",""))})}var o=t.stylisPlugins||d9,a={},i,s=[];i=t.container||document.head,Array.prototype.forEach.call(document.querySelectorAll('style[data-emotion^="'+n+' "]'),function(v){for(var C=v.getAttribute("data-emotion").split(" "),h=1;h<C.length;h++)a[C[h]]=!0;s.push(v)});var l,u=[l9,u9];{var c,d=[n9,o9(function(v){c.insert(v)})],f=r9(u.concat(o,d)),m=function(C){return io(e9(C),f)};l=function(C,h,p,g){c=p,m(C?C+"{"+h.styles+"}":h.styles),g&&(b.inserted[h.name]=!0)}}var b={key:n,sheet:new O5({key:n,container:i,nonce:t.nonce,speedy:t.speedy,prepend:t.prepend,insertionPoint:t.insertionPoint}),nonce:t.nonce,inserted:a,registered:{},insert:l};return b.sheet.hydrate(s),b};function Is(){return Is=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Is.apply(this,arguments)}var my={exports:{}},ne={};/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Me=typeof Symbol=="function"&&Symbol.for,df=Me?Symbol.for("react.element"):60103,ff=Me?Symbol.for("react.portal"):60106,Tl=Me?Symbol.for("react.fragment"):60107,Fl=Me?Symbol.for("react.strict_mode"):60108,El=Me?Symbol.for("react.profiler"):60114,Al=Me?Symbol.for("react.provider"):60109,Pl=Me?Symbol.for("react.context"):60110,mf=Me?Symbol.for("react.async_mode"):60111,ql=Me?Symbol.for("react.concurrent_mode"):60111,Il=Me?Symbol.for("react.forward_ref"):60112,Rl=Me?Symbol.for("react.suspense"):60113,m9=Me?Symbol.for("react.suspense_list"):60120,zl=Me?Symbol.for("react.memo"):60115,Ml=Me?Symbol.for("react.lazy"):60116,p9=Me?Symbol.for("react.block"):60121,g9=Me?Symbol.for("react.fundamental"):60117,h9=Me?Symbol.for("react.responder"):60118,y9=Me?Symbol.for("react.scope"):60119;function yt(e){if(typeof e=="object"&&e!==null){var t=e.$$typeof;switch(t){case df:switch(e=e.type,e){case mf:case ql:case Tl:case El:case Fl:case Rl:return e;default:switch(e=e&&e.$$typeof,e){case Pl:case Il:case Ml:case zl:case Al:return e;default:return t}}case ff:return t}}}function py(e){return yt(e)===ql}ne.AsyncMode=mf;ne.ConcurrentMode=ql;ne.ContextConsumer=Pl;ne.ContextProvider=Al;ne.Element=df;ne.ForwardRef=Il;ne.Fragment=Tl;ne.Lazy=Ml;ne.Memo=zl;ne.Portal=ff;ne.Profiler=El;ne.StrictMode=Fl;ne.Suspense=Rl;ne.isAsyncMode=function(e){return py(e)||yt(e)===mf};ne.isConcurrentMode=py;ne.isContextConsumer=function(e){return yt(e)===Pl};ne.isContextProvider=function(e){return yt(e)===Al};ne.isElement=function(e){return typeof e=="object"&&e!==null&&e.$$typeof===df};ne.isForwardRef=function(e){return yt(e)===Il};ne.isFragment=function(e){return yt(e)===Tl};ne.isLazy=function(e){return yt(e)===Ml};ne.isMemo=function(e){return yt(e)===zl};ne.isPortal=function(e){return yt(e)===ff};ne.isProfiler=function(e){return yt(e)===El};ne.isStrictMode=function(e){return yt(e)===Fl};ne.isSuspense=function(e){return yt(e)===Rl};ne.isValidElementType=function(e){return typeof e=="string"||typeof e=="function"||e===Tl||e===ql||e===El||e===Fl||e===Rl||e===m9||typeof e=="object"&&e!==null&&(e.$$typeof===Ml||e.$$typeof===zl||e.$$typeof===Al||e.$$typeof===Pl||e.$$typeof===Il||e.$$typeof===g9||e.$$typeof===h9||e.$$typeof===y9||e.$$typeof===p9)};ne.typeOf=yt;(function(e){e.exports=ne})(my);var gy=my.exports,b9={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},v9={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},hy={};hy[gy.ForwardRef]=b9;hy[gy.Memo]=v9;var w9=!0;function S9(e,t,n){var r="";return n.split(" ").forEach(function(o){e[o]!==void 0?t.push(e[o]+";"):r+=o+" "}),r}var yy=function(t,n,r){var o=t.key+"-"+n.name;(r===!1||w9===!1)&&t.registered[o]===void 0&&(t.registered[o]=n.styles)},by=function(t,n,r){yy(t,n,r);var o=t.key+"-"+n.name;if(t.inserted[n.name]===void 0){var a=n;do t.insert(n===a?"."+o:"",a,t.sheet,!0),a=a.next;while(a!==void 0)}};function x9(e){for(var t=0,n,r=0,o=e.length;o>=4;++r,o-=4)n=e.charCodeAt(r)&255|(e.charCodeAt(++r)&255)<<8|(e.charCodeAt(++r)&255)<<16|(e.charCodeAt(++r)&255)<<24,n=(n&65535)*1540483477+((n>>>16)*59797<<16),n^=n>>>24,t=(n&65535)*1540483477+((n>>>16)*59797<<16)^(t&65535)*1540483477+((t>>>16)*59797<<16);switch(o){case 3:t^=(e.charCodeAt(r+2)&255)<<16;case 2:t^=(e.charCodeAt(r+1)&255)<<8;case 1:t^=e.charCodeAt(r)&255,t=(t&65535)*1540483477+((t>>>16)*59797<<16)}return t^=t>>>13,t=(t&65535)*1540483477+((t>>>16)*59797<<16),((t^t>>>15)>>>0).toString(36)}var C9={animationIterationCount:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},k9=/[A-Z]|^ms/g,_9=/_EMO_([^_]+?)_([^]*?)_EMO_/g,vy=function(t){return t.charCodeAt(1)===45},Rp=function(t){return t!=null&&typeof t!="boolean"},Fu=dy(function(e){return vy(e)?e:e.replace(k9,"-$&").toLowerCase()}),zp=function(t,n){switch(t){case"animation":case"animationName":if(typeof n=="string")return n.replace(_9,function(r,o,a){return Jt={name:o,styles:a,next:Jt},o})}return C9[t]!==1&&!vy(t)&&typeof n=="number"&&n!==0?n+"px":n};function Na(e,t,n){if(n==null)return"";if(n.__emotion_styles!==void 0)return n;switch(typeof n){case"boolean":return"";case"object":{if(n.anim===1)return Jt={name:n.name,styles:n.styles,next:Jt},n.name;if(n.styles!==void 0){var r=n.next;if(r!==void 0)for(;r!==void 0;)Jt={name:r.name,styles:r.styles,next:Jt},r=r.next;var o=n.styles+";";return o}return T9(e,t,n)}case"function":{if(e!==void 0){var a=Jt,i=n(e);return Jt=a,Na(e,t,i)}break}}if(t==null)return n;var s=t[n];return s!==void 0?s:n}function T9(e,t,n){var r="";if(Array.isArray(n))for(var o=0;o<n.length;o++)r+=Na(e,t,n[o])+";";else for(var a in n){var i=n[a];if(typeof i!="object")t!=null&&t[i]!==void 0?r+=a+"{"+t[i]+"}":Rp(i)&&(r+=Fu(a)+":"+zp(a,i)+";");else if(Array.isArray(i)&&typeof i[0]=="string"&&(t==null||t[i[0]]===void 0))for(var s=0;s<i.length;s++)Rp(i[s])&&(r+=Fu(a)+":"+zp(a,i[s])+";");else{var l=Na(e,t,i);switch(a){case"animation":case"animationName":{r+=Fu(a)+":"+l+";";break}default:r+=a+"{"+l+"}"}}}return r}var Mp=/label:\s*([^\s;\n{]+)\s*(;|$)/g,Jt,pf=function(t,n,r){if(t.length===1&&typeof t[0]=="object"&&t[0]!==null&&t[0].styles!==void 0)return t[0];var o=!0,a="";Jt=void 0;var i=t[0];i==null||i.raw===void 0?(o=!1,a+=Na(r,n,i)):a+=i[0];for(var s=1;s<t.length;s++)a+=Na(r,n,t[s]),o&&(a+=i[s]);Mp.lastIndex=0;for(var l="",u;(u=Mp.exec(a))!==null;)l+="-"+u[1];var c=x9(a)+l;return{name:c,styles:a,next:Jt}},F9=function(t){return t()},wy=bp["useInsertionEffect"]?bp["useInsertionEffect"]:!1,E9=wy||F9,Vp=wy||k.exports.useLayoutEffect,Sy=k.exports.createContext(typeof HTMLElement<"u"?f9({key:"css"}):null);Sy.Provider;var xy=function(t){return k.exports.forwardRef(function(n,r){var o=k.exports.useContext(Sy);return t(n,o,r)})},Ba=k.exports.createContext({}),A9=function(t,n){if(typeof n=="function"){var r=n(t);return r}return Is({},t,n)},P9=qp(function(e){return qp(function(t){return A9(e,t)})}),q9=function(t){var n=k.exports.useContext(Ba);return t.theme!==n&&(n=P9(n)(t.theme)),k.exports.createElement(Ba.Provider,{value:n},t.children)},Vl=xy(function(e,t){var n=e.styles,r=pf([n],void 0,k.exports.useContext(Ba)),o=k.exports.useRef();return Vp(function(){var a=t.key+"-global",i=new t.sheet.constructor({key:a,nonce:t.sheet.nonce,container:t.sheet.container,speedy:t.sheet.isSpeedy}),s=!1,l=document.querySelector('style[data-emotion="'+a+" "+r.name+'"]');return t.sheet.tags.length&&(i.before=t.sheet.tags[0]),l!==null&&(s=!0,l.setAttribute("data-emotion",a),i.hydrate([l])),o.current=[i,s],function(){i.flush()}},[t]),Vp(function(){var a=o.current,i=a[0],s=a[1];if(s){a[1]=!1;return}if(r.next!==void 0&&by(t,r.next,!0),i.tags.length){var l=i.tags[i.tags.length-1].nextElementSibling;i.before=l,i.flush()}t.insert("",r,i,!1)},[t,r.name]),null});function I9(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return pf(t)}var R9=function(){var t=I9.apply(void 0,arguments),n="animation-"+t.name;return{name:n,styles:"@keyframes "+n+"{"+t.styles+"}",anim:1,toString:function(){return"_EMO_"+this.name+"_"+this.styles+"_EMO_"}}};function z9(e){return typeof e=="function"}function M9(e,t){const n={};return Object.keys(e).forEach(r=>{t.includes(r)||(n[r]=e[r])}),n}function V9(e,t,n,r){const o=typeof t=="string"?t.split("."):[t];for(r=0;r<o.length&&e;r+=1)e=e[o[r]];return e===void 0?n:e}var L9=e=>{const t=new WeakMap;return(r,o,a,i)=>{if(typeof r>"u")return e(r,o,a);t.has(r)||t.set(r,new Map);const s=t.get(r);if(s.has(o))return s.get(o);const l=e(r,o,a,i);return s.set(o,l),l}},Cy=L9(V9);function ky(e,t){const n={};return Object.keys(e).forEach(r=>{const o=e[r];t(o,r,e)&&(n[r]=o)}),n}var _y=e=>ky(e,t=>t!=null);function Ty(e,...t){return z9(e)?e(...t):e}Object.freeze(["base","sm","md","lg","xl","2xl"]);function j9(e={}){const{strict:t=!0,errorMessage:n="useContext: `context` is undefined. Seems you forgot to wrap component within the Provider",name:r}=e,o=k.exports.createContext(void 0);o.displayName=r;function a(){var i;const s=k.exports.useContext(o);if(!s&&t){const l=new Error(n);throw l.name="ContextError",(i=Error.captureStackTrace)==null||i.call(Error,l,a),l}return s}return[o.Provider,a,o]}var N9=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,B9=dy(function(e){return N9.test(e)||e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)<91}),O9=B9,D9=function(t){return t!=="theme"},Lp=function(t){return typeof t=="string"&&t.charCodeAt(0)>96?O9:D9},jp=function(t,n,r){var o;if(n){var a=n.shouldForwardProp;o=t.__emotion_forwardProp&&a?function(i){return t.__emotion_forwardProp(i)&&a(i)}:a}return typeof o!="function"&&r&&(o=t.__emotion_forwardProp),o},$9=function(t){var n=t.cache,r=t.serialized,o=t.isStringTag;return yy(n,r,o),E9(function(){return by(n,r,o)}),null},W9=function e(t,n){var r=t.__emotion_real===t,o=r&&t.__emotion_base||t,a,i;n!==void 0&&(a=n.label,i=n.target);var s=jp(t,n,r),l=s||Lp(o),u=!l("as");return function(){var c=arguments,d=r&&t.__emotion_styles!==void 0?t.__emotion_styles.slice(0):[];if(a!==void 0&&d.push("label:"+a+";"),c[0]==null||c[0].raw===void 0)d.push.apply(d,c);else{d.push(c[0][0]);for(var f=c.length,m=1;m<f;m++)d.push(c[m],c[0][m])}var b=xy(function(v,C,h){var p=u&&v.as||o,g="",x=[],T=v;if(v.theme==null){T={};for(var A in v)T[A]=v[A];T.theme=k.exports.useContext(Ba)}typeof v.className=="string"?g=S9(C.registered,x,v.className):v.className!=null&&(g=v.className+" ");var E=pf(d.concat(x),C.registered,T);g+=C.key+"-"+E.name,i!==void 0&&(g+=" "+i);var q=u&&s===void 0?Lp(p):l,B={};for(var j in v)u&&j==="as"||q(j)&&(B[j]=v[j]);return B.className=g,B.ref=h,k.exports.createElement(k.exports.Fragment,null,k.exports.createElement($9,{cache:C,serialized:E,isStringTag:typeof p=="string"}),k.exports.createElement(p,B))});return b.displayName=a!==void 0?a:"Styled("+(typeof o=="string"?o:o.displayName||o.name||"Component")+")",b.defaultProps=t.defaultProps,b.__emotion_real=b,b.__emotion_base=o,b.__emotion_styles=d,b.__emotion_forwardProp=s,Object.defineProperty(b,"toString",{value:function(){return"."+i}}),b.withComponent=function(v,C){return e(v,Is({},n,C,{shouldForwardProp:jp(b,C,!0)})).apply(void 0,d)},b}},H9=["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","marquee","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","title","tr","track","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"],Mc=W9.bind();H9.forEach(function(e){Mc[e]=Mc(e)});function ee(e,t={}){let n=!1;function r(){if(!n){n=!0;return}throw new Error("[anatomy] .part(...) should only be called once. Did you mean to use .extend(...) ?")}function o(...c){r();for(const d of c)t[d]=l(d);return ee(e,t)}function a(...c){for(const d of c)d in t||(t[d]=l(d));return ee(e,t)}function i(){return Object.fromEntries(Object.entries(t).map(([d,f])=>[d,f.selector]))}function s(){return Object.fromEntries(Object.entries(t).map(([d,f])=>[d,f.className]))}function l(c){const m=`chakra-${(["container","root"].includes(c!=null?c:"")?[e]:[e,c]).filter(Boolean).join("__")}`;return{className:m,selector:`.${m}`,toString:()=>c}}return{parts:o,toPart:l,extend:a,selectors:i,classnames:s,get keys(){return Object.keys(t)},__type:{}}}var U9=ee("accordion").parts("root","container","button","panel").extend("icon"),G9=ee("alert").parts("title","description","container").extend("icon","spinner"),K9=ee("avatar").parts("label","badge","container").extend("excessLabel","group"),Y9=ee("breadcrumb").parts("link","item","container").extend("separator");ee("button").parts();var Z9=ee("checkbox").parts("control","icon","container").extend("label");ee("progress").parts("track","filledTrack").extend("label");var X9=ee("drawer").parts("overlay","dialogContainer","dialog").extend("header","closeButton","body","footer"),Q9=ee("editable").parts("preview","input","textarea"),J9=ee("form").parts("container","requiredIndicator","helperText"),e6=ee("formError").parts("text","icon"),t6=ee("input").parts("addon","field","element"),n6=ee("list").parts("container","item","icon"),r6=ee("menu").parts("button","list","item").extend("groupTitle","command","divider"),o6=ee("modal").parts("overlay","dialogContainer","dialog").extend("header","closeButton","body","footer"),a6=ee("numberinput").parts("root","field","stepperGroup","stepper");ee("pininput").parts("field");var i6=ee("popover").parts("content","header","body","footer").extend("popper","arrow","closeButton"),s6=ee("progress").parts("label","filledTrack","track"),l6=ee("radio").parts("container","control","label"),u6=ee("select").parts("field","icon"),c6=ee("slider").parts("container","track","thumb","filledTrack","mark"),d6=ee("stat").parts("container","label","helpText","number","icon"),f6=ee("switch").parts("container","track","thumb"),m6=ee("table").parts("table","thead","tbody","tr","th","td","tfoot","caption"),p6=ee("tabs").parts("root","tab","tablist","tabpanel","tabpanels","indicator"),g6=ee("tag").parts("container","label","closeButton"),h6=ee("card").parts("container","header","body","footer");function br(e,t,n){return Math.min(Math.max(e,n),t)}class y6 extends Error{constructor(t){super(`Failed to parse color: "${t}"`)}}var ia=y6;function gf(e){if(typeof e!="string")throw new ia(e);if(e.trim().toLowerCase()==="transparent")return[0,0,0,0];let t=e.trim();t=_6.test(e)?w6(e):e;const n=S6.exec(t);if(n){const i=Array.from(n).slice(1);return[...i.slice(0,3).map(s=>parseInt(Oa(s,2),16)),parseInt(Oa(i[3]||"f",2),16)/255]}const r=x6.exec(t);if(r){const i=Array.from(r).slice(1);return[...i.slice(0,3).map(s=>parseInt(s,16)),parseInt(i[3]||"ff",16)/255]}const o=C6.exec(t);if(o){const i=Array.from(o).slice(1);return[...i.slice(0,3).map(s=>parseInt(s,10)),parseFloat(i[3]||"1")]}const a=k6.exec(t);if(a){const[i,s,l,u]=Array.from(a).slice(1).map(parseFloat);if(br(0,100,s)!==s)throw new ia(e);if(br(0,100,l)!==l)throw new ia(e);return[...T6(i,s,l),u||1]}throw new ia(e)}function b6(e){let t=5381,n=e.length;for(;n;)t=t*33^e.charCodeAt(--n);return(t>>>0)%2341}const Np=e=>parseInt(e.replace(/_/g,""),36),v6="1q29ehhb 1n09sgk7 1kl1ekf_ _yl4zsno 16z9eiv3 1p29lhp8 _bd9zg04 17u0____ _iw9zhe5 _to73___ _r45e31e _7l6g016 _jh8ouiv _zn3qba8 1jy4zshs 11u87k0u 1ro9yvyo 1aj3xael 1gz9zjz0 _3w8l4xo 1bf1ekf_ _ke3v___ _4rrkb__ 13j776yz _646mbhl _nrjr4__ _le6mbhl 1n37ehkb _m75f91n _qj3bzfz 1939yygw 11i5z6x8 _1k5f8xs 1509441m 15t5lwgf _ae2th1n _tg1ugcv 1lp1ugcv 16e14up_ _h55rw7n _ny9yavn _7a11xb_ 1ih442g9 _pv442g9 1mv16xof 14e6y7tu 1oo9zkds 17d1cisi _4v9y70f _y98m8kc 1019pq0v 12o9zda8 _348j4f4 1et50i2o _8epa8__ _ts6senj 1o350i2o 1mi9eiuo 1259yrp0 1ln80gnw _632xcoy 1cn9zldc _f29edu4 1n490c8q _9f9ziet 1b94vk74 _m49zkct 1kz6s73a 1eu9dtog _q58s1rz 1dy9sjiq __u89jo3 _aj5nkwg _ld89jo3 13h9z6wx _qa9z2ii _l119xgq _bs5arju 1hj4nwk9 1qt4nwk9 1ge6wau6 14j9zlcw 11p1edc_ _ms1zcxe _439shk6 _jt9y70f _754zsow 1la40eju _oq5p___ _x279qkz 1fa5r3rv _yd2d9ip _424tcku _8y1di2_ _zi2uabw _yy7rn9h 12yz980_ __39ljp6 1b59zg0x _n39zfzp 1fy9zest _b33k___ _hp9wq92 1il50hz4 _io472ub _lj9z3eo 19z9ykg0 _8t8iu3a 12b9bl4a 1ak5yw0o _896v4ku _tb8k8lv _s59zi6t _c09ze0p 1lg80oqn 1id9z8wb _238nba5 1kq6wgdi _154zssg _tn3zk49 _da9y6tc 1sg7cv4f _r12jvtt 1gq5fmkz 1cs9rvci _lp9jn1c _xw1tdnb 13f9zje6 16f6973h _vo7ir40 _bt5arjf _rc45e4t _hr4e100 10v4e100 _hc9zke2 _w91egv_ _sj2r1kk 13c87yx8 _vqpds__ _ni8ggk8 _tj9yqfb 1ia2j4r4 _7x9b10u 1fc9ld4j 1eq9zldr _5j9lhpx _ez9zl6o _md61fzm".split(" ").reduce((e,t)=>{const n=Np(t.substring(0,3)),r=Np(t.substring(3)).toString(16);let o="";for(let a=0;a<6-r.length;a++)o+="0";return e[n]=`${o}${r}`,e},{});function w6(e){const t=e.toLowerCase().trim(),n=v6[b6(t)];if(!n)throw new ia(e);return`#${n}`}const Oa=(e,t)=>Array.from(Array(t)).map(()=>e).join(""),S6=new RegExp(`^#${Oa("([a-f0-9])",3)}([a-f0-9])?$`,"i"),x6=new RegExp(`^#${Oa("([a-f0-9]{2})",3)}([a-f0-9]{2})?$`,"i"),C6=new RegExp(`^rgba?\\(\\s*(\\d+)\\s*${Oa(",\\s*(\\d+)\\s*",2)}(?:,\\s*([\\d.]+))?\\s*\\)$`,"i"),k6=/^hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%(?:\s*,\s*([\d.]+))?\s*\)$/i,_6=/^[a-z]+$/i,Bp=e=>Math.round(e*255),T6=(e,t,n)=>{let r=n/100;if(t===0)return[r,r,r].map(Bp);const o=(e%360+360)%360/60,a=(1-Math.abs(2*r-1))*(t/100),i=a*(1-Math.abs(o%2-1));let s=0,l=0,u=0;o>=0&&o<1?(s=a,l=i):o>=1&&o<2?(s=i,l=a):o>=2&&o<3?(l=a,u=i):o>=3&&o<4?(l=i,u=a):o>=4&&o<5?(s=i,u=a):o>=5&&o<6&&(s=a,u=i);const c=r-a/2,d=s+c,f=l+c,m=u+c;return[d,f,m].map(Bp)};function F6(e,t,n,r){return`rgba(${br(0,255,e).toFixed()}, ${br(0,255,t).toFixed()}, ${br(0,255,n).toFixed()}, ${parseFloat(br(0,1,r).toFixed(3))})`}function E6(e,t){const[n,r,o,a]=gf(e);return F6(n,r,o,a-t)}function A6(e){const[t,n,r,o]=gf(e);let a=i=>{const s=br(0,255,i).toString(16);return s.length===1?`0${s}`:s};return`#${a(t)}${a(n)}${a(r)}${o<1?a(Math.round(o*255)):""}`}function P6(e,t,n,r,o){for(t=t.split?t.split("."):t,r=0;r<t.length;r++)e=e?e[t[r]]:o;return e===o?n:e}var q6=e=>Object.keys(e).length===0,Ye=(e,t,n)=>{const r=P6(e,`colors.${t}`,t);try{return A6(r),r}catch{return n!=null?n:"#000000"}},I6=e=>{const[t,n,r]=gf(e);return(t*299+n*587+r*114)/1e3},R6=e=>t=>{const n=Ye(t,e);return I6(n)<128?"dark":"light"},z6=e=>t=>R6(e)(t)==="dark",ko=(e,t)=>n=>{const r=Ye(n,e);return E6(r,1-t)};function Op(e="1rem",t="rgba(255, 255, 255, 0.15)"){return{backgroundImage:`linear-gradient(
    45deg,
    ${t} 25%,
    transparent 25%,
    transparent 50%,
    ${t} 50%,
    ${t} 75%,
    transparent 75%,
    transparent
  )`,backgroundSize:`${e} ${e}`}}var M6=()=>`#${Math.floor(Math.random()*16777215).toString(16).padEnd(6,"0")}`;function V6(e){const t=M6();return!e||q6(e)?t:e.string&&e.colors?j6(e.string,e.colors):e.string&&!e.colors?L6(e.string):e.colors&&!e.string?N6(e.colors):t}function L6(e){let t=0;if(e.length===0)return t.toString();for(let r=0;r<e.length;r+=1)t=e.charCodeAt(r)+((t<<5)-t),t=t&t;let n="#";for(let r=0;r<3;r+=1)n+=`00${(t>>r*8&255).toString(16)}`.substr(-2);return n}function j6(e,t){let n=0;if(e.length===0)return t[0];for(let r=0;r<e.length;r+=1)n=e.charCodeAt(r)+((n<<5)-n),n=n&n;return n=(n%t.length+t.length)%t.length,t[n]}function N6(e){return e[Math.floor(Math.random()*e.length)]}function N(e,t){return n=>n.colorMode==="dark"?t:e}function hf(e){const{orientation:t,vertical:n,horizontal:r}=e;return t?t==="vertical"?n:r:{}}function B6(e){const t=typeof e;return e!=null&&(t==="object"||t==="function")&&!Array.isArray(e)}function Fy(e){return B6(e)&&e.reference?e.reference:String(e)}var Ll=(e,...t)=>t.map(Fy).join(` ${e} `).replace(/calc/g,""),Dp=(...e)=>`calc(${Ll("+",...e)})`,$p=(...e)=>`calc(${Ll("-",...e)})`,Vc=(...e)=>`calc(${Ll("*",...e)})`,Wp=(...e)=>`calc(${Ll("/",...e)})`,Hp=e=>{const t=Fy(e);return t!=null&&!Number.isNaN(parseFloat(t))?String(t).startsWith("-")?String(t).slice(1):`-${t}`:Vc(t,-1)},yn=Object.assign(e=>({add:(...t)=>yn(Dp(e,...t)),subtract:(...t)=>yn($p(e,...t)),multiply:(...t)=>yn(Vc(e,...t)),divide:(...t)=>yn(Wp(e,...t)),negate:()=>yn(Hp(e)),toString:()=>e.toString()}),{add:Dp,subtract:$p,multiply:Vc,divide:Wp,negate:Hp});function O6(e){return!Number.isInteger(parseFloat(e.toString()))}function D6(e,t="-"){return e.replace(/\s+/g,t)}function Ey(e){const t=D6(e.toString());return t.includes("\\.")?e:O6(e)?t.replace(".","\\."):e}function $6(e,t=""){return[t,Ey(e)].filter(Boolean).join("-")}function W6(e,t){return`var(${Ey(e)}${t?`, ${t}`:""})`}function H6(e,t=""){return`--${$6(e,t)}`}function Ie(e,t){const n=H6(e,t==null?void 0:t.prefix);return{variable:n,reference:W6(n,U6(t==null?void 0:t.fallback))}}function U6(e){return typeof e=="string"?e:e==null?void 0:e.reference}var{definePartsStyle:G6,defineMultiStyleConfig:K6}=ce(U9.keys),Y6={borderTopWidth:"1px",borderColor:"inherit",_last:{borderBottomWidth:"1px"}},Z6={transitionProperty:"common",transitionDuration:"normal",fontSize:"md",_focusVisible:{boxShadow:"outline"},_hover:{bg:"blackAlpha.50"},_disabled:{opacity:.4,cursor:"not-allowed"},px:"4",py:"2"},X6={pt:"2",px:"4",pb:"5"},Q6={fontSize:"1.25em"},J6=G6({container:Y6,button:Z6,panel:X6,icon:Q6}),e4=K6({baseStyle:J6}),{definePartsStyle:pi,defineMultiStyleConfig:t4}=ce(G9.keys),mt=re("alert-fg"),Cn=re("alert-bg"),n4=pi({container:{bg:Cn.reference,px:"4",py:"3"},title:{fontWeight:"bold",lineHeight:"6",marginEnd:"2"},description:{lineHeight:"6"},icon:{color:mt.reference,flexShrink:0,marginEnd:"3",w:"5",h:"6"},spinner:{color:mt.reference,flexShrink:0,marginEnd:"3",w:"5",h:"5"}});function yf(e){const{theme:t,colorScheme:n}=e,r=ko(`${n}.200`,.16)(t);return{light:`colors.${n}.100`,dark:r}}var r4=pi(e=>{const{colorScheme:t}=e,n=yf(e);return{container:{[mt.variable]:`colors.${t}.500`,[Cn.variable]:n.light,_dark:{[mt.variable]:`colors.${t}.200`,[Cn.variable]:n.dark}}}}),o4=pi(e=>{const{colorScheme:t}=e,n=yf(e);return{container:{[mt.variable]:`colors.${t}.500`,[Cn.variable]:n.light,_dark:{[mt.variable]:`colors.${t}.200`,[Cn.variable]:n.dark},paddingStart:"3",borderStartWidth:"4px",borderStartColor:mt.reference}}}),a4=pi(e=>{const{colorScheme:t}=e,n=yf(e);return{container:{[mt.variable]:`colors.${t}.500`,[Cn.variable]:n.light,_dark:{[mt.variable]:`colors.${t}.200`,[Cn.variable]:n.dark},pt:"2",borderTopWidth:"4px",borderTopColor:mt.reference}}}),i4=pi(e=>{const{colorScheme:t}=e;return{container:{[mt.variable]:"colors.white",[Cn.variable]:`colors.${t}.500`,_dark:{[mt.variable]:"colors.gray.900",[Cn.variable]:`colors.${t}.200`},color:mt.reference}}}),s4={subtle:r4,"left-accent":o4,"top-accent":a4,solid:i4},l4=t4({baseStyle:n4,variants:s4,defaultProps:{variant:"subtle",colorScheme:"blue"}}),Ay={px:"1px",.5:"0.125rem",1:"0.25rem",1.5:"0.375rem",2:"0.5rem",2.5:"0.625rem",3:"0.75rem",3.5:"0.875rem",4:"1rem",5:"1.25rem",6:"1.5rem",7:"1.75rem",8:"2rem",9:"2.25rem",10:"2.5rem",12:"3rem",14:"3.5rem",16:"4rem",20:"5rem",24:"6rem",28:"7rem",32:"8rem",36:"9rem",40:"10rem",44:"11rem",48:"12rem",52:"13rem",56:"14rem",60:"15rem",64:"16rem",72:"18rem",80:"20rem",96:"24rem"},u4={max:"max-content",min:"min-content",full:"100%","3xs":"14rem","2xs":"16rem",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem","8xl":"90rem",prose:"60ch"},c4={sm:"640px",md:"768px",lg:"1024px",xl:"1280px"},d4={...Ay,...u4,container:c4},Py=d4,f4=e=>typeof e=="function";function Ze(e,...t){return f4(e)?e(...t):e}var{definePartsStyle:qy,defineMultiStyleConfig:m4}=ce(K9.keys),so=re("avatar-border-color"),Eu=re("avatar-bg"),p4={borderRadius:"full",border:"0.2em solid",[so.variable]:"white",_dark:{[so.variable]:"colors.gray.800"},borderColor:so.reference},g4={[Eu.variable]:"colors.gray.200",_dark:{[Eu.variable]:"colors.whiteAlpha.400"},bgColor:Eu.reference},Up=re("avatar-background"),h4=e=>{const{name:t,theme:n}=e,r=t?V6({string:t}):"colors.gray.400",o=z6(r)(n);let a="white";return o||(a="gray.800"),{bg:Up.reference,"&:not([data-loaded])":{[Up.variable]:r},color:a,[so.variable]:"colors.white",_dark:{[so.variable]:"colors.gray.800"},borderColor:so.reference,verticalAlign:"top"}},y4=qy(e=>({badge:Ze(p4,e),excessLabel:Ze(g4,e),container:Ze(h4,e)}));function qn(e){const t=e!=="100%"?Py[e]:void 0;return qy({container:{width:e,height:e,fontSize:`calc(${t!=null?t:e} / 2.5)`},excessLabel:{width:e,height:e},label:{fontSize:`calc(${t!=null?t:e} / 2.5)`,lineHeight:e!=="100%"?t!=null?t:e:void 0}})}var b4={"2xs":qn(4),xs:qn(6),sm:qn(8),md:qn(12),lg:qn(16),xl:qn(24),"2xl":qn(32),full:qn("100%")},v4=m4({baseStyle:y4,sizes:b4,defaultProps:{size:"md"}}),w4={px:1,textTransform:"uppercase",fontSize:"xs",borderRadius:"sm",fontWeight:"bold"},lo=re("badge-bg"),nn=re("badge-color"),S4=e=>{const{colorScheme:t,theme:n}=e,r=ko(`${t}.500`,.6)(n);return{[lo.variable]:`colors.${t}.500`,[nn.variable]:"colors.white",_dark:{[lo.variable]:r,[nn.variable]:"colors.whiteAlpha.800"},bg:lo.reference,color:nn.reference}},x4=e=>{const{colorScheme:t,theme:n}=e,r=ko(`${t}.200`,.16)(n);return{[lo.variable]:`colors.${t}.100`,[nn.variable]:`colors.${t}.800`,_dark:{[lo.variable]:r,[nn.variable]:`colors.${t}.200`},bg:lo.reference,color:nn.reference}},C4=e=>{const{colorScheme:t,theme:n}=e,r=ko(`${t}.200`,.8)(n);return{[nn.variable]:`colors.${t}.500`,_dark:{[nn.variable]:r},color:nn.reference,boxShadow:`inset 0 0 0px 1px ${nn.reference}`}},k4={solid:S4,subtle:x4,outline:C4},ma={baseStyle:w4,variants:k4,defaultProps:{variant:"subtle",colorScheme:"gray"}},{defineMultiStyleConfig:_4,definePartsStyle:T4}=ce(Y9.keys),F4={transitionProperty:"common",transitionDuration:"fast",transitionTimingFunction:"ease-out",cursor:"pointer",textDecoration:"none",outline:"none",color:"inherit",_hover:{textDecoration:"underline"},_focusVisible:{boxShadow:"outline"}},E4=T4({link:F4}),A4=_4({baseStyle:E4}),P4={lineHeight:"1.2",borderRadius:"md",fontWeight:"semibold",transitionProperty:"common",transitionDuration:"normal",_focusVisible:{boxShadow:"outline"},_disabled:{opacity:.4,cursor:"not-allowed",boxShadow:"none"},_hover:{_disabled:{bg:"initial"}}},Iy=e=>{const{colorScheme:t,theme:n}=e;if(t==="gray")return{color:N("inherit","whiteAlpha.900")(e),_hover:{bg:N("gray.100","whiteAlpha.200")(e)},_active:{bg:N("gray.200","whiteAlpha.300")(e)}};const r=ko(`${t}.200`,.12)(n),o=ko(`${t}.200`,.24)(n);return{color:N(`${t}.600`,`${t}.200`)(e),bg:"transparent",_hover:{bg:N(`${t}.50`,r)(e)},_active:{bg:N(`${t}.100`,o)(e)}}},q4=e=>{const{colorScheme:t}=e,n=N("gray.200","whiteAlpha.300")(e);return{border:"1px solid",borderColor:t==="gray"?n:"currentColor",".chakra-button__group[data-attached][data-orientation=horizontal] > &:not(:last-of-type)":{marginEnd:"-1px"},".chakra-button__group[data-attached][data-orientation=vertical] > &:not(:last-of-type)":{marginBottom:"-1px"},...Ze(Iy,e)}},I4={yellow:{bg:"yellow.400",color:"black",hoverBg:"yellow.500",activeBg:"yellow.600"},cyan:{bg:"cyan.400",color:"black",hoverBg:"cyan.500",activeBg:"cyan.600"}},R4=e=>{var s;const{colorScheme:t}=e;if(t==="gray"){const l=N("gray.100","whiteAlpha.200")(e);return{bg:l,_hover:{bg:N("gray.200","whiteAlpha.300")(e),_disabled:{bg:l}},_active:{bg:N("gray.300","whiteAlpha.400")(e)}}}const{bg:n=`${t}.500`,color:r="white",hoverBg:o=`${t}.600`,activeBg:a=`${t}.700`}=(s=I4[t])!=null?s:{},i=N(n,`${t}.200`)(e);return{bg:i,color:N(r,"gray.800")(e),_hover:{bg:N(o,`${t}.300`)(e),_disabled:{bg:i}},_active:{bg:N(a,`${t}.400`)(e)}}},z4=e=>{const{colorScheme:t}=e;return{padding:0,height:"auto",lineHeight:"normal",verticalAlign:"baseline",color:N(`${t}.500`,`${t}.200`)(e),_hover:{textDecoration:"underline",_disabled:{textDecoration:"none"}},_active:{color:N(`${t}.700`,`${t}.500`)(e)}}},M4={bg:"none",color:"inherit",display:"inline",lineHeight:"inherit",m:"0",p:"0"},V4={ghost:Iy,outline:q4,solid:R4,link:z4,unstyled:M4},L4={lg:{h:"12",minW:"12",fontSize:"lg",px:"6"},md:{h:"10",minW:"10",fontSize:"md",px:"4"},sm:{h:"8",minW:"8",fontSize:"sm",px:"3"},xs:{h:"6",minW:"6",fontSize:"xs",px:"2"}},j4={baseStyle:P4,variants:V4,sizes:L4,defaultProps:{variant:"solid",size:"md",colorScheme:"gray"}},{definePartsStyle:Cr,defineMultiStyleConfig:N4}=ce(h6.keys),Rs=re("card-bg"),uo=re("card-padding"),B4=Cr({container:{[Rs.variable]:"chakra-body-bg",backgroundColor:Rs.reference,color:"chakra-body-text"},body:{padding:uo.reference,flex:"1 1 0%"},header:{padding:uo.reference},footer:{padding:uo.reference}}),O4={sm:Cr({container:{borderRadius:"base",[uo.variable]:"space.3"}}),md:Cr({container:{borderRadius:"md",[uo.variable]:"space.5"}}),lg:Cr({container:{borderRadius:"xl",[uo.variable]:"space.7"}})},D4={elevated:Cr({container:{boxShadow:"base",_dark:{[Rs.variable]:"colors.gray.700"}}}),outline:Cr({container:{borderWidth:"1px",borderColor:"chakra-border-color"}}),filled:Cr({container:{[Rs.variable]:"colors.chakra-subtle-bg"}}),unstyled:{body:{padding:0},header:{padding:0},footer:{padding:0}}},$4=N4({baseStyle:B4,variants:D4,sizes:O4,defaultProps:{variant:"elevated",size:"md"}}),{definePartsStyle:gs,defineMultiStyleConfig:W4}=ce(Z9.keys),pa=re("checkbox-size"),H4=e=>{const{colorScheme:t}=e;return{w:pa.reference,h:pa.reference,transitionProperty:"box-shadow",transitionDuration:"normal",border:"2px solid",borderRadius:"sm",borderColor:"inherit",color:"white",_checked:{bg:N(`${t}.500`,`${t}.200`)(e),borderColor:N(`${t}.500`,`${t}.200`)(e),color:N("white","gray.900")(e),_hover:{bg:N(`${t}.600`,`${t}.300`)(e),borderColor:N(`${t}.600`,`${t}.300`)(e)},_disabled:{borderColor:N("gray.200","transparent")(e),bg:N("gray.200","whiteAlpha.300")(e),color:N("gray.500","whiteAlpha.500")(e)}},_indeterminate:{bg:N(`${t}.500`,`${t}.200`)(e),borderColor:N(`${t}.500`,`${t}.200`)(e),color:N("white","gray.900")(e)},_disabled:{bg:N("gray.100","whiteAlpha.100")(e),borderColor:N("gray.100","transparent")(e)},_focusVisible:{boxShadow:"outline"},_invalid:{borderColor:N("red.500","red.300")(e)}}},U4={_disabled:{cursor:"not-allowed"}},G4={userSelect:"none",_disabled:{opacity:.4}},K4={transitionProperty:"transform",transitionDuration:"normal"},Y4=gs(e=>({icon:K4,container:U4,control:Ze(H4,e),label:G4})),Z4={sm:gs({control:{[pa.variable]:"sizes.3"},label:{fontSize:"sm"},icon:{fontSize:"3xs"}}),md:gs({control:{[pa.variable]:"sizes.4"},label:{fontSize:"md"},icon:{fontSize:"2xs"}}),lg:gs({control:{[pa.variable]:"sizes.5"},label:{fontSize:"lg"},icon:{fontSize:"2xs"}})},zs=W4({baseStyle:Y4,sizes:Z4,defaultProps:{size:"md",colorScheme:"blue"}}),ga=Ie("close-button-size"),Go=Ie("close-button-bg"),X4={w:[ga.reference],h:[ga.reference],borderRadius:"md",transitionProperty:"common",transitionDuration:"normal",_disabled:{opacity:.4,cursor:"not-allowed",boxShadow:"none"},_hover:{[Go.variable]:"colors.blackAlpha.100",_dark:{[Go.variable]:"colors.whiteAlpha.100"}},_active:{[Go.variable]:"colors.blackAlpha.200",_dark:{[Go.variable]:"colors.whiteAlpha.200"}},_focusVisible:{boxShadow:"outline"},bg:Go.reference},Q4={lg:{[ga.variable]:"sizes.10",fontSize:"md"},md:{[ga.variable]:"sizes.8",fontSize:"xs"},sm:{[ga.variable]:"sizes.6",fontSize:"2xs"}},J4={baseStyle:X4,sizes:Q4,defaultProps:{size:"md"}},{variants:eS,defaultProps:tS}=ma,nS={fontFamily:"mono",fontSize:"sm",px:"0.2em",borderRadius:"sm"},rS={baseStyle:nS,variants:eS,defaultProps:tS},oS={w:"100%",mx:"auto",maxW:"prose",px:"4"},aS={baseStyle:oS},iS={opacity:.6,borderColor:"inherit"},sS={borderStyle:"solid"},lS={borderStyle:"dashed"},uS={solid:sS,dashed:lS},cS={baseStyle:iS,variants:uS,defaultProps:{variant:"solid"}},{definePartsStyle:Lc,defineMultiStyleConfig:dS}=ce(X9.keys),Au=re("drawer-bg"),Pu=re("drawer-box-shadow");function Or(e){return Lc(e==="full"?{dialog:{maxW:"100vw",h:"100vh"}}:{dialog:{maxW:e}})}var fS={bg:"blackAlpha.600",zIndex:"overlay"},mS={display:"flex",zIndex:"modal",justifyContent:"center"},pS=e=>{const{isFullHeight:t}=e;return{...t&&{height:"100vh"},zIndex:"modal",maxH:"100vh",color:"inherit",[Au.variable]:"colors.white",[Pu.variable]:"shadows.lg",_dark:{[Au.variable]:"colors.gray.700",[Pu.variable]:"shadows.dark-lg"},bg:Au.reference,boxShadow:Pu.reference}},gS={px:"6",py:"4",fontSize:"xl",fontWeight:"semibold"},hS={position:"absolute",top:"2",insetEnd:"3"},yS={px:"6",py:"2",flex:"1",overflow:"auto"},bS={px:"6",py:"4"},vS=Lc(e=>({overlay:fS,dialogContainer:mS,dialog:Ze(pS,e),header:gS,closeButton:hS,body:yS,footer:bS})),wS={xs:Or("xs"),sm:Or("md"),md:Or("lg"),lg:Or("2xl"),xl:Or("4xl"),full:Or("full")},SS=dS({baseStyle:vS,sizes:wS,defaultProps:{size:"xs"}}),{definePartsStyle:xS,defineMultiStyleConfig:CS}=ce(Q9.keys),kS={borderRadius:"md",py:"1",transitionProperty:"common",transitionDuration:"normal"},_S={borderRadius:"md",py:"1",transitionProperty:"common",transitionDuration:"normal",width:"full",_focusVisible:{boxShadow:"outline"},_placeholder:{opacity:.6}},TS={borderRadius:"md",py:"1",transitionProperty:"common",transitionDuration:"normal",width:"full",_focusVisible:{boxShadow:"outline"},_placeholder:{opacity:.6}},FS=xS({preview:kS,input:_S,textarea:TS}),ES=CS({baseStyle:FS}),{definePartsStyle:AS,defineMultiStyleConfig:PS}=ce(J9.keys),co=re("form-control-color"),qS={marginStart:"1",[co.variable]:"colors.red.500",_dark:{[co.variable]:"colors.red.300"},color:co.reference},IS={mt:"2",[co.variable]:"colors.gray.600",_dark:{[co.variable]:"colors.whiteAlpha.600"},color:co.reference,lineHeight:"normal",fontSize:"sm"},RS=AS({container:{width:"100%",position:"relative"},requiredIndicator:qS,helperText:IS}),zS=PS({baseStyle:RS}),{definePartsStyle:MS,defineMultiStyleConfig:VS}=ce(e6.keys),fo=re("form-error-color"),LS={[fo.variable]:"colors.red.500",_dark:{[fo.variable]:"colors.red.300"},color:fo.reference,mt:"2",fontSize:"sm",lineHeight:"normal"},jS={marginEnd:"0.5em",[fo.variable]:"colors.red.500",_dark:{[fo.variable]:"colors.red.300"},color:fo.reference},NS=MS({text:LS,icon:jS}),BS=VS({baseStyle:NS}),OS={fontSize:"md",marginEnd:"3",mb:"2",fontWeight:"medium",transitionProperty:"common",transitionDuration:"normal",opacity:1,_disabled:{opacity:.4}},DS={baseStyle:OS},$S={fontFamily:"heading",fontWeight:"bold"},WS={"4xl":{fontSize:["6xl",null,"7xl"],lineHeight:1},"3xl":{fontSize:["5xl",null,"6xl"],lineHeight:1},"2xl":{fontSize:["4xl",null,"5xl"],lineHeight:[1.2,null,1]},xl:{fontSize:["3xl",null,"4xl"],lineHeight:[1.33,null,1.2]},lg:{fontSize:["2xl",null,"3xl"],lineHeight:[1.33,null,1.2]},md:{fontSize:"xl",lineHeight:1.2},sm:{fontSize:"md",lineHeight:1.2},xs:{fontSize:"sm",lineHeight:1.2}},HS={baseStyle:$S,sizes:WS,defaultProps:{size:"xl"}},{definePartsStyle:bn,defineMultiStyleConfig:US}=ce(t6.keys),GS=bn({field:{width:"100%",minWidth:0,outline:0,position:"relative",appearance:"none",transitionProperty:"common",transitionDuration:"normal",_disabled:{opacity:.4,cursor:"not-allowed"}}}),In={lg:{fontSize:"lg",px:"4",h:"12",borderRadius:"md"},md:{fontSize:"md",px:"4",h:"10",borderRadius:"md"},sm:{fontSize:"sm",px:"3",h:"8",borderRadius:"sm"},xs:{fontSize:"xs",px:"2",h:"6",borderRadius:"sm"}},KS={lg:bn({field:In.lg,addon:In.lg}),md:bn({field:In.md,addon:In.md}),sm:bn({field:In.sm,addon:In.sm}),xs:bn({field:In.xs,addon:In.xs})};function bf(e){const{focusBorderColor:t,errorBorderColor:n}=e;return{focusBorderColor:t||N("blue.500","blue.300")(e),errorBorderColor:n||N("red.500","red.300")(e)}}var YS=bn(e=>{const{theme:t}=e,{focusBorderColor:n,errorBorderColor:r}=bf(e);return{field:{border:"1px solid",borderColor:"inherit",bg:"inherit",_hover:{borderColor:N("gray.300","whiteAlpha.400")(e)},_readOnly:{boxShadow:"none !important",userSelect:"all"},_invalid:{borderColor:Ye(t,r),boxShadow:`0 0 0 1px ${Ye(t,r)}`},_focusVisible:{zIndex:1,borderColor:Ye(t,n),boxShadow:`0 0 0 1px ${Ye(t,n)}`}},addon:{border:"1px solid",borderColor:N("inherit","whiteAlpha.50")(e),bg:N("gray.100","whiteAlpha.300")(e)}}}),ZS=bn(e=>{const{theme:t}=e,{focusBorderColor:n,errorBorderColor:r}=bf(e);return{field:{border:"2px solid",borderColor:"transparent",bg:N("gray.100","whiteAlpha.50")(e),_hover:{bg:N("gray.200","whiteAlpha.100")(e)},_readOnly:{boxShadow:"none !important",userSelect:"all"},_invalid:{borderColor:Ye(t,r)},_focusVisible:{bg:"transparent",borderColor:Ye(t,n)}},addon:{border:"2px solid",borderColor:"transparent",bg:N("gray.100","whiteAlpha.50")(e)}}}),XS=bn(e=>{const{theme:t}=e,{focusBorderColor:n,errorBorderColor:r}=bf(e);return{field:{borderBottom:"1px solid",borderColor:"inherit",borderRadius:"0",px:"0",bg:"transparent",_readOnly:{boxShadow:"none !important",userSelect:"all"},_invalid:{borderColor:Ye(t,r),boxShadow:`0px 1px 0px 0px ${Ye(t,r)}`},_focusVisible:{borderColor:Ye(t,n),boxShadow:`0px 1px 0px 0px ${Ye(t,n)}`}},addon:{borderBottom:"2px solid",borderColor:"inherit",borderRadius:"0",px:"0",bg:"transparent"}}}),QS=bn({field:{bg:"transparent",px:"0",height:"auto"},addon:{bg:"transparent",px:"0",height:"auto"}}),JS={outline:YS,filled:ZS,flushed:XS,unstyled:QS},X=US({baseStyle:GS,sizes:KS,variants:JS,defaultProps:{size:"md",variant:"outline"}}),qu=re("kbd-bg"),ex={[qu.variable]:"colors.gray.100",_dark:{[qu.variable]:"colors.whiteAlpha.100"},bg:qu.reference,borderRadius:"md",borderWidth:"1px",borderBottomWidth:"3px",fontSize:"0.8em",fontWeight:"bold",lineHeight:"normal",px:"0.4em",whiteSpace:"nowrap"},tx={baseStyle:ex},nx={transitionProperty:"common",transitionDuration:"fast",transitionTimingFunction:"ease-out",cursor:"pointer",textDecoration:"none",outline:"none",color:"inherit",_hover:{textDecoration:"underline"},_focusVisible:{boxShadow:"outline"}},rx={baseStyle:nx},{defineMultiStyleConfig:ox,definePartsStyle:ax}=ce(n6.keys),ix={marginEnd:"2",display:"inline",verticalAlign:"text-bottom"},sx=ax({icon:ix}),lx=ox({baseStyle:sx}),{defineMultiStyleConfig:ux,definePartsStyle:cx}=ce(r6.keys),Xt=re("menu-bg"),Iu=re("menu-shadow"),dx={[Xt.variable]:"#fff",[Iu.variable]:"shadows.sm",_dark:{[Xt.variable]:"colors.gray.700",[Iu.variable]:"shadows.dark-lg"},color:"inherit",minW:"3xs",py:"2",zIndex:1,borderRadius:"md",borderWidth:"1px",bg:Xt.reference,boxShadow:Iu.reference},fx={py:"1.5",px:"3",transitionProperty:"background",transitionDuration:"ultra-fast",transitionTimingFunction:"ease-in",_focus:{[Xt.variable]:"colors.gray.100",_dark:{[Xt.variable]:"colors.whiteAlpha.100"}},_active:{[Xt.variable]:"colors.gray.200",_dark:{[Xt.variable]:"colors.whiteAlpha.200"}},_expanded:{[Xt.variable]:"colors.gray.100",_dark:{[Xt.variable]:"colors.whiteAlpha.100"}},_disabled:{opacity:.4,cursor:"not-allowed"},bg:Xt.reference},mx={mx:4,my:2,fontWeight:"semibold",fontSize:"sm"},px={opacity:.6},gx={border:0,borderBottom:"1px solid",borderColor:"inherit",my:"2",opacity:.6},hx={transitionProperty:"common",transitionDuration:"normal"},yx=cx({button:hx,list:dx,item:fx,groupTitle:mx,command:px,divider:gx}),bx=ux({baseStyle:yx}),{defineMultiStyleConfig:vx,definePartsStyle:jc}=ce(o6.keys),wx={bg:"blackAlpha.600",zIndex:"modal"},Sx=e=>{const{isCentered:t,scrollBehavior:n}=e;return{display:"flex",zIndex:"modal",justifyContent:"center",alignItems:t?"center":"flex-start",overflow:n==="inside"?"hidden":"auto",overscrollBehaviorY:"none"}},xx=e=>{const{scrollBehavior:t}=e;return{borderRadius:"md",bg:N("white","gray.700")(e),color:"inherit",my:"16",zIndex:"modal",maxH:t==="inside"?"calc(100% - 7.5rem)":void 0,boxShadow:N("lg","dark-lg")(e)}},Cx={px:"6",py:"4",fontSize:"xl",fontWeight:"semibold"},kx={position:"absolute",top:"2",insetEnd:"3"},_x=e=>{const{scrollBehavior:t}=e;return{px:"6",py:"2",flex:"1",overflow:t==="inside"?"auto":void 0}},Tx={px:"6",py:"4"},Fx=jc(e=>({overlay:wx,dialogContainer:Ze(Sx,e),dialog:Ze(xx,e),header:Cx,closeButton:kx,body:Ze(_x,e),footer:Tx}));function Rt(e){return jc(e==="full"?{dialog:{maxW:"100vw",minH:"$100vh",my:"0",borderRadius:"0"}}:{dialog:{maxW:e}})}var Ex={xs:Rt("xs"),sm:Rt("sm"),md:Rt("md"),lg:Rt("lg"),xl:Rt("xl"),"2xl":Rt("2xl"),"3xl":Rt("3xl"),"4xl":Rt("4xl"),"5xl":Rt("5xl"),"6xl":Rt("6xl"),full:Rt("full")},Ax=vx({baseStyle:Fx,sizes:Ex,defaultProps:{size:"md"}}),Px={letterSpacings:{tighter:"-0.05em",tight:"-0.025em",normal:"0",wide:"0.025em",wider:"0.05em",widest:"0.1em"},lineHeights:{normal:"normal",none:1,shorter:1.25,short:1.375,base:1.5,tall:1.625,taller:"2",3:".75rem",4:"1rem",5:"1.25rem",6:"1.5rem",7:"1.75rem",8:"2rem",9:"2.25rem",10:"2.5rem"},fontWeights:{hairline:100,thin:200,light:300,normal:400,medium:500,semibold:600,bold:700,extrabold:800,black:900},fonts:{heading:'-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',body:'-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',mono:'SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace'},fontSizes:{"3xs":"0.45rem","2xs":"0.625rem",xs:"0.75rem",sm:"0.875rem",md:"1rem",lg:"1.125rem",xl:"1.25rem","2xl":"1.5rem","3xl":"1.875rem","4xl":"2.25rem","5xl":"3rem","6xl":"3.75rem","7xl":"4.5rem","8xl":"6rem","9xl":"8rem"}},Ry=Px,{defineMultiStyleConfig:qx,definePartsStyle:zy}=ce(a6.keys),vf=Ie("number-input-stepper-width"),My=Ie("number-input-input-padding"),Ix=yn(vf).add("0.5rem").toString(),Ru=Ie("number-input-bg"),zu=Ie("number-input-color"),Mu=Ie("number-input-border-color"),Rx={[vf.variable]:"sizes.6",[My.variable]:Ix},zx=e=>{var n;var t;return(n=(t=Ze(X.baseStyle,e))==null?void 0:t.field)!=null?n:{}},Mx={width:vf.reference},Vx={borderStart:"1px solid",borderStartColor:Mu.reference,color:zu.reference,bg:Ru.reference,[zu.variable]:"colors.chakra-body-text",[Mu.variable]:"colors.chakra-border-color",_dark:{[zu.variable]:"colors.whiteAlpha.800",[Mu.variable]:"colors.whiteAlpha.300"},_active:{[Ru.variable]:"colors.gray.200",_dark:{[Ru.variable]:"colors.whiteAlpha.300"}},_disabled:{opacity:.4,cursor:"not-allowed"}},Lx=zy(e=>{var t;return{root:Rx,field:(t=Ze(zx,e))!=null?t:{},stepperGroup:Mx,stepper:Vx}});function Vi(e){var s;var t,n;const r=(t=X.sizes)==null?void 0:t[e],o={lg:"md",md:"md",sm:"sm",xs:"sm"},a=(s=(n=r.field)==null?void 0:n.fontSize)!=null?s:"md",i=Ry.fontSizes[a];return zy({field:{...r.field,paddingInlineEnd:My.reference,verticalAlign:"top"},stepper:{fontSize:yn(i).multiply(.75).toString(),_first:{borderTopEndRadius:o[e]},_last:{borderBottomEndRadius:o[e],mt:"-1px",borderTopWidth:1}}})}var jx={xs:Vi("xs"),sm:Vi("sm"),md:Vi("md"),lg:Vi("lg")},Nx=qx({baseStyle:Lx,sizes:jx,variants:X.variants,defaultProps:X.defaultProps}),Gp,Bx={...(Gp=X.baseStyle)==null?void 0:Gp.field,textAlign:"center"},Ox={lg:{fontSize:"lg",w:12,h:12,borderRadius:"md"},md:{fontSize:"md",w:10,h:10,borderRadius:"md"},sm:{fontSize:"sm",w:8,h:8,borderRadius:"sm"},xs:{fontSize:"xs",w:6,h:6,borderRadius:"sm"}},Kp,Mh,Dx={outline:e=>{var r;var t,n;return(r=(n=Ze((t=X.variants)==null?void 0:t.outline,e))==null?void 0:n.field)!=null?r:{}},flushed:e=>{var r;var t,n;return(r=(n=Ze((t=X.variants)==null?void 0:t.flushed,e))==null?void 0:n.field)!=null?r:{}},filled:e=>{var r;var t,n;return(r=(n=Ze((t=X.variants)==null?void 0:t.filled,e))==null?void 0:n.field)!=null?r:{}},unstyled:(Mh=(Kp=X.variants)==null?void 0:Kp.unstyled.field)!=null?Mh:{}},$x={baseStyle:Bx,sizes:Ox,variants:Dx,defaultProps:X.defaultProps},{defineMultiStyleConfig:Wx,definePartsStyle:Hx}=ce(i6.keys),Li=Ie("popper-bg"),Ux=Ie("popper-arrow-bg"),Yp=Ie("popper-arrow-shadow-color"),Gx={zIndex:10},Kx={[Li.variable]:"colors.white",bg:Li.reference,[Ux.variable]:Li.reference,[Yp.variable]:"colors.gray.200",_dark:{[Li.variable]:"colors.gray.700",[Yp.variable]:"colors.whiteAlpha.300"},width:"xs",border:"1px solid",borderColor:"inherit",borderRadius:"md",boxShadow:"sm",zIndex:"inherit",_focusVisible:{outline:0,boxShadow:"outline"}},Yx={px:3,py:2,borderBottomWidth:"1px"},Zx={px:3,py:2},Xx={px:3,py:2,borderTopWidth:"1px"},Qx={position:"absolute",borderRadius:"md",top:1,insetEnd:2,padding:2},Jx=Hx({popper:Gx,content:Kx,header:Yx,body:Zx,footer:Xx,closeButton:Qx}),e8=Wx({baseStyle:Jx}),{defineMultiStyleConfig:t8,definePartsStyle:sa}=ce(s6.keys),n8=e=>{const{colorScheme:t,theme:n,isIndeterminate:r,hasStripe:o}=e,a=N(Op(),Op("1rem","rgba(0,0,0,0.1)"))(e),i=N(`${t}.500`,`${t}.200`)(e),s=`linear-gradient(
    to right,
    transparent 0%,
    ${Ye(n,i)} 50%,
    transparent 100%
  )`;return{...!r&&o&&a,...r?{bgImage:s}:{bgColor:i}}},r8={lineHeight:"1",fontSize:"0.25em",fontWeight:"bold",color:"white"},o8=e=>({bg:N("gray.100","whiteAlpha.300")(e)}),a8=e=>({transitionProperty:"common",transitionDuration:"slow",...n8(e)}),i8=sa(e=>({label:r8,filledTrack:a8(e),track:o8(e)})),s8={xs:sa({track:{h:"1"}}),sm:sa({track:{h:"2"}}),md:sa({track:{h:"3"}}),lg:sa({track:{h:"4"}})},l8=t8({sizes:s8,baseStyle:i8,defaultProps:{size:"md",colorScheme:"blue"}}),{defineMultiStyleConfig:u8,definePartsStyle:hs}=ce(l6.keys),c8=e=>{var t;const n=(t=Ze(zs.baseStyle,e))==null?void 0:t.control;return{...n,borderRadius:"full",_checked:{...n==null?void 0:n._checked,_before:{content:'""',display:"inline-block",pos:"relative",w:"50%",h:"50%",borderRadius:"50%",bg:"currentColor"}}}},d8=hs(e=>{var t,n,r,o;return{label:(n=(t=zs).baseStyle)==null?void 0:n.call(t,e).label,container:(o=(r=zs).baseStyle)==null?void 0:o.call(r,e).container,control:c8(e)}}),f8={md:hs({control:{w:"4",h:"4"},label:{fontSize:"md"}}),lg:hs({control:{w:"5",h:"5"},label:{fontSize:"lg"}}),sm:hs({control:{width:"3",height:"3"},label:{fontSize:"sm"}})},m8=u8({baseStyle:d8,sizes:f8,defaultProps:{size:"md",colorScheme:"blue"}}),{defineMultiStyleConfig:p8,definePartsStyle:g8}=ce(u6.keys),ji=re("select-bg"),Zp,h8={...(Zp=X.baseStyle)==null?void 0:Zp.field,appearance:"none",paddingBottom:"1px",lineHeight:"normal",bg:ji.reference,[ji.variable]:"colors.white",_dark:{[ji.variable]:"colors.gray.700"},"> option, > optgroup":{bg:ji.reference}},y8={width:"6",height:"100%",insetEnd:"2",position:"relative",color:"currentColor",fontSize:"xl",_disabled:{opacity:.5}},b8=g8({field:h8,icon:y8}),Ni={paddingInlineEnd:"8"},Xp,Qp,Jp,e0,t0,n0,r0,o0,v8={lg:{...(Xp=X.sizes)==null?void 0:Xp.lg,field:{...(Qp=X.sizes)==null?void 0:Qp.lg.field,...Ni}},md:{...(Jp=X.sizes)==null?void 0:Jp.md,field:{...(e0=X.sizes)==null?void 0:e0.md.field,...Ni}},sm:{...(t0=X.sizes)==null?void 0:t0.sm,field:{...(n0=X.sizes)==null?void 0:n0.sm.field,...Ni}},xs:{...(r0=X.sizes)==null?void 0:r0.xs,field:{...(o0=X.sizes)==null?void 0:o0.xs.field,...Ni},icon:{insetEnd:"1"}}},w8=p8({baseStyle:b8,sizes:v8,variants:X.variants,defaultProps:X.defaultProps}),Vu=re("skeleton-start-color"),Lu=re("skeleton-end-color"),S8={[Vu.variable]:"colors.gray.100",[Lu.variable]:"colors.gray.400",_dark:{[Vu.variable]:"colors.gray.800",[Lu.variable]:"colors.gray.600"},background:Vu.reference,borderColor:Lu.reference,opacity:.7,borderRadius:"sm"},x8={baseStyle:S8},ju=re("skip-link-bg"),C8={borderRadius:"md",fontWeight:"semibold",_focusVisible:{boxShadow:"outline",padding:"4",position:"fixed",top:"6",insetStart:"6",[ju.variable]:"colors.white",_dark:{[ju.variable]:"colors.gray.700"},bg:ju.reference}},k8={baseStyle:C8},{defineMultiStyleConfig:_8,definePartsStyle:jl}=ce(c6.keys),Da=re("slider-thumb-size"),$a=re("slider-track-size"),jn=re("slider-bg"),T8=e=>{const{orientation:t}=e;return{display:"inline-block",position:"relative",cursor:"pointer",_disabled:{opacity:.6,cursor:"default",pointerEvents:"none"},...hf({orientation:t,vertical:{h:"100%"},horizontal:{w:"100%"}})}},F8=e=>({...hf({orientation:e.orientation,horizontal:{h:$a.reference},vertical:{w:$a.reference}}),overflow:"hidden",borderRadius:"sm",[jn.variable]:"colors.gray.200",_dark:{[jn.variable]:"colors.whiteAlpha.200"},_disabled:{[jn.variable]:"colors.gray.300",_dark:{[jn.variable]:"colors.whiteAlpha.300"}},bg:jn.reference}),E8=e=>{const{orientation:t}=e;return{...hf({orientation:t,vertical:{left:"50%",transform:"translateX(-50%)",_active:{transform:"translateX(-50%) scale(1.15)"}},horizontal:{top:"50%",transform:"translateY(-50%)",_active:{transform:"translateY(-50%) scale(1.15)"}}}),w:Da.reference,h:Da.reference,display:"flex",alignItems:"center",justifyContent:"center",position:"absolute",outline:0,zIndex:1,borderRadius:"full",bg:"white",boxShadow:"base",border:"1px solid",borderColor:"transparent",transitionProperty:"transform",transitionDuration:"normal",_focusVisible:{boxShadow:"outline"},_disabled:{bg:"gray.300"}}},A8=e=>{const{colorScheme:t}=e;return{width:"inherit",height:"inherit",[jn.variable]:`colors.${t}.500`,_dark:{[jn.variable]:`colors.${t}.200`},bg:jn.reference}},P8=jl(e=>({container:T8(e),track:F8(e),thumb:E8(e),filledTrack:A8(e)})),q8=jl({container:{[Da.variable]:"sizes.4",[$a.variable]:"sizes.1"}}),I8=jl({container:{[Da.variable]:"sizes.3.5",[$a.variable]:"sizes.1"}}),R8=jl({container:{[Da.variable]:"sizes.2.5",[$a.variable]:"sizes.0.5"}}),z8={lg:q8,md:I8,sm:R8},M8=_8({baseStyle:P8,sizes:z8,defaultProps:{size:"md",colorScheme:"blue"}}),hr=Ie("spinner-size"),V8={width:[hr.reference],height:[hr.reference]},L8={xs:{[hr.variable]:"sizes.3"},sm:{[hr.variable]:"sizes.4"},md:{[hr.variable]:"sizes.6"},lg:{[hr.variable]:"sizes.8"},xl:{[hr.variable]:"sizes.12"}},j8={baseStyle:V8,sizes:L8,defaultProps:{size:"md"}},{defineMultiStyleConfig:N8,definePartsStyle:Vy}=ce(d6.keys),B8={fontWeight:"medium"},O8={opacity:.8,marginBottom:"2"},D8={verticalAlign:"baseline",fontWeight:"semibold"},$8={marginEnd:1,w:"3.5",h:"3.5",verticalAlign:"middle"},W8=Vy({container:{},label:B8,helpText:O8,number:D8,icon:$8}),H8={md:Vy({label:{fontSize:"sm"},helpText:{fontSize:"sm"},number:{fontSize:"2xl"}})},U8=N8({baseStyle:W8,sizes:H8,defaultProps:{size:"md"}}),{defineMultiStyleConfig:G8,definePartsStyle:ys}=ce(f6.keys),ha=Ie("switch-track-width"),kr=Ie("switch-track-height"),Nu=Ie("switch-track-diff"),K8=yn.subtract(ha,kr),Nc=Ie("switch-thumb-x"),Ko=Ie("switch-bg"),Y8=e=>{const{colorScheme:t}=e;return{borderRadius:"full",p:"0.5",width:[ha.reference],height:[kr.reference],transitionProperty:"common",transitionDuration:"fast",[Ko.variable]:"colors.gray.300",_dark:{[Ko.variable]:"colors.whiteAlpha.400"},_focusVisible:{boxShadow:"outline"},_disabled:{opacity:.4,cursor:"not-allowed"},_checked:{[Ko.variable]:`colors.${t}.500`,_dark:{[Ko.variable]:`colors.${t}.200`}},bg:Ko.reference}},Z8={bg:"white",transitionProperty:"transform",transitionDuration:"normal",borderRadius:"inherit",width:[kr.reference],height:[kr.reference],_checked:{transform:`translateX(${Nc.reference})`}},X8=ys(e=>({container:{[Nu.variable]:K8,[Nc.variable]:Nu.reference,_rtl:{[Nc.variable]:yn(Nu).negate().toString()}},track:Y8(e),thumb:Z8})),Q8={sm:ys({container:{[ha.variable]:"1.375rem",[kr.variable]:"sizes.3"}}),md:ys({container:{[ha.variable]:"1.875rem",[kr.variable]:"sizes.4"}}),lg:ys({container:{[ha.variable]:"2.875rem",[kr.variable]:"sizes.6"}})},J8=G8({baseStyle:X8,sizes:Q8,defaultProps:{size:"md",colorScheme:"blue"}}),{defineMultiStyleConfig:eC,definePartsStyle:mo}=ce(m6.keys),tC=mo({table:{fontVariantNumeric:"lining-nums tabular-nums",borderCollapse:"collapse",width:"full"},th:{fontFamily:"heading",fontWeight:"bold",textTransform:"uppercase",letterSpacing:"wider",textAlign:"start"},td:{textAlign:"start"},caption:{mt:4,fontFamily:"heading",textAlign:"center",fontWeight:"medium"}}),Ms={"&[data-is-numeric=true]":{textAlign:"end"}},nC=mo(e=>{const{colorScheme:t}=e;return{th:{color:N("gray.600","gray.400")(e),borderBottom:"1px",borderColor:N(`${t}.100`,`${t}.700`)(e),...Ms},td:{borderBottom:"1px",borderColor:N(`${t}.100`,`${t}.700`)(e),...Ms},caption:{color:N("gray.600","gray.100")(e)},tfoot:{tr:{"&:last-of-type":{th:{borderBottomWidth:0}}}}}}),rC=mo(e=>{const{colorScheme:t}=e;return{th:{color:N("gray.600","gray.400")(e),borderBottom:"1px",borderColor:N(`${t}.100`,`${t}.700`)(e),...Ms},td:{borderBottom:"1px",borderColor:N(`${t}.100`,`${t}.700`)(e),...Ms},caption:{color:N("gray.600","gray.100")(e)},tbody:{tr:{"&:nth-of-type(odd)":{"th, td":{borderBottomWidth:"1px",borderColor:N(`${t}.100`,`${t}.700`)(e)},td:{background:N(`${t}.100`,`${t}.700`)(e)}}}},tfoot:{tr:{"&:last-of-type":{th:{borderBottomWidth:0}}}}}}),oC={simple:nC,striped:rC,unstyled:{}},aC={sm:mo({th:{px:"4",py:"1",lineHeight:"4",fontSize:"xs"},td:{px:"4",py:"2",fontSize:"sm",lineHeight:"4"},caption:{px:"4",py:"2",fontSize:"xs"}}),md:mo({th:{px:"6",py:"3",lineHeight:"4",fontSize:"xs"},td:{px:"6",py:"4",lineHeight:"5"},caption:{px:"6",py:"2",fontSize:"sm"}}),lg:mo({th:{px:"8",py:"4",lineHeight:"5",fontSize:"sm"},td:{px:"8",py:"5",lineHeight:"6"},caption:{px:"6",py:"2",fontSize:"md"}})},iC=eC({baseStyle:tC,variants:oC,sizes:aC,defaultProps:{variant:"simple",size:"md",colorScheme:"gray"}}),tt=re("tabs-color"),Nt=re("tabs-bg"),Bi=re("tabs-border-color"),{defineMultiStyleConfig:sC,definePartsStyle:on}=ce(p6.keys),lC=e=>{const{orientation:t}=e;return{display:t==="vertical"?"flex":"block"}},uC=e=>{const{isFitted:t}=e;return{flex:t?1:void 0,transitionProperty:"common",transitionDuration:"normal",_focusVisible:{zIndex:1,boxShadow:"outline"},_disabled:{cursor:"not-allowed",opacity:.4}}},cC=e=>{const{align:t="start",orientation:n}=e;return{justifyContent:{end:"flex-end",center:"center",start:"flex-start"}[t],flexDirection:n==="vertical"?"column":"row"}},dC={p:4},fC=on(e=>({root:lC(e),tab:uC(e),tablist:cC(e),tabpanel:dC})),mC={sm:on({tab:{py:1,px:4,fontSize:"sm"}}),md:on({tab:{fontSize:"md",py:2,px:4}}),lg:on({tab:{fontSize:"lg",py:3,px:4}})},pC=on(e=>{const{colorScheme:t,orientation:n}=e,r=n==="vertical",o=n==="vertical"?"borderStart":"borderBottom",a=r?"marginStart":"marginBottom";return{tablist:{[o]:"2px solid",borderColor:"inherit"},tab:{[o]:"2px solid",borderColor:"transparent",[a]:"-2px",_selected:{[tt.variable]:`colors.${t}.600`,_dark:{[tt.variable]:`colors.${t}.300`},borderColor:"currentColor"},_active:{[Nt.variable]:"colors.gray.200",_dark:{[Nt.variable]:"colors.whiteAlpha.300"}},_disabled:{_active:{bg:"none"}},color:tt.reference,bg:Nt.reference}}}),gC=on(e=>{const{colorScheme:t}=e;return{tab:{borderTopRadius:"md",border:"1px solid",borderColor:"transparent",mb:"-1px",[Bi.variable]:"transparent",_selected:{[tt.variable]:`colors.${t}.600`,[Bi.variable]:"colors.white",_dark:{[tt.variable]:`colors.${t}.300`,[Bi.variable]:"colors.gray.800"},borderColor:"inherit",borderBottomColor:Bi.reference},color:tt.reference},tablist:{mb:"-1px",borderBottom:"1px solid",borderColor:"inherit"}}}),hC=on(e=>{const{colorScheme:t}=e;return{tab:{border:"1px solid",borderColor:"inherit",[Nt.variable]:"colors.gray.50",_dark:{[Nt.variable]:"colors.whiteAlpha.50"},mb:"-1px",_notLast:{marginEnd:"-1px"},_selected:{[Nt.variable]:"colors.white",[tt.variable]:`colors.${t}.600`,_dark:{[Nt.variable]:"colors.gray.800",[tt.variable]:`colors.${t}.300`},borderColor:"inherit",borderTopColor:"currentColor",borderBottomColor:"transparent"},color:tt.reference,bg:Nt.reference},tablist:{mb:"-1px",borderBottom:"1px solid",borderColor:"inherit"}}}),yC=on(e=>{const{colorScheme:t,theme:n}=e;return{tab:{borderRadius:"full",fontWeight:"semibold",color:"gray.600",_selected:{color:Ye(n,`${t}.700`),bg:Ye(n,`${t}.100`)}}}}),bC=on(e=>{const{colorScheme:t}=e;return{tab:{borderRadius:"full",fontWeight:"semibold",[tt.variable]:"colors.gray.600",_dark:{[tt.variable]:"inherit"},_selected:{[tt.variable]:"colors.white",[Nt.variable]:`colors.${t}.600`,_dark:{[tt.variable]:"colors.gray.800",[Nt.variable]:`colors.${t}.300`}},color:tt.reference,bg:Nt.reference}}}),vC=on({}),wC={line:pC,enclosed:gC,"enclosed-colored":hC,"soft-rounded":yC,"solid-rounded":bC,unstyled:vC},SC=sC({baseStyle:fC,sizes:mC,variants:wC,defaultProps:{size:"md",variant:"line",colorScheme:"blue"}}),{defineMultiStyleConfig:xC,definePartsStyle:_r}=ce(g6.keys),CC={fontWeight:"medium",lineHeight:1.2,outline:0,borderRadius:"md",_focusVisible:{boxShadow:"outline"}},kC={lineHeight:1.2,overflow:"visible"},_C={fontSize:"lg",w:"5",h:"5",transitionProperty:"common",transitionDuration:"normal",borderRadius:"full",marginStart:"1.5",marginEnd:"-1",opacity:.5,_disabled:{opacity:.4},_focusVisible:{boxShadow:"outline",bg:"rgba(0, 0, 0, 0.14)"},_hover:{opacity:.8},_active:{opacity:1}},TC=_r({container:CC,label:kC,closeButton:_C}),FC={sm:_r({container:{minH:"5",minW:"5",fontSize:"xs",px:"2"},closeButton:{marginEnd:"-2px",marginStart:"0.35rem"}}),md:_r({container:{minH:"6",minW:"6",fontSize:"sm",px:"2"}}),lg:_r({container:{minH:"8",minW:"8",fontSize:"md",px:"3"}})},EC={subtle:_r(e=>{var t;return{container:(t=ma.variants)==null?void 0:t.subtle(e)}}),solid:_r(e=>{var t;return{container:(t=ma.variants)==null?void 0:t.solid(e)}}),outline:_r(e=>{var t;return{container:(t=ma.variants)==null?void 0:t.outline(e)}})},AC=xC({variants:EC,baseStyle:TC,sizes:FC,defaultProps:{size:"md",variant:"subtle",colorScheme:"gray"}}),a0,PC={...(a0=X.baseStyle)==null?void 0:a0.field,paddingY:"2",minHeight:"20",lineHeight:"short",verticalAlign:"top"},i0,Vh,qC={outline:e=>{var n;var t;return(n=(t=X.variants)==null?void 0:t.outline(e).field)!=null?n:{}},flushed:e=>{var n;var t;return(n=(t=X.variants)==null?void 0:t.flushed(e).field)!=null?n:{}},filled:e=>{var n;var t;return(n=(t=X.variants)==null?void 0:t.filled(e).field)!=null?n:{}},unstyled:(Vh=(i0=X.variants)==null?void 0:i0.unstyled.field)!=null?Vh:{}},s0,l0,u0,c0,Lh,jh,Nh,Bh,IC={xs:(Lh=(s0=X.sizes)==null?void 0:s0.xs.field)!=null?Lh:{},sm:(jh=(l0=X.sizes)==null?void 0:l0.sm.field)!=null?jh:{},md:(Nh=(u0=X.sizes)==null?void 0:u0.md.field)!=null?Nh:{},lg:(Bh=(c0=X.sizes)==null?void 0:c0.lg.field)!=null?Bh:{}},RC={baseStyle:PC,sizes:IC,variants:qC,defaultProps:{size:"md",variant:"outline"}},Oi=Ie("tooltip-bg"),Bu=Ie("tooltip-fg"),zC=Ie("popper-arrow-bg"),MC={bg:Oi.reference,color:Bu.reference,[Oi.variable]:"colors.gray.700",[Bu.variable]:"colors.whiteAlpha.900",_dark:{[Oi.variable]:"colors.gray.300",[Bu.variable]:"colors.gray.900"},[zC.variable]:Oi.reference,px:"2",py:"0.5",borderRadius:"sm",fontWeight:"medium",fontSize:"sm",boxShadow:"md",maxW:"xs",zIndex:"tooltip"},VC={baseStyle:MC},LC={Accordion:e4,Alert:l4,Avatar:v4,Badge:ma,Breadcrumb:A4,Button:j4,Checkbox:zs,CloseButton:J4,Code:rS,Container:aS,Divider:cS,Drawer:SS,Editable:ES,Form:zS,FormError:BS,FormLabel:DS,Heading:HS,Input:X,Kbd:tx,Link:rx,List:lx,Menu:bx,Modal:Ax,NumberInput:Nx,PinInput:$x,Popover:e8,Progress:l8,Radio:m8,Select:w8,Skeleton:x8,SkipLink:k8,Slider:M8,Spinner:j8,Stat:U8,Switch:J8,Table:iC,Tabs:SC,Tag:AC,Textarea:RC,Tooltip:VC,Card:$4},jC={none:0,"1px":"1px solid","2px":"2px solid","4px":"4px solid","8px":"8px solid"},NC=jC,BC={base:"0em",sm:"30em",md:"48em",lg:"62em",xl:"80em","2xl":"96em"},OC=BC,DC={transparent:"transparent",current:"currentColor",black:"#000000",white:"#FFFFFF",whiteAlpha:{50:"rgba(255, 255, 255, 0.04)",100:"rgba(255, 255, 255, 0.06)",200:"rgba(255, 255, 255, 0.08)",300:"rgba(255, 255, 255, 0.16)",400:"rgba(255, 255, 255, 0.24)",500:"rgba(255, 255, 255, 0.36)",600:"rgba(255, 255, 255, 0.48)",700:"rgba(255, 255, 255, 0.64)",800:"rgba(255, 255, 255, 0.80)",900:"rgba(255, 255, 255, 0.92)"},blackAlpha:{50:"rgba(0, 0, 0, 0.04)",100:"rgba(0, 0, 0, 0.06)",200:"rgba(0, 0, 0, 0.08)",300:"rgba(0, 0, 0, 0.16)",400:"rgba(0, 0, 0, 0.24)",500:"rgba(0, 0, 0, 0.36)",600:"rgba(0, 0, 0, 0.48)",700:"rgba(0, 0, 0, 0.64)",800:"rgba(0, 0, 0, 0.80)",900:"rgba(0, 0, 0, 0.92)"},gray:{50:"#F7FAFC",100:"#EDF2F7",200:"#E2E8F0",300:"#CBD5E0",400:"#A0AEC0",500:"#718096",600:"#4A5568",700:"#2D3748",800:"#1A202C",900:"#171923"},red:{50:"#FFF5F5",100:"#FED7D7",200:"#FEB2B2",300:"#FC8181",400:"#F56565",500:"#E53E3E",600:"#C53030",700:"#9B2C2C",800:"#822727",900:"#63171B"},orange:{50:"#FFFAF0",100:"#FEEBC8",200:"#FBD38D",300:"#F6AD55",400:"#ED8936",500:"#DD6B20",600:"#C05621",700:"#9C4221",800:"#7B341E",900:"#652B19"},yellow:{50:"#FFFFF0",100:"#FEFCBF",200:"#FAF089",300:"#F6E05E",400:"#ECC94B",500:"#D69E2E",600:"#B7791F",700:"#975A16",800:"#744210",900:"#5F370E"},green:{50:"#F0FFF4",100:"#C6F6D5",200:"#9AE6B4",300:"#68D391",400:"#48BB78",500:"#38A169",600:"#2F855A",700:"#276749",800:"#22543D",900:"#1C4532"},teal:{50:"#E6FFFA",100:"#B2F5EA",200:"#81E6D9",300:"#4FD1C5",400:"#38B2AC",500:"#319795",600:"#2C7A7B",700:"#285E61",800:"#234E52",900:"#1D4044"},blue:{50:"#ebf8ff",100:"#bee3f8",200:"#90cdf4",300:"#63b3ed",400:"#4299e1",500:"#3182ce",600:"#2b6cb0",700:"#2c5282",800:"#2a4365",900:"#1A365D"},cyan:{50:"#EDFDFD",100:"#C4F1F9",200:"#9DECF9",300:"#76E4F7",400:"#0BC5EA",500:"#00B5D8",600:"#00A3C4",700:"#0987A0",800:"#086F83",900:"#065666"},purple:{50:"#FAF5FF",100:"#E9D8FD",200:"#D6BCFA",300:"#B794F4",400:"#9F7AEA",500:"#805AD5",600:"#6B46C1",700:"#553C9A",800:"#44337A",900:"#322659"},pink:{50:"#FFF5F7",100:"#FED7E2",200:"#FBB6CE",300:"#F687B3",400:"#ED64A6",500:"#D53F8C",600:"#B83280",700:"#97266D",800:"#702459",900:"#521B41"},linkedin:{50:"#E8F4F9",100:"#CFEDFB",200:"#9BDAF3",300:"#68C7EC",400:"#34B3E4",500:"#00A0DC",600:"#008CC9",700:"#0077B5",800:"#005E93",900:"#004471"},facebook:{50:"#E8F4F9",100:"#D9DEE9",200:"#B7C2DA",300:"#6482C0",400:"#4267B2",500:"#385898",600:"#314E89",700:"#29487D",800:"#223B67",900:"#1E355B"},messenger:{50:"#D0E6FF",100:"#B9DAFF",200:"#A2CDFF",300:"#7AB8FF",400:"#2E90FF",500:"#0078FF",600:"#0063D1",700:"#0052AC",800:"#003C7E",900:"#002C5C"},whatsapp:{50:"#dffeec",100:"#b9f5d0",200:"#90edb3",300:"#65e495",400:"#3cdd78",500:"#22c35e",600:"#179848",700:"#0c6c33",800:"#01421c",900:"#001803"},twitter:{50:"#E5F4FD",100:"#C8E9FB",200:"#A8DCFA",300:"#83CDF7",400:"#57BBF5",500:"#1DA1F2",600:"#1A94DA",700:"#1681BF",800:"#136B9E",900:"#0D4D71"},telegram:{50:"#E3F2F9",100:"#C5E4F3",200:"#A2D4EC",300:"#7AC1E4",400:"#47A9DA",500:"#0088CC",600:"#007AB8",700:"#006BA1",800:"#005885",900:"#003F5E"}},$C=DC,WC={none:"0",sm:"0.125rem",base:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem",full:"9999px"},HC=WC,UC={xs:"0 0 0 1px rgba(0, 0, 0, 0.05)",sm:"0 1px 2px 0 rgba(0, 0, 0, 0.05)",base:"0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",md:"0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",lg:"0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",xl:"0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)","2xl":"0 25px 50px -12px rgba(0, 0, 0, 0.25)",outline:"0 0 0 3px rgba(66, 153, 225, 0.6)",inner:"inset 0 2px 4px 0 rgba(0,0,0,0.06)",none:"none","dark-lg":"rgba(0, 0, 0, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.2) 0px 5px 10px, rgba(0, 0, 0, 0.4) 0px 15px 40px"},GC=UC,KC={common:"background-color, border-color, color, fill, stroke, opacity, box-shadow, transform",colors:"background-color, border-color, color, fill, stroke",dimensions:"width, height",position:"left, right, top, bottom",background:"background-color, background-image, background-position"},YC={"ease-in":"cubic-bezier(0.4, 0, 1, 1)","ease-out":"cubic-bezier(0, 0, 0.2, 1)","ease-in-out":"cubic-bezier(0.4, 0, 0.2, 1)"},ZC={"ultra-fast":"50ms",faster:"100ms",fast:"150ms",normal:"200ms",slow:"300ms",slower:"400ms","ultra-slow":"500ms"},XC={property:KC,easing:YC,duration:ZC},QC=XC,JC={hide:-1,auto:"auto",base:0,docked:10,dropdown:1e3,sticky:1100,banner:1200,overlay:1300,modal:1400,popover:1500,skipLink:1600,toast:1700,tooltip:1800},e7=JC,t7={none:0,sm:"4px",base:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3xl":"64px"},n7=t7,r7={breakpoints:OC,zIndices:e7,radii:HC,blur:n7,colors:$C,...Ry,sizes:Py,shadows:GC,space:Ay,borders:NC,transition:QC},o7={colors:{"chakra-body-text":{_light:"gray.800",_dark:"whiteAlpha.900"},"chakra-body-bg":{_light:"white",_dark:"gray.800"},"chakra-border-color":{_light:"gray.200",_dark:"whiteAlpha.300"},"chakra-subtle-bg":{_light:"gray.100",_dark:"gray.700"},"chakra-placeholder-color":{_light:"gray.500",_dark:"whiteAlpha.400"}}},a7={global:{body:{fontFamily:"body",color:"chakra-body-text",bg:"chakra-body-bg",transitionProperty:"background-color",transitionDuration:"normal",lineHeight:"base"},"*::placeholder":{color:"chakra-placeholder-color"},"*, *::before, &::after":{borderColor:"chakra-border-color",wordWrap:"break-word"}}},i7="ltr",s7={useSystemColorMode:!1,initialColorMode:"light",cssVarPrefix:"chakra"},l7={semanticTokens:o7,direction:i7,...r7,components:LC,styles:a7,config:s7},u7=typeof Element<"u",c7=typeof Map=="function",d7=typeof Set=="function",f7=typeof ArrayBuffer=="function"&&!!ArrayBuffer.isView;function bs(e,t){if(e===t)return!0;if(e&&t&&typeof e=="object"&&typeof t=="object"){if(e.constructor!==t.constructor)return!1;var n,r,o;if(Array.isArray(e)){if(n=e.length,n!=t.length)return!1;for(r=n;r--!==0;)if(!bs(e[r],t[r]))return!1;return!0}var a;if(c7&&e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(a=e.entries();!(r=a.next()).done;)if(!t.has(r.value[0]))return!1;for(a=e.entries();!(r=a.next()).done;)if(!bs(r.value[1],t.get(r.value[0])))return!1;return!0}if(d7&&e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(a=e.entries();!(r=a.next()).done;)if(!t.has(r.value[0]))return!1;return!0}if(f7&&ArrayBuffer.isView(e)&&ArrayBuffer.isView(t)){if(n=e.length,n!=t.length)return!1;for(r=n;r--!==0;)if(e[r]!==t[r])return!1;return!0}if(e.constructor===RegExp)return e.source===t.source&&e.flags===t.flags;if(e.valueOf!==Object.prototype.valueOf)return e.valueOf()===t.valueOf();if(e.toString!==Object.prototype.toString)return e.toString()===t.toString();if(o=Object.keys(e),n=o.length,n!==Object.keys(t).length)return!1;for(r=n;r--!==0;)if(!Object.prototype.hasOwnProperty.call(t,o[r]))return!1;if(u7&&e instanceof Element)return!1;for(r=n;r--!==0;)if(!((o[r]==="_owner"||o[r]==="__v"||o[r]==="__o")&&e.$$typeof)&&!bs(e[o[r]],t[o[r]]))return!1;return!0}return e!==e&&t!==t}var m7=function(t,n){try{return bs(t,n)}catch(r){if((r.message||"").match(/stack|recursion/i))return console.warn("react-fast-compare cannot handle circular refs"),!1;throw r}};function Ly(){const e=k.exports.useContext(Ba);if(!e)throw Error("useTheme: `theme` is undefined. Seems you forgot to wrap your app in `<ChakraProvider />` or `<ThemeProvider />`");return e}function p7(){const e=of(),t=Ly();return{...e,theme:t}}function g7(e,t,n){var o,a;if(t==null)return t;const r=i=>{var s,l;return(l=(s=e.__breakpoints)==null?void 0:s.asArray)==null?void 0:l[i]};return(a=(o=r(t))!=null?o:r(n))!=null?a:n}function h7(e,t,n){var o,a;if(t==null)return t;const r=i=>{var s,l;return(l=(s=e.__cssMap)==null?void 0:s[i])==null?void 0:l.value};return(a=(o=r(t))!=null?o:r(n))!=null?a:n}function y7(e,t,n){const r=Array.isArray(t)?t:[t],o=Array.isArray(n)?n:[n];return a=>{const i=o.filter(Boolean),s=r.map((l,u)=>{var d,f;if(e==="breakpoints")return g7(a,l,(d=i[u])!=null?d:l);const c=`${e}.${l}`;return h7(a,c,(f=i[u])!=null?f:l)});return Array.isArray(t)?s:s[0]}}function b7(e){const{cssVarsRoot:t,theme:n,children:r}=e,o=k.exports.useMemo(()=>_5(n),[n]);return ve(q9,{theme:o,children:[F(v7,{root:t}),r]})}function v7({root:e=":host, :root"}){const t=[e,"[data-theme]"].join(",");return F(Vl,{styles:n=>({[t]:n.__cssVars})})}j9({name:"StylesContext",errorMessage:"useStyles: `styles` is undefined. Seems you forgot to wrap the components in `<StylesProvider />` "});function w7(){const{colorMode:e}=of();return F(Vl,{styles:t=>{const n=Cy(t,"styles.global"),r=Ty(n,{theme:t,colorMode:e});return r?oy(r)(t):void 0}})}var S7=new Set([...T5,"textStyle","layerStyle","apply","noOfLines","focusBorderColor","errorBorderColor","as","__css","css","sx"]),x7=new Set(["htmlWidth","htmlHeight","htmlSize"]);function C7(e){return x7.has(e)||!S7.has(e)}var k7=({baseStyle:e})=>t=>{const{theme:n,css:r,__css:o,sx:a,...i}=t,s=ky(i,(d,f)=>E5(f)),l=Ty(e,t),u=Object.assign({},o,l,_y(s),a),c=oy(u)(t.theme);return r?[c,r]:c};function Ou(e,t){const{baseStyle:n,...r}=t!=null?t:{};r.shouldForwardProp||(r.shouldForwardProp=C7);const o=k7({baseStyle:n}),a=Mc(e,r)(o);return I.forwardRef(function(l,u){const{colorMode:c,forced:d}=of();return I.createElement(a,{ref:u,"data-theme":d?c:void 0,...l})})}function z(e){return k.exports.forwardRef(e)}function jy(e,t={}){var c;const{styleConfig:n,...r}=t,{theme:o,colorMode:a}=p7(),i=e?Cy(o,`components.${e}`):void 0,s=n||i,l=tn({theme:o,colorMode:a},(c=s==null?void 0:s.defaultProps)!=null?c:{},_y(M9(r,["children"]))),u=k.exports.useRef({});if(s){const f=j5(s)(l);m7(u.current,f)||(u.current=f)}return u.current}function st(e,t={}){return jy(e,t)}function nr(e,t={}){return jy(e,t)}function _7(){const e=new Map;return new Proxy(Ou,{apply(t,n,r){return Ou(...r)},get(t,n){return e.has(n)||e.set(n,Ou(n)),e.get(n)}})}var L=_7();function T7(e,t){return`${e} returned \`undefined\`. Seems you forgot to wrap component within ${t}`}function Pt(e={}){const{name:t,strict:n=!0,hookName:r="useContext",providerName:o="Provider",errorMessage:a}=e,i=k.exports.createContext(void 0);i.displayName=t;function s(){var l;const u=k.exports.useContext(i);if(!u&&n){const c=new Error(a!=null?a:T7(r,o));throw c.name="ContextError",(l=Error.captureStackTrace)==null||l.call(Error,c,s),c}return u}return[i.Provider,s,i]}function F7(e,t){if(e!=null){if(typeof e=="function"){e(t);return}try{e.current=t}catch{throw new Error(`Cannot assign value '${t}' to ref '${e}'`)}}}function Bc(...e){return t=>{e.forEach(n=>{F7(n,t)})}}function E7(...e){return k.exports.useMemo(()=>Bc(...e),e)}var ke=(...e)=>e.filter(Boolean).join(" "),d0={path:ve("g",{stroke:"currentColor",strokeWidth:"1.5",children:[F("path",{strokeLinecap:"round",fill:"none",d:"M9,9a3,3,0,1,1,4,2.829,1.5,1.5,0,0,0-1,1.415V14.25"}),F("path",{fill:"currentColor",strokeLinecap:"round",d:"M12,17.25a.375.375,0,1,0,.375.375A.375.375,0,0,0,12,17.25h0"}),F("circle",{fill:"none",strokeMiterlimit:"10",cx:"12",cy:"12",r:"11.25"})]}),viewBox:"0 0 24 24"},cn=z((e,t)=>{const{as:n,viewBox:r,color:o="currentColor",focusable:a=!1,children:i,className:s,__css:l,...u}=e,c=ke("chakra-icon",s),d=st("Icon",e),f={w:"1em",h:"1em",display:"inline-block",lineHeight:"1em",flexShrink:0,color:o,...l,...d},m={ref:t,focusable:a,className:c,__css:f},b=r!=null?r:d0.viewBox;if(n&&typeof n!="string")return I.createElement(L.svg,{as:n,...m,...u});const v=i!=null?i:d0.path;return I.createElement(L.svg,{verticalAlign:"middle",viewBox:b,...m,...u},v)});cn.displayName="Icon";function A7(e,t=[]){const n=k.exports.useRef(e);return k.exports.useEffect(()=>{n.current=e}),k.exports.useCallback((...r)=>{var o;return(o=n.current)==null?void 0:o.call(n,...r)},t)}const wf=k.exports.createContext({transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"}),Nl=k.exports.createContext({});function P7(){return k.exports.useContext(Nl).visualElement}const Mo=k.exports.createContext(null),zr=typeof document<"u",Vs=zr?k.exports.useLayoutEffect:k.exports.useEffect,Ny=k.exports.createContext({strict:!1});function q7(e,t,n,r){const o=P7(),a=k.exports.useContext(Ny),i=k.exports.useContext(Mo),s=k.exports.useContext(wf).reducedMotion,l=k.exports.useRef();r=r||a.renderer,!l.current&&r&&(l.current=r(e,{visualState:t,parent:o,props:n,presenceId:i?i.id:void 0,blockInitialAnimation:i?i.initial===!1:!1,reducedMotionConfig:s}));const u=l.current;return Vs(()=>{u&&u.render()}),k.exports.useEffect(()=>{u&&u.animationState&&u.animationState.animateChanges()}),Vs(()=>()=>u&&u.notify("Unmount"),[]),u}function Hr(e){return typeof e=="object"&&Object.prototype.hasOwnProperty.call(e,"current")}function I7(e,t,n){return k.exports.useCallback(r=>{r&&e.mount&&e.mount(r),t&&(r?t.mount(r):t.unmount()),n&&(typeof n=="function"?n(r):Hr(n)&&(n.current=r))},[t])}function Wa(e){return typeof e=="string"||Array.isArray(e)}function Bl(e){return typeof e=="object"&&typeof e.start=="function"}const R7=["initial","animate","exit","whileHover","whileDrag","whileTap","whileFocus","whileInView"];function Ol(e){return Bl(e.animate)||R7.some(t=>Wa(e[t]))}function By(e){return Boolean(Ol(e)||e.variants)}function z7(e,t){if(Ol(e)){const{initial:n,animate:r}=e;return{initial:n===!1||Wa(n)?n:void 0,animate:Wa(r)?r:void 0}}return e.inherit!==!1?t:{}}function M7(e){const{initial:t,animate:n}=z7(e,k.exports.useContext(Nl));return k.exports.useMemo(()=>({initial:t,animate:n}),[f0(t),f0(n)])}function f0(e){return Array.isArray(e)?e.join(" "):e}const pn=e=>({isEnabled:t=>e.some(n=>!!t[n])}),Ha={measureLayout:pn(["layout","layoutId","drag"]),animation:pn(["animate","exit","variants","whileHover","whileTap","whileFocus","whileDrag","whileInView"]),exit:pn(["exit"]),drag:pn(["drag","dragControls"]),focus:pn(["whileFocus"]),hover:pn(["whileHover","onHoverStart","onHoverEnd"]),tap:pn(["whileTap","onTap","onTapStart","onTapCancel"]),pan:pn(["onPan","onPanStart","onPanSessionStart","onPanEnd"]),inView:pn(["whileInView","onViewportEnter","onViewportLeave"])};function V7(e){for(const t in e)t==="projectionNodeConstructor"?Ha.projectionNodeConstructor=e[t]:Ha[t].Component=e[t]}function Dl(e){const t=k.exports.useRef(null);return t.current===null&&(t.current=e()),t.current}const ya={hasAnimatedSinceResize:!0,hasEverUpdated:!1};let L7=1;function j7(){return Dl(()=>{if(ya.hasEverUpdated)return L7++})}const Sf=k.exports.createContext({});class N7 extends I.Component{getSnapshotBeforeUpdate(){const{visualElement:t,props:n}=this.props;return t&&t.setProps(n),null}componentDidUpdate(){}render(){return this.props.children}}const Oy=k.exports.createContext({}),B7=Symbol.for("motionComponentSymbol");function O7({preloadedFeatures:e,createVisualElement:t,projectionNodeConstructor:n,useRender:r,useVisualState:o,Component:a}){e&&V7(e);function i(l,u){const c={...k.exports.useContext(wf),...l,layoutId:D7(l)},{isStatic:d}=c;let f=null;const m=M7(l),b=d?void 0:j7(),v=o(l,d);if(!d&&zr){m.visualElement=q7(a,v,c,t);const C=k.exports.useContext(Ny).strict,h=k.exports.useContext(Oy);m.visualElement&&(f=m.visualElement.loadFeatures(c,C,e,b,n||Ha.projectionNodeConstructor,h))}return ve(N7,{visualElement:m.visualElement,props:c,children:[f,F(Nl.Provider,{value:m,children:r(a,l,b,I7(v,m.visualElement,u),v,d,m.visualElement)})]})}const s=k.exports.forwardRef(i);return s[B7]=a,s}function D7({layoutId:e}){const t=k.exports.useContext(Sf).id;return t&&e!==void 0?t+"-"+e:e}function $7(e){function t(r,o={}){return O7(e(r,o))}if(typeof Proxy>"u")return t;const n=new Map;return new Proxy(t,{get:(r,o)=>(n.has(o)||n.set(o,t(o)),n.get(o))})}const W7=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","text","tspan","use","view"];function xf(e){return typeof e!="string"||e.includes("-")?!1:!!(W7.indexOf(e)>-1||/[A-Z]/.test(e))}const Ls={};function H7(e){Object.assign(Ls,e)}const js=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Vo=new Set(js);function Dy(e,{layout:t,layoutId:n}){return Vo.has(e)||e.startsWith("origin")||(t||n!==void 0)&&(!!Ls[e]||e==="opacity")}const un=e=>!!(e!=null&&e.getVelocity),U7={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},G7=(e,t)=>js.indexOf(e)-js.indexOf(t);function K7({transform:e,transformKeys:t},{enableHardwareAcceleration:n=!0,allowTransformNone:r=!0},o,a){let i="";t.sort(G7);for(const s of t)i+=`${U7[s]||s}(${e[s]}) `;return n&&!e.z&&(i+="translateZ(0)"),i=i.trim(),a?i=a(e,o?"":i):r&&o&&(i="none"),i}function $y(e){return e.startsWith("--")}const Y7=(e,t)=>t&&typeof e=="number"?t.transform(e):e,Wy=(e,t)=>n=>Math.max(Math.min(n,t),e),ba=e=>e%1?Number(e.toFixed(5)):e,Ua=/(-)?([\d]*\.?[\d])+/g,Oc=/(#[0-9a-f]{6}|#[0-9a-f]{3}|#(?:[0-9a-f]{2}){2,4}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))/gi,Z7=/^(#[0-9a-f]{3}|#(?:[0-9a-f]{2}){2,4}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))$/i;function gi(e){return typeof e=="string"}const Mr={test:e=>typeof e=="number",parse:parseFloat,transform:e=>e},va=Object.assign(Object.assign({},Mr),{transform:Wy(0,1)}),Di=Object.assign(Object.assign({},Mr),{default:1}),hi=e=>({test:t=>gi(t)&&t.endsWith(e)&&t.split(" ").length===1,parse:parseFloat,transform:t=>`${t}${e}`}),zn=hi("deg"),an=hi("%"),O=hi("px"),X7=hi("vh"),Q7=hi("vw"),m0=Object.assign(Object.assign({},an),{parse:e=>an.parse(e)/100,transform:e=>an.transform(e*100)}),Cf=(e,t)=>n=>Boolean(gi(n)&&Z7.test(n)&&n.startsWith(e)||t&&Object.prototype.hasOwnProperty.call(n,t)),Hy=(e,t,n)=>r=>{if(!gi(r))return r;const[o,a,i,s]=r.match(Ua);return{[e]:parseFloat(o),[t]:parseFloat(a),[n]:parseFloat(i),alpha:s!==void 0?parseFloat(s):1}},Ur={test:Cf("hsl","hue"),parse:Hy("hue","saturation","lightness"),transform:({hue:e,saturation:t,lightness:n,alpha:r=1})=>"hsla("+Math.round(e)+", "+an.transform(ba(t))+", "+an.transform(ba(n))+", "+ba(va.transform(r))+")"},J7=Wy(0,255),Du=Object.assign(Object.assign({},Mr),{transform:e=>Math.round(J7(e))}),vr={test:Cf("rgb","red"),parse:Hy("red","green","blue"),transform:({red:e,green:t,blue:n,alpha:r=1})=>"rgba("+Du.transform(e)+", "+Du.transform(t)+", "+Du.transform(n)+", "+ba(va.transform(r))+")"};function ek(e){let t="",n="",r="",o="";return e.length>5?(t=e.substr(1,2),n=e.substr(3,2),r=e.substr(5,2),o=e.substr(7,2)):(t=e.substr(1,1),n=e.substr(2,1),r=e.substr(3,1),o=e.substr(4,1),t+=t,n+=n,r+=r,o+=o),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(r,16),alpha:o?parseInt(o,16)/255:1}}const Dc={test:Cf("#"),parse:ek,transform:vr.transform},Ge={test:e=>vr.test(e)||Dc.test(e)||Ur.test(e),parse:e=>vr.test(e)?vr.parse(e):Ur.test(e)?Ur.parse(e):Dc.parse(e),transform:e=>gi(e)?e:e.hasOwnProperty("red")?vr.transform(e):Ur.transform(e)},Uy="${c}",Gy="${n}";function tk(e){var t,n,r,o;return isNaN(e)&&gi(e)&&((n=(t=e.match(Ua))===null||t===void 0?void 0:t.length)!==null&&n!==void 0?n:0)+((o=(r=e.match(Oc))===null||r===void 0?void 0:r.length)!==null&&o!==void 0?o:0)>0}function Ky(e){typeof e=="number"&&(e=`${e}`);const t=[];let n=0;const r=e.match(Oc);r&&(n=r.length,e=e.replace(Oc,Uy),t.push(...r.map(Ge.parse)));const o=e.match(Ua);return o&&(e=e.replace(Ua,Gy),t.push(...o.map(Mr.parse))),{values:t,numColors:n,tokenised:e}}function Yy(e){return Ky(e).values}function Zy(e){const{values:t,numColors:n,tokenised:r}=Ky(e),o=t.length;return a=>{let i=r;for(let s=0;s<o;s++)i=i.replace(s<n?Uy:Gy,s<n?Ge.transform(a[s]):ba(a[s]));return i}}const nk=e=>typeof e=="number"?0:e;function rk(e){const t=Yy(e);return Zy(e)(t.map(nk))}const kn={test:tk,parse:Yy,createTransformer:Zy,getAnimatableNone:rk},ok=new Set(["brightness","contrast","saturate","opacity"]);function ak(e){let[t,n]=e.slice(0,-1).split("(");if(t==="drop-shadow")return e;const[r]=n.match(Ua)||[];if(!r)return e;const o=n.replace(r,"");let a=ok.has(t)?1:0;return r!==n&&(a*=100),t+"("+a+o+")"}const ik=/([a-z-]*)\(.*?\)/g,$c=Object.assign(Object.assign({},kn),{getAnimatableNone:e=>{const t=e.match(ik);return t?t.map(ak).join(" "):e}}),p0={...Mr,transform:Math.round},Xy={borderWidth:O,borderTopWidth:O,borderRightWidth:O,borderBottomWidth:O,borderLeftWidth:O,borderRadius:O,radius:O,borderTopLeftRadius:O,borderTopRightRadius:O,borderBottomRightRadius:O,borderBottomLeftRadius:O,width:O,maxWidth:O,height:O,maxHeight:O,size:O,top:O,right:O,bottom:O,left:O,padding:O,paddingTop:O,paddingRight:O,paddingBottom:O,paddingLeft:O,margin:O,marginTop:O,marginRight:O,marginBottom:O,marginLeft:O,rotate:zn,rotateX:zn,rotateY:zn,rotateZ:zn,scale:Di,scaleX:Di,scaleY:Di,scaleZ:Di,skew:zn,skewX:zn,skewY:zn,distance:O,translateX:O,translateY:O,translateZ:O,x:O,y:O,z:O,perspective:O,transformPerspective:O,opacity:va,originX:m0,originY:m0,originZ:O,zIndex:p0,fillOpacity:va,strokeOpacity:va,numOctaves:p0};function kf(e,t,n,r){const{style:o,vars:a,transform:i,transformKeys:s,transformOrigin:l}=e;s.length=0;let u=!1,c=!1,d=!0;for(const f in t){const m=t[f];if($y(f)){a[f]=m;continue}const b=Xy[f],v=Y7(m,b);if(Vo.has(f)){if(u=!0,i[f]=v,s.push(f),!d)continue;m!==(b.default||0)&&(d=!1)}else f.startsWith("origin")?(c=!0,l[f]=v):o[f]=v}if(t.transform||(u||r?o.transform=K7(e,n,d,r):o.transform&&(o.transform="none")),c){const{originX:f="50%",originY:m="50%",originZ:b=0}=l;o.transformOrigin=`${f} ${m} ${b}`}}const _f=()=>({style:{},transform:{},transformKeys:[],transformOrigin:{},vars:{}});function Qy(e,t,n){for(const r in t)!un(t[r])&&!Dy(r,n)&&(e[r]=t[r])}function sk({transformTemplate:e},t,n){return k.exports.useMemo(()=>{const r=_f();return kf(r,t,{enableHardwareAcceleration:!n},e),Object.assign({},r.vars,r.style)},[t])}function lk(e,t,n){const r=e.style||{},o={};return Qy(o,r,e),Object.assign(o,sk(e,t,n)),e.transformValues?e.transformValues(o):o}function uk(e,t,n){const r={},o=lk(e,t,n);return e.drag&&e.dragListener!==!1&&(r.draggable=!1,o.userSelect=o.WebkitUserSelect=o.WebkitTouchCallout="none",o.touchAction=e.drag===!0?"none":`pan-${e.drag==="x"?"y":"x"}`),r.style=o,r}const ck=["animate","exit","variants","whileHover","whileTap","whileFocus","whileDrag","whileInView"],dk=["whileTap","onTap","onTapStart","onTapCancel"],fk=["onPan","onPanStart","onPanSessionStart","onPanEnd"],mk=["whileInView","onViewportEnter","onViewportLeave","viewport"],pk=new Set(["initial","style","values","variants","transition","transformTemplate","transformValues","custom","inherit","layout","layoutId","layoutDependency","onLayoutAnimationStart","onLayoutAnimationComplete","onLayoutMeasure","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","drag","dragControls","dragListener","dragConstraints","dragDirectionLock","dragSnapToOrigin","_dragX","_dragY","dragElastic","dragMomentum","dragPropagation","dragTransition","onHoverStart","onHoverEnd","layoutScroll",...mk,...dk,...ck,...fk]);function Ns(e){return pk.has(e)}let Jy=e=>!Ns(e);function gk(e){!e||(Jy=t=>t.startsWith("on")?!Ns(t):e(t))}try{gk(require("@emotion/is-prop-valid").default)}catch{}function hk(e,t,n){const r={};for(const o in e)(Jy(o)||n===!0&&Ns(o)||!t&&!Ns(o)||e.draggable&&o.startsWith("onDrag"))&&(r[o]=e[o]);return r}function g0(e,t,n){return typeof e=="string"?e:O.transform(t+n*e)}function yk(e,t,n){const r=g0(t,e.x,e.width),o=g0(n,e.y,e.height);return`${r} ${o}`}const bk={offset:"stroke-dashoffset",array:"stroke-dasharray"},vk={offset:"strokeDashoffset",array:"strokeDasharray"};function wk(e,t,n=1,r=0,o=!0){e.pathLength=1;const a=o?bk:vk;e[a.offset]=O.transform(-r);const i=O.transform(t),s=O.transform(n);e[a.array]=`${i} ${s}`}function Tf(e,{attrX:t,attrY:n,originX:r,originY:o,pathLength:a,pathSpacing:i=1,pathOffset:s=0,...l},u,c){kf(e,l,u,c),e.attrs=e.style,e.style={};const{attrs:d,style:f,dimensions:m}=e;d.transform&&(m&&(f.transform=d.transform),delete d.transform),m&&(r!==void 0||o!==void 0||f.transform)&&(f.transformOrigin=yk(m,r!==void 0?r:.5,o!==void 0?o:.5)),t!==void 0&&(d.x=t),n!==void 0&&(d.y=n),a!==void 0&&wk(d,a,i,s,!1)}const e1=()=>({..._f(),attrs:{}});function Sk(e,t){const n=k.exports.useMemo(()=>{const r=e1();return Tf(r,t,{enableHardwareAcceleration:!1},e.transformTemplate),{...r.attrs,style:{...r.style}}},[t]);if(e.style){const r={};Qy(r,e.style,e),n.style={...r,...n.style}}return n}function xk(e=!1){return(n,r,o,a,{latestValues:i},s)=>{const u=(xf(n)?Sk:uk)(r,i,s),d={...hk(r,typeof n=="string",e),...u,ref:a};return o&&(d["data-projection-id"]=o),k.exports.createElement(n,d)}}const t1=e=>e.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase();function n1(e,{style:t,vars:n},r,o){Object.assign(e.style,t,o&&o.getProjectionStyles(r));for(const a in n)e.style.setProperty(a,n[a])}const r1=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength"]);function o1(e,t,n,r){n1(e,t,void 0,r);for(const o in t.attrs)e.setAttribute(r1.has(o)?o:t1(o),t.attrs[o])}function Ff(e){const{style:t}=e,n={};for(const r in t)(un(t[r])||Dy(r,e))&&(n[r]=t[r]);return n}function a1(e){const t=Ff(e);for(const n in e)if(un(e[n])){const r=n==="x"||n==="y"?"attr"+n.toUpperCase():n;t[r]=e[n]}return t}function Ef(e,t,n,r={},o={}){return typeof t=="function"&&(t=t(n!==void 0?n:e.custom,r,o)),typeof t=="string"&&(t=e.variants&&e.variants[t]),typeof t=="function"&&(t=t(n!==void 0?n:e.custom,r,o)),t}const Ga=e=>Array.isArray(e),Ck=e=>Boolean(e&&typeof e=="object"&&e.mix&&e.toValue),i1=e=>Ga(e)?e[e.length-1]||0:e;function vs(e){const t=un(e)?e.get():e;return Ck(t)?t.toValue():t}function kk({scrapeMotionValuesFromProps:e,createRenderState:t,onMount:n},r,o,a){const i={latestValues:_k(r,o,a,e),renderState:t()};return n&&(i.mount=s=>n(r,s,i)),i}const s1=e=>(t,n)=>{const r=k.exports.useContext(Nl),o=k.exports.useContext(Mo),a=()=>kk(e,t,r,o);return n?a():Dl(a)};function _k(e,t,n,r){const o={},a=r(e);for(const f in a)o[f]=vs(a[f]);let{initial:i,animate:s}=e;const l=Ol(e),u=By(e);t&&u&&!l&&e.inherit!==!1&&(i===void 0&&(i=t.initial),s===void 0&&(s=t.animate));let c=n?n.initial===!1:!1;c=c||i===!1;const d=c?s:i;return d&&typeof d!="boolean"&&!Bl(d)&&(Array.isArray(d)?d:[d]).forEach(m=>{const b=Ef(e,m);if(!b)return;const{transitionEnd:v,transition:C,...h}=b;for(const p in h){let g=h[p];if(Array.isArray(g)){const x=c?g.length-1:0;g=g[x]}g!==null&&(o[p]=g)}for(const p in v)o[p]=v[p]}),o}const Tk={useVisualState:s1({scrapeMotionValuesFromProps:a1,createRenderState:e1,onMount:(e,t,{renderState:n,latestValues:r})=>{try{n.dimensions=typeof t.getBBox=="function"?t.getBBox():t.getBoundingClientRect()}catch{n.dimensions={x:0,y:0,width:0,height:0}}Tf(n,r,{enableHardwareAcceleration:!1},e.transformTemplate),o1(t,n)}})},Fk={useVisualState:s1({scrapeMotionValuesFromProps:Ff,createRenderState:_f})};function Ek(e,{forwardMotionProps:t=!1},n,r,o){return{...xf(e)?Tk:Fk,preloadedFeatures:n,useRender:xk(t),createVisualElement:r,projectionNodeConstructor:o,Component:e}}var ae;(function(e){e.Animate="animate",e.Hover="whileHover",e.Tap="whileTap",e.Drag="whileDrag",e.Focus="whileFocus",e.InView="whileInView",e.Exit="exit"})(ae||(ae={}));function $l(e,t,n,r={passive:!0}){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n)}function Wc(e,t,n,r){k.exports.useEffect(()=>{const o=e.current;if(n&&o)return $l(o,t,n,r)},[e,t,n,r])}function Ak({whileFocus:e,visualElement:t}){const{animationState:n}=t,r=()=>{n&&n.setActive(ae.Focus,!0)},o=()=>{n&&n.setActive(ae.Focus,!1)};Wc(t,"focus",e?r:void 0),Wc(t,"blur",e?o:void 0)}function l1(e){return typeof PointerEvent<"u"&&e instanceof PointerEvent?e.pointerType==="mouse":e instanceof MouseEvent}function u1(e){return!!e.touches}function Pk(e){return t=>{const n=t instanceof MouseEvent;(!n||n&&t.button===0)&&e(t)}}const qk={pageX:0,pageY:0};function Ik(e,t="page"){const r=e.touches[0]||e.changedTouches[0]||qk;return{x:r[t+"X"],y:r[t+"Y"]}}function Rk(e,t="page"){return{x:e[t+"X"],y:e[t+"Y"]}}function Af(e,t="page"){return{point:u1(e)?Ik(e,t):Rk(e,t)}}const c1=(e,t=!1)=>{const n=r=>e(r,Af(r));return t?Pk(n):n},zk=()=>zr&&window.onpointerdown===null,Mk=()=>zr&&window.ontouchstart===null,Vk=()=>zr&&window.onmousedown===null,Lk={pointerdown:"mousedown",pointermove:"mousemove",pointerup:"mouseup",pointercancel:"mousecancel",pointerover:"mouseover",pointerout:"mouseout",pointerenter:"mouseenter",pointerleave:"mouseleave"},jk={pointerdown:"touchstart",pointermove:"touchmove",pointerup:"touchend",pointercancel:"touchcancel"};function d1(e){return zk()?e:Mk()?jk[e]:Vk()?Lk[e]:e}function po(e,t,n,r){return $l(e,d1(t),c1(n,t==="pointerdown"),r)}function Bs(e,t,n,r){return Wc(e,d1(t),n&&c1(n,t==="pointerdown"),r)}function f1(e){let t=null;return()=>{const n=()=>{t=null};return t===null?(t=e,n):!1}}const h0=f1("dragHorizontal"),y0=f1("dragVertical");function m1(e){let t=!1;if(e==="y")t=y0();else if(e==="x")t=h0();else{const n=h0(),r=y0();n&&r?t=()=>{n(),r()}:(n&&n(),r&&r())}return t}function p1(){const e=m1(!0);return e?(e(),!1):!0}function b0(e,t,n){return(r,o)=>{!l1(r)||p1()||(e.animationState&&e.animationState.setActive(ae.Hover,t),n&&n(r,o))}}function Nk({onHoverStart:e,onHoverEnd:t,whileHover:n,visualElement:r}){Bs(r,"pointerenter",e||n?b0(r,!0,e):void 0,{passive:!e}),Bs(r,"pointerleave",t||n?b0(r,!1,t):void 0,{passive:!t})}const g1=(e,t)=>t?e===t?!0:g1(e,t.parentElement):!1;function Pf(e){return k.exports.useEffect(()=>()=>e(),[])}const Bk=(e,t)=>n=>t(e(n)),Wl=(...e)=>e.reduce(Bk);function Ok({onTap:e,onTapStart:t,onTapCancel:n,whileTap:r,visualElement:o}){const a=e||t||n||r,i=k.exports.useRef(!1),s=k.exports.useRef(null),l={passive:!(t||e||n||m)};function u(){s.current&&s.current(),s.current=null}function c(){return u(),i.current=!1,o.animationState&&o.animationState.setActive(ae.Tap,!1),!p1()}function d(b,v){!c()||(g1(o.current,b.target)?e&&e(b,v):n&&n(b,v))}function f(b,v){!c()||n&&n(b,v)}function m(b,v){u(),!i.current&&(i.current=!0,s.current=Wl(po(window,"pointerup",d,l),po(window,"pointercancel",f,l)),o.animationState&&o.animationState.setActive(ae.Tap,!0),t&&t(b,v))}Bs(o,"pointerdown",a?m:void 0,l),Pf(u)}const Dk="production",h1=typeof process>"u"||process.env===void 0?Dk:"production",v0=new Set;function y1(e,t,n){e||v0.has(t)||(console.warn(t),n&&console.warn(n),v0.add(t))}const Hc=new WeakMap,$u=new WeakMap,$k=e=>{const t=Hc.get(e.target);t&&t(e)},Wk=e=>{e.forEach($k)};function Hk({root:e,...t}){const n=e||document;$u.has(n)||$u.set(n,{});const r=$u.get(n),o=JSON.stringify(t);return r[o]||(r[o]=new IntersectionObserver(Wk,{root:e,...t})),r[o]}function Uk(e,t,n){const r=Hk(t);return Hc.set(e,n),r.observe(e),()=>{Hc.delete(e),r.unobserve(e)}}function Gk({visualElement:e,whileInView:t,onViewportEnter:n,onViewportLeave:r,viewport:o={}}){const a=k.exports.useRef({hasEnteredView:!1,isInView:!1});let i=Boolean(t||n||r);o.once&&a.current.hasEnteredView&&(i=!1),(typeof IntersectionObserver>"u"?Zk:Yk)(i,a.current,e,o)}const Kk={some:0,all:1};function Yk(e,t,n,{root:r,margin:o,amount:a="some",once:i}){k.exports.useEffect(()=>{if(!e||!n.current)return;const s={root:r==null?void 0:r.current,rootMargin:o,threshold:typeof a=="number"?a:Kk[a]},l=u=>{const{isIntersecting:c}=u;if(t.isInView===c||(t.isInView=c,i&&!c&&t.hasEnteredView))return;c&&(t.hasEnteredView=!0),n.animationState&&n.animationState.setActive(ae.InView,c);const d=n.getProps(),f=c?d.onViewportEnter:d.onViewportLeave;f&&f(u)};return Uk(n.current,s,l)},[e,r,o,a])}function Zk(e,t,n,{fallback:r=!0}){k.exports.useEffect(()=>{!e||!r||(h1!=="production"&&y1(!1,"IntersectionObserver not available on this device. whileInView animations will trigger on mount."),requestAnimationFrame(()=>{t.hasEnteredView=!0;const{onViewportEnter:o}=n.getProps();o&&o(null),n.animationState&&n.animationState.setActive(ae.InView,!0)}))},[e])}const On=e=>t=>(e(t),null),Xk={inView:On(Gk),tap:On(Ok),focus:On(Ak),hover:On(Nk)};function b1(){const e=k.exports.useContext(Mo);if(e===null)return[!0,null];const{isPresent:t,onExitComplete:n,register:r}=e,o=k.exports.useId();return k.exports.useEffect(()=>r(o),[]),!t&&n?[!1,()=>n&&n(o)]:[!0]}function Qk(){return Jk(k.exports.useContext(Mo))}function Jk(e){return e===null?!0:e.isPresent}function v1(e,t){if(!Array.isArray(t))return!1;const n=t.length;if(n!==e.length)return!1;for(let r=0;r<n;r++)if(t[r]!==e[r])return!1;return!0}const Os=e=>e*1e3;var e_=function(){},Ds=function(){};const qf=e=>e,w1=(e,t,n)=>(((1-3*n+3*t)*e+(3*n-6*t))*e+3*t)*e,t_=1e-7,n_=12;function r_(e,t,n,r,o){let a,i,s=0;do i=t+(n-t)/2,a=w1(i,r,o)-e,a>0?n=i:t=i;while(Math.abs(a)>t_&&++s<n_);return i}function o_(e,t,n,r){if(e===t&&n===r)return qf;const o=a=>r_(a,0,1,e,n);return a=>a===0||a===1?a:w1(o(a),t,r)}const If=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,Rf=e=>t=>1-e(1-t),zf=e=>e*e,a_=Rf(zf),S1=If(zf),x1=e=>1-Math.sin(Math.acos(e)),Mf=Rf(x1),i_=If(Mf),C1=(e=1.525)=>t=>t*t*((e+1)*t-e),Vf=C1(),s_=Rf(Vf),l_=If(Vf),u_=e=>{const t=C1(e);return n=>(n*=2)<1?.5*t(n):.5*(2-Math.pow(2,-10*(n-1)))},c_=u_(),d_={linear:qf,easeIn:zf,easeInOut:S1,easeOut:a_,circIn:x1,circInOut:i_,circOut:Mf,backIn:Vf,backInOut:l_,backOut:s_,anticipate:c_},w0=e=>{if(Array.isArray(e)){Ds(e.length===4);const[t,n,r,o]=e;return o_(t,n,r,o)}else if(typeof e=="string")return d_[e];return e},f_=e=>Array.isArray(e)&&typeof e[0]!="number",S0=(e,t)=>e==="zIndex"?!1:!!(typeof t=="number"||Array.isArray(t)||typeof t=="string"&&kn.test(t)&&!t.startsWith("url(")),cr=()=>({type:"spring",stiffness:500,damping:25,restSpeed:10}),$i=e=>({type:"spring",stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),Wu=()=>({type:"keyframes",ease:"linear",duration:.3}),m_=e=>({type:"keyframes",duration:.8,values:e}),x0={x:cr,y:cr,z:cr,rotate:cr,rotateX:cr,rotateY:cr,rotateZ:cr,scaleX:$i,scaleY:$i,scale:$i,opacity:Wu,backgroundColor:Wu,color:Wu,default:$i},p_=(e,t)=>{let n;return Ga(t)?n=m_:n=x0[e]||x0.default,{to:t,...n(t)}},g_={...Xy,color:Ge,backgroundColor:Ge,outlineColor:Ge,fill:Ge,stroke:Ge,borderColor:Ge,borderTopColor:Ge,borderRightColor:Ge,borderBottomColor:Ge,borderLeftColor:Ge,filter:$c,WebkitFilter:$c},Lf=e=>g_[e];function jf(e,t){var n;let r=Lf(e);return r!==$c&&(r=kn),(n=r.getAnimatableNone)===null||n===void 0?void 0:n.call(r,t)}const h_={current:!1},k1=1/60*1e3,y_=typeof performance<"u"?()=>performance.now():()=>Date.now(),_1=typeof window<"u"?e=>window.requestAnimationFrame(e):e=>setTimeout(()=>e(y_()),k1);function b_(e){let t=[],n=[],r=0,o=!1,a=!1;const i=new WeakSet,s={schedule:(l,u=!1,c=!1)=>{const d=c&&o,f=d?t:n;return u&&i.add(l),f.indexOf(l)===-1&&(f.push(l),d&&o&&(r=t.length)),l},cancel:l=>{const u=n.indexOf(l);u!==-1&&n.splice(u,1),i.delete(l)},process:l=>{if(o){a=!0;return}if(o=!0,[t,n]=[n,t],n.length=0,r=t.length,r)for(let u=0;u<r;u++){const c=t[u];c(l),i.has(c)&&(s.schedule(c),e())}o=!1,a&&(a=!1,s.process(l))}};return s}const v_=40;let Uc=!0,Ka=!1,Gc=!1;const go={delta:0,timestamp:0},yi=["read","update","preRender","render","postRender"],Hl=yi.reduce((e,t)=>(e[t]=b_(()=>Ka=!0),e),{}),Tt=yi.reduce((e,t)=>{const n=Hl[t];return e[t]=(r,o=!1,a=!1)=>(Ka||S_(),n.schedule(r,o,a)),e},{}),Qn=yi.reduce((e,t)=>(e[t]=Hl[t].cancel,e),{}),Hu=yi.reduce((e,t)=>(e[t]=()=>Hl[t].process(go),e),{}),w_=e=>Hl[e].process(go),T1=e=>{Ka=!1,go.delta=Uc?k1:Math.max(Math.min(e-go.timestamp,v_),1),go.timestamp=e,Gc=!0,yi.forEach(w_),Gc=!1,Ka&&(Uc=!1,_1(T1))},S_=()=>{Ka=!0,Uc=!0,Gc||_1(T1)},$s=()=>go;function F1(e,t){const n=performance.now(),r=({timestamp:o})=>{const a=o-n;a>=t&&(Qn.read(r),e(a-t))};return Tt.read(r,!0),()=>Qn.read(r)}const Ws=(e,t,n)=>Math.min(Math.max(n,e),t),we=(e,t,n)=>-n*e+n*t+e;function Uu(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function x_({hue:e,saturation:t,lightness:n,alpha:r}){e/=360,t/=100,n/=100;let o=0,a=0,i=0;if(!t)o=a=i=n;else{const s=n<.5?n*(1+t):n+t-n*t,l=2*n-s;o=Uu(l,s,e+1/3),a=Uu(l,s,e),i=Uu(l,s,e-1/3)}return{red:Math.round(o*255),green:Math.round(a*255),blue:Math.round(i*255),alpha:r}}const Gu=(e,t,n)=>{const r=e*e;return Math.sqrt(Math.max(0,n*(t*t-r)+r))},C_=[Dc,vr,Ur],k_=e=>C_.find(t=>t.test(e));function C0(e){const t=k_(e);let n=t.parse(e);return t===Ur&&(n=x_(n)),n}const E1=(e,t)=>{const n=C0(e),r=C0(t),o={...n};return a=>(o.red=Gu(n.red,r.red,a),o.green=Gu(n.green,r.green,a),o.blue=Gu(n.blue,r.blue,a),o.alpha=we(n.alpha,r.alpha,a),vr.transform(o))};function A1(e,t){return typeof e=="number"?n=>we(e,t,n):Ge.test(e)?E1(e,t):q1(e,t)}const P1=(e,t)=>{const n=[...e],r=n.length,o=e.map((a,i)=>A1(a,t[i]));return a=>{for(let i=0;i<r;i++)n[i]=o[i](a);return n}},__=(e,t)=>{const n={...e,...t},r={};for(const o in n)e[o]!==void 0&&t[o]!==void 0&&(r[o]=A1(e[o],t[o]));return o=>{for(const a in r)n[a]=r[a](o);return n}};function k0(e){const t=kn.parse(e),n=t.length;let r=0,o=0;for(let a=0;a<n;a++)r||typeof t[a]=="number"?r++:o++;return{parsed:t,numNumbers:r,numColors:o}}const q1=(e,t)=>{const n=kn.createTransformer(t),r=k0(e),o=k0(t);return r.numColors===o.numColors&&r.numNumbers>=o.numNumbers?Wl(P1(r.parsed,o.parsed),n):i=>`${i>0?t:e}`},Hs=(e,t,n)=>{const r=t-e;return r===0?1:(n-e)/r},_0=(e,t)=>n=>we(e,t,n);function T_(e){return typeof e=="number"?_0:typeof e=="string"?Ge.test(e)?E1:q1:Array.isArray(e)?P1:typeof e=="object"?__:_0}function F_(e,t,n){const r=[],o=n||T_(e[0]),a=e.length-1;for(let i=0;i<a;i++){let s=o(e[i],e[i+1]);if(t){const l=Array.isArray(t)?t[i]:t;s=Wl(l,s)}r.push(s)}return r}function I1(e,t,{clamp:n=!0,ease:r,mixer:o}={}){const a=e.length;Ds(a===t.length),Ds(!r||!Array.isArray(r)||r.length===a-1),e[0]>e[a-1]&&(e=[...e].reverse(),t=[...t].reverse());const i=F_(t,r,o),s=i.length,l=u=>{let c=0;if(s>1)for(;c<e.length-2&&!(u<e[c+1]);c++);const d=Hs(e[c],e[c+1],u);return i[c](d)};return n?u=>l(Ws(e[0],e[a-1],u)):l}function E_(e,t){return e.map(()=>t||S1).splice(0,e.length-1)}function A_(e){const t=e.length;return e.map((n,r)=>r!==0?r/(t-1):0)}function P_(e,t){return e.map(n=>n*t)}function q_({from:e=0,to:t=1,ease:n,offset:r,duration:o=300}){const a={done:!1,value:e},i=Array.isArray(t)?t:[e,t],s=P_(r&&r.length===i.length?r:A_(i),o);function l(){return I1(s,i,{ease:Array.isArray(n)?n:E_(i,n)})}let u=l();return{next:c=>(a.value=u(c),a.done=c>=o,a),flipTarget:()=>{i.reverse(),u=l()}}}const Ku=.001,I_=.01,T0=10,R_=.05,z_=1;function M_({duration:e=800,bounce:t=.25,velocity:n=0,mass:r=1}){let o,a;e_(e<=T0*1e3);let i=1-t;i=Ws(R_,z_,i),e=Ws(I_,T0,e/1e3),i<1?(o=u=>{const c=u*i,d=c*e,f=c-n,m=Kc(u,i),b=Math.exp(-d);return Ku-f/m*b},a=u=>{const d=u*i*e,f=d*n+n,m=Math.pow(i,2)*Math.pow(u,2)*e,b=Math.exp(-d),v=Kc(Math.pow(u,2),i);return(-o(u)+Ku>0?-1:1)*((f-m)*b)/v}):(o=u=>{const c=Math.exp(-u*e),d=(u-n)*e+1;return-Ku+c*d},a=u=>{const c=Math.exp(-u*e),d=(n-u)*(e*e);return c*d});const s=5/e,l=L_(o,a,s);if(e=e*1e3,isNaN(l))return{stiffness:100,damping:10,duration:e};{const u=Math.pow(l,2)*r;return{stiffness:u,damping:i*2*Math.sqrt(r*u),duration:e}}}const V_=12;function L_(e,t,n){let r=n;for(let o=1;o<V_;o++)r=r-e(r)/t(r);return r}function Kc(e,t){return e*Math.sqrt(1-t*t)}const j_=["duration","bounce"],N_=["stiffness","damping","mass"];function F0(e,t){return t.some(n=>e[n]!==void 0)}function B_(e){let t={velocity:0,stiffness:100,damping:10,mass:1,isResolvedFromDuration:!1,...e};if(!F0(e,N_)&&F0(e,j_)){const n=M_(e);t={...t,...n,velocity:0,mass:1},t.isResolvedFromDuration=!0}return t}function R1({from:e=0,to:t=1,restSpeed:n=2,restDelta:r=.01,...o}){const a={done:!1,value:e};let{stiffness:i,damping:s,mass:l,velocity:u,duration:c,isResolvedFromDuration:d}=B_(o),f=E0,m=E0;function b(){const v=u?-(u/1e3):0,C=t-e,h=s/(2*Math.sqrt(i*l)),p=Math.sqrt(i/l)/1e3;if(r===void 0&&(r=Math.min(Math.abs(t-e)/100,.4)),h<1){const g=Kc(p,h);f=x=>{const T=Math.exp(-h*p*x);return t-T*((v+h*p*C)/g*Math.sin(g*x)+C*Math.cos(g*x))},m=x=>{const T=Math.exp(-h*p*x);return h*p*T*(Math.sin(g*x)*(v+h*p*C)/g+C*Math.cos(g*x))-T*(Math.cos(g*x)*(v+h*p*C)-g*C*Math.sin(g*x))}}else if(h===1)f=g=>t-Math.exp(-p*g)*(C+(v+p*C)*g);else{const g=p*Math.sqrt(h*h-1);f=x=>{const T=Math.exp(-h*p*x),A=Math.min(g*x,300);return t-T*((v+h*p*C)*Math.sinh(A)+g*C*Math.cosh(A))/g}}}return b(),{next:v=>{const C=f(v);if(d)a.done=v>=c;else{const h=m(v)*1e3,p=Math.abs(h)<=n,g=Math.abs(t-C)<=r;a.done=p&&g}return a.value=a.done?t:C,a},flipTarget:()=>{u=-u,[e,t]=[t,e],b()}}}R1.needsInterpolation=(e,t)=>typeof e=="string"||typeof t=="string";const E0=e=>0;function O_({velocity:e=0,from:t=0,power:n=.8,timeConstant:r=350,restDelta:o=.5,modifyTarget:a}){const i={done:!1,value:t};let s=n*e;const l=t+s,u=a===void 0?l:a(l);return u!==l&&(s=u-t),{next:c=>{const d=-s*Math.exp(-c/r);return i.done=!(d>o||d<-o),i.value=i.done?u:u+d,i},flipTarget:()=>{}}}const D_={decay:O_,keyframes:q_,spring:R1};function z1(e,t,n=0){return e-t-n}function $_(e,t=0,n=0,r=!0){return r?z1(t+-e,t,n):t-(e-t)+n}function W_(e,t,n,r){return r?e>=t+n:e<=-n}const H_=e=>{const t=({delta:n})=>e(n);return{start:()=>Tt.update(t,!0),stop:()=>Qn.update(t)}};function M1({from:e,autoplay:t=!0,driver:n=H_,elapsed:r=0,repeat:o=0,repeatType:a="loop",repeatDelay:i=0,onPlay:s,onStop:l,onComplete:u,onRepeat:c,onUpdate:d,type:f="keyframes",...m}){var b,v;let{to:C}=m,h,p=0,g=m.duration,x,T=!1,A=!0,E;const q=D_[Array.isArray(C)?"keyframes":f];!((v=(b=q).needsInterpolation)===null||v===void 0)&&v.call(b,e,C)&&(E=I1([0,100],[e,C],{clamp:!1}),e=0,C=100);const B=q({...m,from:e,to:C});function j(){p++,a==="reverse"?(A=p%2===0,r=$_(r,g,i,A)):(r=z1(r,g,i),a==="mirror"&&B.flipTarget()),T=!1,c&&c()}function _e(){h.stop(),u&&u()}function Ve(Wt){if(A||(Wt=-Wt),r+=Wt,!T){const Ht=B.next(Math.max(0,r));x=Ht.value,E&&(x=E(x)),T=A?Ht.done:r<=0}d==null||d(x),T&&(p===0&&(g!=null||(g=r)),p<o?W_(r,g,i,A)&&j():_e())}function wt(){s==null||s(),h=n(Ve),h.start()}return t&&wt(),{stop:()=>{l==null||l(),h.stop()}}}function V1(e,t){return t?e*(1e3/t):0}function U_({from:e=0,velocity:t=0,min:n,max:r,power:o=.8,timeConstant:a=750,bounceStiffness:i=500,bounceDamping:s=10,restDelta:l=1,modifyTarget:u,driver:c,onUpdate:d,onComplete:f,onStop:m}){let b;function v(g){return n!==void 0&&g<n||r!==void 0&&g>r}function C(g){return n===void 0?r:r===void 0||Math.abs(n-g)<Math.abs(r-g)?n:r}function h(g){b==null||b.stop(),b=M1({...g,driver:c,onUpdate:x=>{var T;d==null||d(x),(T=g.onUpdate)===null||T===void 0||T.call(g,x)},onComplete:f,onStop:m})}function p(g){h({type:"spring",stiffness:i,damping:s,restDelta:l,...g})}if(v(e))p({from:e,velocity:t,to:C(e)});else{let g=o*t+e;typeof u<"u"&&(g=u(g));const x=C(g),T=x===n?-1:1;let A,E;const q=B=>{A=E,E=B,t=V1(B-A,$s().delta),(T===1&&B>x||T===-1&&B<x)&&p({from:B,to:x,velocity:t})};h({type:"decay",from:e,velocity:t,timeConstant:a,power:o,restDelta:l,modifyTarget:u,onUpdate:v(g)?q:void 0})}return{stop:()=>b==null?void 0:b.stop()}}function G_({when:e,delay:t,delayChildren:n,staggerChildren:r,staggerDirection:o,repeat:a,repeatType:i,repeatDelay:s,from:l,...u}){return!!Object.keys(u).length}function K_({ease:e,times:t,yoyo:n,flip:r,loop:o,...a}){const i={...a};return t&&(i.offset=t),a.duration&&(i.duration=Os(a.duration)),a.repeatDelay&&(i.repeatDelay=Os(a.repeatDelay)),e&&(i.ease=f_(e)?e.map(w0):w0(e)),a.type==="tween"&&(i.type="keyframes"),(n||o||r)&&(n?i.repeatType="reverse":o?i.repeatType="loop":r&&(i.repeatType="mirror"),i.repeat=o||n||r||a.repeat),a.type!=="spring"&&(i.type="keyframes"),i}function Y_(e,t){var n,r;return(r=(n=(Nf(e,t)||{}).delay)!==null&&n!==void 0?n:e.delay)!==null&&r!==void 0?r:0}function Z_(e){return Array.isArray(e.to)&&e.to[0]===null&&(e.to=[...e.to],e.to[0]=e.from),e}function X_(e,t,n){return Array.isArray(t.to)&&e.duration===void 0&&(e.duration=.8),Z_(t),G_(e)||(e={...e,...p_(n,t.to)}),{...t,...K_(e)}}function Q_(e,t,n,r,o){const a=Nf(r,e)||{};let i=a.from!==void 0?a.from:t.get();const s=S0(e,n);i==="none"&&s&&typeof n=="string"?i=jf(e,n):A0(i)&&typeof n=="string"?i=P0(n):!Array.isArray(n)&&A0(n)&&typeof i=="string"&&(n=P0(i));const l=S0(e,i);function u(){const d={from:i,to:n,velocity:t.getVelocity(),onComplete:o,onUpdate:f=>t.set(f)};return a.type==="inertia"||a.type==="decay"?U_({...d,...a}):M1({...X_(a,d,e),onUpdate:f=>{d.onUpdate(f),a.onUpdate&&a.onUpdate(f)},onComplete:()=>{d.onComplete(),a.onComplete&&a.onComplete()}})}function c(){const d=i1(n);return t.set(d),o(),a.onUpdate&&a.onUpdate(d),a.onComplete&&a.onComplete(),{stop:()=>{}}}return!l||!s||a.type===!1?c:u}function A0(e){return e===0||typeof e=="string"&&parseFloat(e)===0&&e.indexOf(" ")===-1}function P0(e){return typeof e=="number"?0:jf("",e)}function Nf(e,t){return e[t]||e.default||e}function Bf(e,t,n,r={}){return h_.current&&(r={type:!1}),t.start(o=>{let a;const i=Q_(e,t,n,r,o),s=Y_(r,e),l=()=>a=i();let u;return s?u=F1(l,Os(s)):l(),()=>{u&&u(),a&&a.stop()}})}const J_=e=>/^\-?\d*\.?\d+$/.test(e),eT=e=>/^0[^.\s]+$/.test(e);function Of(e,t){e.indexOf(t)===-1&&e.push(t)}function Df(e,t){const n=e.indexOf(t);n>-1&&e.splice(n,1)}class wa{constructor(){this.subscriptions=[]}add(t){return Of(this.subscriptions,t),()=>Df(this.subscriptions,t)}notify(t,n,r){const o=this.subscriptions.length;if(!!o)if(o===1)this.subscriptions[0](t,n,r);else for(let a=0;a<o;a++){const i=this.subscriptions[a];i&&i(t,n,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const tT=e=>!isNaN(parseFloat(e));class nT{constructor(t){this.version="7.6.18",this.timeDelta=0,this.lastUpdated=0,this.updateSubscribers=new wa,this.velocityUpdateSubscribers=new wa,this.renderSubscribers=new wa,this.canTrackVelocity=!1,this.updateAndNotify=(n,r=!0)=>{this.prev=this.current,this.current=n;const{delta:o,timestamp:a}=$s();this.lastUpdated!==a&&(this.timeDelta=o,this.lastUpdated=a,Tt.postRender(this.scheduleVelocityCheck)),this.prev!==this.current&&this.updateSubscribers.notify(this.current),this.velocityUpdateSubscribers.getSize()&&this.velocityUpdateSubscribers.notify(this.getVelocity()),r&&this.renderSubscribers.notify(this.current)},this.scheduleVelocityCheck=()=>Tt.postRender(this.velocityCheck),this.velocityCheck=({timestamp:n})=>{n!==this.lastUpdated&&(this.prev=this.current,this.velocityUpdateSubscribers.notify(this.getVelocity()))},this.hasAnimated=!1,this.prev=this.current=t,this.canTrackVelocity=tT(this.current)}onChange(t){return this.updateSubscribers.add(t)}clearListeners(){this.updateSubscribers.clear()}onRenderRequest(t){return t(this.get()),this.renderSubscribers.add(t)}attach(t){this.passiveEffect=t}set(t,n=!0){!n||!this.passiveEffect?this.updateAndNotify(t,n):this.passiveEffect(t,this.updateAndNotify)}get(){return this.current}getPrevious(){return this.prev}getVelocity(){return this.canTrackVelocity?V1(parseFloat(this.current)-parseFloat(this.prev),this.timeDelta):0}start(t){return this.stop(),new Promise(n=>{this.hasAnimated=!0,this.stopAnimation=t(n)}).then(()=>this.clearAnimation())}stop(){this.stopAnimation&&this.stopAnimation(),this.clearAnimation()}isAnimating(){return!!this.stopAnimation}clearAnimation(){this.stopAnimation=null}destroy(){this.updateSubscribers.clear(),this.renderSubscribers.clear(),this.stop()}}function _o(e){return new nT(e)}const L1=e=>t=>t.test(e),rT={test:e=>e==="auto",parse:e=>e},j1=[Mr,O,an,zn,Q7,X7,rT],Yo=e=>j1.find(L1(e)),oT=[...j1,Ge,kn],aT=e=>oT.find(L1(e));function iT(e){const t={};return e.values.forEach((n,r)=>t[r]=n.get()),t}function sT(e){const t={};return e.values.forEach((n,r)=>t[r]=n.getVelocity()),t}function Ul(e,t,n){const r=e.getProps();return Ef(r,t,n!==void 0?n:r.custom,iT(e),sT(e))}function lT(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,_o(n))}function uT(e,t){const n=Ul(e,t);let{transitionEnd:r={},transition:o={},...a}=n?e.makeTargetAnimatable(n,!1):{};a={...a,...r};for(const i in a){const s=i1(a[i]);lT(e,i,s)}}function cT(e,t,n){var r,o;const a=Object.keys(t).filter(s=>!e.hasValue(s)),i=a.length;if(!!i)for(let s=0;s<i;s++){const l=a[s],u=t[l];let c=null;Array.isArray(u)&&(c=u[0]),c===null&&(c=(o=(r=n[l])!==null&&r!==void 0?r:e.readValue(l))!==null&&o!==void 0?o:t[l]),c!=null&&(typeof c=="string"&&(J_(c)||eT(c))?c=parseFloat(c):!aT(c)&&kn.test(u)&&(c=jf(l,u)),e.addValue(l,_o(c)),n[l]===void 0&&(n[l]=c),c!==null&&e.setBaseTarget(l,c))}}function dT(e,t){return t?(t[e]||t.default||t).from:void 0}function fT(e,t,n){var r;const o={};for(const a in e){const i=dT(a,t);o[a]=i!==void 0?i:(r=n.getValue(a))===null||r===void 0?void 0:r.get()}return o}function Us(e){return Boolean(un(e)&&e.add)}function mT(e,t,n={}){e.notify("AnimationStart",t);let r;if(Array.isArray(t)){const o=t.map(a=>Yc(e,a,n));r=Promise.all(o)}else if(typeof t=="string")r=Yc(e,t,n);else{const o=typeof t=="function"?Ul(e,t,n.custom):t;r=N1(e,o,n)}return r.then(()=>e.notify("AnimationComplete",t))}function Yc(e,t,n={}){var r;const o=Ul(e,t,n.custom);let{transition:a=e.getDefaultTransition()||{}}=o||{};n.transitionOverride&&(a=n.transitionOverride);const i=o?()=>N1(e,o,n):()=>Promise.resolve(),s=!((r=e.variantChildren)===null||r===void 0)&&r.size?(u=0)=>{const{delayChildren:c=0,staggerChildren:d,staggerDirection:f}=a;return pT(e,t,c+u,d,f,n)}:()=>Promise.resolve(),{when:l}=a;if(l){const[u,c]=l==="beforeChildren"?[i,s]:[s,i];return u().then(c)}else return Promise.all([i(),s(n.delay)])}function N1(e,t,{delay:n=0,transitionOverride:r,type:o}={}){var a;let{transition:i=e.getDefaultTransition(),transitionEnd:s,...l}=e.makeTargetAnimatable(t);const u=e.getValue("willChange");r&&(i=r);const c=[],d=o&&((a=e.animationState)===null||a===void 0?void 0:a.getState()[o]);for(const f in l){const m=e.getValue(f),b=l[f];if(!m||b===void 0||d&&hT(d,f))continue;let v={delay:n,...i};e.shouldReduceMotion&&Vo.has(f)&&(v={...v,type:!1,delay:0});let C=Bf(f,m,b,v);Us(u)&&(u.add(f),C=C.then(()=>u.remove(f))),c.push(C)}return Promise.all(c).then(()=>{s&&uT(e,s)})}function pT(e,t,n=0,r=0,o=1,a){const i=[],s=(e.variantChildren.size-1)*r,l=o===1?(u=0)=>u*r:(u=0)=>s-u*r;return Array.from(e.variantChildren).sort(gT).forEach((u,c)=>{i.push(Yc(u,t,{...a,delay:n+l(c)}).then(()=>u.notify("AnimationComplete",t)))}),Promise.all(i)}function gT(e,t){return e.sortNodePosition(t)}function hT({protectedKeys:e,needsAnimating:t},n){const r=e.hasOwnProperty(n)&&t[n]!==!0;return t[n]=!1,r}const $f=[ae.Animate,ae.InView,ae.Focus,ae.Hover,ae.Tap,ae.Drag,ae.Exit],yT=[...$f].reverse(),bT=$f.length;function vT(e){return t=>Promise.all(t.map(({animation:n,options:r})=>mT(e,n,r)))}function wT(e){let t=vT(e);const n=xT();let r=!0;const o=(l,u)=>{const c=Ul(e,u);if(c){const{transition:d,transitionEnd:f,...m}=c;l={...l,...m,...f}}return l};function a(l){t=l(e)}function i(l,u){var c;const d=e.getProps(),f=e.getVariantContext(!0)||{},m=[],b=new Set;let v={},C=1/0;for(let p=0;p<bT;p++){const g=yT[p],x=n[g],T=(c=d[g])!==null&&c!==void 0?c:f[g],A=Wa(T),E=g===u?x.isActive:null;E===!1&&(C=p);let q=T===f[g]&&T!==d[g]&&A;if(q&&r&&e.manuallyAnimateOnMount&&(q=!1),x.protectedKeys={...v},!x.isActive&&E===null||!T&&!x.prevProp||Bl(T)||typeof T=="boolean")continue;const B=ST(x.prevProp,T);let j=B||g===u&&x.isActive&&!q&&A||p>C&&A;const _e=Array.isArray(T)?T:[T];let Ve=_e.reduce(o,{});E===!1&&(Ve={});const{prevResolvedValues:wt={}}=x,Wt={...wt,...Ve},Ht=Se=>{j=!0,b.delete(Se),x.needsAnimating[Se]=!0};for(const Se in Wt){const qt=Ve[Se],R=wt[Se];v.hasOwnProperty(Se)||(qt!==R?Ga(qt)&&Ga(R)?!v1(qt,R)||B?Ht(Se):x.protectedKeys[Se]=!0:qt!==void 0?Ht(Se):b.add(Se):qt!==void 0&&b.has(Se)?Ht(Se):x.protectedKeys[Se]=!0)}x.prevProp=T,x.prevResolvedValues=Ve,x.isActive&&(v={...v,...Ve}),r&&e.blockInitialAnimation&&(j=!1),j&&!q&&m.push(..._e.map(Se=>({animation:Se,options:{type:g,...l}})))}if(b.size){const p={};b.forEach(g=>{const x=e.getBaseTarget(g);x!==void 0&&(p[g]=x)}),m.push({animation:p})}let h=Boolean(m.length);return r&&d.initial===!1&&!e.manuallyAnimateOnMount&&(h=!1),r=!1,h?t(m):Promise.resolve()}function s(l,u,c){var d;if(n[l].isActive===u)return Promise.resolve();(d=e.variantChildren)===null||d===void 0||d.forEach(m=>{var b;return(b=m.animationState)===null||b===void 0?void 0:b.setActive(l,u)}),n[l].isActive=u;const f=i(c,l);for(const m in n)n[m].protectedKeys={};return f}return{animateChanges:i,setActive:s,setAnimateFunction:a,getState:()=>n}}function ST(e,t){return typeof t=="string"?t!==e:Array.isArray(t)?!v1(t,e):!1}function dr(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function xT(){return{[ae.Animate]:dr(!0),[ae.InView]:dr(),[ae.Hover]:dr(),[ae.Tap]:dr(),[ae.Drag]:dr(),[ae.Focus]:dr(),[ae.Exit]:dr()}}const CT={animation:On(({visualElement:e,animate:t})=>{e.animationState||(e.animationState=wT(e)),Bl(t)&&k.exports.useEffect(()=>t.subscribe(e),[t])}),exit:On(e=>{const{custom:t,visualElement:n}=e,[r,o]=b1(),a=k.exports.useContext(Mo);k.exports.useEffect(()=>{n.isPresent=r;const i=n.animationState&&n.animationState.setActive(ae.Exit,!r,{custom:a&&a.custom||t});i&&!r&&i.then(o)},[r])})},q0=(e,t)=>Math.abs(e-t);function kT(e,t){const n=q0(e.x,t.x),r=q0(e.y,t.y);return Math.sqrt(n**2+r**2)}class B1{constructor(t,n,{transformPagePoint:r}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const u=Zu(this.lastMoveEventInfo,this.history),c=this.startEvent!==null,d=kT(u.offset,{x:0,y:0})>=3;if(!c&&!d)return;const{point:f}=u,{timestamp:m}=$s();this.history.push({...f,timestamp:m});const{onStart:b,onMove:v}=this.handlers;c||(b&&b(this.lastMoveEvent,u),this.startEvent=this.lastMoveEvent),v&&v(this.lastMoveEvent,u)},this.handlePointerMove=(u,c)=>{if(this.lastMoveEvent=u,this.lastMoveEventInfo=Yu(c,this.transformPagePoint),l1(u)&&u.buttons===0){this.handlePointerUp(u,c);return}Tt.update(this.updatePoint,!0)},this.handlePointerUp=(u,c)=>{this.end();const{onEnd:d,onSessionEnd:f}=this.handlers,m=Zu(Yu(c,this.transformPagePoint),this.history);this.startEvent&&d&&d(u,m),f&&f(u,m)},u1(t)&&t.touches.length>1)return;this.handlers=n,this.transformPagePoint=r;const o=Af(t),a=Yu(o,this.transformPagePoint),{point:i}=a,{timestamp:s}=$s();this.history=[{...i,timestamp:s}];const{onSessionStart:l}=n;l&&l(t,Zu(a,this.history)),this.removeListeners=Wl(po(window,"pointermove",this.handlePointerMove),po(window,"pointerup",this.handlePointerUp),po(window,"pointercancel",this.handlePointerUp))}updateHandlers(t){this.handlers=t}end(){this.removeListeners&&this.removeListeners(),Qn.update(this.updatePoint)}}function Yu(e,t){return t?{point:t(e.point)}:e}function I0(e,t){return{x:e.x-t.x,y:e.y-t.y}}function Zu({point:e},t){return{point:e,delta:I0(e,O1(t)),offset:I0(e,_T(t)),velocity:TT(t,.1)}}function _T(e){return e[0]}function O1(e){return e[e.length-1]}function TT(e,t){if(e.length<2)return{x:0,y:0};let n=e.length-1,r=null;const o=O1(e);for(;n>=0&&(r=e[n],!(o.timestamp-r.timestamp>Os(t)));)n--;if(!r)return{x:0,y:0};const a=(o.timestamp-r.timestamp)/1e3;if(a===0)return{x:0,y:0};const i={x:(o.x-r.x)/a,y:(o.y-r.y)/a};return i.x===1/0&&(i.x=0),i.y===1/0&&(i.y=0),i}function gt(e){return e.max-e.min}function Zc(e,t=0,n=.01){return Math.abs(e-t)<=n}function R0(e,t,n,r=.5){e.origin=r,e.originPoint=we(t.min,t.max,e.origin),e.scale=gt(n)/gt(t),(Zc(e.scale,1,1e-4)||isNaN(e.scale))&&(e.scale=1),e.translate=we(n.min,n.max,e.origin)-e.originPoint,(Zc(e.translate)||isNaN(e.translate))&&(e.translate=0)}function Sa(e,t,n,r){R0(e.x,t.x,n.x,r==null?void 0:r.originX),R0(e.y,t.y,n.y,r==null?void 0:r.originY)}function z0(e,t,n){e.min=n.min+t.min,e.max=e.min+gt(t)}function FT(e,t,n){z0(e.x,t.x,n.x),z0(e.y,t.y,n.y)}function M0(e,t,n){e.min=t.min-n.min,e.max=e.min+gt(t)}function xa(e,t,n){M0(e.x,t.x,n.x),M0(e.y,t.y,n.y)}function ET(e,{min:t,max:n},r){return t!==void 0&&e<t?e=r?we(t,e,r.min):Math.max(e,t):n!==void 0&&e>n&&(e=r?we(n,e,r.max):Math.min(e,n)),e}function V0(e,t,n){return{min:t!==void 0?e.min+t:void 0,max:n!==void 0?e.max+n-(e.max-e.min):void 0}}function AT(e,{top:t,left:n,bottom:r,right:o}){return{x:V0(e.x,n,o),y:V0(e.y,t,r)}}function L0(e,t){let n=t.min-e.min,r=t.max-e.max;return t.max-t.min<e.max-e.min&&([n,r]=[r,n]),{min:n,max:r}}function PT(e,t){return{x:L0(e.x,t.x),y:L0(e.y,t.y)}}function qT(e,t){let n=.5;const r=gt(e),o=gt(t);return o>r?n=Hs(t.min,t.max-r,e.min):r>o&&(n=Hs(e.min,e.max-o,t.min)),Ws(0,1,n)}function IT(e,t){const n={};return t.min!==void 0&&(n.min=t.min-e.min),t.max!==void 0&&(n.max=t.max-e.min),n}const Xc=.35;function RT(e=Xc){return e===!1?e=0:e===!0&&(e=Xc),{x:j0(e,"left","right"),y:j0(e,"top","bottom")}}function j0(e,t,n){return{min:N0(e,t),max:N0(e,n)}}function N0(e,t){var n;return typeof e=="number"?e:(n=e[t])!==null&&n!==void 0?n:0}const B0=()=>({translate:0,scale:1,origin:0,originPoint:0}),Ca=()=>({x:B0(),y:B0()}),O0=()=>({min:0,max:0}),Ae=()=>({x:O0(),y:O0()});function Yt(e){return[e("x"),e("y")]}function D1({top:e,left:t,right:n,bottom:r}){return{x:{min:t,max:n},y:{min:e,max:r}}}function zT({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}function MT(e,t){if(!t)return e;const n=t({x:e.left,y:e.top}),r=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:r.y,right:r.x}}function Xu(e){return e===void 0||e===1}function Qc({scale:e,scaleX:t,scaleY:n}){return!Xu(e)||!Xu(t)||!Xu(n)}function fr(e){return Qc(e)||$1(e)||e.z||e.rotate||e.rotateX||e.rotateY}function $1(e){return D0(e.x)||D0(e.y)}function D0(e){return e&&e!=="0%"}function Gs(e,t,n){const r=e-n,o=t*r;return n+o}function $0(e,t,n,r,o){return o!==void 0&&(e=Gs(e,o,r)),Gs(e,n,r)+t}function Jc(e,t=0,n=1,r,o){e.min=$0(e.min,t,n,r,o),e.max=$0(e.max,t,n,r,o)}function W1(e,{x:t,y:n}){Jc(e.x,t.translate,t.scale,t.originPoint),Jc(e.y,n.translate,n.scale,n.originPoint)}function VT(e,t,n,r=!1){var o,a;const i=n.length;if(!i)return;t.x=t.y=1;let s,l;for(let u=0;u<i;u++)s=n[u],l=s.projectionDelta,((a=(o=s.instance)===null||o===void 0?void 0:o.style)===null||a===void 0?void 0:a.display)!=="contents"&&(r&&s.options.layoutScroll&&s.scroll&&s!==s.root&&Gr(e,{x:-s.scroll.offset.x,y:-s.scroll.offset.y}),l&&(t.x*=l.x.scale,t.y*=l.y.scale,W1(e,l)),r&&fr(s.latestValues)&&Gr(e,s.latestValues));t.x=W0(t.x),t.y=W0(t.y)}function W0(e){return Number.isInteger(e)||e>1.0000000000001||e<.999999999999?e:1}function Mn(e,t){e.min=e.min+t,e.max=e.max+t}function H0(e,t,[n,r,o]){const a=t[o]!==void 0?t[o]:.5,i=we(e.min,e.max,a);Jc(e,t[n],t[r],i,t.scale)}const LT=["x","scaleX","originX"],jT=["y","scaleY","originY"];function Gr(e,t){H0(e.x,t,LT),H0(e.y,t,jT)}function H1(e,t){return D1(MT(e.getBoundingClientRect(),t))}function NT(e,t,n){const r=H1(e,n),{scroll:o}=t;return o&&(Mn(r.x,o.offset.x),Mn(r.y,o.offset.y)),r}const BT=new WeakMap;class OT{constructor(t){this.openGlobalLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=Ae(),this.visualElement=t}start(t,{snapToCursor:n=!1}={}){if(this.visualElement.isPresent===!1)return;const r=s=>{this.stopAnimation(),n&&this.snapToCursor(Af(s,"page").point)},o=(s,l)=>{var u;const{drag:c,dragPropagation:d,onDragStart:f}=this.getProps();c&&!d&&(this.openGlobalLock&&this.openGlobalLock(),this.openGlobalLock=m1(c),!this.openGlobalLock)||(this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Yt(m=>{var b,v;let C=this.getAxisMotionValue(m).get()||0;if(an.test(C)){const h=(v=(b=this.visualElement.projection)===null||b===void 0?void 0:b.layout)===null||v===void 0?void 0:v.layoutBox[m];h&&(C=gt(h)*(parseFloat(C)/100))}this.originPoint[m]=C}),f==null||f(s,l),(u=this.visualElement.animationState)===null||u===void 0||u.setActive(ae.Drag,!0))},a=(s,l)=>{const{dragPropagation:u,dragDirectionLock:c,onDirectionLock:d,onDrag:f}=this.getProps();if(!u&&!this.openGlobalLock)return;const{offset:m}=l;if(c&&this.currentDirection===null){this.currentDirection=DT(m),this.currentDirection!==null&&(d==null||d(this.currentDirection));return}this.updateAxis("x",l.point,m),this.updateAxis("y",l.point,m),this.visualElement.render(),f==null||f(s,l)},i=(s,l)=>this.stop(s,l);this.panSession=new B1(t,{onSessionStart:r,onStart:o,onMove:a,onSessionEnd:i},{transformPagePoint:this.visualElement.getTransformPagePoint()})}stop(t,n){const r=this.isDragging;if(this.cancel(),!r)return;const{velocity:o}=n;this.startAnimation(o);const{onDragEnd:a}=this.getProps();a==null||a(t,n)}cancel(){var t,n;this.isDragging=!1,this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!1),(t=this.panSession)===null||t===void 0||t.end(),this.panSession=void 0;const{dragPropagation:r}=this.getProps();!r&&this.openGlobalLock&&(this.openGlobalLock(),this.openGlobalLock=null),(n=this.visualElement.animationState)===null||n===void 0||n.setActive(ae.Drag,!1)}updateAxis(t,n,r){const{drag:o}=this.getProps();if(!r||!Wi(t,o,this.currentDirection))return;const a=this.getAxisMotionValue(t);let i=this.originPoint[t]+r[t];this.constraints&&this.constraints[t]&&(i=ET(i,this.constraints[t],this.elastic[t])),a.set(i)}resolveConstraints(){const{dragConstraints:t,dragElastic:n}=this.getProps(),{layout:r}=this.visualElement.projection||{},o=this.constraints;t&&Hr(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&r?this.constraints=AT(r.layoutBox,t):this.constraints=!1,this.elastic=RT(n),o!==this.constraints&&r&&this.constraints&&!this.hasMutatedConstraints&&Yt(a=>{this.getAxisMotionValue(a)&&(this.constraints[a]=IT(r.layoutBox[a],this.constraints[a]))})}resolveRefConstraints(){const{dragConstraints:t,onMeasureDragConstraints:n}=this.getProps();if(!t||!Hr(t))return!1;const r=t.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;const a=NT(r,o.root,this.visualElement.getTransformPagePoint());let i=PT(o.layout.layoutBox,a);if(n){const s=n(zT(i));this.hasMutatedConstraints=!!s,s&&(i=D1(s))}return i}startAnimation(t){const{drag:n,dragMomentum:r,dragElastic:o,dragTransition:a,dragSnapToOrigin:i,onDragTransitionEnd:s}=this.getProps(),l=this.constraints||{},u=Yt(c=>{var d;if(!Wi(c,n,this.currentDirection))return;let f=(d=l==null?void 0:l[c])!==null&&d!==void 0?d:{};i&&(f={min:0,max:0});const m=o?200:1e6,b=o?40:1e7,v={type:"inertia",velocity:r?t[c]:0,bounceStiffness:m,bounceDamping:b,timeConstant:750,restDelta:1,restSpeed:10,...a,...f};return this.startAxisValueAnimation(c,v)});return Promise.all(u).then(s)}startAxisValueAnimation(t,n){const r=this.getAxisMotionValue(t);return Bf(t,r,0,n)}stopAnimation(){Yt(t=>this.getAxisMotionValue(t).stop())}getAxisMotionValue(t){var n,r;const o="_drag"+t.toUpperCase(),a=this.visualElement.getProps()[o];return a||this.visualElement.getValue(t,(r=(n=this.visualElement.getProps().initial)===null||n===void 0?void 0:n[t])!==null&&r!==void 0?r:0)}snapToCursor(t){Yt(n=>{const{drag:r}=this.getProps();if(!Wi(n,r,this.currentDirection))return;const{projection:o}=this.visualElement,a=this.getAxisMotionValue(n);if(o&&o.layout){const{min:i,max:s}=o.layout.layoutBox[n];a.set(t[n]-we(i,s,.5))}})}scalePositionWithinConstraints(){var t;if(!this.visualElement.current)return;const{drag:n,dragConstraints:r}=this.getProps(),{projection:o}=this.visualElement;if(!Hr(r)||!o||!this.constraints)return;this.stopAnimation();const a={x:0,y:0};Yt(s=>{const l=this.getAxisMotionValue(s);if(l){const u=l.get();a[s]=qT({min:u,max:u},this.constraints[s])}});const{transformTemplate:i}=this.visualElement.getProps();this.visualElement.current.style.transform=i?i({},""):"none",(t=o.root)===null||t===void 0||t.updateScroll(),o.updateLayout(),this.resolveConstraints(),Yt(s=>{if(!Wi(s,n,null))return;const l=this.getAxisMotionValue(s),{min:u,max:c}=this.constraints[s];l.set(we(u,c,a[s]))})}addListeners(){var t;if(!this.visualElement.current)return;BT.set(this.visualElement,this);const n=this.visualElement.current,r=po(n,"pointerdown",u=>{const{drag:c,dragListener:d=!0}=this.getProps();c&&d&&this.start(u)}),o=()=>{const{dragConstraints:u}=this.getProps();Hr(u)&&(this.constraints=this.resolveRefConstraints())},{projection:a}=this.visualElement,i=a.addEventListener("measure",o);a&&!a.layout&&((t=a.root)===null||t===void 0||t.updateScroll(),a.updateLayout()),o();const s=$l(window,"resize",()=>this.scalePositionWithinConstraints()),l=a.addEventListener("didUpdate",({delta:u,hasLayoutChanged:c})=>{this.isDragging&&c&&(Yt(d=>{const f=this.getAxisMotionValue(d);!f||(this.originPoint[d]+=u[d].translate,f.set(f.get()+u[d].translate))}),this.visualElement.render())});return()=>{s(),r(),i(),l==null||l()}}getProps(){const t=this.visualElement.getProps(),{drag:n=!1,dragDirectionLock:r=!1,dragPropagation:o=!1,dragConstraints:a=!1,dragElastic:i=Xc,dragMomentum:s=!0}=t;return{...t,drag:n,dragDirectionLock:r,dragPropagation:o,dragConstraints:a,dragElastic:i,dragMomentum:s}}}function Wi(e,t,n){return(t===!0||t===e)&&(n===null||n===e)}function DT(e,t=10){let n=null;return Math.abs(e.y)>t?n="y":Math.abs(e.x)>t&&(n="x"),n}function $T(e){const{dragControls:t,visualElement:n}=e,r=Dl(()=>new OT(n));k.exports.useEffect(()=>t&&t.subscribe(r),[r,t]),k.exports.useEffect(()=>r.addListeners(),[r])}function WT({onPan:e,onPanStart:t,onPanEnd:n,onPanSessionStart:r,visualElement:o}){const a=e||t||n||r,i=k.exports.useRef(null),{transformPagePoint:s}=k.exports.useContext(wf),l={onSessionStart:r,onStart:t,onMove:e,onEnd:(c,d)=>{i.current=null,n&&n(c,d)}};k.exports.useEffect(()=>{i.current!==null&&i.current.updateHandlers(l)});function u(c){i.current=new B1(c,l,{transformPagePoint:s})}Bs(o,"pointerdown",a&&u),Pf(()=>i.current&&i.current.end())}const HT={pan:On(WT),drag:On($T)};function ed(e){return typeof e=="string"&&e.startsWith("var(--")}const U1=/var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/;function UT(e){const t=U1.exec(e);if(!t)return[,];const[,n,r]=t;return[n,r]}function td(e,t,n=1){const[r,o]=UT(e);if(!r)return;const a=window.getComputedStyle(t).getPropertyValue(r);return a?a.trim():ed(o)?td(o,t,n+1):o}function GT(e,{...t},n){const r=e.current;if(!(r instanceof Element))return{target:t,transitionEnd:n};n&&(n={...n}),e.values.forEach(o=>{const a=o.get();if(!ed(a))return;const i=td(a,r);i&&o.set(i)});for(const o in t){const a=t[o];if(!ed(a))continue;const i=td(a,r);!i||(t[o]=i,n&&n[o]===void 0&&(n[o]=a))}return{target:t,transitionEnd:n}}const KT=new Set(["width","height","top","left","right","bottom","x","y"]),G1=e=>KT.has(e),YT=e=>Object.keys(e).some(G1),K1=(e,t)=>{e.set(t,!1),e.set(t)},U0=e=>e===Mr||e===O;var G0;(function(e){e.width="width",e.height="height",e.left="left",e.right="right",e.top="top",e.bottom="bottom"})(G0||(G0={}));const K0=(e,t)=>parseFloat(e.split(", ")[t]),Y0=(e,t)=>(n,{transform:r})=>{if(r==="none"||!r)return 0;const o=r.match(/^matrix3d\((.+)\)$/);if(o)return K0(o[1],t);{const a=r.match(/^matrix\((.+)\)$/);return a?K0(a[1],e):0}},ZT=new Set(["x","y","z"]),XT=js.filter(e=>!ZT.has(e));function QT(e){const t=[];return XT.forEach(n=>{const r=e.getValue(n);r!==void 0&&(t.push([n,r.get()]),r.set(n.startsWith("scale")?1:0))}),t.length&&e.render(),t}const Z0={width:({x:e},{paddingLeft:t="0",paddingRight:n="0"})=>e.max-e.min-parseFloat(t)-parseFloat(n),height:({y:e},{paddingTop:t="0",paddingBottom:n="0"})=>e.max-e.min-parseFloat(t)-parseFloat(n),top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:Y0(4,13),y:Y0(5,14)},JT=(e,t,n)=>{const r=t.measureViewportBox(),o=t.current,a=getComputedStyle(o),{display:i}=a,s={};i==="none"&&t.setStaticValue("display",e.display||"block"),n.forEach(u=>{s[u]=Z0[u](r,a)}),t.render();const l=t.measureViewportBox();return n.forEach(u=>{const c=t.getValue(u);K1(c,s[u]),e[u]=Z0[u](l,a)}),e},eF=(e,t,n={},r={})=>{t={...t},r={...r};const o=Object.keys(t).filter(G1);let a=[],i=!1;const s=[];if(o.forEach(l=>{const u=e.getValue(l);if(!e.hasValue(l))return;let c=n[l],d=Yo(c);const f=t[l];let m;if(Ga(f)){const b=f.length,v=f[0]===null?1:0;c=f[v],d=Yo(c);for(let C=v;C<b;C++)m?Ds(Yo(f[C])===m):m=Yo(f[C])}else m=Yo(f);if(d!==m)if(U0(d)&&U0(m)){const b=u.get();typeof b=="string"&&u.set(parseFloat(b)),typeof f=="string"?t[l]=parseFloat(f):Array.isArray(f)&&m===O&&(t[l]=f.map(parseFloat))}else(d==null?void 0:d.transform)&&(m==null?void 0:m.transform)&&(c===0||f===0)?c===0?u.set(m.transform(c)):t[l]=d.transform(f):(i||(a=QT(e),i=!0),s.push(l),r[l]=r[l]!==void 0?r[l]:t[l],K1(u,f))}),s.length){const l=s.indexOf("height")>=0?window.pageYOffset:null,u=JT(t,e,s);return a.length&&a.forEach(([c,d])=>{e.getValue(c).set(d)}),e.render(),zr&&l!==null&&window.scrollTo({top:l}),{target:u,transitionEnd:r}}else return{target:t,transitionEnd:r}};function tF(e,t,n,r){return YT(t)?eF(e,t,n,r):{target:t,transitionEnd:r}}const nF=(e,t,n,r)=>{const o=GT(e,t,r);return t=o.target,r=o.transitionEnd,tF(e,t,n,r)},nd={current:null},Y1={current:!1};function rF(){if(Y1.current=!0,!!zr)if(window.matchMedia){const e=window.matchMedia("(prefers-reduced-motion)"),t=()=>nd.current=e.matches;e.addListener(t),t()}else nd.current=!1}function oF(e,t,n){const{willChange:r}=t;for(const o in t){const a=t[o],i=n[o];if(un(a))e.addValue(o,a),Us(r)&&r.add(o);else if(un(i))e.addValue(o,_o(a)),Us(r)&&r.remove(o);else if(i!==a)if(e.hasValue(o)){const s=e.getValue(o);!s.hasAnimated&&s.set(a)}else{const s=e.getStaticValue(o);e.addValue(o,_o(s!==void 0?s:a))}}for(const o in n)t[o]===void 0&&e.removeValue(o);return t}const Z1=Object.keys(Ha),aF=Z1.length,X0=["AnimationStart","AnimationComplete","Update","Unmount","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];class iF{constructor({parent:t,props:n,reducedMotionConfig:r,visualState:o},a={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.isPresent=!0,this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{!this.current||(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.scheduleRender=()=>Tt.render(this.render,!1,!0);const{latestValues:i,renderState:s}=o;this.latestValues=i,this.baseTarget={...i},this.initialValues=n.initial?{...i}:{},this.renderState=s,this.parent=t,this.props=n,this.depth=t?t.depth+1:0,this.reducedMotionConfig=r,this.options=a,this.isControllingVariants=Ol(n),this.isVariantNode=By(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=Boolean(t&&t.current);const{willChange:l,...u}=this.scrapeMotionValuesFromProps(n);for(const c in u){const d=u[c];i[c]!==void 0&&un(d)&&(d.set(i[c],!1),Us(l)&&l.add(c))}}scrapeMotionValuesFromProps(t){return{}}mount(t){var n;this.current=t,this.projection&&this.projection.mount(t),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=(n=this.parent)===null||n===void 0?void 0:n.addVariantChild(this)),this.values.forEach((r,o)=>this.bindToMotionValue(o,r)),Y1.current||rF(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:nd.current,this.parent&&this.parent.children.add(this),this.setProps(this.props)}unmount(){var t,n,r;(t=this.projection)===null||t===void 0||t.unmount(),Qn.update(this.notifyUpdate),Qn.render(this.render),this.valueSubscriptions.forEach(o=>o()),(n=this.removeFromVariantTree)===null||n===void 0||n.call(this),(r=this.parent)===null||r===void 0||r.children.delete(this);for(const o in this.events)this.events[o].clear();this.current=null}bindToMotionValue(t,n){const r=Vo.has(t),o=n.onChange(i=>{this.latestValues[t]=i,this.props.onUpdate&&Tt.update(this.notifyUpdate,!1,!0),r&&this.projection&&(this.projection.isTransformDirty=!0)}),a=n.onRenderRequest(this.scheduleRender);this.valueSubscriptions.set(t,()=>{o(),a()})}sortNodePosition(t){return!this.current||!this.sortInstanceNodePosition||this.type!==t.type?0:this.sortInstanceNodePosition(this.current,t.current)}loadFeatures(t,n,r,o,a,i){const s=[];for(let l=0;l<aF;l++){const u=Z1[l],{isEnabled:c,Component:d}=Ha[u];c(t)&&d&&s.push(k.exports.createElement(d,{key:u,...t,visualElement:this}))}if(!this.projection&&a){this.projection=new a(o,this.latestValues,this.parent&&this.parent.projection);const{layoutId:l,layout:u,drag:c,dragConstraints:d,layoutScroll:f}=t;this.projection.setOptions({layoutId:l,layout:u,alwaysMeasureLayout:Boolean(c)||d&&Hr(d),visualElement:this,scheduleRender:()=>this.scheduleRender(),animationType:typeof u=="string"?u:"both",initialPromotionConfig:i,layoutScroll:f})}return s}triggerBuild(){this.build(this.renderState,this.latestValues,this.options,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Ae()}getStaticValue(t){return this.latestValues[t]}setStaticValue(t,n){this.latestValues[t]=n}makeTargetAnimatable(t,n=!0){return this.makeTargetAnimatableFromInstance(t,this.props,n)}setProps(t){(t.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.props=t;for(let n=0;n<X0.length;n++){const r=X0[n];this.propEventSubscriptions[r]&&(this.propEventSubscriptions[r](),delete this.propEventSubscriptions[r]);const o=t["on"+r];o&&(this.propEventSubscriptions[r]=this.on(r,o))}this.prevMotionValues=oF(this,this.scrapeMotionValuesFromProps(t),this.prevMotionValues)}getProps(){return this.props}getVariant(t){var n;return(n=this.props.variants)===null||n===void 0?void 0:n[t]}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){var t;return this.isVariantNode?this:(t=this.parent)===null||t===void 0?void 0:t.getClosestVariantNode()}getVariantContext(t=!1){var n,r;if(t)return(n=this.parent)===null||n===void 0?void 0:n.getVariantContext();if(!this.isControllingVariants){const a=((r=this.parent)===null||r===void 0?void 0:r.getVariantContext())||{};return this.props.initial!==void 0&&(a.initial=this.props.initial),a}const o={};for(let a=0;a<sF;a++){const i=X1[a],s=this.props[i];(Wa(s)||s===!1)&&(o[i]=s)}return o}addVariantChild(t){var n;const r=this.getClosestVariantNode();if(r)return(n=r.variantChildren)===null||n===void 0||n.add(t),()=>r.variantChildren.delete(t)}addValue(t,n){this.hasValue(t)&&this.removeValue(t),this.values.set(t,n),this.latestValues[t]=n.get(),this.bindToMotionValue(t,n)}removeValue(t){var n;this.values.delete(t),(n=this.valueSubscriptions.get(t))===null||n===void 0||n(),this.valueSubscriptions.delete(t),delete this.latestValues[t],this.removeValueFromRenderState(t,this.renderState)}hasValue(t){return this.values.has(t)}getValue(t,n){if(this.props.values&&this.props.values[t])return this.props.values[t];let r=this.values.get(t);return r===void 0&&n!==void 0&&(r=_o(n),this.addValue(t,r)),r}readValue(t){return this.latestValues[t]!==void 0||!this.current?this.latestValues[t]:this.readValueFromInstance(this.current,t,this.options)}setBaseTarget(t,n){this.baseTarget[t]=n}getBaseTarget(t){var n;const{initial:r}=this.props,o=typeof r=="string"||typeof r=="object"?(n=Ef(this.props,r))===null||n===void 0?void 0:n[t]:void 0;if(r&&o!==void 0)return o;const a=this.getBaseTargetFromProps(this.props,t);return a!==void 0&&!un(a)?a:this.initialValues[t]!==void 0&&o===void 0?void 0:this.baseTarget[t]}on(t,n){return this.events[t]||(this.events[t]=new wa),this.events[t].add(n)}notify(t,...n){var r;(r=this.events[t])===null||r===void 0||r.notify(...n)}}const X1=["initial",...$f],sF=X1.length;class Q1 extends iF{sortInstanceNodePosition(t,n){return t.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(t,n){var r;return(r=t.style)===null||r===void 0?void 0:r[n]}removeValueFromRenderState(t,{vars:n,style:r}){delete n[t],delete r[t]}makeTargetAnimatableFromInstance({transition:t,transitionEnd:n,...r},{transformValues:o},a){let i=fT(r,t||{},this);if(o&&(n&&(n=o(n)),r&&(r=o(r)),i&&(i=o(i))),a){cT(this,r,i);const s=nF(this,r,i,n);n=s.transitionEnd,r=s.target}return{transition:t,transitionEnd:n,...r}}}function lF(e){return window.getComputedStyle(e)}class uF extends Q1{readValueFromInstance(t,n){if(Vo.has(n)){const r=Lf(n);return r&&r.default||0}else{const r=lF(t),o=($y(n)?r.getPropertyValue(n):r[n])||0;return typeof o=="string"?o.trim():o}}measureInstanceViewportBox(t,{transformPagePoint:n}){return H1(t,n)}build(t,n,r,o){kf(t,n,r,o.transformTemplate)}scrapeMotionValuesFromProps(t){return Ff(t)}renderInstance(t,n,r,o){n1(t,n,r,o)}}class cF extends Q1{getBaseTargetFromProps(t,n){return t[n]}readValueFromInstance(t,n){var r;return Vo.has(n)?((r=Lf(n))===null||r===void 0?void 0:r.default)||0:(n=r1.has(n)?n:t1(n),t.getAttribute(n))}measureInstanceViewportBox(){return Ae()}scrapeMotionValuesFromProps(t){return a1(t)}build(t,n,r,o){Tf(t,n,r,o.transformTemplate)}renderInstance(t,n,r,o){o1(t,n,r,o)}}const dF=(e,t)=>xf(e)?new cF(t,{enableHardwareAcceleration:!1}):new uF(t,{enableHardwareAcceleration:!0});function Q0(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}const Zo={correct:(e,t)=>{if(!t.target)return e;if(typeof e=="string")if(O.test(e))e=parseFloat(e);else return e;const n=Q0(e,t.target.x),r=Q0(e,t.target.y);return`${n}% ${r}%`}},J0="_$css",fF={correct:(e,{treeScale:t,projectionDelta:n})=>{const r=e,o=e.includes("var("),a=[];o&&(e=e.replace(U1,m=>(a.push(m),J0)));const i=kn.parse(e);if(i.length>5)return r;const s=kn.createTransformer(e),l=typeof i[0]!="number"?1:0,u=n.x.scale*t.x,c=n.y.scale*t.y;i[0+l]/=u,i[1+l]/=c;const d=we(u,c,.5);typeof i[2+l]=="number"&&(i[2+l]/=d),typeof i[3+l]=="number"&&(i[3+l]/=d);let f=s(i);if(o){let m=0;f=f.replace(J0,()=>{const b=a[m];return m++,b})}return f}};class mF extends I.Component{componentDidMount(){const{visualElement:t,layoutGroup:n,switchLayoutGroup:r,layoutId:o}=this.props,{projection:a}=t;H7(gF),a&&(n.group&&n.group.add(a),r&&r.register&&o&&r.register(a),a.root.didUpdate(),a.addEventListener("animationComplete",()=>{this.safeToRemove()}),a.setOptions({...a.options,onExitComplete:()=>this.safeToRemove()})),ya.hasEverUpdated=!0}getSnapshotBeforeUpdate(t){const{layoutDependency:n,visualElement:r,drag:o,isPresent:a}=this.props,i=r.projection;return i&&(i.isPresent=a,o||t.layoutDependency!==n||n===void 0?i.willUpdate():this.safeToRemove(),t.isPresent!==a&&(a?i.promote():i.relegate()||Tt.postRender(()=>{var s;!((s=i.getStack())===null||s===void 0)&&s.members.length||this.safeToRemove()}))),null}componentDidUpdate(){const{projection:t}=this.props.visualElement;t&&(t.root.didUpdate(),!t.currentAnimation&&t.isLead()&&this.safeToRemove())}componentWillUnmount(){const{visualElement:t,layoutGroup:n,switchLayoutGroup:r}=this.props,{projection:o}=t;o&&(o.scheduleCheckAfterUnmount(),n!=null&&n.group&&n.group.remove(o),r!=null&&r.deregister&&r.deregister(o))}safeToRemove(){const{safeToRemove:t}=this.props;t==null||t()}render(){return null}}function pF(e){const[t,n]=b1(),r=k.exports.useContext(Sf);return F(mF,{...e,layoutGroup:r,switchLayoutGroup:k.exports.useContext(Oy),isPresent:t,safeToRemove:n})}const gF={borderRadius:{...Zo,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:Zo,borderTopRightRadius:Zo,borderBottomLeftRadius:Zo,borderBottomRightRadius:Zo,boxShadow:fF},hF={measureLayout:pF};function yF(e,t,n={}){const r=un(e)?e:_o(e);return Bf("",r,t,n),{stop:()=>r.stop(),isAnimating:()=>r.isAnimating()}}const J1=["TopLeft","TopRight","BottomLeft","BottomRight"],bF=J1.length,eg=e=>typeof e=="string"?parseFloat(e):e,tg=e=>typeof e=="number"||O.test(e);function vF(e,t,n,r,o,a){var i,s,l,u;o?(e.opacity=we(0,(i=n.opacity)!==null&&i!==void 0?i:1,wF(r)),e.opacityExit=we((s=t.opacity)!==null&&s!==void 0?s:1,0,SF(r))):a&&(e.opacity=we((l=t.opacity)!==null&&l!==void 0?l:1,(u=n.opacity)!==null&&u!==void 0?u:1,r));for(let c=0;c<bF;c++){const d=`border${J1[c]}Radius`;let f=ng(t,d),m=ng(n,d);if(f===void 0&&m===void 0)continue;f||(f=0),m||(m=0),f===0||m===0||tg(f)===tg(m)?(e[d]=Math.max(we(eg(f),eg(m),r),0),(an.test(m)||an.test(f))&&(e[d]+="%")):e[d]=m}(t.rotate||n.rotate)&&(e.rotate=we(t.rotate||0,n.rotate||0,r))}function ng(e,t){var n;return(n=e[t])!==null&&n!==void 0?n:e.borderRadius}const wF=eb(0,.5,Mf),SF=eb(.5,.95,qf);function eb(e,t,n){return r=>r<e?0:r>t?1:n(Hs(e,t,r))}function rg(e,t){e.min=t.min,e.max=t.max}function zt(e,t){rg(e.x,t.x),rg(e.y,t.y)}function og(e,t,n,r,o){return e-=t,e=Gs(e,1/n,r),o!==void 0&&(e=Gs(e,1/o,r)),e}function xF(e,t=0,n=1,r=.5,o,a=e,i=e){if(an.test(t)&&(t=parseFloat(t),t=we(i.min,i.max,t/100)-i.min),typeof t!="number")return;let s=we(a.min,a.max,r);e===a&&(s-=t),e.min=og(e.min,t,n,s,o),e.max=og(e.max,t,n,s,o)}function ag(e,t,[n,r,o],a,i){xF(e,t[n],t[r],t[o],t.scale,a,i)}const CF=["x","scaleX","originX"],kF=["y","scaleY","originY"];function ig(e,t,n,r){ag(e.x,t,CF,n==null?void 0:n.x,r==null?void 0:r.x),ag(e.y,t,kF,n==null?void 0:n.y,r==null?void 0:r.y)}function sg(e){return e.translate===0&&e.scale===1}function tb(e){return sg(e.x)&&sg(e.y)}function nb(e,t){return e.x.min===t.x.min&&e.x.max===t.x.max&&e.y.min===t.y.min&&e.y.max===t.y.max}function lg(e){return gt(e.x)/gt(e.y)}class _F{constructor(){this.members=[]}add(t){Of(this.members,t),t.scheduleRender()}remove(t){if(Df(this.members,t),t===this.prevLead&&(this.prevLead=void 0),t===this.lead){const n=this.members[this.members.length-1];n&&this.promote(n)}}relegate(t){const n=this.members.findIndex(o=>t===o);if(n===0)return!1;let r;for(let o=n;o>=0;o--){const a=this.members[o];if(a.isPresent!==!1){r=a;break}}return r?(this.promote(r),!0):!1}promote(t,n){var r;const o=this.lead;if(t!==o&&(this.prevLead=o,this.lead=t,t.show(),o)){o.instance&&o.scheduleRender(),t.scheduleRender(),t.resumeFrom=o,n&&(t.resumeFrom.preserveOpacity=!0),o.snapshot&&(t.snapshot=o.snapshot,t.snapshot.latestValues=o.animationValues||o.latestValues),!((r=t.root)===null||r===void 0)&&r.isUpdating&&(t.isLayoutDirty=!0);const{crossfade:a}=t.options;a===!1&&o.hide()}}exitAnimationComplete(){this.members.forEach(t=>{var n,r,o,a,i;(r=(n=t.options).onExitComplete)===null||r===void 0||r.call(n),(i=(o=t.resumingFrom)===null||o===void 0?void 0:(a=o.options).onExitComplete)===null||i===void 0||i.call(a)})}scheduleRender(){this.members.forEach(t=>{t.instance&&t.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}function ug(e,t,n){let r="";const o=e.x.translate/t.x,a=e.y.translate/t.y;if((o||a)&&(r=`translate3d(${o}px, ${a}px, 0) `),(t.x!==1||t.y!==1)&&(r+=`scale(${1/t.x}, ${1/t.y}) `),n){const{rotate:l,rotateX:u,rotateY:c}=n;l&&(r+=`rotate(${l}deg) `),u&&(r+=`rotateX(${u}deg) `),c&&(r+=`rotateY(${c}deg) `)}const i=e.x.scale*t.x,s=e.y.scale*t.y;return(i!==1||s!==1)&&(r+=`scale(${i}, ${s})`),r||"none"}const TF=(e,t)=>e.depth-t.depth;class FF{constructor(){this.children=[],this.isDirty=!1}add(t){Of(this.children,t),this.isDirty=!0}remove(t){Df(this.children,t),this.isDirty=!0}forEach(t){this.isDirty&&this.children.sort(TF),this.isDirty=!1,this.children.forEach(t)}}const cg=["","X","Y","Z"],dg=1e3;let EF=0;function rb({attachResizeListener:e,defaultParent:t,measureScroll:n,checkIsScrollRoot:r,resetTransform:o}){return class{constructor(i,s={},l=t==null?void 0:t()){this.id=EF++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isTransformDirty=!1,this.isProjectionDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.potentialNodes=new Map,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.nodes.forEach(qF),this.nodes.forEach(zF),this.nodes.forEach(MF)},this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.elementId=i,this.latestValues=s,this.root=l?l.root||l:this,this.path=l?[...l.path,l]:[],this.parent=l,this.depth=l?l.depth+1:0,i&&this.root.registerPotentialNode(i,this);for(let u=0;u<this.path.length;u++)this.path[u].shouldResetTransform=!0;this.root===this&&(this.nodes=new FF)}addEventListener(i,s){return this.eventHandlers.has(i)||this.eventHandlers.set(i,new wa),this.eventHandlers.get(i).add(s)}notifyListeners(i,...s){const l=this.eventHandlers.get(i);l==null||l.notify(...s)}hasListeners(i){return this.eventHandlers.has(i)}registerPotentialNode(i,s){this.potentialNodes.set(i,s)}mount(i,s=!1){var l;if(this.instance)return;this.isSVG=i instanceof SVGElement&&i.tagName!=="svg",this.instance=i;const{layoutId:u,layout:c,visualElement:d}=this.options;if(d&&!d.current&&d.mount(i),this.root.nodes.add(this),(l=this.parent)===null||l===void 0||l.children.add(this),this.elementId&&this.root.potentialNodes.delete(this.elementId),s&&(c||u)&&(this.isLayoutDirty=!0),e){let f;const m=()=>this.root.updateBlockedByResize=!1;e(i,()=>{this.root.updateBlockedByResize=!0,f&&f(),f=F1(m,250),ya.hasAnimatedSinceResize&&(ya.hasAnimatedSinceResize=!1,this.nodes.forEach(mg))})}u&&this.root.registerSharedNode(u,this),this.options.animate!==!1&&d&&(u||c)&&this.addEventListener("didUpdate",({delta:f,hasLayoutChanged:m,hasRelativeTargetChanged:b,layout:v})=>{var C,h,p,g,x;if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const T=(h=(C=this.options.transition)!==null&&C!==void 0?C:d.getDefaultTransition())!==null&&h!==void 0?h:BF,{onLayoutAnimationStart:A,onLayoutAnimationComplete:E}=d.getProps(),q=!this.targetLayout||!nb(this.targetLayout,v)||b,B=!m&&b;if(((p=this.resumeFrom)===null||p===void 0?void 0:p.instance)||B||m&&(q||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(f,B);const j={...Nf(T,"layout"),onPlay:A,onComplete:E};d.shouldReduceMotion&&(j.delay=0,j.type=!1),this.startAnimation(j)}else!m&&this.animationProgress===0&&mg(this),this.isLead()&&((x=(g=this.options).onExitComplete)===null||x===void 0||x.call(g));this.targetLayout=v})}unmount(){var i,s;this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this),(i=this.getStack())===null||i===void 0||i.remove(this),(s=this.parent)===null||s===void 0||s.children.delete(this),this.instance=void 0,Qn.preRender(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){var i;return this.isAnimationBlocked||((i=this.parent)===null||i===void 0?void 0:i.isTreeAnimationBlocked())||!1}startUpdate(){var i;this.isUpdateBlocked()||(this.isUpdating=!0,(i=this.nodes)===null||i===void 0||i.forEach(VF),this.animationId++)}willUpdate(i=!0){var s,l,u;if(this.root.isUpdateBlocked()){(l=(s=this.options).onExitComplete)===null||l===void 0||l.call(s);return}if(!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let m=0;m<this.path.length;m++){const b=this.path[m];b.shouldResetTransform=!0,b.updateScroll("snapshot")}const{layoutId:c,layout:d}=this.options;if(c===void 0&&!d)return;const f=(u=this.options.visualElement)===null||u===void 0?void 0:u.getProps().transformTemplate;this.prevTransformTemplateValue=f==null?void 0:f(this.latestValues,""),this.updateSnapshot(),i&&this.notifyListeners("willUpdate")}didUpdate(){if(this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(fg);return}!this.isUpdating||(this.isUpdating=!1,this.potentialNodes.size&&(this.potentialNodes.forEach(OF),this.potentialNodes.clear()),this.nodes.forEach(RF),this.nodes.forEach(AF),this.nodes.forEach(PF),this.clearAllSnapshots(),Hu.update(),Hu.preRender(),Hu.render())}clearAllSnapshots(){this.nodes.forEach(IF),this.sharedNodes.forEach(LF)}scheduleUpdateProjection(){Tt.preRender(this.updateProjection,!1,!0)}scheduleCheckAfterUnmount(){Tt.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure())}updateLayout(){var i;if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let l=0;l<this.path.length;l++)this.path[l].updateScroll();const s=this.layout;this.layout=this.measure(!1),this.layoutCorrected=Ae(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox),(i=this.options.visualElement)===null||i===void 0||i.notify("LayoutMeasure",this.layout.layoutBox,s==null?void 0:s.layoutBox)}updateScroll(i="measure"){let s=Boolean(this.options.layoutScroll&&this.instance);this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===i&&(s=!1),s&&(this.scroll={animationId:this.root.animationId,phase:i,isRoot:r(this.instance),offset:n(this.instance)})}resetTransform(){var i;if(!o)return;const s=this.isLayoutDirty||this.shouldResetTransform,l=this.projectionDelta&&!tb(this.projectionDelta),u=(i=this.options.visualElement)===null||i===void 0?void 0:i.getProps().transformTemplate,c=u==null?void 0:u(this.latestValues,""),d=c!==this.prevTransformTemplateValue;s&&(l||fr(this.latestValues)||d)&&(o(this.instance,c),this.shouldResetTransform=!1,this.scheduleRender())}measure(i=!0){const s=this.measurePageBox();let l=this.removeElementScroll(s);return i&&(l=this.removeTransform(l)),DF(l),{animationId:this.root.animationId,measuredBox:s,layoutBox:l,latestValues:{},source:this.id}}measurePageBox(){const{visualElement:i}=this.options;if(!i)return Ae();const s=i.measureViewportBox(),{scroll:l}=this.root;return l&&(Mn(s.x,l.offset.x),Mn(s.y,l.offset.y)),s}removeElementScroll(i){const s=Ae();zt(s,i);for(let l=0;l<this.path.length;l++){const u=this.path[l],{scroll:c,options:d}=u;if(u!==this.root&&c&&d.layoutScroll){if(c.isRoot){zt(s,i);const{scroll:f}=this.root;f&&(Mn(s.x,-f.offset.x),Mn(s.y,-f.offset.y))}Mn(s.x,c.offset.x),Mn(s.y,c.offset.y)}}return s}applyTransform(i,s=!1){const l=Ae();zt(l,i);for(let u=0;u<this.path.length;u++){const c=this.path[u];!s&&c.options.layoutScroll&&c.scroll&&c!==c.root&&Gr(l,{x:-c.scroll.offset.x,y:-c.scroll.offset.y}),fr(c.latestValues)&&Gr(l,c.latestValues)}return fr(this.latestValues)&&Gr(l,this.latestValues),l}removeTransform(i){var s;const l=Ae();zt(l,i);for(let u=0;u<this.path.length;u++){const c=this.path[u];if(!c.instance||!fr(c.latestValues))continue;Qc(c.latestValues)&&c.updateSnapshot();const d=Ae(),f=c.measurePageBox();zt(d,f),ig(l,c.latestValues,(s=c.snapshot)===null||s===void 0?void 0:s.layoutBox,d)}return fr(this.latestValues)&&ig(l,this.latestValues),l}setTargetDelta(i){this.targetDelta=i,this.isProjectionDirty=!0,this.root.scheduleUpdateProjection()}setOptions(i){this.options={...this.options,...i,crossfade:i.crossfade!==void 0?i.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}resolveTargetDelta(){var i;const s=this.getLead();if(this.isProjectionDirty||(this.isProjectionDirty=s.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=s.isTransformDirty),!this.isProjectionDirty&&!this.attemptToResolveRelativeTarget)return;const{layout:l,layoutId:u}=this.options;if(!(!this.layout||!(l||u))){if(!this.targetDelta&&!this.relativeTarget){const c=this.getClosestProjectingParent();c&&c.layout?(this.relativeParent=c,this.relativeTarget=Ae(),this.relativeTargetOrigin=Ae(),xa(this.relativeTargetOrigin,this.layout.layoutBox,c.layout.layoutBox),zt(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=Ae(),this.targetWithTransforms=Ae()),this.relativeTarget&&this.relativeTargetOrigin&&((i=this.relativeParent)===null||i===void 0?void 0:i.target)?FT(this.target,this.relativeTarget,this.relativeParent.target):this.targetDelta?(Boolean(this.resumingFrom)?this.target=this.applyTransform(this.layout.layoutBox):zt(this.target,this.layout.layoutBox),W1(this.target,this.targetDelta)):zt(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget)){this.attemptToResolveRelativeTarget=!1;const c=this.getClosestProjectingParent();c&&Boolean(c.resumingFrom)===Boolean(this.resumingFrom)&&!c.options.layoutScroll&&c.target?(this.relativeParent=c,this.relativeTarget=Ae(),this.relativeTargetOrigin=Ae(),xa(this.relativeTargetOrigin,this.target,c.target),zt(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}}}getClosestProjectingParent(){if(!(!this.parent||Qc(this.parent.latestValues)||$1(this.parent.latestValues)))return(this.parent.relativeTarget||this.parent.targetDelta)&&this.parent.layout?this.parent:this.parent.getClosestProjectingParent()}calcProjection(){var i;const{isProjectionDirty:s,isTransformDirty:l}=this;this.isProjectionDirty=this.isTransformDirty=!1;const u=this.getLead(),c=Boolean(this.resumingFrom)||this!==u;let d=!0;if(s&&(d=!1),c&&l&&(d=!1),d)return;const{layout:f,layoutId:m}=this.options;if(this.isTreeAnimating=Boolean(((i=this.parent)===null||i===void 0?void 0:i.isTreeAnimating)||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(f||m))return;zt(this.layoutCorrected,this.layout.layoutBox),VT(this.layoutCorrected,this.treeScale,this.path,c);const{target:b}=u;if(!b)return;this.projectionDelta||(this.projectionDelta=Ca(),this.projectionDeltaWithTransform=Ca());const v=this.treeScale.x,C=this.treeScale.y,h=this.projectionTransform;Sa(this.projectionDelta,this.layoutCorrected,b,this.latestValues),this.projectionTransform=ug(this.projectionDelta,this.treeScale),(this.projectionTransform!==h||this.treeScale.x!==v||this.treeScale.y!==C)&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",b))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(i=!0){var s,l,u;(l=(s=this.options).scheduleRender)===null||l===void 0||l.call(s),i&&((u=this.getStack())===null||u===void 0||u.scheduleRender()),this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}setAnimationOrigin(i,s=!1){var l,u;const c=this.snapshot,d=(c==null?void 0:c.latestValues)||{},f={...this.latestValues},m=Ca();this.relativeTarget=this.relativeTargetOrigin=void 0,this.attemptToResolveRelativeTarget=!s;const b=Ae(),v=(c==null?void 0:c.source)!==((l=this.layout)===null||l===void 0?void 0:l.source),C=(((u=this.getStack())===null||u===void 0?void 0:u.members.length)||0)<=1,h=Boolean(v&&!C&&this.options.crossfade===!0&&!this.path.some(NF));this.animationProgress=0,this.mixTargetDelta=p=>{var g;const x=p/1e3;pg(m.x,i.x,x),pg(m.y,i.y,x),this.setTargetDelta(m),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&((g=this.relativeParent)===null||g===void 0?void 0:g.layout)&&(xa(b,this.layout.layoutBox,this.relativeParent.layout.layoutBox),jF(this.relativeTarget,this.relativeTargetOrigin,b,x)),v&&(this.animationValues=f,vF(f,d,this.latestValues,x,h,C)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=x},this.mixTargetDelta(0)}startAnimation(i){var s,l;this.notifyListeners("animationStart"),(s=this.currentAnimation)===null||s===void 0||s.stop(),this.resumingFrom&&((l=this.resumingFrom.currentAnimation)===null||l===void 0||l.stop()),this.pendingAnimation&&(Qn.update(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=Tt.update(()=>{ya.hasAnimatedSinceResize=!0,this.currentAnimation=yF(0,dg,{...i,onUpdate:u=>{var c;this.mixTargetDelta(u),(c=i.onUpdate)===null||c===void 0||c.call(i,u)},onComplete:()=>{var u;(u=i.onComplete)===null||u===void 0||u.call(i),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){var i;this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0),(i=this.getStack())===null||i===void 0||i.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){var i;this.currentAnimation&&((i=this.mixTargetDelta)===null||i===void 0||i.call(this,dg),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const i=this.getLead();let{targetWithTransforms:s,target:l,layout:u,latestValues:c}=i;if(!(!s||!l||!u)){if(this!==i&&this.layout&&u&&ob(this.options.animationType,this.layout.layoutBox,u.layoutBox)){l=this.target||Ae();const d=gt(this.layout.layoutBox.x);l.x.min=i.target.x.min,l.x.max=l.x.min+d;const f=gt(this.layout.layoutBox.y);l.y.min=i.target.y.min,l.y.max=l.y.min+f}zt(s,l),Gr(s,c),Sa(this.projectionDeltaWithTransform,this.layoutCorrected,s,c)}}registerSharedNode(i,s){var l,u,c;this.sharedNodes.has(i)||this.sharedNodes.set(i,new _F),this.sharedNodes.get(i).add(s),s.promote({transition:(l=s.options.initialPromotionConfig)===null||l===void 0?void 0:l.transition,preserveFollowOpacity:(c=(u=s.options.initialPromotionConfig)===null||u===void 0?void 0:u.shouldPreserveFollowOpacity)===null||c===void 0?void 0:c.call(u,s)})}isLead(){const i=this.getStack();return i?i.lead===this:!0}getLead(){var i;const{layoutId:s}=this.options;return s?((i=this.getStack())===null||i===void 0?void 0:i.lead)||this:this}getPrevLead(){var i;const{layoutId:s}=this.options;return s?(i=this.getStack())===null||i===void 0?void 0:i.prevLead:void 0}getStack(){const{layoutId:i}=this.options;if(i)return this.root.sharedNodes.get(i)}promote({needsReset:i,transition:s,preserveFollowOpacity:l}={}){const u=this.getStack();u&&u.promote(this,l),i&&(this.projectionDelta=void 0,this.needsReset=!0),s&&this.setOptions({transition:s})}relegate(){const i=this.getStack();return i?i.relegate(this):!1}resetRotation(){const{visualElement:i}=this.options;if(!i)return;let s=!1;const{latestValues:l}=i;if((l.rotate||l.rotateX||l.rotateY||l.rotateZ)&&(s=!0),!s)return;const u={};for(let c=0;c<cg.length;c++){const d="rotate"+cg[c];l[d]&&(u[d]=l[d],i.setStaticValue(d,0))}i==null||i.render();for(const c in u)i.setStaticValue(c,u[c]);i.scheduleRender()}getProjectionStyles(i={}){var s,l,u;const c={};if(!this.instance||this.isSVG)return c;if(this.isVisible)c.visibility="";else return{visibility:"hidden"};const d=(s=this.options.visualElement)===null||s===void 0?void 0:s.getProps().transformTemplate;if(this.needsReset)return this.needsReset=!1,c.opacity="",c.pointerEvents=vs(i.pointerEvents)||"",c.transform=d?d(this.latestValues,""):"none",c;const f=this.getLead();if(!this.projectionDelta||!this.layout||!f.target){const C={};return this.options.layoutId&&(C.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,C.pointerEvents=vs(i.pointerEvents)||""),this.hasProjected&&!fr(this.latestValues)&&(C.transform=d?d({},""):"none",this.hasProjected=!1),C}const m=f.animationValues||f.latestValues;this.applyTransformsToTarget(),c.transform=ug(this.projectionDeltaWithTransform,this.treeScale,m),d&&(c.transform=d(m,c.transform));const{x:b,y:v}=this.projectionDelta;c.transformOrigin=`${b.origin*100}% ${v.origin*100}% 0`,f.animationValues?c.opacity=f===this?(u=(l=m.opacity)!==null&&l!==void 0?l:this.latestValues.opacity)!==null&&u!==void 0?u:1:this.preserveOpacity?this.latestValues.opacity:m.opacityExit:c.opacity=f===this?m.opacity!==void 0?m.opacity:"":m.opacityExit!==void 0?m.opacityExit:0;for(const C in Ls){if(m[C]===void 0)continue;const{correct:h,applyTo:p}=Ls[C],g=h(m[C],f);if(p){const x=p.length;for(let T=0;T<x;T++)c[p[T]]=g}else c[C]=g}return this.options.layoutId&&(c.pointerEvents=f===this?vs(i.pointerEvents)||"":"none"),c}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(i=>{var s;return(s=i.currentAnimation)===null||s===void 0?void 0:s.stop()}),this.root.nodes.forEach(fg),this.root.sharedNodes.clear()}}}function AF(e){e.updateLayout()}function PF(e){var t,n,r;const o=((t=e.resumeFrom)===null||t===void 0?void 0:t.snapshot)||e.snapshot;if(e.isLead()&&e.layout&&o&&e.hasListeners("didUpdate")){const{layoutBox:a,measuredBox:i}=e.layout,{animationType:s}=e.options,l=o.source!==e.layout.source;s==="size"?Yt(m=>{const b=l?o.measuredBox[m]:o.layoutBox[m],v=gt(b);b.min=a[m].min,b.max=b.min+v}):ob(s,o.layoutBox,a)&&Yt(m=>{const b=l?o.measuredBox[m]:o.layoutBox[m],v=gt(a[m]);b.max=b.min+v});const u=Ca();Sa(u,a,o.layoutBox);const c=Ca();l?Sa(c,e.applyTransform(i,!0),o.measuredBox):Sa(c,a,o.layoutBox);const d=!tb(u);let f=!1;if(!e.resumeFrom){const m=e.getClosestProjectingParent();if(m&&!m.resumeFrom){const{snapshot:b,layout:v}=m;if(b&&v){const C=Ae();xa(C,o.layoutBox,b.layoutBox);const h=Ae();xa(h,a,v.layoutBox),nb(C,h)||(f=!0)}}}e.notifyListeners("didUpdate",{layout:a,snapshot:o,delta:c,layoutDelta:u,hasLayoutChanged:d,hasRelativeTargetChanged:f})}else e.isLead()&&((r=(n=e.options).onExitComplete)===null||r===void 0||r.call(n));e.options.transition=void 0}function qF(e){e.isProjectionDirty||(e.isProjectionDirty=Boolean(e.parent&&e.parent.isProjectionDirty)),e.isTransformDirty||(e.isTransformDirty=Boolean(e.parent&&e.parent.isTransformDirty))}function IF(e){e.clearSnapshot()}function fg(e){e.clearMeasurements()}function RF(e){const{visualElement:t}=e.options;t!=null&&t.getProps().onBeforeLayoutMeasure&&t.notify("BeforeLayoutMeasure"),e.resetTransform()}function mg(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0}function zF(e){e.resolveTargetDelta()}function MF(e){e.calcProjection()}function VF(e){e.resetRotation()}function LF(e){e.removeLeadSnapshot()}function pg(e,t,n){e.translate=we(t.translate,0,n),e.scale=we(t.scale,1,n),e.origin=t.origin,e.originPoint=t.originPoint}function gg(e,t,n,r){e.min=we(t.min,n.min,r),e.max=we(t.max,n.max,r)}function jF(e,t,n,r){gg(e.x,t.x,n.x,r),gg(e.y,t.y,n.y,r)}function NF(e){return e.animationValues&&e.animationValues.opacityExit!==void 0}const BF={duration:.45,ease:[.4,0,.1,1]};function OF(e,t){let n=e.root;for(let a=e.path.length-1;a>=0;a--)if(Boolean(e.path[a].instance)){n=e.path[a];break}const o=(n&&n!==e.root?n.instance:document).querySelector(`[data-projection-id="${t}"]`);o&&e.mount(o,!0)}function hg(e){e.min=Math.round(e.min),e.max=Math.round(e.max)}function DF(e){hg(e.x),hg(e.y)}function ob(e,t,n){return e==="position"||e==="preserve-aspect"&&!Zc(lg(t),lg(n),.2)}const $F=rb({attachResizeListener:(e,t)=>$l(e,"resize",t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),Qu={current:void 0},WF=rb({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!Qu.current){const e=new $F(0,{});e.mount(window),e.setOptions({layoutScroll:!0}),Qu.current=e}return Qu.current},resetTransform:(e,t)=>{e.style.transform=t!==void 0?t:"none"},checkIsScrollRoot:e=>Boolean(window.getComputedStyle(e).position==="fixed")}),HF={...CT,...Xk,...HT,...hF},UF=$7((e,t)=>Ek(e,t,HF,dF,WF));function ab(){const e=k.exports.useRef(!1);return Vs(()=>(e.current=!0,()=>{e.current=!1}),[]),e}function GF(){const e=ab(),[t,n]=k.exports.useState(0),r=k.exports.useCallback(()=>{e.current&&n(t+1)},[t]);return[k.exports.useCallback(()=>Tt.postRender(r),[r]),t]}class KF extends k.exports.Component{getSnapshotBeforeUpdate(t){const n=this.props.childRef.current;if(n&&t.isPresent&&!this.props.isPresent){const r=this.props.sizeRef.current;r.height=n.offsetHeight||0,r.width=n.offsetWidth||0,r.top=n.offsetTop,r.left=n.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function YF({children:e,isPresent:t}){const n=k.exports.useId(),r=k.exports.useRef(null),o=k.exports.useRef({width:0,height:0,top:0,left:0});return k.exports.useInsertionEffect(()=>{const{width:a,height:i,top:s,left:l}=o.current;if(t||!r.current||!a||!i)return;r.current.dataset.motionPopId=n;const u=document.createElement("style");return document.head.appendChild(u),u.sheet&&u.sheet.insertRule(`
          [data-motion-pop-id="${n}"] {
            position: absolute !important;
            width: ${a}px !important;
            height: ${i}px !important;
            top: ${s}px !important;
            left: ${l}px !important;
          }
        `),()=>{document.head.removeChild(u)}},[t]),F(KF,{isPresent:t,childRef:r,sizeRef:o,children:k.exports.cloneElement(e,{ref:r})})}const Ju=({children:e,initial:t,isPresent:n,onExitComplete:r,custom:o,presenceAffectsLayout:a,mode:i})=>{const s=Dl(ZF),l=k.exports.useId(),u=k.exports.useMemo(()=>({id:l,initial:t,isPresent:n,custom:o,onExitComplete:c=>{s.set(c,!0);for(const d of s.values())if(!d)return;r&&r()},register:c=>(s.set(c,!1),()=>s.delete(c))}),a?void 0:[n]);return k.exports.useMemo(()=>{s.forEach((c,d)=>s.set(d,!1))},[n]),k.exports.useEffect(()=>{!n&&!s.size&&r&&r()},[n]),i==="popLayout"&&(e=F(YF,{isPresent:n,children:e})),F(Mo.Provider,{value:u,children:e})};function ZF(){return new Map}const Wr=e=>e.key||"";function XF(e,t){e.forEach(n=>{const r=Wr(n);t.set(r,n)})}function QF(e){const t=[];return k.exports.Children.forEach(e,n=>{k.exports.isValidElement(n)&&t.push(n)}),t}const JF=({children:e,custom:t,initial:n=!0,onExitComplete:r,exitBeforeEnter:o,presenceAffectsLayout:a=!0,mode:i="sync"})=>{o&&(i="wait",y1(!1,"Replace exitBeforeEnter with mode='wait'"));let[s]=GF();const l=k.exports.useContext(Sf).forceRender;l&&(s=l);const u=ab(),c=QF(e);let d=c;const f=new Set,m=k.exports.useRef(d),b=k.exports.useRef(new Map).current,v=k.exports.useRef(!0);if(Vs(()=>{v.current=!1,XF(c,b),m.current=d}),Pf(()=>{v.current=!0,b.clear(),f.clear()}),v.current)return F(Ma,{children:d.map(g=>F(Ju,{isPresent:!0,initial:n?void 0:!1,presenceAffectsLayout:a,mode:i,children:g},Wr(g)))});d=[...d];const C=m.current.map(Wr),h=c.map(Wr),p=C.length;for(let g=0;g<p;g++){const x=C[g];h.indexOf(x)===-1&&f.add(x)}return i==="wait"&&f.size&&(d=[]),f.forEach(g=>{if(h.indexOf(g)!==-1)return;const x=b.get(g);if(!x)return;const T=C.indexOf(g),A=()=>{b.delete(g),f.delete(g);const E=m.current.findIndex(q=>q.key===g);if(m.current.splice(E,1),!f.size){if(m.current=c,u.current===!1)return;s(),r&&r()}};d.splice(T,0,F(Ju,{isPresent:!1,onExitComplete:A,custom:t,presenceAffectsLayout:a,mode:i,children:x},Wr(x)))}),d=d.map(g=>{const x=g.key;return f.has(x)?g:F(Ju,{isPresent:!0,presenceAffectsLayout:a,mode:i,children:g},Wr(g))}),h1!=="production"&&i==="wait"&&d.length>1&&console.warn(`You're attempting to animate multiple children within AnimatePresence, but its mode is set to "wait". This will lead to odd visual behaviour.`),F(Ma,{children:f.size?d:d.map(g=>k.exports.cloneElement(g))})};var eE=(...e)=>e.filter(Boolean).join(" "),tE=R9({"0%":{transform:"rotate(0deg)"},"100%":{transform:"rotate(360deg)"}}),Wf=z((e,t)=>{const n=st("Spinner",e),{label:r="Loading...",thickness:o="2px",speed:a="0.45s",emptyColor:i="transparent",className:s,...l}=Ce(e),u=eE("chakra-spinner",s),c={display:"inline-block",borderColor:"currentColor",borderStyle:"solid",borderRadius:"99999px",borderWidth:o,borderBottomColor:i,borderLeftColor:i,animation:`${tE} ${a} linear infinite`,...n};return I.createElement(L.div,{ref:t,__css:c,className:u,...l},r&&I.createElement(L.span,{srOnly:!0},r))});Wf.displayName="Spinner";var Gl=(...e)=>e.filter(Boolean).join(" ");function nE(e){return F(cn,{viewBox:"0 0 24 24",...e,children:F("path",{fill:"currentColor",d:"M12,0A12,12,0,1,0,24,12,12.014,12.014,0,0,0,12,0Zm6.927,8.2-6.845,9.289a1.011,1.011,0,0,1-1.43.188L5.764,13.769a1,1,0,1,1,1.25-1.562l4.076,3.261,6.227-8.451A1,1,0,1,1,18.927,8.2Z"})})}function rE(e){return F(cn,{viewBox:"0 0 24 24",...e,children:F("path",{fill:"currentColor",d:"M12,0A12,12,0,1,0,24,12,12.013,12.013,0,0,0,12,0Zm.25,5a1.5,1.5,0,1,1-1.5,1.5A1.5,1.5,0,0,1,12.25,5ZM14.5,18.5h-4a1,1,0,0,1,0-2h.75a.25.25,0,0,0,.25-.25v-4.5a.25.25,0,0,0-.25-.25H10.5a1,1,0,0,1,0-2h1a2,2,0,0,1,2,2v4.75a.25.25,0,0,0,.25.25h.75a1,1,0,1,1,0,2Z"})})}function yg(e){return F(cn,{viewBox:"0 0 24 24",...e,children:F("path",{fill:"currentColor",d:"M11.983,0a12.206,12.206,0,0,0-8.51,3.653A11.8,11.8,0,0,0,0,12.207,11.779,11.779,0,0,0,11.8,24h.214A12.111,12.111,0,0,0,24,11.791h0A11.766,11.766,0,0,0,11.983,0ZM10.5,16.542a1.476,1.476,0,0,1,1.449-1.53h.027a1.527,1.527,0,0,1,1.523,1.47,1.475,1.475,0,0,1-1.449,1.53h-.027A1.529,1.529,0,0,1,10.5,16.542ZM11,12.5v-6a1,1,0,0,1,2,0v6a1,1,0,1,1-2,0Z"})})}var[oE,aE]=Pt({name:"AlertContext",hookName:"useAlertContext",providerName:"<Alert />"}),[iE,Hf]=Pt({name:"AlertStylesContext",hookName:"useAlertStyles",providerName:"<Alert />"}),ib={info:{icon:rE,colorScheme:"blue"},warning:{icon:yg,colorScheme:"orange"},success:{icon:nE,colorScheme:"green"},error:{icon:yg,colorScheme:"red"},loading:{icon:Wf,colorScheme:"blue"}};function sE(e){return ib[e].colorScheme}function lE(e){return ib[e].icon}var sb=z(function(t,n){var u;const{status:r="info",addRole:o=!0,...a}=Ce(t),i=(u=t.colorScheme)!=null?u:sE(r),s=nr("Alert",{...t,colorScheme:i}),l={width:"100%",display:"flex",alignItems:"center",position:"relative",overflow:"hidden",...s.container};return I.createElement(oE,{value:{status:r}},I.createElement(iE,{value:s},I.createElement(L.div,{role:o?"alert":void 0,ref:n,...a,className:Gl("chakra-alert",t.className),__css:l})))});sb.displayName="Alert";var lb=z(function(t,n){const r=Hf(),o={display:"inline",...r.description};return I.createElement(L.div,{ref:n,...t,className:Gl("chakra-alert__desc",t.className),__css:o})});lb.displayName="AlertDescription";function ub(e){const{status:t}=aE(),n=lE(t),r=Hf(),o=t==="loading"?r.spinner:r.icon;return I.createElement(L.span,{display:"inherit",...e,className:Gl("chakra-alert__icon",e.className),__css:o},e.children||F(n,{h:"100%",w:"100%"}))}ub.displayName="AlertIcon";var cb=z(function(t,n){const r=Hf();return I.createElement(L.div,{ref:n,...t,className:Gl("chakra-alert__title",t.className),__css:r.title})});cb.displayName="AlertTitle";function uE(e,t=[]){const n=Object.assign({},e);for(const r of t)r in n&&delete n[r];return n}function cE(e){const{loading:t,src:n,srcSet:r,onLoad:o,onError:a,crossOrigin:i,sizes:s,ignoreFallback:l}=e,[u,c]=k.exports.useState("pending");k.exports.useEffect(()=>{c(n?"loading":"pending")},[n]);const d=k.exports.useRef(),f=k.exports.useCallback(()=>{if(!n)return;m();const b=new Image;b.src=n,i&&(b.crossOrigin=i),r&&(b.srcset=r),s&&(b.sizes=s),t&&(b.loading=t),b.onload=v=>{m(),c("loaded"),o==null||o(v)},b.onerror=v=>{m(),c("failed"),a==null||a(v)},d.current=b},[n,i,r,s,o,a,t]),m=()=>{d.current&&(d.current.onload=null,d.current.onerror=null,d.current=null)};return za(()=>{if(!l)return u==="loading"&&f(),()=>{m()}},[u,f,l]),l?"loaded":u}var dE=(e,t)=>e!=="loaded"&&t==="beforeLoadOrError"||e==="failed"&&t==="onError",Ks=z(function(t,n){const{htmlWidth:r,htmlHeight:o,alt:a,...i}=t;return F("img",{width:r,height:o,ref:n,alt:a,...i})});Ks.displayName="NativeImage";var Uf=z(function(t,n){const{fallbackSrc:r,fallback:o,src:a,srcSet:i,align:s,fit:l,loading:u,ignoreFallback:c,crossOrigin:d,fallbackStrategy:f="beforeLoadOrError",referrerPolicy:m,...b}=t,v=r!==void 0||o!==void 0,C=u!=null||c||!v,h=cE({...t,ignoreFallback:C}),p=dE(h,f),g={ref:n,objectFit:l,objectPosition:s,...C?b:uE(b,["onError","onLoad"])};return p?o||I.createElement(L.img,{as:Ks,className:"chakra-image__placeholder",src:r,...g}):I.createElement(L.img,{as:Ks,src:a,srcSet:i,crossOrigin:d,loading:u,referrerPolicy:m,className:"chakra-image",...g})});Uf.displayName="Image";z((e,t)=>I.createElement(L.img,{ref:t,as:Ks,className:"chakra-image",...e}));function Gf(e){return k.exports.Children.toArray(e).filter(t=>k.exports.isValidElement(t))}var Kl=(...e)=>e.filter(Boolean).join(" "),bg=e=>e?"":void 0,[fE,mE]=Pt({strict:!1,name:"ButtonGroupContext"});function rd(e){const{children:t,className:n,...r}=e,o=k.exports.isValidElement(t)?k.exports.cloneElement(t,{"aria-hidden":!0,focusable:!1}):t,a=Kl("chakra-button__icon",n);return I.createElement(L.span,{display:"inline-flex",alignSelf:"center",flexShrink:0,...r,className:a},o)}rd.displayName="ButtonIcon";function od(e){const{label:t,placement:n,spacing:r="0.5rem",children:o=F(Wf,{color:"currentColor",width:"1em",height:"1em"}),className:a,__css:i,...s}=e,l=Kl("chakra-button__spinner",a),u=n==="start"?"marginEnd":"marginStart",c=k.exports.useMemo(()=>({display:"flex",alignItems:"center",position:t?"relative":"absolute",[u]:t?r:0,fontSize:"1em",lineHeight:"normal",...i}),[i,t,u,r]);return I.createElement(L.div,{className:l,...s,__css:c},o)}od.displayName="ButtonSpinner";function pE(e){const[t,n]=k.exports.useState(!e);return{ref:k.exports.useCallback(a=>{!a||n(a.tagName==="BUTTON")},[]),type:t?"button":void 0}}var Kf=z((e,t)=>{const n=mE(),r=st("Button",{...n,...e}),{isDisabled:o=n==null?void 0:n.isDisabled,isLoading:a,isActive:i,children:s,leftIcon:l,rightIcon:u,loadingText:c,iconSpacing:d="0.5rem",type:f,spinner:m,spinnerPlacement:b="start",className:v,as:C,...h}=Ce(e),p=k.exports.useMemo(()=>{const A={...r==null?void 0:r._focus,zIndex:1};return{display:"inline-flex",appearance:"none",alignItems:"center",justifyContent:"center",userSelect:"none",position:"relative",whiteSpace:"nowrap",verticalAlign:"middle",outline:"none",...r,...!!n&&{_focus:A}}},[r,n]),{ref:g,type:x}=pE(C),T={rightIcon:u,leftIcon:l,iconSpacing:d,children:s};return I.createElement(L.button,{disabled:o||a,ref:E7(t,g),as:C,type:f!=null?f:x,"data-active":bg(i),"data-loading":bg(a),__css:p,className:Kl("chakra-button",v),...h},a&&b==="start"&&F(od,{className:"chakra-button__spinner--start",label:c,placement:"start",spacing:d,children:m}),a?c||I.createElement(L.span,{opacity:0},F(vg,{...T})):F(vg,{...T}),a&&b==="end"&&F(od,{className:"chakra-button__spinner--end",label:c,placement:"end",spacing:d,children:m}))});Kf.displayName="Button";function vg(e){const{leftIcon:t,rightIcon:n,children:r,iconSpacing:o}=e;return ve(Ma,{children:[t&&F(rd,{marginEnd:o,children:t}),r,n&&F(rd,{marginStart:o,children:n})]})}var gE={horizontal:{"> *:first-of-type:not(:last-of-type)":{borderEndRadius:0},"> *:not(:first-of-type):not(:last-of-type)":{borderRadius:0},"> *:not(:first-of-type):last-of-type":{borderStartRadius:0}},vertical:{"> *:first-of-type:not(:last-of-type)":{borderBottomRadius:0},"> *:not(:first-of-type):not(:last-of-type)":{borderRadius:0},"> *:not(:first-of-type):last-of-type":{borderTopRadius:0}}},hE={horizontal:e=>({"& > *:not(style) ~ *:not(style)":{marginStart:e}}),vertical:e=>({"& > *:not(style) ~ *:not(style)":{marginTop:e}})},yE=z(function(t,n){const{size:r,colorScheme:o,variant:a,className:i,spacing:s="0.5rem",isAttached:l,isDisabled:u,orientation:c="horizontal",...d}=t,f=Kl("chakra-button__group",i),m=k.exports.useMemo(()=>({size:r,colorScheme:o,variant:a,isDisabled:u}),[r,o,a,u]);let b={display:"inline-flex",...l?gE[c]:hE[c](s)};const v=c==="vertical";return I.createElement(fE,{value:m},I.createElement(L.div,{ref:n,role:"group",__css:b,className:f,"data-attached":l?"":void 0,"data-orientation":c,flexDir:v?"column":void 0,...d}))});yE.displayName="ButtonGroup";var bE=z((e,t)=>{const{icon:n,children:r,isRound:o,"aria-label":a,...i}=e,s=n||r,l=k.exports.isValidElement(s)?k.exports.cloneElement(s,{"aria-hidden":!0,focusable:!1}):null;return F(Kf,{padding:"0",borderRadius:o?"full":void 0,ref:t,"aria-label":a,...i,children:l})});bE.displayName="IconButton";var Lo=(...e)=>e.filter(Boolean).join(" "),Hi=e=>e?"":void 0,ec=e=>e?!0:void 0;function wg(...e){return function(n){e.some(r=>(r==null||r(n),n==null?void 0:n.defaultPrevented))}}var[vE,db]=Pt({name:"FormControlStylesContext",errorMessage:`useFormControlStyles returned is 'undefined'. Seems you forgot to wrap the components in "<FormControl />" `}),[wE,jo]=Pt({strict:!1,name:"FormControlContext"});function SE(e){const{id:t,isRequired:n,isInvalid:r,isDisabled:o,isReadOnly:a,...i}=e,s=k.exports.useId(),l=t||`field-${s}`,u=`${l}-label`,c=`${l}-feedback`,d=`${l}-helptext`,[f,m]=k.exports.useState(!1),[b,v]=k.exports.useState(!1),[C,h]=k.exports.useState(!1),p=k.exports.useCallback((E={},q=null)=>({id:d,...E,ref:Bc(q,B=>{!B||v(!0)})}),[d]),g=k.exports.useCallback((E={},q=null)=>{var B,j;return{...E,ref:q,"data-focus":Hi(C),"data-disabled":Hi(o),"data-invalid":Hi(r),"data-readonly":Hi(a),id:(B=E.id)!=null?B:u,htmlFor:(j=E.htmlFor)!=null?j:l}},[l,o,C,r,a,u]),x=k.exports.useCallback((E={},q=null)=>({id:c,...E,ref:Bc(q,B=>{!B||m(!0)}),"aria-live":"polite"}),[c]),T=k.exports.useCallback((E={},q=null)=>({...E,...i,ref:q,role:"group"}),[i]),A=k.exports.useCallback((E={},q=null)=>({...E,ref:q,role:"presentation","aria-hidden":!0,children:E.children||"*"}),[]);return{isRequired:!!n,isInvalid:!!r,isReadOnly:!!a,isDisabled:!!o,isFocused:!!C,onFocus:()=>h(!0),onBlur:()=>h(!1),hasFeedbackText:f,setHasFeedbackText:m,hasHelpText:b,setHasHelpText:v,id:l,labelId:u,feedbackId:c,helpTextId:d,htmlProps:i,getHelpTextProps:p,getErrorMessageProps:x,getRootProps:T,getLabelProps:g,getRequiredIndicatorProps:A}}var xE=z(function(t,n){const r=nr("Form",t),o=Ce(t),{getRootProps:a,htmlProps:i,...s}=SE(o),l=Lo("chakra-form-control",t.className);return I.createElement(wE,{value:s},I.createElement(vE,{value:r},I.createElement(L.div,{...a({},n),className:l,__css:r.container})))});xE.displayName="FormControl";var CE=z(function(t,n){const r=jo(),o=db(),a=Lo("chakra-form__helper-text",t.className);return I.createElement(L.div,{...r==null?void 0:r.getHelpTextProps(t,n),__css:o.helperText,className:a})});CE.displayName="FormHelperText";function kE(e){const{isDisabled:t,isInvalid:n,isReadOnly:r,isRequired:o,...a}=_E(e);return{...a,disabled:t,readOnly:r,required:o,"aria-invalid":ec(n),"aria-required":ec(o),"aria-readonly":ec(r)}}function _E(e){var b,v,C;const t=jo(),{id:n,disabled:r,readOnly:o,required:a,isRequired:i,isInvalid:s,isReadOnly:l,isDisabled:u,onFocus:c,onBlur:d,...f}=e,m=e["aria-describedby"]?[e["aria-describedby"]]:[];return(t==null?void 0:t.hasFeedbackText)&&(t==null?void 0:t.isInvalid)&&m.push(t.feedbackId),t!=null&&t.hasHelpText&&m.push(t.helpTextId),{...f,"aria-describedby":m.join(" ")||void 0,id:n!=null?n:t==null?void 0:t.id,isDisabled:(b=r!=null?r:u)!=null?b:t==null?void 0:t.isDisabled,isReadOnly:(v=o!=null?o:l)!=null?v:t==null?void 0:t.isReadOnly,isRequired:(C=a!=null?a:i)!=null?C:t==null?void 0:t.isRequired,isInvalid:s!=null?s:t==null?void 0:t.isInvalid,onFocus:wg(t==null?void 0:t.onFocus,c),onBlur:wg(t==null?void 0:t.onBlur,d)}}var[TE,FE]=Pt({name:"FormErrorStylesContext",errorMessage:`useFormErrorStyles returned is 'undefined'. Seems you forgot to wrap the components in "<FormError />" `}),EE=z((e,t)=>{const n=nr("FormError",e),r=Ce(e),o=jo();return o!=null&&o.isInvalid?I.createElement(TE,{value:n},I.createElement(L.div,{...o==null?void 0:o.getErrorMessageProps(r,t),className:Lo("chakra-form__error-message",e.className),__css:{display:"flex",alignItems:"center",...n.text}})):null});EE.displayName="FormErrorMessage";var AE=z((e,t)=>{const n=FE(),r=jo();if(!(r!=null&&r.isInvalid))return null;const o=Lo("chakra-form__error-icon",e.className);return F(cn,{ref:t,"aria-hidden":!0,...e,__css:n.icon,className:o,children:F("path",{fill:"currentColor",d:"M11.983,0a12.206,12.206,0,0,0-8.51,3.653A11.8,11.8,0,0,0,0,12.207,11.779,11.779,0,0,0,11.8,24h.214A12.111,12.111,0,0,0,24,11.791h0A11.766,11.766,0,0,0,11.983,0ZM10.5,16.542a1.476,1.476,0,0,1,1.449-1.53h.027a1.527,1.527,0,0,1,1.523,1.47,1.475,1.475,0,0,1-1.449,1.53h-.027A1.529,1.529,0,0,1,10.5,16.542ZM11,12.5v-6a1,1,0,0,1,2,0v6a1,1,0,1,1-2,0Z"})})});AE.displayName="FormErrorIcon";var PE=z(function(t,n){var f;const r=st("FormLabel",t),o=Ce(t),{className:a,children:i,requiredIndicator:s=F(fb,{}),optionalIndicator:l=null,...u}=o,c=jo(),d=(f=c==null?void 0:c.getLabelProps(u,n))!=null?f:{ref:n,...u};return I.createElement(L.label,{...d,className:Lo("chakra-form__label",o.className),__css:{display:"block",textAlign:"start",...r}},i,c!=null&&c.isRequired?s:l)});PE.displayName="FormLabel";var fb=z(function(t,n){const r=jo(),o=db();if(!(r!=null&&r.isRequired))return null;const a=Lo("chakra-form__required-indicator",t.className);return I.createElement(L.span,{...r==null?void 0:r.getRequiredIndicatorProps(t,n),__css:o.requiredIndicator,className:a})});fb.displayName="RequiredIndicator";function Sg(e,t){const n=k.exports.useRef(!1),r=k.exports.useRef(!1);k.exports.useEffect(()=>{if(n.current&&r.current)return e();r.current=!0},t),k.exports.useEffect(()=>(n.current=!0,()=>{n.current=!1}),[])}function qE(e){return F(cn,{focusable:"false","aria-hidden":!0,...e,children:F("path",{fill:"currentColor",d:"M.439,21.44a1.5,1.5,0,0,0,2.122,2.121L11.823,14.3a.25.25,0,0,1,.354,0l9.262,9.263a1.5,1.5,0,1,0,2.122-2.121L14.3,12.177a.25.25,0,0,1,0-.354l9.263-9.262A1.5,1.5,0,0,0,21.439.44L12.177,9.7a.25.25,0,0,1-.354,0L2.561.44A1.5,1.5,0,0,0,.439,2.561L9.7,11.823a.25.25,0,0,1,0,.354Z"})})}var mb=z(function(t,n){const r=st("CloseButton",t),{children:o,isDisabled:a,__css:i,...s}=Ce(t),l={outline:0,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0};return I.createElement(L.button,{type:"button","aria-label":"Close",ref:n,disabled:a,__css:{...l,...r,...i},...s},o||F(qE,{width:"1em",height:"1em"}))});mb.displayName="CloseButton";var pb=`
  :root {
    --chakra-vh: 100vh;
  }

  @supports (height: -webkit-fill-available) {
    :root {
      --chakra-vh: -webkit-fill-available;
    }
  }

  @supports (height: -moz-fill-available) {
    :root {
      --chakra-vh: -moz-fill-available;
    }
  }

  @supports (height: 100dvh) {
    :root {
      --chakra-vh: 100dvh;
    }
  }
`,IE=()=>F(Vl,{styles:pb}),RE=()=>F(Vl,{styles:`
      html {
        line-height: 1.5;
        -webkit-text-size-adjust: 100%;
        font-family: system-ui, sans-serif;
        -webkit-font-smoothing: antialiased;
        text-rendering: optimizeLegibility;
        -moz-osx-font-smoothing: grayscale;
        touch-action: manipulation;
      }

      body {
        position: relative;
        min-height: 100%;
        font-feature-settings: 'kern';
      }

      *,
      *::before,
      *::after {
        border-width: 0;
        border-style: solid;
        box-sizing: border-box;
      }

      main {
        display: block;
      }

      hr {
        border-top-width: 1px;
        box-sizing: content-box;
        height: 0;
        overflow: visible;
      }

      pre,
      code,
      kbd,
      samp {
        font-family: SFMono-Regular,  Menlo, Monaco, Consolas, monospace;
        font-size: 1em;
      }

      a {
        background-color: transparent;
        color: inherit;
        text-decoration: inherit;
      }

      abbr[title] {
        border-bottom: none;
        text-decoration: underline;
        -webkit-text-decoration: underline dotted;
        text-decoration: underline dotted;
      }

      b,
      strong {
        font-weight: bold;
      }

      small {
        font-size: 80%;
      }

      sub,
      sup {
        font-size: 75%;
        line-height: 0;
        position: relative;
        vertical-align: baseline;
      }

      sub {
        bottom: -0.25em;
      }

      sup {
        top: -0.5em;
      }

      img {
        border-style: none;
      }

      button,
      input,
      optgroup,
      select,
      textarea {
        font-family: inherit;
        font-size: 100%;
        line-height: 1.15;
        margin: 0;
      }

      button,
      input {
        overflow: visible;
      }

      button,
      select {
        text-transform: none;
      }

      button::-moz-focus-inner,
      [type="button"]::-moz-focus-inner,
      [type="reset"]::-moz-focus-inner,
      [type="submit"]::-moz-focus-inner {
        border-style: none;
        padding: 0;
      }

      fieldset {
        padding: 0.35em 0.75em 0.625em;
      }

      legend {
        box-sizing: border-box;
        color: inherit;
        display: table;
        max-width: 100%;
        padding: 0;
        white-space: normal;
      }

      progress {
        vertical-align: baseline;
      }

      textarea {
        overflow: auto;
      }

      [type="checkbox"],
      [type="radio"] {
        box-sizing: border-box;
        padding: 0;
      }

      [type="number"]::-webkit-inner-spin-button,
      [type="number"]::-webkit-outer-spin-button {
        -webkit-appearance: none !important;
      }

      input[type="number"] {
        -moz-appearance: textfield;
      }

      [type="search"] {
        -webkit-appearance: textfield;
        outline-offset: -2px;
      }

      [type="search"]::-webkit-search-decoration {
        -webkit-appearance: none !important;
      }

      ::-webkit-file-upload-button {
        -webkit-appearance: button;
        font: inherit;
      }

      details {
        display: block;
      }

      summary {
        display: list-item;
      }

      template {
        display: none;
      }

      [hidden] {
        display: none !important;
      }

      body,
      blockquote,
      dl,
      dd,
      h1,
      h2,
      h3,
      h4,
      h5,
      h6,
      hr,
      figure,
      p,
      pre {
        margin: 0;
      }

      button {
        background: transparent;
        padding: 0;
      }

      fieldset {
        margin: 0;
        padding: 0;
      }

      ol,
      ul {
        margin: 0;
        padding: 0;
      }

      textarea {
        resize: vertical;
      }

      button,
      [role="button"] {
        cursor: pointer;
      }

      button::-moz-focus-inner {
        border: 0 !important;
      }

      table {
        border-collapse: collapse;
      }

      h1,
      h2,
      h3,
      h4,
      h5,
      h6 {
        font-size: inherit;
        font-weight: inherit;
      }

      button,
      input,
      optgroup,
      select,
      textarea {
        padding: 0;
        line-height: inherit;
        color: inherit;
      }

      img,
      svg,
      video,
      canvas,
      audio,
      iframe,
      embed,
      object {
        display: block;
      }

      img,
      video {
        max-width: 100%;
        height: auto;
      }

      [data-js-focus-visible] :focus:not([data-focus-visible-added]):not([data-focus-visible-disabled]) {
        outline: none;
        box-shadow: none;
      }

      select::-ms-expand {
        display: none;
      }

      ${pb}
    `});function Yf(e){const t=Object.assign({},e);for(let n in t)t[n]===void 0&&delete t[n];return t}var Zf=z(function(t,n){const{htmlSize:r,...o}=t,a=nr("Input",o),i=Ce(o),s=kE(i),l=ke("chakra-input",t.className);return I.createElement(L.input,{size:r,...s,__css:a.field,ref:n,className:l})});Zf.displayName="Input";Zf.id="Input";var[zE,gb]=Pt({name:"InputGroupStylesContext",errorMessage:`useInputGroupStyles returned is 'undefined'. Seems you forgot to wrap the components in "<InputGroup />" `}),ME=z(function(t,n){const r=nr("Input",t),{children:o,className:a,...i}=Ce(t),s=ke("chakra-input__group",a),l={},u=Gf(o),c=r.field;u.forEach(f=>{var m,b;!r||(c&&f.type.id==="InputLeftElement"&&(l.paddingStart=(m=c.height)!=null?m:c.h),c&&f.type.id==="InputRightElement"&&(l.paddingEnd=(b=c.height)!=null?b:c.h),f.type.id==="InputRightAddon"&&(l.borderEndRadius=0),f.type.id==="InputLeftAddon"&&(l.borderStartRadius=0))});const d=u.map(f=>{var m,b;const v=Yf({size:((m=f.props)==null?void 0:m.size)||t.size,variant:((b=f.props)==null?void 0:b.variant)||t.variant});return f.type.id!=="Input"?k.exports.cloneElement(f,v):k.exports.cloneElement(f,Object.assign(v,l,f.props))});return I.createElement(L.div,{className:s,ref:n,__css:{width:"100%",display:"flex",position:"relative"},...i},F(zE,{value:r,children:d}))});ME.displayName="InputGroup";var VE={left:{marginEnd:"-1px",borderEndRadius:0,borderEndColor:"transparent"},right:{marginStart:"-1px",borderStartRadius:0,borderStartColor:"transparent"}},LE=L("div",{baseStyle:{flex:"0 0 auto",width:"auto",display:"flex",alignItems:"center",whiteSpace:"nowrap"}}),Xf=z(function(t,n){var s;const{placement:r="left",...o}=t,a=(s=VE[r])!=null?s:{},i=gb();return F(LE,{ref:n,...o,__css:{...i.addon,...a}})});Xf.displayName="InputAddon";var hb=z(function(t,n){return F(Xf,{ref:n,placement:"left",...t,className:ke("chakra-input__left-addon",t.className)})});hb.displayName="InputLeftAddon";hb.id="InputLeftAddon";var yb=z(function(t,n){return F(Xf,{ref:n,placement:"right",...t,className:ke("chakra-input__right-addon",t.className)})});yb.displayName="InputRightAddon";yb.id="InputRightAddon";var jE=L("div",{baseStyle:{display:"flex",alignItems:"center",justifyContent:"center",position:"absolute",top:"0",zIndex:2}}),Yl=z(function(t,n){var u,c;const{placement:r="left",...o}=t,a=gb(),i=a.field,l={[r==="left"?"insetStart":"insetEnd"]:"0",width:(u=i==null?void 0:i.height)!=null?u:i==null?void 0:i.h,height:(c=i==null?void 0:i.height)!=null?c:i==null?void 0:i.h,fontSize:i==null?void 0:i.fontSize,...a.element};return F(jE,{ref:n,__css:l,...o})});Yl.id="InputElement";Yl.displayName="InputElement";var bb=z(function(t,n){const{className:r,...o}=t,a=ke("chakra-input__left-element",r);return F(Yl,{ref:n,placement:"left",className:a,...o})});bb.id="InputLeftElement";bb.displayName="InputLeftElement";var vb=z(function(t,n){const{className:r,...o}=t,a=ke("chakra-input__right-element",r);return F(Yl,{ref:n,placement:"right",className:a,...o})});vb.id="InputRightElement";vb.displayName="InputRightElement";function NE(e){const t=typeof e;return e!=null&&(t==="object"||t==="function")&&!Array.isArray(e)}Object.freeze(["base","sm","md","lg","xl","2xl"]);function Jn(e,t){return Array.isArray(e)?e.map(n=>n===null?null:t(n)):NE(e)?Object.keys(e).reduce((n,r)=>(n[r]=t(e[r]),n),{}):e!=null?t(e):null}var BE=z(function(e,t){const{ratio:n=4/3,children:r,className:o,...a}=e,i=k.exports.Children.only(r),s=ke("chakra-aspect-ratio",o);return I.createElement(L.div,{ref:t,position:"relative",className:s,_before:{height:0,content:'""',display:"block",paddingBottom:Jn(n,l=>`${1/l*100}%`)},__css:{"& > *:not(style)":{overflow:"hidden",position:"absolute",top:"0",right:"0",bottom:"0",left:"0",display:"flex",justifyContent:"center",alignItems:"center",width:"100%",height:"100%"},"& > img, & > video":{objectFit:"cover"}},...a},i)});BE.displayName="AspectRatio";var OE=z(function(t,n){const r=st("Badge",t),{className:o,...a}=Ce(t);return I.createElement(L.span,{ref:n,className:ke("chakra-badge",t.className),...a,__css:{display:"inline-block",whiteSpace:"nowrap",verticalAlign:"middle",...r}})});OE.displayName="Badge";var Zl=L("div");Zl.displayName="Box";var wb=z(function(t,n){const{size:r,centerContent:o=!0,...a}=t;return F(Zl,{ref:n,boxSize:r,__css:{...o?{display:"flex",alignItems:"center",justifyContent:"center"}:{},flexShrink:0,flexGrow:0},...a})});wb.displayName="Square";var DE=z(function(t,n){const{size:r,...o}=t;return F(wb,{size:r,ref:n,borderRadius:"9999px",...o})});DE.displayName="Circle";var Qf=L("div",{baseStyle:{display:"flex",alignItems:"center",justifyContent:"center"}});Qf.displayName="Center";var $E={horizontal:{insetStart:"50%",transform:"translateX(-50%)"},vertical:{top:"50%",transform:"translateY(-50%)"},both:{insetStart:"50%",top:"50%",transform:"translate(-50%, -50%)"}};z(function(t,n){const{axis:r="both",...o}=t;return I.createElement(L.div,{ref:n,__css:$E[r],...o,position:"absolute"})});var WE=z(function(t,n){const r=st("Code",t),{className:o,...a}=Ce(t);return I.createElement(L.code,{ref:n,className:ke("chakra-code",t.className),...a,__css:{display:"inline-block",...r}})});WE.displayName="Code";var HE=z(function(t,n){const{className:r,centerContent:o,...a}=Ce(t),i=st("Container",t);return I.createElement(L.div,{ref:n,className:ke("chakra-container",r),...a,__css:{...i,...o&&{display:"flex",flexDirection:"column",alignItems:"center"}}})});HE.displayName="Container";var UE=z(function(t,n){const{borderLeftWidth:r,borderBottomWidth:o,borderTopWidth:a,borderRightWidth:i,borderWidth:s,borderStyle:l,borderColor:u,...c}=st("Divider",t),{className:d,orientation:f="horizontal",__css:m,...b}=Ce(t),v={vertical:{borderLeftWidth:r||i||s||"1px",height:"100%"},horizontal:{borderBottomWidth:o||a||s||"1px",width:"100%"}};return I.createElement(L.hr,{ref:n,"aria-orientation":f,...b,__css:{...c,border:"0",borderColor:u,borderStyle:l,...v[f],...m},className:ke("chakra-divider",d)})});UE.displayName="Divider";var Tr=z(function(t,n){const{direction:r,align:o,justify:a,wrap:i,basis:s,grow:l,shrink:u,...c}=t,d={display:"flex",flexDirection:r,alignItems:o,justifyContent:a,flexWrap:i,flexBasis:s,flexGrow:l,flexShrink:u};return I.createElement(L.div,{ref:n,__css:d,...c})});Tr.displayName="Flex";var Jf=z(function(t,n){const{templateAreas:r,gap:o,rowGap:a,columnGap:i,column:s,row:l,autoFlow:u,autoRows:c,templateRows:d,autoColumns:f,templateColumns:m,...b}=t,v={display:"grid",gridTemplateAreas:r,gridGap:o,gridRowGap:a,gridColumnGap:i,gridAutoColumns:f,gridColumn:s,gridRow:l,gridAutoFlow:u,gridAutoRows:c,gridTemplateRows:d,gridTemplateColumns:m};return I.createElement(L.div,{ref:n,__css:v,...b})});Jf.displayName="Grid";function xg(e){return Jn(e,t=>t==="auto"?"auto":`span ${t}/span ${t}`)}var GE=z(function(t,n){const{area:r,colSpan:o,colStart:a,colEnd:i,rowEnd:s,rowSpan:l,rowStart:u,...c}=t,d=Yf({gridArea:r,gridColumn:xg(o),gridRow:xg(l),gridColumnStart:a,gridColumnEnd:i,gridRowStart:u,gridRowEnd:s});return I.createElement(L.div,{ref:n,__css:d,...c})});GE.displayName="GridItem";var KE=z(function(t,n){const r=st("Heading",t),{className:o,...a}=Ce(t);return I.createElement(L.h2,{ref:n,className:ke("chakra-heading",t.className),...a,__css:r})});KE.displayName="Heading";z(function(t,n){const r=st("Mark",t),o=Ce(t);return F(Zl,{ref:n,...o,as:"mark",__css:{bg:"transparent",whiteSpace:"nowrap",...r}})});var YE=z(function(t,n){const r=st("Kbd",t),{className:o,...a}=Ce(t);return I.createElement(L.kbd,{ref:n,className:ke("chakra-kbd",o),...a,__css:{fontFamily:"mono",...r}})});YE.displayName="Kbd";var ZE=z(function(t,n){const r=st("Link",t),{className:o,isExternal:a,...i}=Ce(t);return I.createElement(L.a,{target:a?"_blank":void 0,rel:a?"noopener":void 0,ref:n,className:ke("chakra-link",o),...i,__css:r})});ZE.displayName="Link";z(function(t,n){const{isExternal:r,target:o,rel:a,className:i,...s}=t;return I.createElement(L.a,{...s,ref:n,className:ke("chakra-linkbox__overlay",i),rel:r?"noopener noreferrer":a,target:r?"_blank":o,__css:{position:"static","&::before":{content:"''",cursor:"inherit",display:"block",position:"absolute",top:0,left:0,zIndex:0,width:"100%",height:"100%"}}})});z(function(t,n){const{className:r,...o}=t;return I.createElement(L.div,{ref:n,position:"relative",...o,className:ke("chakra-linkbox",r),__css:{"a[href]:not(.chakra-linkbox__overlay), abbr[title]":{position:"relative",zIndex:1}}})});var[XE,Sb]=Pt({name:"ListStylesContext",errorMessage:`useListStyles returned is 'undefined'. Seems you forgot to wrap the components in "<List />" `}),em=z(function(t,n){const r=nr("List",t),{children:o,styleType:a="none",stylePosition:i,spacing:s,...l}=Ce(t),u=Gf(o),d=s?{["& > *:not(style) ~ *:not(style)"]:{mt:s}}:{};return I.createElement(XE,{value:r},I.createElement(L.ul,{ref:n,listStyleType:a,listStylePosition:i,role:"list",__css:{...r.container,...d},...l},u))});em.displayName="List";var QE=z((e,t)=>{const{as:n,...r}=e;return F(em,{ref:t,as:"ol",styleType:"decimal",marginStart:"1em",...r})});QE.displayName="OrderedList";var JE=z(function(t,n){const{as:r,...o}=t;return F(em,{ref:n,as:"ul",styleType:"initial",marginStart:"1em",...o})});JE.displayName="UnorderedList";var eA=z(function(t,n){const r=Sb();return I.createElement(L.li,{ref:n,...t,__css:r.item})});eA.displayName="ListItem";var tA=z(function(t,n){const r=Sb();return F(cn,{ref:n,role:"presentation",...t,__css:r.icon})});tA.displayName="ListIcon";var nA=z(function(t,n){const{columns:r,spacingX:o,spacingY:a,spacing:i,minChildWidth:s,...l}=t,u=Ly(),c=s?oA(s,u):aA(r);return F(Jf,{ref:n,gap:i,columnGap:o,rowGap:a,templateColumns:c,...l})});nA.displayName="SimpleGrid";function rA(e){return typeof e=="number"?`${e}px`:e}function oA(e,t){return Jn(e,n=>{const r=y7("sizes",n,rA(n))(t);return n===null?null:`repeat(auto-fit, minmax(${r}, 1fr))`})}function aA(e){return Jn(e,t=>t===null?null:`repeat(${t}, minmax(0, 1fr))`)}var iA=L("div",{baseStyle:{flex:1,justifySelf:"stretch",alignSelf:"stretch"}});iA.displayName="Spacer";var ad="& > *:not(style) ~ *:not(style)";function sA(e){const{spacing:t,direction:n}=e,r={column:{marginTop:t,marginEnd:0,marginBottom:0,marginStart:0},row:{marginTop:0,marginEnd:0,marginBottom:0,marginStart:t},"column-reverse":{marginTop:0,marginEnd:0,marginBottom:t,marginStart:0},"row-reverse":{marginTop:0,marginEnd:t,marginBottom:0,marginStart:0}};return{flexDirection:n,[ad]:Jn(n,o=>r[o])}}function lA(e){const{spacing:t,direction:n}=e,r={column:{my:t,mx:0,borderLeftWidth:0,borderBottomWidth:"1px"},"column-reverse":{my:t,mx:0,borderLeftWidth:0,borderBottomWidth:"1px"},row:{mx:t,my:0,borderLeftWidth:"1px",borderBottomWidth:0},"row-reverse":{mx:t,my:0,borderLeftWidth:"1px",borderBottomWidth:0}};return{"&":Jn(n,o=>r[o])}}var xb=e=>I.createElement(L.div,{className:"chakra-stack__item",...e,__css:{display:"inline-block",flex:"0 0 auto",minWidth:0,...e.__css}});xb.displayName="StackItem";var tm=z((e,t)=>{const{isInline:n,direction:r,align:o,justify:a,spacing:i="0.5rem",wrap:s,children:l,divider:u,className:c,shouldWrapChildren:d,...f}=e,m=n?"row":r!=null?r:"column",b=k.exports.useMemo(()=>sA({direction:m,spacing:i}),[m,i]),v=k.exports.useMemo(()=>lA({spacing:i,direction:m}),[i,m]),C=!!u,h=!d&&!C,p=k.exports.useMemo(()=>{const x=Gf(l);return h?x:x.map((T,A)=>{const E=typeof T.key<"u"?T.key:A,q=A+1===x.length,j=d?F(xb,{children:T},E):T;if(!C)return j;const _e=k.exports.cloneElement(u,{__css:v}),Ve=q?null:_e;return ve(k.exports.Fragment,{children:[j,Ve]},E)})},[u,v,C,h,d,l]),g=ke("chakra-stack",c);return I.createElement(L.div,{ref:t,display:"flex",alignItems:o,justifyContent:a,flexDirection:b.flexDirection,flexWrap:s,className:g,__css:C?{}:{[ad]:b[ad]},...f},p)});tm.displayName="Stack";var uA=z((e,t)=>F(tm,{align:"center",...e,direction:"row",ref:t}));uA.displayName="HStack";var cA=z((e,t)=>F(tm,{align:"center",...e,direction:"column",ref:t}));cA.displayName="VStack";var vn=z(function(t,n){const r=st("Text",t),{className:o,align:a,decoration:i,casing:s,...l}=Ce(t),u=Yf({textAlign:t.align,textDecoration:t.decoration,textTransform:t.casing});return I.createElement(L.p,{ref:n,className:ke("chakra-text",t.className),...u,...l,__css:r})});vn.displayName="Text";function Cg(e){return typeof e=="number"?`${e}px`:e}var dA=z(function(t,n){const{spacing:r="0.5rem",spacingX:o,spacingY:a,children:i,justify:s,direction:l,align:u,className:c,shouldWrapChildren:d,...f}=t,m=k.exports.useMemo(()=>{const{spacingX:v=r,spacingY:C=r}={spacingX:o,spacingY:a};return{"--chakra-wrap-x-spacing":h=>Jn(v,p=>Cg(Fc("space",p)(h))),"--chakra-wrap-y-spacing":h=>Jn(C,p=>Cg(Fc("space",p)(h))),"--wrap-x-spacing":"calc(var(--chakra-wrap-x-spacing) / 2)","--wrap-y-spacing":"calc(var(--chakra-wrap-y-spacing) / 2)",display:"flex",flexWrap:"wrap",justifyContent:s,alignItems:u,flexDirection:l,listStyleType:"none",padding:"0",margin:"calc(var(--wrap-y-spacing) * -1) calc(var(--wrap-x-spacing) * -1)","& > *:not(style)":{margin:"var(--wrap-y-spacing) var(--wrap-x-spacing)"}}},[r,o,a,s,u,l]),b=k.exports.useMemo(()=>d?k.exports.Children.map(i,(v,C)=>F(Cb,{children:v},C)):i,[i,d]);return I.createElement(L.div,{ref:n,className:ke("chakra-wrap",c),overflow:"hidden",...f},I.createElement(L.ul,{className:"chakra-wrap__list",__css:m},b))});dA.displayName="Wrap";var Cb=z(function(t,n){const{className:r,...o}=t;return I.createElement(L.li,{ref:n,__css:{display:"flex",alignItems:"flex-start"},className:ke("chakra-wrap__listitem",r),...o})});Cb.displayName="WrapItem";var fA={body:{classList:{add(){},remove(){}}},addEventListener(){},removeEventListener(){},activeElement:{blur(){},nodeName:""},querySelector(){return null},querySelectorAll(){return[]},getElementById(){return null},createEvent(){return{initEvent(){}}},createElement(){return{children:[],childNodes:[],style:{},setAttribute(){},getElementsByTagName(){return[]}}}},kb=fA,Dr=()=>{},mA={document:kb,navigator:{userAgent:""},CustomEvent:function(){return this},addEventListener:Dr,removeEventListener:Dr,getComputedStyle(){return{getPropertyValue(){return""}}},matchMedia(){return{matches:!1,addListener:Dr,removeListener:Dr}},requestAnimationFrame(e){return typeof setTimeout>"u"?(e(),null):setTimeout(e,0)},cancelAnimationFrame(e){typeof setTimeout>"u"||clearTimeout(e)},setTimeout:()=>0,clearTimeout:Dr,setInterval:()=>0,clearInterval:Dr},pA=mA,gA={window:pA,document:kb},_b=typeof window<"u"?{window,document}:gA,Tb=k.exports.createContext(_b);Tb.displayName="EnvironmentContext";function Fb(e){const{children:t,environment:n}=e,[r,o]=k.exports.useState(null),[a,i]=k.exports.useState(!1);k.exports.useEffect(()=>i(!0),[]);const s=k.exports.useMemo(()=>{if(n)return n;const l=r==null?void 0:r.ownerDocument,u=r==null?void 0:r.ownerDocument.defaultView;return l?{document:l,window:u}:_b},[r,n]);return ve(Tb.Provider,{value:s,children:[t,!n&&a&&F("span",{id:"__chakra_env",hidden:!0,ref:l=>{k.exports.startTransition(()=>{l&&o(l)})}})]})}Fb.displayName="EnvironmentProvider";var Xl={exports:{}},bt={},Eb={exports:{}},Ab={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(R,D){var $=R.length;R.push(D);e:for(;0<$;){var pe=$-1>>>1,Te=R[pe];if(0<o(Te,D))R[pe]=D,R[$]=Te,$=pe;else break e}}function n(R){return R.length===0?null:R[0]}function r(R){if(R.length===0)return null;var D=R[0],$=R.pop();if($!==D){R[0]=$;e:for(var pe=0,Te=R.length,Q=Te>>>1;pe<Q;){var Ut=2*(pe+1)-1,Oo=R[Ut],lt=Ut+1,ir=R[lt];if(0>o(Oo,$))lt<Te&&0>o(ir,Oo)?(R[pe]=ir,R[lt]=$,pe=lt):(R[pe]=Oo,R[Ut]=$,pe=Ut);else if(lt<Te&&0>o(ir,$))R[pe]=ir,R[lt]=$,pe=lt;else break e}}return D}function o(R,D){var $=R.sortIndex-D.sortIndex;return $!==0?$:R.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var i=Date,s=i.now();e.unstable_now=function(){return i.now()-s}}var l=[],u=[],c=1,d=null,f=3,m=!1,b=!1,v=!1,C=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(R){for(var D=n(u);D!==null;){if(D.callback===null)r(u);else if(D.startTime<=R)r(u),D.sortIndex=D.expirationTime,t(l,D);else break;D=n(u)}}function x(R){if(v=!1,g(R),!b)if(n(l)!==null)b=!0,Se(T);else{var D=n(u);D!==null&&qt(x,D.startTime-R)}}function T(R,D){b=!1,v&&(v=!1,h(q),q=-1),m=!0;var $=f;try{for(g(D),d=n(l);d!==null&&(!(d.expirationTime>D)||R&&!_e());){var pe=d.callback;if(typeof pe=="function"){d.callback=null,f=d.priorityLevel;var Te=pe(d.expirationTime<=D);D=e.unstable_now(),typeof Te=="function"?d.callback=Te:d===n(l)&&r(l),g(D)}else r(l);d=n(l)}if(d!==null)var Q=!0;else{var Ut=n(u);Ut!==null&&qt(x,Ut.startTime-D),Q=!1}return Q}finally{d=null,f=$,m=!1}}var A=!1,E=null,q=-1,B=5,j=-1;function _e(){return!(e.unstable_now()-j<B)}function Ve(){if(E!==null){var R=e.unstable_now();j=R;var D=!0;try{D=E(!0,R)}finally{D?wt():(A=!1,E=null)}}else A=!1}var wt;if(typeof p=="function")wt=function(){p(Ve)};else if(typeof MessageChannel<"u"){var Wt=new MessageChannel,Ht=Wt.port2;Wt.port1.onmessage=Ve,wt=function(){Ht.postMessage(null)}}else wt=function(){C(Ve,0)};function Se(R){E=R,A||(A=!0,wt())}function qt(R,D){q=C(function(){R(e.unstable_now())},D)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(R){R.callback=null},e.unstable_continueExecution=function(){b||m||(b=!0,Se(T))},e.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<R?Math.floor(1e3/R):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return n(l)},e.unstable_next=function(R){switch(f){case 1:case 2:case 3:var D=3;break;default:D=f}var $=f;f=D;try{return R()}finally{f=$}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(R,D){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var $=f;f=R;try{return D()}finally{f=$}},e.unstable_scheduleCallback=function(R,D,$){var pe=e.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?pe+$:pe):$=pe,R){case 1:var Te=-1;break;case 2:Te=250;break;case 5:Te=1073741823;break;case 4:Te=1e4;break;default:Te=5e3}return Te=$+Te,R={id:c++,callback:D,priorityLevel:R,startTime:$,expirationTime:Te,sortIndex:-1},$>pe?(R.sortIndex=$,t(u,R),n(l)===null&&R===n(u)&&(v?(h(q),q=-1):v=!0,qt(x,$-pe))):(R.sortIndex=Te,t(l,R),b||m||(b=!0,Se(T))),R},e.unstable_shouldYield=_e,e.unstable_wrapCallback=function(R){var D=f;return function(){var $=f;f=D;try{return R.apply(this,arguments)}finally{f=$}}}})(Ab);(function(e){e.exports=Ab})(Eb);/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pb=k.exports,ht=Eb.exports;function P(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var qb=new Set,Ya={};function Vr(e,t){To(e,t),To(e+"Capture",t)}function To(e,t){for(Ya[e]=t,e=0;e<t.length;e++)qb.add(t[e])}var _n=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),id=Object.prototype.hasOwnProperty,hA=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,kg={},_g={};function yA(e){return id.call(_g,e)?!0:id.call(kg,e)?!1:hA.test(e)?_g[e]=!0:(kg[e]=!0,!1)}function bA(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function vA(e,t,n,r){if(t===null||typeof t>"u"||bA(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Je(e,t,n,r,o,a,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=i}var Oe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Oe[e]=new Je(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Oe[t]=new Je(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Oe[e]=new Je(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Oe[e]=new Je(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Oe[e]=new Je(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Oe[e]=new Je(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Oe[e]=new Je(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Oe[e]=new Je(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Oe[e]=new Je(e,5,!1,e.toLowerCase(),null,!1,!1)});var nm=/[\-:]([a-z])/g;function rm(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(nm,rm);Oe[t]=new Je(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(nm,rm);Oe[t]=new Je(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(nm,rm);Oe[t]=new Je(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Oe[e]=new Je(e,1,!1,e.toLowerCase(),null,!1,!1)});Oe.xlinkHref=new Je("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Oe[e]=new Je(e,1,!1,e.toLowerCase(),null,!0,!0)});function om(e,t,n,r){var o=Oe.hasOwnProperty(t)?Oe[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(vA(t,n,o,r)&&(n=null),r||o===null?yA(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var An=Pb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ui=Symbol.for("react.element"),Kr=Symbol.for("react.portal"),Yr=Symbol.for("react.fragment"),am=Symbol.for("react.strict_mode"),sd=Symbol.for("react.profiler"),Ib=Symbol.for("react.provider"),Rb=Symbol.for("react.context"),im=Symbol.for("react.forward_ref"),ld=Symbol.for("react.suspense"),ud=Symbol.for("react.suspense_list"),sm=Symbol.for("react.memo"),Vn=Symbol.for("react.lazy"),zb=Symbol.for("react.offscreen"),Tg=Symbol.iterator;function Xo(e){return e===null||typeof e!="object"?null:(e=Tg&&e[Tg]||e["@@iterator"],typeof e=="function"?e:null)}var ye=Object.assign,tc;function la(e){if(tc===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);tc=t&&t[1]||""}return`
`+tc+e}var nc=!1;function rc(e,t){if(!e||nc)return"";nc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var r=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){r=u}e.call(t.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var o=u.stack.split(`
`),a=r.stack.split(`
`),i=o.length-1,s=a.length-1;1<=i&&0<=s&&o[i]!==a[s];)s--;for(;1<=i&&0<=s;i--,s--)if(o[i]!==a[s]){if(i!==1||s!==1)do if(i--,s--,0>s||o[i]!==a[s]){var l=`
`+o[i].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=i&&0<=s);break}}}finally{nc=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?la(e):""}function wA(e){switch(e.tag){case 5:return la(e.type);case 16:return la("Lazy");case 13:return la("Suspense");case 19:return la("SuspenseList");case 0:case 2:case 15:return e=rc(e.type,!1),e;case 11:return e=rc(e.type.render,!1),e;case 1:return e=rc(e.type,!0),e;default:return""}}function cd(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Yr:return"Fragment";case Kr:return"Portal";case sd:return"Profiler";case am:return"StrictMode";case ld:return"Suspense";case ud:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Rb:return(e.displayName||"Context")+".Consumer";case Ib:return(e._context.displayName||"Context")+".Provider";case im:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case sm:return t=e.displayName||null,t!==null?t:cd(e.type)||"Memo";case Vn:t=e._payload,e=e._init;try{return cd(e(t))}catch{}}return null}function SA(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return cd(t);case 8:return t===am?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function er(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Mb(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function xA(e){var t=Mb(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){r=""+i,a.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Gi(e){e._valueTracker||(e._valueTracker=xA(e))}function Vb(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Mb(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ys(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function dd(e,t){var n=t.checked;return ye({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n!=null?n:e._wrapperState.initialChecked})}function Fg(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=er(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Lb(e,t){t=t.checked,t!=null&&om(e,"checked",t,!1)}function fd(e,t){Lb(e,t);var n=er(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?md(e,t.type,n):t.hasOwnProperty("defaultValue")&&md(e,t.type,er(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Eg(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function md(e,t,n){(t!=="number"||Ys(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var ua=Array.isArray;function ho(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+er(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function pd(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(P(91));return ye({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ag(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(P(92));if(ua(n)){if(1<n.length)throw Error(P(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:er(n)}}function jb(e,t){var n=er(t.value),r=er(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Pg(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Nb(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function gd(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Nb(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ki,Bb=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ki=Ki||document.createElement("div"),Ki.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ki.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Za(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ka={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},CA=["Webkit","ms","Moz","O"];Object.keys(ka).forEach(function(e){CA.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),ka[t]=ka[e]})});function Ob(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||ka.hasOwnProperty(e)&&ka[e]?(""+t).trim():t+"px"}function Db(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=Ob(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var kA=ye({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function hd(e,t){if(t){if(kA[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(P(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(P(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(P(61))}if(t.style!=null&&typeof t.style!="object")throw Error(P(62))}}function yd(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bd=null;function lm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var vd=null,yo=null,bo=null;function qg(e){if(e=wi(e)){if(typeof vd!="function")throw Error(P(280));var t=e.stateNode;t&&(t=nu(t),vd(e.stateNode,e.type,t))}}function $b(e){yo?bo?bo.push(e):bo=[e]:yo=e}function Wb(){if(yo){var e=yo,t=bo;if(bo=yo=null,qg(e),t)for(e=0;e<t.length;e++)qg(t[e])}}function Hb(e,t){return e(t)}function Ub(){}var oc=!1;function Gb(e,t,n){if(oc)return e(t,n);oc=!0;try{return Hb(e,t,n)}finally{oc=!1,(yo!==null||bo!==null)&&(Ub(),Wb())}}function Xa(e,t){var n=e.stateNode;if(n===null)return null;var r=nu(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(P(231,t,typeof n));return n}var wd=!1;if(_n)try{var Qo={};Object.defineProperty(Qo,"passive",{get:function(){wd=!0}}),window.addEventListener("test",Qo,Qo),window.removeEventListener("test",Qo,Qo)}catch{wd=!1}function _A(e,t,n,r,o,a,i,s,l){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(c){this.onError(c)}}var _a=!1,Zs=null,Xs=!1,Sd=null,TA={onError:function(e){_a=!0,Zs=e}};function FA(e,t,n,r,o,a,i,s,l){_a=!1,Zs=null,_A.apply(TA,arguments)}function EA(e,t,n,r,o,a,i,s,l){if(FA.apply(this,arguments),_a){if(_a){var u=Zs;_a=!1,Zs=null}else throw Error(P(198));Xs||(Xs=!0,Sd=u)}}function Lr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Kb(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ig(e){if(Lr(e)!==e)throw Error(P(188))}function AA(e){var t=e.alternate;if(!t){if(t=Lr(e),t===null)throw Error(P(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var a=o.alternate;if(a===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===a.child){for(a=o.child;a;){if(a===n)return Ig(o),e;if(a===r)return Ig(o),t;a=a.sibling}throw Error(P(188))}if(n.return!==r.return)n=o,r=a;else{for(var i=!1,s=o.child;s;){if(s===n){i=!0,n=o,r=a;break}if(s===r){i=!0,r=o,n=a;break}s=s.sibling}if(!i){for(s=a.child;s;){if(s===n){i=!0,n=a,r=o;break}if(s===r){i=!0,r=a,n=o;break}s=s.sibling}if(!i)throw Error(P(189))}}if(n.alternate!==r)throw Error(P(190))}if(n.tag!==3)throw Error(P(188));return n.stateNode.current===n?e:t}function Yb(e){return e=AA(e),e!==null?Zb(e):null}function Zb(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Zb(e);if(t!==null)return t;e=e.sibling}return null}var Xb=ht.unstable_scheduleCallback,Rg=ht.unstable_cancelCallback,PA=ht.unstable_shouldYield,qA=ht.unstable_requestPaint,xe=ht.unstable_now,IA=ht.unstable_getCurrentPriorityLevel,um=ht.unstable_ImmediatePriority,Qb=ht.unstable_UserBlockingPriority,Qs=ht.unstable_NormalPriority,RA=ht.unstable_LowPriority,Jb=ht.unstable_IdlePriority,Ql=null,sn=null;function zA(e){if(sn&&typeof sn.onCommitFiberRoot=="function")try{sn.onCommitFiberRoot(Ql,e,void 0,(e.current.flags&128)===128)}catch{}}var Ot=Math.clz32?Math.clz32:LA,MA=Math.log,VA=Math.LN2;function LA(e){return e>>>=0,e===0?32:31-(MA(e)/VA|0)|0}var Yi=64,Zi=4194304;function ca(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Js(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,a=e.pingedLanes,i=n&268435455;if(i!==0){var s=i&~o;s!==0?r=ca(s):(a&=i,a!==0&&(r=ca(a)))}else i=n&~o,i!==0?r=ca(i):a!==0&&(r=ca(a));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,a=t&-t,o>=a||o===16&&(a&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ot(t),o=1<<n,r|=e[n],t&=~o;return r}function jA(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function NA(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,a=e.pendingLanes;0<a;){var i=31-Ot(a),s=1<<i,l=o[i];l===-1?((s&n)===0||(s&r)!==0)&&(o[i]=jA(s,t)):l<=t&&(e.expiredLanes|=s),a&=~s}}function xd(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ev(){var e=Yi;return Yi<<=1,(Yi&4194240)===0&&(Yi=64),e}function ac(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function bi(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ot(t),e[t]=n}function BA(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-Ot(n),a=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~a}}function cm(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ot(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var te=0;function tv(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var nv,dm,rv,ov,av,Cd=!1,Xi=[],Wn=null,Hn=null,Un=null,Qa=new Map,Ja=new Map,Nn=[],OA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function zg(e,t){switch(e){case"focusin":case"focusout":Wn=null;break;case"dragenter":case"dragleave":Hn=null;break;case"mouseover":case"mouseout":Un=null;break;case"pointerover":case"pointerout":Qa.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ja.delete(t.pointerId)}}function Jo(e,t,n,r,o,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[o]},t!==null&&(t=wi(t),t!==null&&dm(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function DA(e,t,n,r,o){switch(t){case"focusin":return Wn=Jo(Wn,e,t,n,r,o),!0;case"dragenter":return Hn=Jo(Hn,e,t,n,r,o),!0;case"mouseover":return Un=Jo(Un,e,t,n,r,o),!0;case"pointerover":var a=o.pointerId;return Qa.set(a,Jo(Qa.get(a)||null,e,t,n,r,o)),!0;case"gotpointercapture":return a=o.pointerId,Ja.set(a,Jo(Ja.get(a)||null,e,t,n,r,o)),!0}return!1}function iv(e){var t=wr(e.target);if(t!==null){var n=Lr(t);if(n!==null){if(t=n.tag,t===13){if(t=Kb(n),t!==null){e.blockedOn=t,av(e.priority,function(){rv(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ws(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=kd(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);bd=r,n.target.dispatchEvent(r),bd=null}else return t=wi(n),t!==null&&dm(t),e.blockedOn=n,!1;t.shift()}return!0}function Mg(e,t,n){ws(e)&&n.delete(t)}function $A(){Cd=!1,Wn!==null&&ws(Wn)&&(Wn=null),Hn!==null&&ws(Hn)&&(Hn=null),Un!==null&&ws(Un)&&(Un=null),Qa.forEach(Mg),Ja.forEach(Mg)}function ea(e,t){e.blockedOn===t&&(e.blockedOn=null,Cd||(Cd=!0,ht.unstable_scheduleCallback(ht.unstable_NormalPriority,$A)))}function ei(e){function t(o){return ea(o,e)}if(0<Xi.length){ea(Xi[0],e);for(var n=1;n<Xi.length;n++){var r=Xi[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Wn!==null&&ea(Wn,e),Hn!==null&&ea(Hn,e),Un!==null&&ea(Un,e),Qa.forEach(t),Ja.forEach(t),n=0;n<Nn.length;n++)r=Nn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Nn.length&&(n=Nn[0],n.blockedOn===null);)iv(n),n.blockedOn===null&&Nn.shift()}var vo=An.ReactCurrentBatchConfig,el=!0;function WA(e,t,n,r){var o=te,a=vo.transition;vo.transition=null;try{te=1,fm(e,t,n,r)}finally{te=o,vo.transition=a}}function HA(e,t,n,r){var o=te,a=vo.transition;vo.transition=null;try{te=4,fm(e,t,n,r)}finally{te=o,vo.transition=a}}function fm(e,t,n,r){if(el){var o=kd(e,t,n,r);if(o===null)gc(e,t,r,tl,n),zg(e,r);else if(DA(o,e,t,n,r))r.stopPropagation();else if(zg(e,r),t&4&&-1<OA.indexOf(e)){for(;o!==null;){var a=wi(o);if(a!==null&&nv(a),a=kd(e,t,n,r),a===null&&gc(e,t,r,tl,n),a===o)break;o=a}o!==null&&r.stopPropagation()}else gc(e,t,r,null,n)}}var tl=null;function kd(e,t,n,r){if(tl=null,e=lm(r),e=wr(e),e!==null)if(t=Lr(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Kb(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return tl=e,null}function sv(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(IA()){case um:return 1;case Qb:return 4;case Qs:case RA:return 16;case Jb:return 536870912;default:return 16}default:return 16}}var Dn=null,mm=null,Ss=null;function lv(){if(Ss)return Ss;var e,t=mm,n=t.length,r,o="value"in Dn?Dn.value:Dn.textContent,a=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===o[a-r];r++);return Ss=o.slice(e,1<r?1-r:void 0)}function xs(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Qi(){return!0}function Vg(){return!1}function vt(e){function t(n,r,o,a,i){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=a,this.target=i,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(a):a[s]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Qi:Vg,this.isPropagationStopped=Vg,this}return ye(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Qi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Qi)},persist:function(){},isPersistent:Qi}),t}var No={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pm=vt(No),vi=ye({},No,{view:0,detail:0}),UA=vt(vi),ic,sc,ta,Jl=ye({},vi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gm,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ta&&(ta&&e.type==="mousemove"?(ic=e.screenX-ta.screenX,sc=e.screenY-ta.screenY):sc=ic=0,ta=e),ic)},movementY:function(e){return"movementY"in e?e.movementY:sc}}),Lg=vt(Jl),GA=ye({},Jl,{dataTransfer:0}),KA=vt(GA),YA=ye({},vi,{relatedTarget:0}),lc=vt(YA),ZA=ye({},No,{animationName:0,elapsedTime:0,pseudoElement:0}),XA=vt(ZA),QA=ye({},No,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),JA=vt(QA),eP=ye({},No,{data:0}),jg=vt(eP),tP={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nP={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rP={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function oP(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=rP[e])?!!t[e]:!1}function gm(){return oP}var aP=ye({},vi,{key:function(e){if(e.key){var t=tP[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=xs(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?nP[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gm,charCode:function(e){return e.type==="keypress"?xs(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?xs(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),iP=vt(aP),sP=ye({},Jl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ng=vt(sP),lP=ye({},vi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gm}),uP=vt(lP),cP=ye({},No,{propertyName:0,elapsedTime:0,pseudoElement:0}),dP=vt(cP),fP=ye({},Jl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),mP=vt(fP),pP=[9,13,27,32],hm=_n&&"CompositionEvent"in window,Ta=null;_n&&"documentMode"in document&&(Ta=document.documentMode);var gP=_n&&"TextEvent"in window&&!Ta,uv=_n&&(!hm||Ta&&8<Ta&&11>=Ta),Bg=String.fromCharCode(32),Og=!1;function cv(e,t){switch(e){case"keyup":return pP.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function dv(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Zr=!1;function hP(e,t){switch(e){case"compositionend":return dv(t);case"keypress":return t.which!==32?null:(Og=!0,Bg);case"textInput":return e=t.data,e===Bg&&Og?null:e;default:return null}}function yP(e,t){if(Zr)return e==="compositionend"||!hm&&cv(e,t)?(e=lv(),Ss=mm=Dn=null,Zr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return uv&&t.locale!=="ko"?null:t.data;default:return null}}var bP={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!bP[e.type]:t==="textarea"}function fv(e,t,n,r){$b(r),t=nl(t,"onChange"),0<t.length&&(n=new pm("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Fa=null,ti=null;function vP(e){Cv(e,0)}function eu(e){var t=Jr(e);if(Vb(t))return e}function wP(e,t){if(e==="change")return t}var mv=!1;if(_n){var uc;if(_n){var cc="oninput"in document;if(!cc){var $g=document.createElement("div");$g.setAttribute("oninput","return;"),cc=typeof $g.oninput=="function"}uc=cc}else uc=!1;mv=uc&&(!document.documentMode||9<document.documentMode)}function Wg(){Fa&&(Fa.detachEvent("onpropertychange",pv),ti=Fa=null)}function pv(e){if(e.propertyName==="value"&&eu(ti)){var t=[];fv(t,ti,e,lm(e)),Gb(vP,t)}}function SP(e,t,n){e==="focusin"?(Wg(),Fa=t,ti=n,Fa.attachEvent("onpropertychange",pv)):e==="focusout"&&Wg()}function xP(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return eu(ti)}function CP(e,t){if(e==="click")return eu(t)}function kP(e,t){if(e==="input"||e==="change")return eu(t)}function _P(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var $t=typeof Object.is=="function"?Object.is:_P;function ni(e,t){if($t(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!id.call(t,o)||!$t(e[o],t[o]))return!1}return!0}function Hg(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ug(e,t){var n=Hg(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Hg(n)}}function gv(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?gv(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function hv(){for(var e=window,t=Ys();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ys(e.document)}return t}function ym(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function TP(e){var t=hv(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&gv(n.ownerDocument.documentElement,n)){if(r!==null&&ym(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,a=Math.min(r.start,o);r=r.end===void 0?a:Math.min(r.end,o),!e.extend&&a>r&&(o=r,r=a,a=o),o=Ug(n,a);var i=Ug(n,r);o&&i&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var FP=_n&&"documentMode"in document&&11>=document.documentMode,Xr=null,_d=null,Ea=null,Td=!1;function Gg(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Td||Xr==null||Xr!==Ys(r)||(r=Xr,"selectionStart"in r&&ym(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ea&&ni(Ea,r)||(Ea=r,r=nl(_d,"onSelect"),0<r.length&&(t=new pm("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Xr)))}function Ji(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Qr={animationend:Ji("Animation","AnimationEnd"),animationiteration:Ji("Animation","AnimationIteration"),animationstart:Ji("Animation","AnimationStart"),transitionend:Ji("Transition","TransitionEnd")},dc={},yv={};_n&&(yv=document.createElement("div").style,"AnimationEvent"in window||(delete Qr.animationend.animation,delete Qr.animationiteration.animation,delete Qr.animationstart.animation),"TransitionEvent"in window||delete Qr.transitionend.transition);function tu(e){if(dc[e])return dc[e];if(!Qr[e])return e;var t=Qr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in yv)return dc[e]=t[n];return e}var bv=tu("animationend"),vv=tu("animationiteration"),wv=tu("animationstart"),Sv=tu("transitionend"),xv=new Map,Kg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function rr(e,t){xv.set(e,t),Vr(t,[e])}for(var fc=0;fc<Kg.length;fc++){var mc=Kg[fc],EP=mc.toLowerCase(),AP=mc[0].toUpperCase()+mc.slice(1);rr(EP,"on"+AP)}rr(bv,"onAnimationEnd");rr(vv,"onAnimationIteration");rr(wv,"onAnimationStart");rr("dblclick","onDoubleClick");rr("focusin","onFocus");rr("focusout","onBlur");rr(Sv,"onTransitionEnd");To("onMouseEnter",["mouseout","mouseover"]);To("onMouseLeave",["mouseout","mouseover"]);To("onPointerEnter",["pointerout","pointerover"]);To("onPointerLeave",["pointerout","pointerover"]);Vr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Vr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Vr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Vr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Vr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Vr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var da="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),PP=new Set("cancel close invalid load scroll toggle".split(" ").concat(da));function Yg(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,EA(r,t,void 0,e),e.currentTarget=null}function Cv(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var i=r.length-1;0<=i;i--){var s=r[i],l=s.instance,u=s.currentTarget;if(s=s.listener,l!==a&&o.isPropagationStopped())break e;Yg(o,s,u),a=l}else for(i=0;i<r.length;i++){if(s=r[i],l=s.instance,u=s.currentTarget,s=s.listener,l!==a&&o.isPropagationStopped())break e;Yg(o,s,u),a=l}}}if(Xs)throw e=Sd,Xs=!1,Sd=null,e}function se(e,t){var n=t[qd];n===void 0&&(n=t[qd]=new Set);var r=e+"__bubble";n.has(r)||(kv(t,e,2,!1),n.add(r))}function pc(e,t,n){var r=0;t&&(r|=4),kv(n,e,r,t)}var es="_reactListening"+Math.random().toString(36).slice(2);function ri(e){if(!e[es]){e[es]=!0,qb.forEach(function(n){n!=="selectionchange"&&(PP.has(n)||pc(n,!1,e),pc(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[es]||(t[es]=!0,pc("selectionchange",!1,t))}}function kv(e,t,n,r){switch(sv(t)){case 1:var o=WA;break;case 4:o=HA;break;default:o=fm}n=o.bind(null,t,n,e),o=void 0,!wd||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function gc(e,t,n,r,o){var a=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var s=r.stateNode.containerInfo;if(s===o||s.nodeType===8&&s.parentNode===o)break;if(i===4)for(i=r.return;i!==null;){var l=i.tag;if((l===3||l===4)&&(l=i.stateNode.containerInfo,l===o||l.nodeType===8&&l.parentNode===o))return;i=i.return}for(;s!==null;){if(i=wr(s),i===null)return;if(l=i.tag,l===5||l===6){r=a=i;continue e}s=s.parentNode}}r=r.return}Gb(function(){var u=a,c=lm(n),d=[];e:{var f=xv.get(e);if(f!==void 0){var m=pm,b=e;switch(e){case"keypress":if(xs(n)===0)break e;case"keydown":case"keyup":m=iP;break;case"focusin":b="focus",m=lc;break;case"focusout":b="blur",m=lc;break;case"beforeblur":case"afterblur":m=lc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Lg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=KA;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=uP;break;case bv:case vv:case wv:m=XA;break;case Sv:m=dP;break;case"scroll":m=UA;break;case"wheel":m=mP;break;case"copy":case"cut":case"paste":m=JA;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Ng}var v=(t&4)!==0,C=!v&&e==="scroll",h=v?f!==null?f+"Capture":null:f;v=[];for(var p=u,g;p!==null;){g=p;var x=g.stateNode;if(g.tag===5&&x!==null&&(g=x,h!==null&&(x=Xa(p,h),x!=null&&v.push(oi(p,x,g)))),C)break;p=p.return}0<v.length&&(f=new m(f,b,null,n,c),d.push({event:f,listeners:v}))}}if((t&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",f&&n!==bd&&(b=n.relatedTarget||n.fromElement)&&(wr(b)||b[Tn]))break e;if((m||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,m?(b=n.relatedTarget||n.toElement,m=u,b=b?wr(b):null,b!==null&&(C=Lr(b),b!==C||b.tag!==5&&b.tag!==6)&&(b=null)):(m=null,b=u),m!==b)){if(v=Lg,x="onMouseLeave",h="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(v=Ng,x="onPointerLeave",h="onPointerEnter",p="pointer"),C=m==null?f:Jr(m),g=b==null?f:Jr(b),f=new v(x,p+"leave",m,n,c),f.target=C,f.relatedTarget=g,x=null,wr(c)===u&&(v=new v(h,p+"enter",b,n,c),v.target=g,v.relatedTarget=C,x=v),C=x,m&&b)t:{for(v=m,h=b,p=0,g=v;g;g=$r(g))p++;for(g=0,x=h;x;x=$r(x))g++;for(;0<p-g;)v=$r(v),p--;for(;0<g-p;)h=$r(h),g--;for(;p--;){if(v===h||h!==null&&v===h.alternate)break t;v=$r(v),h=$r(h)}v=null}else v=null;m!==null&&Zg(d,f,m,v,!1),b!==null&&C!==null&&Zg(d,C,b,v,!0)}}e:{if(f=u?Jr(u):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var T=wP;else if(Dg(f))if(mv)T=kP;else{T=xP;var A=SP}else(m=f.nodeName)&&m.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(T=CP);if(T&&(T=T(e,u))){fv(d,T,n,c);break e}A&&A(e,f,u),e==="focusout"&&(A=f._wrapperState)&&A.controlled&&f.type==="number"&&md(f,"number",f.value)}switch(A=u?Jr(u):window,e){case"focusin":(Dg(A)||A.contentEditable==="true")&&(Xr=A,_d=u,Ea=null);break;case"focusout":Ea=_d=Xr=null;break;case"mousedown":Td=!0;break;case"contextmenu":case"mouseup":case"dragend":Td=!1,Gg(d,n,c);break;case"selectionchange":if(FP)break;case"keydown":case"keyup":Gg(d,n,c)}var E;if(hm)e:{switch(e){case"compositionstart":var q="onCompositionStart";break e;case"compositionend":q="onCompositionEnd";break e;case"compositionupdate":q="onCompositionUpdate";break e}q=void 0}else Zr?cv(e,n)&&(q="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(q="onCompositionStart");q&&(uv&&n.locale!=="ko"&&(Zr||q!=="onCompositionStart"?q==="onCompositionEnd"&&Zr&&(E=lv()):(Dn=c,mm="value"in Dn?Dn.value:Dn.textContent,Zr=!0)),A=nl(u,q),0<A.length&&(q=new jg(q,e,null,n,c),d.push({event:q,listeners:A}),E?q.data=E:(E=dv(n),E!==null&&(q.data=E)))),(E=gP?hP(e,n):yP(e,n))&&(u=nl(u,"onBeforeInput"),0<u.length&&(c=new jg("onBeforeInput","beforeinput",null,n,c),d.push({event:c,listeners:u}),c.data=E))}Cv(d,t)})}function oi(e,t,n){return{instance:e,listener:t,currentTarget:n}}function nl(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,a=o.stateNode;o.tag===5&&a!==null&&(o=a,a=Xa(e,n),a!=null&&r.unshift(oi(e,a,o)),a=Xa(e,t),a!=null&&r.push(oi(e,a,o))),e=e.return}return r}function $r(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Zg(e,t,n,r,o){for(var a=t._reactName,i=[];n!==null&&n!==r;){var s=n,l=s.alternate,u=s.stateNode;if(l!==null&&l===r)break;s.tag===5&&u!==null&&(s=u,o?(l=Xa(n,a),l!=null&&i.unshift(oi(n,l,s))):o||(l=Xa(n,a),l!=null&&i.push(oi(n,l,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var qP=/\r\n?/g,IP=/\u0000|\uFFFD/g;function Xg(e){return(typeof e=="string"?e:""+e).replace(qP,`
`).replace(IP,"")}function ts(e,t,n){if(t=Xg(t),Xg(e)!==t&&n)throw Error(P(425))}function rl(){}var Fd=null,Ed=null;function Ad(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Pd=typeof setTimeout=="function"?setTimeout:void 0,RP=typeof clearTimeout=="function"?clearTimeout:void 0,Qg=typeof Promise=="function"?Promise:void 0,zP=typeof queueMicrotask=="function"?queueMicrotask:typeof Qg<"u"?function(e){return Qg.resolve(null).then(e).catch(MP)}:Pd;function MP(e){setTimeout(function(){throw e})}function hc(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),ei(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);ei(t)}function Gn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Jg(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Bo=Math.random().toString(36).slice(2),en="__reactFiber$"+Bo,ai="__reactProps$"+Bo,Tn="__reactContainer$"+Bo,qd="__reactEvents$"+Bo,VP="__reactListeners$"+Bo,LP="__reactHandles$"+Bo;function wr(e){var t=e[en];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Tn]||n[en]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Jg(e);e!==null;){if(n=e[en])return n;e=Jg(e)}return t}e=n,n=e.parentNode}return null}function wi(e){return e=e[en]||e[Tn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Jr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(P(33))}function nu(e){return e[ai]||null}var Id=[],eo=-1;function or(e){return{current:e}}function ue(e){0>eo||(e.current=Id[eo],Id[eo]=null,eo--)}function ie(e,t){eo++,Id[eo]=e.current,e.current=t}var tr={},Ue=or(tr),rt=or(!1),Ar=tr;function Fo(e,t){var n=e.type.contextTypes;if(!n)return tr;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},a;for(a in n)o[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function ot(e){return e=e.childContextTypes,e!=null}function ol(){ue(rt),ue(Ue)}function eh(e,t,n){if(Ue.current!==tr)throw Error(P(168));ie(Ue,t),ie(rt,n)}function _v(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(P(108,SA(e)||"Unknown",o));return ye({},n,r)}function al(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||tr,Ar=Ue.current,ie(Ue,e),ie(rt,rt.current),!0}function th(e,t,n){var r=e.stateNode;if(!r)throw Error(P(169));n?(e=_v(e,t,Ar),r.__reactInternalMemoizedMergedChildContext=e,ue(rt),ue(Ue),ie(Ue,e)):ue(rt),ie(rt,n)}var hn=null,ru=!1,yc=!1;function Tv(e){hn===null?hn=[e]:hn.push(e)}function jP(e){ru=!0,Tv(e)}function ar(){if(!yc&&hn!==null){yc=!0;var e=0,t=te;try{var n=hn;for(te=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}hn=null,ru=!1}catch(o){throw hn!==null&&(hn=hn.slice(e+1)),Xb(um,ar),o}finally{te=t,yc=!1}}return null}var to=[],no=0,il=null,sl=0,Ct=[],kt=0,Pr=null,wn=1,Sn="";function mr(e,t){to[no++]=sl,to[no++]=il,il=e,sl=t}function Fv(e,t,n){Ct[kt++]=wn,Ct[kt++]=Sn,Ct[kt++]=Pr,Pr=e;var r=wn;e=Sn;var o=32-Ot(r)-1;r&=~(1<<o),n+=1;var a=32-Ot(t)+o;if(30<a){var i=o-o%5;a=(r&(1<<i)-1).toString(32),r>>=i,o-=i,wn=1<<32-Ot(t)+o|n<<o|r,Sn=a+e}else wn=1<<a|n<<o|r,Sn=e}function bm(e){e.return!==null&&(mr(e,1),Fv(e,1,0))}function vm(e){for(;e===il;)il=to[--no],to[no]=null,sl=to[--no],to[no]=null;for(;e===Pr;)Pr=Ct[--kt],Ct[kt]=null,Sn=Ct[--kt],Ct[kt]=null,wn=Ct[--kt],Ct[kt]=null}var pt=null,dt=null,me=!1,jt=null;function Ev(e,t){var n=_t(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function nh(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,pt=e,dt=Gn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,pt=e,dt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Pr!==null?{id:wn,overflow:Sn}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=_t(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,pt=e,dt=null,!0):!1;default:return!1}}function Rd(e){return(e.mode&1)!==0&&(e.flags&128)===0}function zd(e){if(me){var t=dt;if(t){var n=t;if(!nh(e,t)){if(Rd(e))throw Error(P(418));t=Gn(n.nextSibling);var r=pt;t&&nh(e,t)?Ev(r,n):(e.flags=e.flags&-4097|2,me=!1,pt=e)}}else{if(Rd(e))throw Error(P(418));e.flags=e.flags&-4097|2,me=!1,pt=e}}}function rh(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;pt=e}function ns(e){if(e!==pt)return!1;if(!me)return rh(e),me=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ad(e.type,e.memoizedProps)),t&&(t=dt)){if(Rd(e))throw Av(),Error(P(418));for(;t;)Ev(e,t),t=Gn(t.nextSibling)}if(rh(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(P(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){dt=Gn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}dt=null}}else dt=pt?Gn(e.stateNode.nextSibling):null;return!0}function Av(){for(var e=dt;e;)e=Gn(e.nextSibling)}function Eo(){dt=pt=null,me=!1}function wm(e){jt===null?jt=[e]:jt.push(e)}var NP=An.ReactCurrentBatchConfig;function Vt(e,t){if(e&&e.defaultProps){t=ye({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}var ll=or(null),ul=null,ro=null,Sm=null;function xm(){Sm=ro=ul=null}function Cm(e){var t=ll.current;ue(ll),e._currentValue=t}function Md(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function wo(e,t){ul=e,Sm=ro=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(nt=!0),e.firstContext=null)}function Et(e){var t=e._currentValue;if(Sm!==e)if(e={context:e,memoizedValue:t,next:null},ro===null){if(ul===null)throw Error(P(308));ro=e,ul.dependencies={lanes:0,firstContext:e}}else ro=ro.next=e;return t}var Sr=null;function km(e){Sr===null?Sr=[e]:Sr.push(e)}function Pv(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,km(t)):(n.next=o.next,o.next=n),t.interleaved=n,Fn(e,r)}function Fn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Ln=!1;function _m(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function qv(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function xn(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Kn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(K&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,Fn(e,n)}return o=r.interleaved,o===null?(t.next=t,km(r)):(t.next=o.next,o.next=t),r.interleaved=t,Fn(e,n)}function Cs(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,cm(e,n)}}function oh(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?o=a=i:a=a.next=i,n=n.next}while(n!==null);a===null?o=a=t:a=a.next=t}else o=a=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function cl(e,t,n,r){var o=e.updateQueue;Ln=!1;var a=o.firstBaseUpdate,i=o.lastBaseUpdate,s=o.shared.pending;if(s!==null){o.shared.pending=null;var l=s,u=l.next;l.next=null,i===null?a=u:i.next=u,i=l;var c=e.alternate;c!==null&&(c=c.updateQueue,s=c.lastBaseUpdate,s!==i&&(s===null?c.firstBaseUpdate=u:s.next=u,c.lastBaseUpdate=l))}if(a!==null){var d=o.baseState;i=0,c=u=l=null,s=a;do{var f=s.lane,m=s.eventTime;if((r&f)===f){c!==null&&(c=c.next={eventTime:m,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var b=e,v=s;switch(f=t,m=n,v.tag){case 1:if(b=v.payload,typeof b=="function"){d=b.call(m,d,f);break e}d=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=v.payload,f=typeof b=="function"?b.call(m,d,f):b,f==null)break e;d=ye({},d,f);break e;case 2:Ln=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,f=o.effects,f===null?o.effects=[s]:f.push(s))}else m={eventTime:m,lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},c===null?(u=c=m,l=d):c=c.next=m,i|=f;if(s=s.next,s===null){if(s=o.shared.pending,s===null)break;f=s,s=f.next,f.next=null,o.lastBaseUpdate=f,o.shared.pending=null}}while(1);if(c===null&&(l=d),o.baseState=l,o.firstBaseUpdate=u,o.lastBaseUpdate=c,t=o.shared.interleaved,t!==null){o=t;do i|=o.lane,o=o.next;while(o!==t)}else a===null&&(o.shared.lanes=0);Ir|=i,e.lanes=i,e.memoizedState=d}}function ah(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(P(191,o));o.call(r)}}}var Iv=new Pb.Component().refs;function Vd(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:ye({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ou={isMounted:function(e){return(e=e._reactInternals)?Lr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Xe(),o=Zn(e),a=xn(r,o);a.payload=t,n!=null&&(a.callback=n),t=Kn(e,a,o),t!==null&&(Dt(t,e,o,r),Cs(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Xe(),o=Zn(e),a=xn(r,o);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=Kn(e,a,o),t!==null&&(Dt(t,e,o,r),Cs(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Xe(),r=Zn(e),o=xn(n,r);o.tag=2,t!=null&&(o.callback=t),t=Kn(e,o,r),t!==null&&(Dt(t,e,r,n),Cs(t,e,r))}};function ih(e,t,n,r,o,a,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,i):t.prototype&&t.prototype.isPureReactComponent?!ni(n,r)||!ni(o,a):!0}function Rv(e,t,n){var r=!1,o=tr,a=t.contextType;return typeof a=="object"&&a!==null?a=Et(a):(o=ot(t)?Ar:Ue.current,r=t.contextTypes,a=(r=r!=null)?Fo(e,o):tr),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ou,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=a),t}function sh(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ou.enqueueReplaceState(t,t.state,null)}function Ld(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs=Iv,_m(e);var a=t.contextType;typeof a=="object"&&a!==null?o.context=Et(a):(a=ot(t)?Ar:Ue.current,o.context=Fo(e,a)),o.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Vd(e,t,a,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&ou.enqueueReplaceState(o,o.state,null),cl(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function na(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(P(309));var r=n.stateNode}if(!r)throw Error(P(147,e));var o=r,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(i){var s=o.refs;s===Iv&&(s=o.refs={}),i===null?delete s[a]:s[a]=i},t._stringRef=a,t)}if(typeof e!="string")throw Error(P(284));if(!n._owner)throw Error(P(290,e))}return e}function rs(e,t){throw e=Object.prototype.toString.call(t),Error(P(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function lh(e){var t=e._init;return t(e._payload)}function zv(e){function t(h,p){if(e){var g=h.deletions;g===null?(h.deletions=[p],h.flags|=16):g.push(p)}}function n(h,p){if(!e)return null;for(;p!==null;)t(h,p),p=p.sibling;return null}function r(h,p){for(h=new Map;p!==null;)p.key!==null?h.set(p.key,p):h.set(p.index,p),p=p.sibling;return h}function o(h,p){return h=Xn(h,p),h.index=0,h.sibling=null,h}function a(h,p,g){return h.index=g,e?(g=h.alternate,g!==null?(g=g.index,g<p?(h.flags|=2,p):g):(h.flags|=2,p)):(h.flags|=1048576,p)}function i(h){return e&&h.alternate===null&&(h.flags|=2),h}function s(h,p,g,x){return p===null||p.tag!==6?(p=kc(g,h.mode,x),p.return=h,p):(p=o(p,g),p.return=h,p)}function l(h,p,g,x){var T=g.type;return T===Yr?c(h,p,g.props.children,x,g.key):p!==null&&(p.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Vn&&lh(T)===p.type)?(x=o(p,g.props),x.ref=na(h,p,g),x.return=h,x):(x=As(g.type,g.key,g.props,null,h.mode,x),x.ref=na(h,p,g),x.return=h,x)}function u(h,p,g,x){return p===null||p.tag!==4||p.stateNode.containerInfo!==g.containerInfo||p.stateNode.implementation!==g.implementation?(p=_c(g,h.mode,x),p.return=h,p):(p=o(p,g.children||[]),p.return=h,p)}function c(h,p,g,x,T){return p===null||p.tag!==7?(p=Er(g,h.mode,x,T),p.return=h,p):(p=o(p,g),p.return=h,p)}function d(h,p,g){if(typeof p=="string"&&p!==""||typeof p=="number")return p=kc(""+p,h.mode,g),p.return=h,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Ui:return g=As(p.type,p.key,p.props,null,h.mode,g),g.ref=na(h,null,p),g.return=h,g;case Kr:return p=_c(p,h.mode,g),p.return=h,p;case Vn:var x=p._init;return d(h,x(p._payload),g)}if(ua(p)||Xo(p))return p=Er(p,h.mode,g,null),p.return=h,p;rs(h,p)}return null}function f(h,p,g,x){var T=p!==null?p.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return T!==null?null:s(h,p,""+g,x);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ui:return g.key===T?l(h,p,g,x):null;case Kr:return g.key===T?u(h,p,g,x):null;case Vn:return T=g._init,f(h,p,T(g._payload),x)}if(ua(g)||Xo(g))return T!==null?null:c(h,p,g,x,null);rs(h,g)}return null}function m(h,p,g,x,T){if(typeof x=="string"&&x!==""||typeof x=="number")return h=h.get(g)||null,s(p,h,""+x,T);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ui:return h=h.get(x.key===null?g:x.key)||null,l(p,h,x,T);case Kr:return h=h.get(x.key===null?g:x.key)||null,u(p,h,x,T);case Vn:var A=x._init;return m(h,p,g,A(x._payload),T)}if(ua(x)||Xo(x))return h=h.get(g)||null,c(p,h,x,T,null);rs(p,x)}return null}function b(h,p,g,x){for(var T=null,A=null,E=p,q=p=0,B=null;E!==null&&q<g.length;q++){E.index>q?(B=E,E=null):B=E.sibling;var j=f(h,E,g[q],x);if(j===null){E===null&&(E=B);break}e&&E&&j.alternate===null&&t(h,E),p=a(j,p,q),A===null?T=j:A.sibling=j,A=j,E=B}if(q===g.length)return n(h,E),me&&mr(h,q),T;if(E===null){for(;q<g.length;q++)E=d(h,g[q],x),E!==null&&(p=a(E,p,q),A===null?T=E:A.sibling=E,A=E);return me&&mr(h,q),T}for(E=r(h,E);q<g.length;q++)B=m(E,h,q,g[q],x),B!==null&&(e&&B.alternate!==null&&E.delete(B.key===null?q:B.key),p=a(B,p,q),A===null?T=B:A.sibling=B,A=B);return e&&E.forEach(function(_e){return t(h,_e)}),me&&mr(h,q),T}function v(h,p,g,x){var T=Xo(g);if(typeof T!="function")throw Error(P(150));if(g=T.call(g),g==null)throw Error(P(151));for(var A=T=null,E=p,q=p=0,B=null,j=g.next();E!==null&&!j.done;q++,j=g.next()){E.index>q?(B=E,E=null):B=E.sibling;var _e=f(h,E,j.value,x);if(_e===null){E===null&&(E=B);break}e&&E&&_e.alternate===null&&t(h,E),p=a(_e,p,q),A===null?T=_e:A.sibling=_e,A=_e,E=B}if(j.done)return n(h,E),me&&mr(h,q),T;if(E===null){for(;!j.done;q++,j=g.next())j=d(h,j.value,x),j!==null&&(p=a(j,p,q),A===null?T=j:A.sibling=j,A=j);return me&&mr(h,q),T}for(E=r(h,E);!j.done;q++,j=g.next())j=m(E,h,q,j.value,x),j!==null&&(e&&j.alternate!==null&&E.delete(j.key===null?q:j.key),p=a(j,p,q),A===null?T=j:A.sibling=j,A=j);return e&&E.forEach(function(Ve){return t(h,Ve)}),me&&mr(h,q),T}function C(h,p,g,x){if(typeof g=="object"&&g!==null&&g.type===Yr&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Ui:e:{for(var T=g.key,A=p;A!==null;){if(A.key===T){if(T=g.type,T===Yr){if(A.tag===7){n(h,A.sibling),p=o(A,g.props.children),p.return=h,h=p;break e}}else if(A.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Vn&&lh(T)===A.type){n(h,A.sibling),p=o(A,g.props),p.ref=na(h,A,g),p.return=h,h=p;break e}n(h,A);break}else t(h,A);A=A.sibling}g.type===Yr?(p=Er(g.props.children,h.mode,x,g.key),p.return=h,h=p):(x=As(g.type,g.key,g.props,null,h.mode,x),x.ref=na(h,p,g),x.return=h,h=x)}return i(h);case Kr:e:{for(A=g.key;p!==null;){if(p.key===A)if(p.tag===4&&p.stateNode.containerInfo===g.containerInfo&&p.stateNode.implementation===g.implementation){n(h,p.sibling),p=o(p,g.children||[]),p.return=h,h=p;break e}else{n(h,p);break}else t(h,p);p=p.sibling}p=_c(g,h.mode,x),p.return=h,h=p}return i(h);case Vn:return A=g._init,C(h,p,A(g._payload),x)}if(ua(g))return b(h,p,g,x);if(Xo(g))return v(h,p,g,x);rs(h,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,p!==null&&p.tag===6?(n(h,p.sibling),p=o(p,g),p.return=h,h=p):(n(h,p),p=kc(g,h.mode,x),p.return=h,h=p),i(h)):n(h,p)}return C}var Ao=zv(!0),Mv=zv(!1),Si={},ln=or(Si),ii=or(Si),si=or(Si);function xr(e){if(e===Si)throw Error(P(174));return e}function Tm(e,t){switch(ie(si,t),ie(ii,e),ie(ln,Si),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:gd(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=gd(t,e)}ue(ln),ie(ln,t)}function Po(){ue(ln),ue(ii),ue(si)}function Vv(e){xr(si.current);var t=xr(ln.current),n=gd(t,e.type);t!==n&&(ie(ii,e),ie(ln,n))}function Fm(e){ii.current===e&&(ue(ln),ue(ii))}var ge=or(0);function dl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var bc=[];function Em(){for(var e=0;e<bc.length;e++)bc[e]._workInProgressVersionPrimary=null;bc.length=0}var ks=An.ReactCurrentDispatcher,vc=An.ReactCurrentBatchConfig,qr=0,he=null,Pe=null,Re=null,fl=!1,Aa=!1,li=0,BP=0;function De(){throw Error(P(321))}function Am(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!$t(e[n],t[n]))return!1;return!0}function Pm(e,t,n,r,o,a){if(qr=a,he=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ks.current=e===null||e.memoizedState===null?WP:HP,e=n(r,o),Aa){a=0;do{if(Aa=!1,li=0,25<=a)throw Error(P(301));a+=1,Re=Pe=null,t.updateQueue=null,ks.current=UP,e=n(r,o)}while(Aa)}if(ks.current=ml,t=Pe!==null&&Pe.next!==null,qr=0,Re=Pe=he=null,fl=!1,t)throw Error(P(300));return e}function qm(){var e=li!==0;return li=0,e}function Zt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Re===null?he.memoizedState=Re=e:Re=Re.next=e,Re}function At(){if(Pe===null){var e=he.alternate;e=e!==null?e.memoizedState:null}else e=Pe.next;var t=Re===null?he.memoizedState:Re.next;if(t!==null)Re=t,Pe=e;else{if(e===null)throw Error(P(310));Pe=e,e={memoizedState:Pe.memoizedState,baseState:Pe.baseState,baseQueue:Pe.baseQueue,queue:Pe.queue,next:null},Re===null?he.memoizedState=Re=e:Re=Re.next=e}return Re}function ui(e,t){return typeof t=="function"?t(e):t}function wc(e){var t=At(),n=t.queue;if(n===null)throw Error(P(311));n.lastRenderedReducer=e;var r=Pe,o=r.baseQueue,a=n.pending;if(a!==null){if(o!==null){var i=o.next;o.next=a.next,a.next=i}r.baseQueue=o=a,n.pending=null}if(o!==null){a=o.next,r=r.baseState;var s=i=null,l=null,u=a;do{var c=u.lane;if((qr&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var d={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(s=l=d,i=r):l=l.next=d,he.lanes|=c,Ir|=c}u=u.next}while(u!==null&&u!==a);l===null?i=r:l.next=s,$t(r,t.memoizedState)||(nt=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=l,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do a=o.lane,he.lanes|=a,Ir|=a,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Sc(e){var t=At(),n=t.queue;if(n===null)throw Error(P(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,a=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do a=e(a,i.action),i=i.next;while(i!==o);$t(a,t.memoizedState)||(nt=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function Lv(){}function jv(e,t){var n=he,r=At(),o=t(),a=!$t(r.memoizedState,o);if(a&&(r.memoizedState=o,nt=!0),r=r.queue,Im(Ov.bind(null,n,r,e),[e]),r.getSnapshot!==t||a||Re!==null&&Re.memoizedState.tag&1){if(n.flags|=2048,ci(9,Bv.bind(null,n,r,o,t),void 0,null),ze===null)throw Error(P(349));(qr&30)!==0||Nv(n,t,o)}return o}function Nv(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=he.updateQueue,t===null?(t={lastEffect:null,stores:null},he.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Bv(e,t,n,r){t.value=n,t.getSnapshot=r,Dv(t)&&$v(e)}function Ov(e,t,n){return n(function(){Dv(t)&&$v(e)})}function Dv(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!$t(e,n)}catch{return!0}}function $v(e){var t=Fn(e,1);t!==null&&Dt(t,e,1,-1)}function uh(e){var t=Zt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ui,lastRenderedState:e},t.queue=e,e=e.dispatch=$P.bind(null,he,e),[t.memoizedState,e]}function ci(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=he.updateQueue,t===null?(t={lastEffect:null,stores:null},he.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Wv(){return At().memoizedState}function _s(e,t,n,r){var o=Zt();he.flags|=e,o.memoizedState=ci(1|t,n,void 0,r===void 0?null:r)}function au(e,t,n,r){var o=At();r=r===void 0?null:r;var a=void 0;if(Pe!==null){var i=Pe.memoizedState;if(a=i.destroy,r!==null&&Am(r,i.deps)){o.memoizedState=ci(t,n,a,r);return}}he.flags|=e,o.memoizedState=ci(1|t,n,a,r)}function ch(e,t){return _s(8390656,8,e,t)}function Im(e,t){return au(2048,8,e,t)}function Hv(e,t){return au(4,2,e,t)}function Uv(e,t){return au(4,4,e,t)}function Gv(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Kv(e,t,n){return n=n!=null?n.concat([e]):null,au(4,4,Gv.bind(null,t,e),n)}function Rm(){}function Yv(e,t){var n=At();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Am(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Zv(e,t){var n=At();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Am(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Xv(e,t,n){return(qr&21)===0?(e.baseState&&(e.baseState=!1,nt=!0),e.memoizedState=n):($t(n,t)||(n=ev(),he.lanes|=n,Ir|=n,e.baseState=!0),t)}function OP(e,t){var n=te;te=n!==0&&4>n?n:4,e(!0);var r=vc.transition;vc.transition={};try{e(!1),t()}finally{te=n,vc.transition=r}}function Qv(){return At().memoizedState}function DP(e,t,n){var r=Zn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Jv(e))e2(t,n);else if(n=Pv(e,t,n,r),n!==null){var o=Xe();Dt(n,e,r,o),t2(n,t,r)}}function $P(e,t,n){var r=Zn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Jv(e))e2(t,o);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var i=t.lastRenderedState,s=a(i,n);if(o.hasEagerState=!0,o.eagerState=s,$t(s,i)){var l=t.interleaved;l===null?(o.next=o,km(t)):(o.next=l.next,l.next=o),t.interleaved=o;return}}catch{}finally{}n=Pv(e,t,o,r),n!==null&&(o=Xe(),Dt(n,e,r,o),t2(n,t,r))}}function Jv(e){var t=e.alternate;return e===he||t!==null&&t===he}function e2(e,t){Aa=fl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function t2(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,cm(e,n)}}var ml={readContext:Et,useCallback:De,useContext:De,useEffect:De,useImperativeHandle:De,useInsertionEffect:De,useLayoutEffect:De,useMemo:De,useReducer:De,useRef:De,useState:De,useDebugValue:De,useDeferredValue:De,useTransition:De,useMutableSource:De,useSyncExternalStore:De,useId:De,unstable_isNewReconciler:!1},WP={readContext:Et,useCallback:function(e,t){return Zt().memoizedState=[e,t===void 0?null:t],e},useContext:Et,useEffect:ch,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,_s(4194308,4,Gv.bind(null,t,e),n)},useLayoutEffect:function(e,t){return _s(4194308,4,e,t)},useInsertionEffect:function(e,t){return _s(4,2,e,t)},useMemo:function(e,t){var n=Zt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Zt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=DP.bind(null,he,e),[r.memoizedState,e]},useRef:function(e){var t=Zt();return e={current:e},t.memoizedState=e},useState:uh,useDebugValue:Rm,useDeferredValue:function(e){return Zt().memoizedState=e},useTransition:function(){var e=uh(!1),t=e[0];return e=OP.bind(null,e[1]),Zt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=he,o=Zt();if(me){if(n===void 0)throw Error(P(407));n=n()}else{if(n=t(),ze===null)throw Error(P(349));(qr&30)!==0||Nv(r,t,n)}o.memoizedState=n;var a={value:n,getSnapshot:t};return o.queue=a,ch(Ov.bind(null,r,a,e),[e]),r.flags|=2048,ci(9,Bv.bind(null,r,a,n,t),void 0,null),n},useId:function(){var e=Zt(),t=ze.identifierPrefix;if(me){var n=Sn,r=wn;n=(r&~(1<<32-Ot(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=li++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=BP++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},HP={readContext:Et,useCallback:Yv,useContext:Et,useEffect:Im,useImperativeHandle:Kv,useInsertionEffect:Hv,useLayoutEffect:Uv,useMemo:Zv,useReducer:wc,useRef:Wv,useState:function(){return wc(ui)},useDebugValue:Rm,useDeferredValue:function(e){var t=At();return Xv(t,Pe.memoizedState,e)},useTransition:function(){var e=wc(ui)[0],t=At().memoizedState;return[e,t]},useMutableSource:Lv,useSyncExternalStore:jv,useId:Qv,unstable_isNewReconciler:!1},UP={readContext:Et,useCallback:Yv,useContext:Et,useEffect:Im,useImperativeHandle:Kv,useInsertionEffect:Hv,useLayoutEffect:Uv,useMemo:Zv,useReducer:Sc,useRef:Wv,useState:function(){return Sc(ui)},useDebugValue:Rm,useDeferredValue:function(e){var t=At();return Pe===null?t.memoizedState=e:Xv(t,Pe.memoizedState,e)},useTransition:function(){var e=Sc(ui)[0],t=At().memoizedState;return[e,t]},useMutableSource:Lv,useSyncExternalStore:jv,useId:Qv,unstable_isNewReconciler:!1};function qo(e,t){try{var n="",r=t;do n+=wA(r),r=r.return;while(r);var o=n}catch(a){o=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:o,digest:null}}function xc(e,t,n){return{value:e,source:null,stack:n!=null?n:null,digest:t!=null?t:null}}function jd(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var GP=typeof WeakMap=="function"?WeakMap:Map;function n2(e,t,n){n=xn(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){gl||(gl=!0,Kd=r),jd(e,t)},n}function r2(e,t,n){n=xn(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){jd(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){jd(e,t),typeof r!="function"&&(Yn===null?Yn=new Set([this]):Yn.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function dh(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new GP;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=sq.bind(null,e,t,n),t.then(e,e))}function fh(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function mh(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=xn(-1,1),t.tag=2,Kn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var KP=An.ReactCurrentOwner,nt=!1;function Ke(e,t,n,r){t.child=e===null?Mv(t,null,n,r):Ao(t,e.child,n,r)}function ph(e,t,n,r,o){n=n.render;var a=t.ref;return wo(t,o),r=Pm(e,t,n,r,a,o),n=qm(),e!==null&&!nt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,En(e,t,o)):(me&&n&&bm(t),t.flags|=1,Ke(e,t,r,o),t.child)}function gh(e,t,n,r,o){if(e===null){var a=n.type;return typeof a=="function"&&!Om(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,o2(e,t,a,r,o)):(e=As(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&o)===0){var i=a.memoizedProps;if(n=n.compare,n=n!==null?n:ni,n(i,r)&&e.ref===t.ref)return En(e,t,o)}return t.flags|=1,e=Xn(a,r),e.ref=t.ref,e.return=t,t.child=e}function o2(e,t,n,r,o){if(e!==null){var a=e.memoizedProps;if(ni(a,r)&&e.ref===t.ref)if(nt=!1,t.pendingProps=r=a,(e.lanes&o)!==0)(e.flags&131072)!==0&&(nt=!0);else return t.lanes=e.lanes,En(e,t,o)}return Nd(e,t,n,r,o)}function a2(e,t,n){var r=t.pendingProps,o=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ie(ao,ct),ct|=n;else{if((n&1073741824)===0)return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ie(ao,ct),ct|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:n,ie(ao,ct),ct|=r}else a!==null?(r=a.baseLanes|n,t.memoizedState=null):r=n,ie(ao,ct),ct|=r;return Ke(e,t,o,n),t.child}function i2(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Nd(e,t,n,r,o){var a=ot(n)?Ar:Ue.current;return a=Fo(t,a),wo(t,o),n=Pm(e,t,n,r,a,o),r=qm(),e!==null&&!nt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,En(e,t,o)):(me&&r&&bm(t),t.flags|=1,Ke(e,t,n,o),t.child)}function hh(e,t,n,r,o){if(ot(n)){var a=!0;al(t)}else a=!1;if(wo(t,o),t.stateNode===null)Ts(e,t),Rv(t,n,r),Ld(t,n,r,o),r=!0;else if(e===null){var i=t.stateNode,s=t.memoizedProps;i.props=s;var l=i.context,u=n.contextType;typeof u=="object"&&u!==null?u=Et(u):(u=ot(n)?Ar:Ue.current,u=Fo(t,u));var c=n.getDerivedStateFromProps,d=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function";d||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==r||l!==u)&&sh(t,i,r,u),Ln=!1;var f=t.memoizedState;i.state=f,cl(t,r,i,o),l=t.memoizedState,s!==r||f!==l||rt.current||Ln?(typeof c=="function"&&(Vd(t,n,c,r),l=t.memoizedState),(s=Ln||ih(t,n,s,r,f,l,u))?(d||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),i.props=r,i.state=l,i.context=u,r=s):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,qv(e,t),s=t.memoizedProps,u=t.type===t.elementType?s:Vt(t.type,s),i.props=u,d=t.pendingProps,f=i.context,l=n.contextType,typeof l=="object"&&l!==null?l=Et(l):(l=ot(n)?Ar:Ue.current,l=Fo(t,l));var m=n.getDerivedStateFromProps;(c=typeof m=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==d||f!==l)&&sh(t,i,r,l),Ln=!1,f=t.memoizedState,i.state=f,cl(t,r,i,o);var b=t.memoizedState;s!==d||f!==b||rt.current||Ln?(typeof m=="function"&&(Vd(t,n,m,r),b=t.memoizedState),(u=Ln||ih(t,n,u,r,f,b,l)||!1)?(c||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,b,l),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,b,l)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=b),i.props=r,i.state=b,i.context=l,r=u):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return Bd(e,t,n,r,a,o)}function Bd(e,t,n,r,o,a){i2(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return o&&th(t,n,!1),En(e,t,a);r=t.stateNode,KP.current=t;var s=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Ao(t,e.child,null,a),t.child=Ao(t,null,s,a)):Ke(e,t,s,a),t.memoizedState=r.state,o&&th(t,n,!0),t.child}function s2(e){var t=e.stateNode;t.pendingContext?eh(e,t.pendingContext,t.pendingContext!==t.context):t.context&&eh(e,t.context,!1),Tm(e,t.containerInfo)}function yh(e,t,n,r,o){return Eo(),wm(o),t.flags|=256,Ke(e,t,n,r),t.child}var Od={dehydrated:null,treeContext:null,retryLane:0};function Dd(e){return{baseLanes:e,cachePool:null,transitions:null}}function l2(e,t,n){var r=t.pendingProps,o=ge.current,a=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(o&2)!==0),s?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),ie(ge,o&1),e===null)return zd(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=r.children,e=r.fallback,a?(r=t.mode,a=t.child,i={mode:"hidden",children:i},(r&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=i):a=lu(i,r,0,null),e=Er(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Dd(n),t.memoizedState=Od,e):zm(t,i));if(o=e.memoizedState,o!==null&&(s=o.dehydrated,s!==null))return YP(e,t,i,r,s,o,n);if(a){a=r.fallback,i=t.mode,o=e.child,s=o.sibling;var l={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=l,t.deletions=null):(r=Xn(o,l),r.subtreeFlags=o.subtreeFlags&14680064),s!==null?a=Xn(s,a):(a=Er(a,i,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,i=e.child.memoizedState,i=i===null?Dd(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},a.memoizedState=i,a.childLanes=e.childLanes&~n,t.memoizedState=Od,r}return a=e.child,e=a.sibling,r=Xn(a,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function zm(e,t){return t=lu({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function os(e,t,n,r){return r!==null&&wm(r),Ao(t,e.child,null,n),e=zm(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function YP(e,t,n,r,o,a,i){if(n)return t.flags&256?(t.flags&=-257,r=xc(Error(P(422))),os(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=r.fallback,o=t.mode,r=lu({mode:"visible",children:r.children},o,0,null),a=Er(a,o,i,null),a.flags|=2,r.return=t,a.return=t,r.sibling=a,t.child=r,(t.mode&1)!==0&&Ao(t,e.child,null,i),t.child.memoizedState=Dd(i),t.memoizedState=Od,a);if((t.mode&1)===0)return os(e,t,i,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var s=r.dgst;return r=s,a=Error(P(419)),r=xc(a,r,void 0),os(e,t,i,r)}if(s=(i&e.childLanes)!==0,nt||s){if(r=ze,r!==null){switch(i&-i){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|i))!==0?0:o,o!==0&&o!==a.retryLane&&(a.retryLane=o,Fn(e,o),Dt(r,e,o,-1))}return Bm(),r=xc(Error(P(421))),os(e,t,i,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=lq.bind(null,e),o._reactRetry=t,null):(e=a.treeContext,dt=Gn(o.nextSibling),pt=t,me=!0,jt=null,e!==null&&(Ct[kt++]=wn,Ct[kt++]=Sn,Ct[kt++]=Pr,wn=e.id,Sn=e.overflow,Pr=t),t=zm(t,r.children),t.flags|=4096,t)}function bh(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Md(e.return,t,n)}function Cc(e,t,n,r,o){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=o)}function u2(e,t,n){var r=t.pendingProps,o=r.revealOrder,a=r.tail;if(Ke(e,t,r.children,n),r=ge.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&bh(e,n,t);else if(e.tag===19)bh(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ie(ge,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&dl(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),Cc(t,!1,o,n,a);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&dl(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}Cc(t,!0,n,null,a);break;case"together":Cc(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ts(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function En(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ir|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(P(153));if(t.child!==null){for(e=t.child,n=Xn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Xn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ZP(e,t,n){switch(t.tag){case 3:s2(t),Eo();break;case 5:Vv(t);break;case 1:ot(t.type)&&al(t);break;case 4:Tm(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;ie(ll,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(ie(ge,ge.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?l2(e,t,n):(ie(ge,ge.current&1),e=En(e,t,n),e!==null?e.sibling:null);ie(ge,ge.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return u2(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),ie(ge,ge.current),r)break;return null;case 22:case 23:return t.lanes=0,a2(e,t,n)}return En(e,t,n)}var c2,$d,d2,f2;c2=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};$d=function(){};d2=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,xr(ln.current);var a=null;switch(n){case"input":o=dd(e,o),r=dd(e,r),a=[];break;case"select":o=ye({},o,{value:void 0}),r=ye({},r,{value:void 0}),a=[];break;case"textarea":o=pd(e,o),r=pd(e,r),a=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=rl)}hd(n,r);var i;n=null;for(u in o)if(!r.hasOwnProperty(u)&&o.hasOwnProperty(u)&&o[u]!=null)if(u==="style"){var s=o[u];for(i in s)s.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ya.hasOwnProperty(u)?a||(a=[]):(a=a||[]).push(u,null));for(u in r){var l=r[u];if(s=o!=null?o[u]:void 0,r.hasOwnProperty(u)&&l!==s&&(l!=null||s!=null))if(u==="style")if(s){for(i in s)!s.hasOwnProperty(i)||l&&l.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in l)l.hasOwnProperty(i)&&s[i]!==l[i]&&(n||(n={}),n[i]=l[i])}else n||(a||(a=[]),a.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,s=s?s.__html:void 0,l!=null&&s!==l&&(a=a||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(a=a||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ya.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&se("scroll",e),a||s===l||(a=[])):(a=a||[]).push(u,l))}n&&(a=a||[]).push("style",n);var u=a;(t.updateQueue=u)&&(t.flags|=4)}};f2=function(e,t,n,r){n!==r&&(t.flags|=4)};function ra(e,t){if(!me)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function $e(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function XP(e,t,n){var r=t.pendingProps;switch(vm(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(t),null;case 1:return ot(t.type)&&ol(),$e(t),null;case 3:return r=t.stateNode,Po(),ue(rt),ue(Ue),Em(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(ns(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,jt!==null&&(Xd(jt),jt=null))),$d(e,t),$e(t),null;case 5:Fm(t);var o=xr(si.current);if(n=t.type,e!==null&&t.stateNode!=null)d2(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(P(166));return $e(t),null}if(e=xr(ln.current),ns(t)){r=t.stateNode,n=t.type;var a=t.memoizedProps;switch(r[en]=t,r[ai]=a,e=(t.mode&1)!==0,n){case"dialog":se("cancel",r),se("close",r);break;case"iframe":case"object":case"embed":se("load",r);break;case"video":case"audio":for(o=0;o<da.length;o++)se(da[o],r);break;case"source":se("error",r);break;case"img":case"image":case"link":se("error",r),se("load",r);break;case"details":se("toggle",r);break;case"input":Fg(r,a),se("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},se("invalid",r);break;case"textarea":Ag(r,a),se("invalid",r)}hd(n,a),o=null;for(var i in a)if(a.hasOwnProperty(i)){var s=a[i];i==="children"?typeof s=="string"?r.textContent!==s&&(a.suppressHydrationWarning!==!0&&ts(r.textContent,s,e),o=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(a.suppressHydrationWarning!==!0&&ts(r.textContent,s,e),o=["children",""+s]):Ya.hasOwnProperty(i)&&s!=null&&i==="onScroll"&&se("scroll",r)}switch(n){case"input":Gi(r),Eg(r,a,!0);break;case"textarea":Gi(r),Pg(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=rl)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Nb(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[en]=t,e[ai]=r,c2(e,t,!1,!1),t.stateNode=e;e:{switch(i=yd(n,r),n){case"dialog":se("cancel",e),se("close",e),o=r;break;case"iframe":case"object":case"embed":se("load",e),o=r;break;case"video":case"audio":for(o=0;o<da.length;o++)se(da[o],e);o=r;break;case"source":se("error",e),o=r;break;case"img":case"image":case"link":se("error",e),se("load",e),o=r;break;case"details":se("toggle",e),o=r;break;case"input":Fg(e,r),o=dd(e,r),se("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=ye({},r,{value:void 0}),se("invalid",e);break;case"textarea":Ag(e,r),o=pd(e,r),se("invalid",e);break;default:o=r}hd(n,o),s=o;for(a in s)if(s.hasOwnProperty(a)){var l=s[a];a==="style"?Db(e,l):a==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Bb(e,l)):a==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Za(e,l):typeof l=="number"&&Za(e,""+l):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Ya.hasOwnProperty(a)?l!=null&&a==="onScroll"&&se("scroll",e):l!=null&&om(e,a,l,i))}switch(n){case"input":Gi(e),Eg(e,r,!1);break;case"textarea":Gi(e),Pg(e);break;case"option":r.value!=null&&e.setAttribute("value",""+er(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?ho(e,!!r.multiple,a,!1):r.defaultValue!=null&&ho(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=rl)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return $e(t),null;case 6:if(e&&t.stateNode!=null)f2(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(P(166));if(n=xr(si.current),xr(ln.current),ns(t)){if(r=t.stateNode,n=t.memoizedProps,r[en]=t,(a=r.nodeValue!==n)&&(e=pt,e!==null))switch(e.tag){case 3:ts(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ts(r.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[en]=t,t.stateNode=r}return $e(t),null;case 13:if(ue(ge),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(me&&dt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Av(),Eo(),t.flags|=98560,a=!1;else if(a=ns(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(P(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(P(317));a[en]=t}else Eo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;$e(t),a=!1}else jt!==null&&(Xd(jt),jt=null),a=!0;if(!a)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(ge.current&1)!==0?qe===0&&(qe=3):Bm())),t.updateQueue!==null&&(t.flags|=4),$e(t),null);case 4:return Po(),$d(e,t),e===null&&ri(t.stateNode.containerInfo),$e(t),null;case 10:return Cm(t.type._context),$e(t),null;case 17:return ot(t.type)&&ol(),$e(t),null;case 19:if(ue(ge),a=t.memoizedState,a===null)return $e(t),null;if(r=(t.flags&128)!==0,i=a.rendering,i===null)if(r)ra(a,!1);else{if(qe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=dl(e),i!==null){for(t.flags|=128,ra(a,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)a=n,e=r,a.flags&=14680066,i=a.alternate,i===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,a.type=i.type,e=i.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ie(ge,ge.current&1|2),t.child}e=e.sibling}a.tail!==null&&xe()>Io&&(t.flags|=128,r=!0,ra(a,!1),t.lanes=4194304)}else{if(!r)if(e=dl(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),ra(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!me)return $e(t),null}else 2*xe()-a.renderingStartTime>Io&&n!==1073741824&&(t.flags|=128,r=!0,ra(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(n=a.last,n!==null?n.sibling=i:t.child=i,a.last=i)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=xe(),t.sibling=null,n=ge.current,ie(ge,r?n&1|2:n&1),t):($e(t),null);case 22:case 23:return Nm(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(ct&1073741824)!==0&&($e(t),t.subtreeFlags&6&&(t.flags|=8192)):$e(t),null;case 24:return null;case 25:return null}throw Error(P(156,t.tag))}function QP(e,t){switch(vm(t),t.tag){case 1:return ot(t.type)&&ol(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Po(),ue(rt),ue(Ue),Em(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Fm(t),null;case 13:if(ue(ge),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(P(340));Eo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ue(ge),null;case 4:return Po(),null;case 10:return Cm(t.type._context),null;case 22:case 23:return Nm(),null;case 24:return null;default:return null}}var as=!1,He=!1,JP=typeof WeakSet=="function"?WeakSet:Set,V=null;function oo(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){be(e,t,r)}else n.current=null}function Wd(e,t,n){try{n()}catch(r){be(e,t,r)}}var vh=!1;function eq(e,t){if(Fd=el,e=hv(),ym(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var i=0,s=-1,l=-1,u=0,c=0,d=e,f=null;t:for(;;){for(var m;d!==n||o!==0&&d.nodeType!==3||(s=i+o),d!==a||r!==0&&d.nodeType!==3||(l=i+r),d.nodeType===3&&(i+=d.nodeValue.length),(m=d.firstChild)!==null;)f=d,d=m;for(;;){if(d===e)break t;if(f===n&&++u===o&&(s=i),f===a&&++c===r&&(l=i),(m=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=m}n=s===-1||l===-1?null:{start:s,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ed={focusedElem:e,selectionRange:n},el=!1,V=t;V!==null;)if(t=V,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,V=e;else for(;V!==null;){t=V;try{var b=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(b!==null){var v=b.memoizedProps,C=b.memoizedState,h=t.stateNode,p=h.getSnapshotBeforeUpdate(t.elementType===t.type?v:Vt(t.type,v),C);h.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var g=t.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(P(163))}}catch(x){be(t,t.return,x)}if(e=t.sibling,e!==null){e.return=t.return,V=e;break}V=t.return}return b=vh,vh=!1,b}function Pa(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var a=o.destroy;o.destroy=void 0,a!==void 0&&Wd(t,n,a)}o=o.next}while(o!==r)}}function iu(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Hd(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function m2(e){var t=e.alternate;t!==null&&(e.alternate=null,m2(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[en],delete t[ai],delete t[qd],delete t[VP],delete t[LP])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function p2(e){return e.tag===5||e.tag===3||e.tag===4}function wh(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||p2(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ud(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=rl));else if(r!==4&&(e=e.child,e!==null))for(Ud(e,t,n),e=e.sibling;e!==null;)Ud(e,t,n),e=e.sibling}function Gd(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Gd(e,t,n),e=e.sibling;e!==null;)Gd(e,t,n),e=e.sibling}var je=null,Lt=!1;function Rn(e,t,n){for(n=n.child;n!==null;)g2(e,t,n),n=n.sibling}function g2(e,t,n){if(sn&&typeof sn.onCommitFiberUnmount=="function")try{sn.onCommitFiberUnmount(Ql,n)}catch{}switch(n.tag){case 5:He||oo(n,t);case 6:var r=je,o=Lt;je=null,Rn(e,t,n),je=r,Lt=o,je!==null&&(Lt?(e=je,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):je.removeChild(n.stateNode));break;case 18:je!==null&&(Lt?(e=je,n=n.stateNode,e.nodeType===8?hc(e.parentNode,n):e.nodeType===1&&hc(e,n),ei(e)):hc(je,n.stateNode));break;case 4:r=je,o=Lt,je=n.stateNode.containerInfo,Lt=!0,Rn(e,t,n),je=r,Lt=o;break;case 0:case 11:case 14:case 15:if(!He&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var a=o,i=a.destroy;a=a.tag,i!==void 0&&((a&2)!==0||(a&4)!==0)&&Wd(n,t,i),o=o.next}while(o!==r)}Rn(e,t,n);break;case 1:if(!He&&(oo(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){be(n,t,s)}Rn(e,t,n);break;case 21:Rn(e,t,n);break;case 22:n.mode&1?(He=(r=He)||n.memoizedState!==null,Rn(e,t,n),He=r):Rn(e,t,n);break;default:Rn(e,t,n)}}function Sh(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new JP),t.forEach(function(r){var o=uq.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function Mt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var a=e,i=t,s=i;e:for(;s!==null;){switch(s.tag){case 5:je=s.stateNode,Lt=!1;break e;case 3:je=s.stateNode.containerInfo,Lt=!0;break e;case 4:je=s.stateNode.containerInfo,Lt=!0;break e}s=s.return}if(je===null)throw Error(P(160));g2(a,i,o),je=null,Lt=!1;var l=o.alternate;l!==null&&(l.return=null),o.return=null}catch(u){be(o,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)h2(t,e),t=t.sibling}function h2(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Mt(t,e),Kt(e),r&4){try{Pa(3,e,e.return),iu(3,e)}catch(v){be(e,e.return,v)}try{Pa(5,e,e.return)}catch(v){be(e,e.return,v)}}break;case 1:Mt(t,e),Kt(e),r&512&&n!==null&&oo(n,n.return);break;case 5:if(Mt(t,e),Kt(e),r&512&&n!==null&&oo(n,n.return),e.flags&32){var o=e.stateNode;try{Za(o,"")}catch(v){be(e,e.return,v)}}if(r&4&&(o=e.stateNode,o!=null)){var a=e.memoizedProps,i=n!==null?n.memoizedProps:a,s=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{s==="input"&&a.type==="radio"&&a.name!=null&&Lb(o,a),yd(s,i);var u=yd(s,a);for(i=0;i<l.length;i+=2){var c=l[i],d=l[i+1];c==="style"?Db(o,d):c==="dangerouslySetInnerHTML"?Bb(o,d):c==="children"?Za(o,d):om(o,c,d,u)}switch(s){case"input":fd(o,a);break;case"textarea":jb(o,a);break;case"select":var f=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!a.multiple;var m=a.value;m!=null?ho(o,!!a.multiple,m,!1):f!==!!a.multiple&&(a.defaultValue!=null?ho(o,!!a.multiple,a.defaultValue,!0):ho(o,!!a.multiple,a.multiple?[]:"",!1))}o[ai]=a}catch(v){be(e,e.return,v)}}break;case 6:if(Mt(t,e),Kt(e),r&4){if(e.stateNode===null)throw Error(P(162));o=e.stateNode,a=e.memoizedProps;try{o.nodeValue=a}catch(v){be(e,e.return,v)}}break;case 3:if(Mt(t,e),Kt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{ei(t.containerInfo)}catch(v){be(e,e.return,v)}break;case 4:Mt(t,e),Kt(e);break;case 13:Mt(t,e),Kt(e),o=e.child,o.flags&8192&&(a=o.memoizedState!==null,o.stateNode.isHidden=a,!a||o.alternate!==null&&o.alternate.memoizedState!==null||(Lm=xe())),r&4&&Sh(e);break;case 22:if(c=n!==null&&n.memoizedState!==null,e.mode&1?(He=(u=He)||c,Mt(t,e),He=u):Mt(t,e),Kt(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!c&&(e.mode&1)!==0)for(V=e,c=e.child;c!==null;){for(d=V=c;V!==null;){switch(f=V,m=f.child,f.tag){case 0:case 11:case 14:case 15:Pa(4,f,f.return);break;case 1:oo(f,f.return);var b=f.stateNode;if(typeof b.componentWillUnmount=="function"){r=f,n=f.return;try{t=r,b.props=t.memoizedProps,b.state=t.memoizedState,b.componentWillUnmount()}catch(v){be(r,n,v)}}break;case 5:oo(f,f.return);break;case 22:if(f.memoizedState!==null){Ch(d);continue}}m!==null?(m.return=f,V=m):Ch(d)}c=c.sibling}e:for(c=null,d=e;;){if(d.tag===5){if(c===null){c=d;try{o=d.stateNode,u?(a=o.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(s=d.stateNode,l=d.memoizedProps.style,i=l!=null&&l.hasOwnProperty("display")?l.display:null,s.style.display=Ob("display",i))}catch(v){be(e,e.return,v)}}}else if(d.tag===6){if(c===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(v){be(e,e.return,v)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===e)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===e)break e;for(;d.sibling===null;){if(d.return===null||d.return===e)break e;c===d&&(c=null),d=d.return}c===d&&(c=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:Mt(t,e),Kt(e),r&4&&Sh(e);break;case 21:break;default:Mt(t,e),Kt(e)}}function Kt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(p2(n)){var r=n;break e}n=n.return}throw Error(P(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(Za(o,""),r.flags&=-33);var a=wh(e);Gd(e,a,o);break;case 3:case 4:var i=r.stateNode.containerInfo,s=wh(e);Ud(e,s,i);break;default:throw Error(P(161))}}catch(l){be(e,e.return,l)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function tq(e,t,n){V=e,y2(e)}function y2(e,t,n){for(var r=(e.mode&1)!==0;V!==null;){var o=V,a=o.child;if(o.tag===22&&r){var i=o.memoizedState!==null||as;if(!i){var s=o.alternate,l=s!==null&&s.memoizedState!==null||He;s=as;var u=He;if(as=i,(He=l)&&!u)for(V=o;V!==null;)i=V,l=i.child,i.tag===22&&i.memoizedState!==null?kh(o):l!==null?(l.return=i,V=l):kh(o);for(;a!==null;)V=a,y2(a),a=a.sibling;V=o,as=s,He=u}xh(e)}else(o.subtreeFlags&8772)!==0&&a!==null?(a.return=o,V=a):xh(e)}}function xh(e){for(;V!==null;){var t=V;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:He||iu(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!He)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:Vt(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&ah(t,a,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}ah(t,i,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var l=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var d=c.dehydrated;d!==null&&ei(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(P(163))}He||t.flags&512&&Hd(t)}catch(f){be(t,t.return,f)}}if(t===e){V=null;break}if(n=t.sibling,n!==null){n.return=t.return,V=n;break}V=t.return}}function Ch(e){for(;V!==null;){var t=V;if(t===e){V=null;break}var n=t.sibling;if(n!==null){n.return=t.return,V=n;break}V=t.return}}function kh(e){for(;V!==null;){var t=V;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{iu(4,t)}catch(l){be(t,n,l)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(l){be(t,o,l)}}var a=t.return;try{Hd(t)}catch(l){be(t,a,l)}break;case 5:var i=t.return;try{Hd(t)}catch(l){be(t,i,l)}}}catch(l){be(t,t.return,l)}if(t===e){V=null;break}var s=t.sibling;if(s!==null){s.return=t.return,V=s;break}V=t.return}}var nq=Math.ceil,pl=An.ReactCurrentDispatcher,Mm=An.ReactCurrentOwner,Ft=An.ReactCurrentBatchConfig,K=0,ze=null,Ee=null,Be=0,ct=0,ao=or(0),qe=0,di=null,Ir=0,su=0,Vm=0,qa=null,et=null,Lm=0,Io=1/0,gn=null,gl=!1,Kd=null,Yn=null,is=!1,$n=null,hl=0,Ia=0,Yd=null,Fs=-1,Es=0;function Xe(){return(K&6)!==0?xe():Fs!==-1?Fs:Fs=xe()}function Zn(e){return(e.mode&1)===0?1:(K&2)!==0&&Be!==0?Be&-Be:NP.transition!==null?(Es===0&&(Es=ev()),Es):(e=te,e!==0||(e=window.event,e=e===void 0?16:sv(e.type)),e)}function Dt(e,t,n,r){if(50<Ia)throw Ia=0,Yd=null,Error(P(185));bi(e,n,r),((K&2)===0||e!==ze)&&(e===ze&&((K&2)===0&&(su|=n),qe===4&&Bn(e,Be)),at(e,r),n===1&&K===0&&(t.mode&1)===0&&(Io=xe()+500,ru&&ar()))}function at(e,t){var n=e.callbackNode;NA(e,t);var r=Js(e,e===ze?Be:0);if(r===0)n!==null&&Rg(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Rg(n),t===1)e.tag===0?jP(_h.bind(null,e)):Tv(_h.bind(null,e)),zP(function(){(K&6)===0&&ar()}),n=null;else{switch(tv(r)){case 1:n=um;break;case 4:n=Qb;break;case 16:n=Qs;break;case 536870912:n=Jb;break;default:n=Qs}n=_2(n,b2.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function b2(e,t){if(Fs=-1,Es=0,(K&6)!==0)throw Error(P(327));var n=e.callbackNode;if(So()&&e.callbackNode!==n)return null;var r=Js(e,e===ze?Be:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=yl(e,r);else{t=r;var o=K;K|=2;var a=w2();(ze!==e||Be!==t)&&(gn=null,Io=xe()+500,Fr(e,t));do try{aq();break}catch(s){v2(e,s)}while(1);xm(),pl.current=a,K=o,Ee!==null?t=0:(ze=null,Be=0,t=qe)}if(t!==0){if(t===2&&(o=xd(e),o!==0&&(r=o,t=Zd(e,o))),t===1)throw n=di,Fr(e,0),Bn(e,r),at(e,xe()),n;if(t===6)Bn(e,r);else{if(o=e.current.alternate,(r&30)===0&&!rq(o)&&(t=yl(e,r),t===2&&(a=xd(e),a!==0&&(r=a,t=Zd(e,a))),t===1))throw n=di,Fr(e,0),Bn(e,r),at(e,xe()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(P(345));case 2:pr(e,et,gn);break;case 3:if(Bn(e,r),(r&130023424)===r&&(t=Lm+500-xe(),10<t)){if(Js(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){Xe(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Pd(pr.bind(null,e,et,gn),t);break}pr(e,et,gn);break;case 4:if(Bn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var i=31-Ot(r);a=1<<i,i=t[i],i>o&&(o=i),r&=~a}if(r=o,r=xe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*nq(r/1960))-r,10<r){e.timeoutHandle=Pd(pr.bind(null,e,et,gn),r);break}pr(e,et,gn);break;case 5:pr(e,et,gn);break;default:throw Error(P(329))}}}return at(e,xe()),e.callbackNode===n?b2.bind(null,e):null}function Zd(e,t){var n=qa;return e.current.memoizedState.isDehydrated&&(Fr(e,t).flags|=256),e=yl(e,t),e!==2&&(t=et,et=n,t!==null&&Xd(t)),e}function Xd(e){et===null?et=e:et.push.apply(et,e)}function rq(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],a=o.getSnapshot;o=o.value;try{if(!$t(a(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Bn(e,t){for(t&=~Vm,t&=~su,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ot(t),r=1<<n;e[n]=-1,t&=~r}}function _h(e){if((K&6)!==0)throw Error(P(327));So();var t=Js(e,0);if((t&1)===0)return at(e,xe()),null;var n=yl(e,t);if(e.tag!==0&&n===2){var r=xd(e);r!==0&&(t=r,n=Zd(e,r))}if(n===1)throw n=di,Fr(e,0),Bn(e,t),at(e,xe()),n;if(n===6)throw Error(P(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,pr(e,et,gn),at(e,xe()),null}function jm(e,t){var n=K;K|=1;try{return e(t)}finally{K=n,K===0&&(Io=xe()+500,ru&&ar())}}function Rr(e){$n!==null&&$n.tag===0&&(K&6)===0&&So();var t=K;K|=1;var n=Ft.transition,r=te;try{if(Ft.transition=null,te=1,e)return e()}finally{te=r,Ft.transition=n,K=t,(K&6)===0&&ar()}}function Nm(){ct=ao.current,ue(ao)}function Fr(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,RP(n)),Ee!==null)for(n=Ee.return;n!==null;){var r=n;switch(vm(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ol();break;case 3:Po(),ue(rt),ue(Ue),Em();break;case 5:Fm(r);break;case 4:Po();break;case 13:ue(ge);break;case 19:ue(ge);break;case 10:Cm(r.type._context);break;case 22:case 23:Nm()}n=n.return}if(ze=e,Ee=e=Xn(e.current,null),Be=ct=t,qe=0,di=null,Vm=su=Ir=0,et=qa=null,Sr!==null){for(t=0;t<Sr.length;t++)if(n=Sr[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,a=n.pending;if(a!==null){var i=a.next;a.next=o,r.next=i}n.pending=r}Sr=null}return e}function v2(e,t){do{var n=Ee;try{if(xm(),ks.current=ml,fl){for(var r=he.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}fl=!1}if(qr=0,Re=Pe=he=null,Aa=!1,li=0,Mm.current=null,n===null||n.return===null){qe=1,di=t,Ee=null;break}e:{var a=e,i=n.return,s=n,l=t;if(t=Be,s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=s,d=c.tag;if((c.mode&1)===0&&(d===0||d===11||d===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var m=fh(i);if(m!==null){m.flags&=-257,mh(m,i,s,a,t),m.mode&1&&dh(a,u,t),t=m,l=u;var b=t.updateQueue;if(b===null){var v=new Set;v.add(l),t.updateQueue=v}else b.add(l);break e}else{if((t&1)===0){dh(a,u,t),Bm();break e}l=Error(P(426))}}else if(me&&s.mode&1){var C=fh(i);if(C!==null){(C.flags&65536)===0&&(C.flags|=256),mh(C,i,s,a,t),wm(qo(l,s));break e}}a=l=qo(l,s),qe!==4&&(qe=2),qa===null?qa=[a]:qa.push(a),a=i;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var h=n2(a,l,t);oh(a,h);break e;case 1:s=l;var p=a.type,g=a.stateNode;if((a.flags&128)===0&&(typeof p.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(Yn===null||!Yn.has(g)))){a.flags|=65536,t&=-t,a.lanes|=t;var x=r2(a,s,t);oh(a,x);break e}}a=a.return}while(a!==null)}x2(n)}catch(T){t=T,Ee===n&&n!==null&&(Ee=n=n.return);continue}break}while(1)}function w2(){var e=pl.current;return pl.current=ml,e===null?ml:e}function Bm(){(qe===0||qe===3||qe===2)&&(qe=4),ze===null||(Ir&268435455)===0&&(su&268435455)===0||Bn(ze,Be)}function yl(e,t){var n=K;K|=2;var r=w2();(ze!==e||Be!==t)&&(gn=null,Fr(e,t));do try{oq();break}catch(o){v2(e,o)}while(1);if(xm(),K=n,pl.current=r,Ee!==null)throw Error(P(261));return ze=null,Be=0,qe}function oq(){for(;Ee!==null;)S2(Ee)}function aq(){for(;Ee!==null&&!PA();)S2(Ee)}function S2(e){var t=k2(e.alternate,e,ct);e.memoizedProps=e.pendingProps,t===null?x2(e):Ee=t,Mm.current=null}function x2(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=XP(n,t,ct),n!==null){Ee=n;return}}else{if(n=QP(n,t),n!==null){n.flags&=32767,Ee=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{qe=6,Ee=null;return}}if(t=t.sibling,t!==null){Ee=t;return}Ee=t=e}while(t!==null);qe===0&&(qe=5)}function pr(e,t,n){var r=te,o=Ft.transition;try{Ft.transition=null,te=1,iq(e,t,n,r)}finally{Ft.transition=o,te=r}return null}function iq(e,t,n,r){do So();while($n!==null);if((K&6)!==0)throw Error(P(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(P(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(BA(e,a),e===ze&&(Ee=ze=null,Be=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||is||(is=!0,_2(Qs,function(){return So(),null})),a=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||a){a=Ft.transition,Ft.transition=null;var i=te;te=1;var s=K;K|=4,Mm.current=null,eq(e,n),h2(n,e),TP(Ed),el=!!Fd,Ed=Fd=null,e.current=n,tq(n),qA(),K=s,te=i,Ft.transition=a}else e.current=n;if(is&&(is=!1,$n=e,hl=o),a=e.pendingLanes,a===0&&(Yn=null),zA(n.stateNode),at(e,xe()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(gl)throw gl=!1,e=Kd,Kd=null,e;return(hl&1)!==0&&e.tag!==0&&So(),a=e.pendingLanes,(a&1)!==0?e===Yd?Ia++:(Ia=0,Yd=e):Ia=0,ar(),null}function So(){if($n!==null){var e=tv(hl),t=Ft.transition,n=te;try{if(Ft.transition=null,te=16>e?16:e,$n===null)var r=!1;else{if(e=$n,$n=null,hl=0,(K&6)!==0)throw Error(P(331));var o=K;for(K|=4,V=e.current;V!==null;){var a=V,i=a.child;if((V.flags&16)!==0){var s=a.deletions;if(s!==null){for(var l=0;l<s.length;l++){var u=s[l];for(V=u;V!==null;){var c=V;switch(c.tag){case 0:case 11:case 15:Pa(8,c,a)}var d=c.child;if(d!==null)d.return=c,V=d;else for(;V!==null;){c=V;var f=c.sibling,m=c.return;if(m2(c),c===u){V=null;break}if(f!==null){f.return=m,V=f;break}V=m}}}var b=a.alternate;if(b!==null){var v=b.child;if(v!==null){b.child=null;do{var C=v.sibling;v.sibling=null,v=C}while(v!==null)}}V=a}}if((a.subtreeFlags&2064)!==0&&i!==null)i.return=a,V=i;else e:for(;V!==null;){if(a=V,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:Pa(9,a,a.return)}var h=a.sibling;if(h!==null){h.return=a.return,V=h;break e}V=a.return}}var p=e.current;for(V=p;V!==null;){i=V;var g=i.child;if((i.subtreeFlags&2064)!==0&&g!==null)g.return=i,V=g;else e:for(i=p;V!==null;){if(s=V,(s.flags&2048)!==0)try{switch(s.tag){case 0:case 11:case 15:iu(9,s)}}catch(T){be(s,s.return,T)}if(s===i){V=null;break e}var x=s.sibling;if(x!==null){x.return=s.return,V=x;break e}V=s.return}}if(K=o,ar(),sn&&typeof sn.onPostCommitFiberRoot=="function")try{sn.onPostCommitFiberRoot(Ql,e)}catch{}r=!0}return r}finally{te=n,Ft.transition=t}}return!1}function Th(e,t,n){t=qo(n,t),t=n2(e,t,1),e=Kn(e,t,1),t=Xe(),e!==null&&(bi(e,1,t),at(e,t))}function be(e,t,n){if(e.tag===3)Th(e,e,n);else for(;t!==null;){if(t.tag===3){Th(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Yn===null||!Yn.has(r))){e=qo(n,e),e=r2(t,e,1),t=Kn(t,e,1),e=Xe(),t!==null&&(bi(t,1,e),at(t,e));break}}t=t.return}}function sq(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Xe(),e.pingedLanes|=e.suspendedLanes&n,ze===e&&(Be&n)===n&&(qe===4||qe===3&&(Be&130023424)===Be&&500>xe()-Lm?Fr(e,0):Vm|=n),at(e,t)}function C2(e,t){t===0&&((e.mode&1)===0?t=1:(t=Zi,Zi<<=1,(Zi&130023424)===0&&(Zi=4194304)));var n=Xe();e=Fn(e,t),e!==null&&(bi(e,t,n),at(e,n))}function lq(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),C2(e,n)}function uq(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(P(314))}r!==null&&r.delete(t),C2(e,n)}var k2;k2=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||rt.current)nt=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return nt=!1,ZP(e,t,n);nt=(e.flags&131072)!==0}else nt=!1,me&&(t.flags&1048576)!==0&&Fv(t,sl,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Ts(e,t),e=t.pendingProps;var o=Fo(t,Ue.current);wo(t,n),o=Pm(null,t,r,e,o,n);var a=qm();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ot(r)?(a=!0,al(t)):a=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,_m(t),o.updater=ou,t.stateNode=o,o._reactInternals=t,Ld(t,r,e,n),t=Bd(null,t,r,!0,a,n)):(t.tag=0,me&&a&&bm(t),Ke(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Ts(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=dq(r),e=Vt(r,e),o){case 0:t=Nd(null,t,r,e,n);break e;case 1:t=hh(null,t,r,e,n);break e;case 11:t=ph(null,t,r,e,n);break e;case 14:t=gh(null,t,r,Vt(r.type,e),n);break e}throw Error(P(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Vt(r,o),Nd(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Vt(r,o),hh(e,t,r,o,n);case 3:e:{if(s2(t),e===null)throw Error(P(387));r=t.pendingProps,a=t.memoizedState,o=a.element,qv(e,t),cl(t,r,null,n);var i=t.memoizedState;if(r=i.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){o=qo(Error(P(423)),t),t=yh(e,t,r,n,o);break e}else if(r!==o){o=qo(Error(P(424)),t),t=yh(e,t,r,n,o);break e}else for(dt=Gn(t.stateNode.containerInfo.firstChild),pt=t,me=!0,jt=null,n=Mv(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Eo(),r===o){t=En(e,t,n);break e}Ke(e,t,r,n)}t=t.child}return t;case 5:return Vv(t),e===null&&zd(t),r=t.type,o=t.pendingProps,a=e!==null?e.memoizedProps:null,i=o.children,Ad(r,o)?i=null:a!==null&&Ad(r,a)&&(t.flags|=32),i2(e,t),Ke(e,t,i,n),t.child;case 6:return e===null&&zd(t),null;case 13:return l2(e,t,n);case 4:return Tm(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ao(t,null,r,n):Ke(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Vt(r,o),ph(e,t,r,o,n);case 7:return Ke(e,t,t.pendingProps,n),t.child;case 8:return Ke(e,t,t.pendingProps.children,n),t.child;case 12:return Ke(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,a=t.memoizedProps,i=o.value,ie(ll,r._currentValue),r._currentValue=i,a!==null)if($t(a.value,i)){if(a.children===o.children&&!rt.current){t=En(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var s=a.dependencies;if(s!==null){i=a.child;for(var l=s.firstContext;l!==null;){if(l.context===r){if(a.tag===1){l=xn(-1,n&-n),l.tag=2;var u=a.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}a.lanes|=n,l=a.alternate,l!==null&&(l.lanes|=n),Md(a.return,n,t),s.lanes|=n;break}l=l.next}}else if(a.tag===10)i=a.type===t.type?null:a.child;else if(a.tag===18){if(i=a.return,i===null)throw Error(P(341));i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),Md(i,n,t),i=a.sibling}else i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===t){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}Ke(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,wo(t,n),o=Et(o),r=r(o),t.flags|=1,Ke(e,t,r,n),t.child;case 14:return r=t.type,o=Vt(r,t.pendingProps),o=Vt(r.type,o),gh(e,t,r,o,n);case 15:return o2(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Vt(r,o),Ts(e,t),t.tag=1,ot(r)?(e=!0,al(t)):e=!1,wo(t,n),Rv(t,r,o),Ld(t,r,o,n),Bd(null,t,r,!0,e,n);case 19:return u2(e,t,n);case 22:return a2(e,t,n)}throw Error(P(156,t.tag))};function _2(e,t){return Xb(e,t)}function cq(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function _t(e,t,n,r){return new cq(e,t,n,r)}function Om(e){return e=e.prototype,!(!e||!e.isReactComponent)}function dq(e){if(typeof e=="function")return Om(e)?1:0;if(e!=null){if(e=e.$$typeof,e===im)return 11;if(e===sm)return 14}return 2}function Xn(e,t){var n=e.alternate;return n===null?(n=_t(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function As(e,t,n,r,o,a){var i=2;if(r=e,typeof e=="function")Om(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case Yr:return Er(n.children,o,a,t);case am:i=8,o|=8;break;case sd:return e=_t(12,n,t,o|2),e.elementType=sd,e.lanes=a,e;case ld:return e=_t(13,n,t,o),e.elementType=ld,e.lanes=a,e;case ud:return e=_t(19,n,t,o),e.elementType=ud,e.lanes=a,e;case zb:return lu(n,o,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ib:i=10;break e;case Rb:i=9;break e;case im:i=11;break e;case sm:i=14;break e;case Vn:i=16,r=null;break e}throw Error(P(130,e==null?e:typeof e,""))}return t=_t(i,n,t,o),t.elementType=e,t.type=r,t.lanes=a,t}function Er(e,t,n,r){return e=_t(7,e,r,t),e.lanes=n,e}function lu(e,t,n,r){return e=_t(22,e,r,t),e.elementType=zb,e.lanes=n,e.stateNode={isHidden:!1},e}function kc(e,t,n){return e=_t(6,e,null,t),e.lanes=n,e}function _c(e,t,n){return t=_t(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function fq(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ac(0),this.expirationTimes=ac(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ac(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Dm(e,t,n,r,o,a,i,s,l){return e=new fq(e,t,n,s,l),t===1?(t=1,a===!0&&(t|=8)):t=0,a=_t(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},_m(a),e}function mq(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Kr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function T2(e){if(!e)return tr;e=e._reactInternals;e:{if(Lr(e)!==e||e.tag!==1)throw Error(P(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ot(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(P(171))}if(e.tag===1){var n=e.type;if(ot(n))return _v(e,n,t)}return t}function F2(e,t,n,r,o,a,i,s,l){return e=Dm(n,r,!0,e,o,a,i,s,l),e.context=T2(null),n=e.current,r=Xe(),o=Zn(n),a=xn(r,o),a.callback=t!=null?t:null,Kn(n,a,o),e.current.lanes=o,bi(e,o,r),at(e,r),e}function uu(e,t,n,r){var o=t.current,a=Xe(),i=Zn(o);return n=T2(n),t.context===null?t.context=n:t.pendingContext=n,t=xn(a,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Kn(o,t,i),e!==null&&(Dt(e,o,i,a),Cs(e,o,i)),i}function bl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function $m(e,t){Fh(e,t),(e=e.alternate)&&Fh(e,t)}function pq(){return null}var E2=typeof reportError=="function"?reportError:function(e){console.error(e)};function Wm(e){this._internalRoot=e}cu.prototype.render=Wm.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(P(409));uu(e,t,null,null)};cu.prototype.unmount=Wm.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Rr(function(){uu(null,e,null,null)}),t[Tn]=null}};function cu(e){this._internalRoot=e}cu.prototype.unstable_scheduleHydration=function(e){if(e){var t=ov();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Nn.length&&t!==0&&t<Nn[n].priority;n++);Nn.splice(n,0,e),n===0&&iv(e)}};function Hm(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function du(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Eh(){}function gq(e,t,n,r,o){if(o){if(typeof r=="function"){var a=r;r=function(){var u=bl(i);a.call(u)}}var i=F2(t,r,e,0,null,!1,!1,"",Eh);return e._reactRootContainer=i,e[Tn]=i.current,ri(e.nodeType===8?e.parentNode:e),Rr(),i}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var s=r;r=function(){var u=bl(l);s.call(u)}}var l=Dm(e,0,!1,null,null,!1,!1,"",Eh);return e._reactRootContainer=l,e[Tn]=l.current,ri(e.nodeType===8?e.parentNode:e),Rr(function(){uu(t,l,n,r)}),l}function fu(e,t,n,r,o){var a=n._reactRootContainer;if(a){var i=a;if(typeof o=="function"){var s=o;o=function(){var l=bl(i);s.call(l)}}uu(t,i,e,o)}else i=gq(n,t,e,o,r);return bl(i)}nv=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=ca(t.pendingLanes);n!==0&&(cm(t,n|1),at(t,xe()),(K&6)===0&&(Io=xe()+500,ar()))}break;case 13:Rr(function(){var r=Fn(e,1);if(r!==null){var o=Xe();Dt(r,e,1,o)}}),$m(e,1)}};dm=function(e){if(e.tag===13){var t=Fn(e,134217728);if(t!==null){var n=Xe();Dt(t,e,134217728,n)}$m(e,134217728)}};rv=function(e){if(e.tag===13){var t=Zn(e),n=Fn(e,t);if(n!==null){var r=Xe();Dt(n,e,t,r)}$m(e,t)}};ov=function(){return te};av=function(e,t){var n=te;try{return te=e,t()}finally{te=n}};vd=function(e,t,n){switch(t){case"input":if(fd(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=nu(r);if(!o)throw Error(P(90));Vb(r),fd(r,o)}}}break;case"textarea":jb(e,n);break;case"select":t=n.value,t!=null&&ho(e,!!n.multiple,t,!1)}};Hb=jm;Ub=Rr;var hq={usingClientEntryPoint:!1,Events:[wi,Jr,nu,$b,Wb,jm]},oa={findFiberByHostInstance:wr,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"},yq={bundleType:oa.bundleType,version:oa.version,rendererPackageName:oa.rendererPackageName,rendererConfig:oa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:An.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Yb(e),e===null?null:e.stateNode},findFiberByHostInstance:oa.findFiberByHostInstance||pq,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ss=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ss.isDisabled&&ss.supportsFiber)try{Ql=ss.inject(yq),sn=ss}catch{}}bt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=hq;bt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Hm(t))throw Error(P(200));return mq(e,t,null,n)};bt.createRoot=function(e,t){if(!Hm(e))throw Error(P(299));var n=!1,r="",o=E2;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Dm(e,1,!1,null,null,n,!1,r,o),e[Tn]=t.current,ri(e.nodeType===8?e.parentNode:e),new Wm(t)};bt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(P(188)):(e=Object.keys(e).join(","),Error(P(268,e)));return e=Yb(t),e=e===null?null:e.stateNode,e};bt.flushSync=function(e){return Rr(e)};bt.hydrate=function(e,t,n){if(!du(t))throw Error(P(200));return fu(null,e,t,!0,n)};bt.hydrateRoot=function(e,t,n){if(!Hm(e))throw Error(P(405));var r=n!=null&&n.hydratedSources||null,o=!1,a="",i=E2;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=F2(t,null,e,1,n!=null?n:null,o,!1,a,i),e[Tn]=t.current,ri(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new cu(t)};bt.render=function(e,t,n){if(!du(t))throw Error(P(200));return fu(null,e,t,!1,n)};bt.unmountComponentAtNode=function(e){if(!du(e))throw Error(P(40));return e._reactRootContainer?(Rr(function(){fu(null,null,e,!1,function(){e._reactRootContainer=null,e[Tn]=null})}),!0):!1};bt.unstable_batchedUpdates=jm;bt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!du(n))throw Error(P(200));if(e==null||e._reactInternals===void 0)throw Error(P(38));return fu(e,t,n,!1,r)};bt.version="18.2.0-next-9e3b772b8-20220608";(function(e){function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(n){console.error(n)}}t(),e.exports=bt})(Xl);var[bq,vq]=Pt({strict:!1,name:"PortalManagerContext"});function A2(e){const{children:t,zIndex:n}=e;return F(bq,{value:{zIndex:n},children:t})}A2.displayName="PortalManager";var[P2,wq]=Pt({strict:!1,name:"PortalContext"}),Um="chakra-portal",Sq=".chakra-portal",xq=e=>F("div",{className:"chakra-portal-zIndex",style:{position:"absolute",zIndex:e.zIndex,top:0,left:0,right:0},children:e.children}),Cq=e=>{const{appendToParentPortal:t,children:n}=e,[r,o]=k.exports.useState(null),a=k.exports.useRef(null),[,i]=k.exports.useState({});k.exports.useEffect(()=>i({}),[]);const s=wq(),l=vq();za(()=>{if(!r)return;const c=r.ownerDocument,d=t&&s!=null?s:c.body;if(!d)return;a.current=c.createElement("div"),a.current.className=Um,d.appendChild(a.current),i({});const f=a.current;return()=>{d.contains(f)&&d.removeChild(f)}},[r]);const u=l!=null&&l.zIndex?F(xq,{zIndex:l==null?void 0:l.zIndex,children:n}):n;return a.current?Xl.exports.createPortal(F(P2,{value:a.current,children:u}),a.current):F("span",{ref:c=>{c&&o(c)}})},kq=e=>{const{children:t,containerRef:n,appendToParentPortal:r}=e,o=n.current,a=o!=null?o:typeof window<"u"?document.body:void 0,i=k.exports.useMemo(()=>{const l=o==null?void 0:o.ownerDocument.createElement("div");return l&&(l.className=Um),l},[o]),[,s]=k.exports.useState({});return za(()=>s({}),[]),za(()=>{if(!(!i||!a))return a.appendChild(i),()=>{a.removeChild(i)}},[i,a]),a&&i?Xl.exports.createPortal(F(P2,{value:r?i:null,children:t}),i):null};function xi(e){const{containerRef:t,...n}=e;return t?F(kq,{containerRef:t,...n}):F(Cq,{...n})}xi.defaultProps={appendToParentPortal:!0};xi.className=Um;xi.selector=Sq;xi.displayName="Portal";var q2=(...e)=>e.filter(Boolean).join(" "),[_q,jr]=Pt({name:"TableStylesContext",errorMessage:`useTableStyles returned is 'undefined'. Seems you forgot to wrap the components in "<Table />" `}),I2=z((e,t)=>{const n=nr("Table",e),{className:r,...o}=Ce(e);return I.createElement(_q,{value:n},I.createElement(L.table,{ref:t,__css:n.table,className:q2("chakra-table",r),...o}))});I2.displayName="Table";var Tq=z((e,t)=>{var i;const{overflow:n,overflowX:r,className:o,...a}=e;return I.createElement(L.div,{ref:t,className:q2("chakra-table__container",o),...a,__css:{display:"block",whiteSpace:"nowrap",WebkitOverflowScrolling:"touch",overflowX:(i=n!=null?n:r)!=null?i:"auto",overflowY:"hidden",maxWidth:"100%"}})}),R2=z((e,t)=>{const{placement:n="bottom",...r}=e,o=jr();return I.createElement(L.caption,{...r,ref:t,__css:{...o.caption,captionSide:n}})});R2.displayName="TableCaption";var Fq=z((e,t)=>{const n=jr();return I.createElement(L.thead,{...e,ref:t,__css:n.thead})}),Eq=z((e,t)=>{const n=jr();return I.createElement(L.tbody,{...e,ref:t,__css:n.tbody})});z((e,t)=>{const n=jr();return I.createElement(L.tfoot,{...e,ref:t,__css:n.tfoot})});var Ah=z(({isNumeric:e,...t},n)=>{const r=jr();return I.createElement(L.th,{...t,ref:n,__css:r.th,"data-is-numeric":e})}),Ph=z((e,t)=>{const n=jr();return I.createElement(L.tr,{...e,ref:t,__css:n.tr})}),qh=z(({isNumeric:e,...t},n)=>{const r=jr();return I.createElement(L.td,{...t,ref:n,__css:r.td,"data-is-numeric":e})}),[Aq,z2]=Pt({name:"TagStylesContext",errorMessage:`useTagStyles returned is 'undefined'. Seems you forgot to wrap the components in "<Tag />" `}),M2=z((e,t)=>{const n=nr("Tag",e),r=Ce(e),o={display:"inline-flex",verticalAlign:"top",alignItems:"center",maxWidth:"100%",...n.container};return I.createElement(Aq,{value:n},I.createElement(L.span,{ref:t,...r,__css:o}))});M2.displayName="Tag";var Pq=z((e,t)=>{const n=z2();return I.createElement(L.span,{ref:t,noOfLines:1,...e,__css:n.label})});Pq.displayName="TagLabel";var qq=z((e,t)=>F(cn,{ref:t,verticalAlign:"top",marginEnd:"0.5rem",...e}));qq.displayName="TagLeftIcon";var Iq=z((e,t)=>F(cn,{ref:t,verticalAlign:"top",marginStart:"0.5rem",...e}));Iq.displayName="TagRightIcon";var V2=e=>F(cn,{verticalAlign:"inherit",viewBox:"0 0 512 512",...e,children:F("path",{fill:"currentColor",d:"M289.94 256l95-95A24 24 0 00351 127l-95 95-95-95a24 24 0 00-34 34l95 95-95 95a24 24 0 1034 34l95-95 95 95a24 24 0 0034-34z"})});V2.displayName="TagCloseIcon";var Rq=z((e,t)=>{const{isDisabled:n,children:r,...o}=e,a=z2(),i={display:"flex",alignItems:"center",justifyContent:"center",outline:"0",...a.closeButton};return I.createElement(L.button,{ref:t,"aria-label":"close",...o,type:"button",disabled:n,__css:i},r||F(V2,{}))});Rq.displayName="TagCloseButton";function zq(e,t){const n=A7(e);k.exports.useEffect(()=>{if(t==null)return;let r=null;return r=window.setTimeout(()=>{n()},t),()=>{r&&window.clearTimeout(r)}},[t,n])}function Mq(e,...t){return Vq(e)?e(...t):e}var Vq=e=>typeof e=="function",Lq=(e,t)=>e.find(n=>n.id===t);function Ih(e,t){const n=L2(e,t),r=n?e[n].findIndex(o=>o.id===t):-1;return{position:n,index:r}}function L2(e,t){for(const[n,r]of Object.entries(e))if(Lq(r,t))return n}function jq(e){const t=e.includes("right"),n=e.includes("left");let r="center";return t&&(r="flex-end"),n&&(r="flex-start"),{display:"flex",flexDirection:"column",alignItems:r}}function Nq(e){const n=e==="top"||e==="bottom"?"0 auto":void 0,r=e.includes("top")?"env(safe-area-inset-top, 0px)":void 0,o=e.includes("bottom")?"env(safe-area-inset-bottom, 0px)":void 0,a=e.includes("left")?void 0:"env(safe-area-inset-right, 0px)",i=e.includes("right")?void 0:"env(safe-area-inset-left, 0px)";return{position:"fixed",zIndex:5500,pointerEvents:"none",display:"flex",flexDirection:"column",margin:n,top:r,bottom:o,right:a,left:i}}var Bq={top:[],"top-left":[],"top-right":[],"bottom-left":[],bottom:[],"bottom-right":[]},Ra=Oq(Bq);function Oq(e){let t=e;const n=new Set,r=o=>{t=o(t),n.forEach(a=>a())};return{getState:()=>t,subscribe:o=>(n.add(o),()=>{r(()=>e),n.delete(o)}),removeToast:(o,a)=>{r(i=>({...i,[a]:i[a].filter(s=>s.id!=o)}))},notify:(o,a)=>{const i=Dq(o,a),{position:s,id:l}=i;return r(u=>{var f,m;const d=s.includes("top")?[i,...(f=u[s])!=null?f:[]]:[...(m=u[s])!=null?m:[],i];return{...u,[s]:d}}),l},update:(o,a)=>{!o||r(i=>{const s={...i},{position:l,index:u}=Ih(s,o);return l&&u!==-1&&(s[l][u]={...s[l][u],...a,message:Wq(a)}),s})},closeAll:({positions:o}={})=>{r(a=>{const i=["bottom","bottom-right","bottom-left","top","top-left","top-right"];return(o!=null?o:i).reduce((l,u)=>(l[u]=a[u].map(c=>({...c,requestClose:!0})),l),{...a})})},close:o=>{r(a=>{const i=L2(a,o);return i?{...a,[i]:a[i].map(s=>s.id==o?{...s,requestClose:!0}:s)}:a})},isActive:o=>Boolean(Ih(Ra.getState(),o).position)}}var Rh=0;function Dq(e,t={}){var o,a;Rh+=1;const n=(o=t.id)!=null?o:Rh,r=(a=t.position)!=null?a:"bottom";return{id:n,message:e,position:r,duration:t.duration,onCloseComplete:t.onCloseComplete,onRequestRemove:()=>Ra.removeToast(String(n),r),status:t.status,requestClose:!1,containerStyle:t.containerStyle}}var $q=e=>{const{status:t,variant:n="solid",id:r,title:o,isClosable:a,onClose:i,description:s,icon:l}=e,u=r?{root:`toast-${r}`,title:`toast-${r}-title`,description:`toast-${r}-description`}:void 0;return I.createElement(sb,{addRole:!1,status:t,variant:n,id:u==null?void 0:u.root,alignItems:"start",borderRadius:"md",boxShadow:"lg",paddingEnd:8,textAlign:"start",width:"auto"},F(ub,{children:l}),I.createElement(L.div,{flex:"1",maxWidth:"100%"},o&&F(cb,{id:u==null?void 0:u.title,children:o}),s&&F(lb,{id:u==null?void 0:u.description,display:"block",children:s})),a&&F(mb,{size:"sm",onClick:i,position:"absolute",insetEnd:1,top:1}))};function Wq(e={}){const{render:t,toastComponent:n=$q}=e;return o=>typeof t=="function"?t({...o,...e}):F(n,{...o,...e})}var Hq={initial:e=>{const{position:t}=e,n=["top","bottom"].includes(t)?"y":"x";let r=["top-right","bottom-right"].includes(t)?1:-1;return t==="bottom"&&(r=1),{opacity:0,[n]:r*24}},animate:{opacity:1,y:0,x:0,scale:1,transition:{duration:.4,ease:[.4,0,.2,1]}},exit:{opacity:0,scale:.85,transition:{duration:.2,ease:[.4,0,1,1]}}},j2=k.exports.memo(e=>{const{id:t,message:n,onCloseComplete:r,onRequestRemove:o,requestClose:a=!1,position:i="bottom",duration:s=5e3,containerStyle:l,motionVariants:u=Hq,toastSpacing:c="0.5rem"}=e,[d,f]=k.exports.useState(s),m=Qk();Sg(()=>{m||r==null||r()},[m]),Sg(()=>{f(s)},[s]);const b=()=>f(null),v=()=>f(s),C=()=>{m&&o()};k.exports.useEffect(()=>{m&&a&&o()},[m,a,o]),zq(C,d);const h=k.exports.useMemo(()=>({pointerEvents:"auto",maxWidth:560,minWidth:300,margin:c,...l}),[l,c]),p=k.exports.useMemo(()=>jq(i),[i]);return I.createElement(UF.li,{layout:!0,className:"chakra-toast",variants:u,initial:"initial",animate:"animate",exit:"exit",onHoverStart:b,onHoverEnd:v,custom:{position:i},style:p},I.createElement(L.div,{role:"status","aria-atomic":"true",className:"chakra-toast__inner",__css:h},Mq(n,{id:t,onClose:C})))});j2.displayName="ToastComponent";var Uq=e=>{const t=k.exports.useSyncExternalStore(Ra.subscribe,Ra.getState,Ra.getState),{children:n,motionVariants:r,component:o=j2,portalProps:a}=e,s=Object.keys(t).map(l=>{const u=t[l];return F("ul",{role:"region","aria-live":"polite",id:`chakra-toast-manager-${l}`,style:Nq(l),children:F(JF,{initial:!1,children:u.map(c=>F(o,{motionVariants:r,...c},c.id))})},l)});return ve(Ma,{children:[n,F(xi,{...a,children:s})]})},Gq=e=>{const{children:t,colorModeManager:n,portalZIndex:r,resetCSS:o=!0,theme:a={},environment:i,cssVarsRoot:s}=e,l=F(Fb,{environment:i,children:t});return F(b7,{theme:a,cssVarsRoot:s,children:ve(Yh,{colorModeManager:n,options:a.config,children:[o?F(RE,{}):F(IE,{}),F(w7,{}),r?F(A2,{zIndex:r,children:l}):l]})})},Kq=e=>function({children:n,theme:r=e,toastOptions:o,...a}){return ve(Gq,{theme:r,...a,children:[n,F(Uq,{...o})]})},Yq=Kq(l7),Qd={},zh=Xl.exports;Qd.createRoot=zh.createRoot,Qd.hydrateRoot=zh.hydrateRoot;const ls=JSON.parse(`{
  "from": 1,
  "to": 20,
  "count": 10000,
  "_links": {},
  "hits": [
    {
      "recipe": {
        "label": "Paleo Chocolate Covered Caramels",
        "image": "https://media.wincacademy.nl/react/images/final-project/chocolate-caramel.jpeg",
        "url": "http://ourfineday.com/happy-birthday-travis-and-a-recipe-for-chocolate-covered-chocolates/",
        "yield": 12,
        "dietLabels": [
          "Low-Sodium"
        ],
        "healthLabels": [
          "Low Potassium",
          "Kidney-Friendly",
          "Vegetarian",
          "Gluten-Free",
          "Wheat-Free",
          "Peanut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "Kosher"
        ],
        "cautions": [
          "Tree-Nuts",
          "Sulfites"
        ],
        "ingredientLines": [
          "1/2 cup honey",
          "1 1/2 Tbsp almond butter",
          "3 tsp butter or coconut butter for dairy free",
          "1 tsp water",
          "1/2 tsp vanilla",
          "1 cup chocolate chips",
          "1/2 tsp coconut oil"
        ],
        "ingredients": [
          {
            "text": "1/2 cup honey",
            "quantity": 0.5,
            "measure": "cup",
            "food": "honey",
            "weight": 169.5,
            "foodCategory": null,
            "foodId": "food_bn6aoj9atkqx8fbkli859bbbxx62",
            "image": "https://www.edamam.com/food-img/198/198c7b25c23b4235b4cc33818c7b335f.jpg"
          },
          {
            "text": "1 1/2 Tbsp almond butter",
            "quantity": 1.5,
            "measure": "tablespoon",
            "food": "almond butter",
            "weight": 24,
            "foodCategory": "plant-based protein",
            "foodId": "food_ae9575obgo01yta6szkvqab50hhl",
            "image": "https://www.edamam.com/food-img/5dd/5ddf70b59f27c03902b5d5a3c4574b37.png"
          },
          {
            "text": "3 tsp butter or coconut butter for dairy free",
            "quantity": 3,
            "measure": "teaspoon",
            "food": "coconut butter",
            "weight": 14.000000000710095,
            "foodCategory": null,
            "foodId": "food_bkx1ggcaouz8qob002t72ay33jbo",
            "image": "https://www.edamam.com/food-img/0d0/0d0a27d667f0b7930bdda17da8ea7dc7.jpg"
          },
          {
            "text": "1 tsp water",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "water",
            "weight": 4.928921594,
            "foodCategory": "water",
            "foodId": "food_a99vzubbk1ayrsad318rvbzr3dh0",
            "image": "https://www.edamam.com/food-img/5dd/5dd9d1361847b2ca53c4b19a8f92627e.jpg"
          },
          {
            "text": "1/2 tsp vanilla",
            "quantity": 0.5,
            "measure": "teaspoon",
            "food": "vanilla",
            "weight": 2.1,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_bh1wvnqaw3q7ciascfoygaabax2a",
            "image": "https://www.edamam.com/food-img/90f/90f910b0bf82750d4f6528263e014cca.jpg"
          },
          {
            "text": "1 cup chocolate chips",
            "quantity": 1,
            "measure": "cup",
            "food": "chocolate chips",
            "weight": 224,
            "foodCategory": "chocolate",
            "foodId": "food_b0camz2asgzienbko2epvbzzv6qj",
            "image": "https://www.edamam.com/food-img/36c/36ce336d10d51259f365ec2dbc1e28c4.jpg"
          },
          {
            "text": "1/2 tsp coconut oil",
            "quantity": 0.5,
            "measure": "teaspoon",
            "food": "coconut oil",
            "weight": 2.25,
            "foodCategory": "Oils",
            "foodId": "food_b40ubq8a0enoidbcr1tmfbwgs6aw",
            "image": "https://www.edamam.com/food-img/3c9/3c97284c57e76e16093d51572b558be8.jpg"
          }
        ],
        "calories": 1912.5630000050721,
        "totalWeight": 440.7789215947101,
        "totalTime": 0,
        "cuisineType": [
          "american"
        ],
        "mealType": [
          "lunch/dinner"
        ],
        "dishType": [
          "desserts"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 1912.5630000050721,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 76.8976600004565,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 35.34678,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 0.4121600000000001,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 7.917509999999998,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 3.307704,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 301.1664500001775,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 290.8074500001014,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 10.359000000076083,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 280.61185,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 279.283,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 17.247360000050723,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 33.6,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 168.71615686414296,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 353.66886764782004,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 70.65128921593998,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 270.768,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 4.668120000018259,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 1.1653028921594002,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 128.826,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 2.1915,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 0.010071,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 0.291765,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 0.97122,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 0.065946,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 16.11,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 16.11,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 5.812424999999999,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 0.01125,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 38.766272672406004,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Grilled Pork Chops with Chipotle Sauce",
        "image": "https://media.wincacademy.nl/react/images/final-project/Grilled-Pork-Chop-with-Chipotle-Sauce.jpeg",
        "url": "https://grumpyshoneybunch.com/2009/07/grilled-pork-chops-chipotle-sauce.html",
        "yield": 8,
        "dietLabels": [
          "Low-Carb"
        ],
        "healthLabels": [
          "Sugar-Conscious",
          "Keto-Friendly",
          "Dairy-Free",
          "Gluten-Free",
          "Wheat-Free",
          "Egg-Free",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "No oil added"
        ],
        "cautions": [
          "Sulfites"
        ],
        "ingredientLines": [
          "* 8 pork chops",
          "* 1/2 cup sugar free ketchup",
          "* 1/3 cup Seasoned Rice Vinegar, original",
          "* 1/3 cup Swerve Brown Sweetener",
          "* 1 Tablespoon ground cumin",
          "* 1 teaspoons chipotle chili powder"
        ],
        "ingredients": [
          {
            "text": "* 8 pork chops",
            "quantity": 8,
            "measure": "<unit>",
            "food": "pork chops",
            "weight": 1592,
            "foodCategory": "meats",
            "foodId": "food_a6yuw2wan806yxaem8uqza91rjmb",
            "image": "https://www.edamam.com/food-img/499/49977aabc381bd3889ad9100978e1bb6.jpg"
          },
          {
            "text": "* 1/2 cup sugar free ketchup",
            "quantity": 0.5,
            "measure": "cup",
            "food": "ketchup",
            "weight": 120,
            "foodCategory": "condiments and sauces",
            "foodId": "food_au7jthtab0n3era9uue8pauakroe",
            "image": "https://www.edamam.com/food-img/257/257207c446011b849001ae596390341c.jpeg"
          },
          {
            "text": "* 1/3 cup Seasoned Rice Vinegar, original",
            "quantity": 0.3333333333333333,
            "measure": "cup",
            "food": "Seasoned Rice Vinegar",
            "weight": 79.66666666666666,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_bhk02bwbp4x7kkbeajj2pbnj15cp",
            "image": "https://www.edamam.com/food-img/c7d/c7dbd1846c5d08e9739930d70a404d50.jpg"
          },
          {
            "text": "* 1/3 cup Swerve Brown Sweetener",
            "quantity": 0.3333333333333333,
            "measure": "<unit>",
            "food": "Sweetener",
            "weight": 0.3333333333333333,
            "foodCategory": "sugars",
            "foodId": "food_b3755atafogvz2ac74adra225skl",
            "image": "https://www.edamam.com/food-img/0e3/0e3edc39fe123b516c4c758f4f09e99f.jpg"
          },
          {
            "text": "* 1 Tablespoon ground cumin",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "cumin",
            "weight": 6,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_a8jjbx4biqndasapojdb5by3e92e",
            "image": "https://www.edamam.com/food-img/07e/07e2a4eb77ce46591033846504817d35.jpg"
          },
          {
            "text": "* 1 teaspoons chipotle chili powder",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "chili powder",
            "weight": 2.7,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_aii2sclb4r123rbfr2ybjasrl3nc",
            "image": "https://www.edamam.com/food-img/e6f/e6f19043caefc23b5feda5520076617e.jpg"
          }
        ],
        "calories": 2875.644,
        "totalWeight": 1800.7,
        "totalTime": 0,
        "cuisineType": [
          "mexican"
        ],
        "mealType": [
          "snack"
        ],
        "dishType": [
          "main course"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 2875.644,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 145.59936,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 47.823934,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 1.46464,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 57.431257,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 19.406902,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 37.914233333333335,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 35.984633333333335,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 1.9296,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 26.455763333333334,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 0.28396666666666665,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 332.3863533333334,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 1098.48,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 2056.899,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 390.8266666666667,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 443.5663333333334,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 6015.86,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 15.057766666666668,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 28.8184,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 3402.8933333333334,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 106.92099999999999,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 5.400899999999999,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 7.77883,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 3.25308,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 107.68321999999998,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 11.368478,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 12.155999999999999,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 12.155999999999999,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 8.4376,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 7.96,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 4.89198,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 6.7779,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 1267.3743166666668,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Slow Cooker Turkey Dip Sandwiches recipes",
        "image": "https://media.wincacademy.nl/react/images/final-project/turkey-sandwich.jpeg",
        "url": "http://www.bobbiskozykitchen.com/2015/03/slow-cooker-turkey-dip-sandwiches.html",
        "yield": 4,
        "dietLabels": [
          "High-Fiber"
        ],
        "healthLabels": [
          "Egg-Free",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "Sulfite-Free"
        ],
        "cautions": [
          "Sulfites"
        ],
        "ingredientLines": [
          "7 tablespoons room temperature unsalted butter, divided",
          "3 tablespoons fresh thyme leaves, chopped",
          "4 cloves garlic, minced",
          "1 lemon, zested",
          "kosher salt",
          "cracked black pepper",
          "1 large onion, chopped",
          "1/2 cup chicken stock",
          "3 tablespoons Worcestershire sauce",
          "1 (4-pound) bone-in turkey breast",
          "4 demi French baguettes, sliced in half",
          "12 slices Swiss Cheese"
        ],
        "ingredients": [
          {
            "text": "7 tablespoons room temperature unsalted butter, divided",
            "quantity": 7,
            "measure": "tablespoon",
            "food": "unsalted butter",
            "weight": 99.39999999999999,
            "foodCategory": "Dairy",
            "foodId": "food_awz3iefajbk1fwahq9logahmgltj",
            "image": "https://www.edamam.com/food-img/713/71397239b670d88c04faa8d05035cab4.jpg"
          },
          {
            "text": "3 tablespoons fresh thyme leaves, chopped",
            "quantity": 3,
            "measure": "tablespoon",
            "food": "fresh thyme",
            "weight": 7.19999999951308,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_b3o3cj7a5gskecb0ufphtadnbfqb",
            "image": "https://www.edamam.com/food-img/3e7/3e7cf3c8d767a90b906447f5e74059f7.jpg"
          },
          {
            "text": "4 cloves garlic, minced",
            "quantity": 4,
            "measure": "clove",
            "food": "garlic",
            "weight": 12,
            "foodCategory": "vegetables",
            "foodId": "food_avtcmx6bgjv1jvay6s6stan8dnyp",
            "image": "https://www.edamam.com/food-img/6ee/6ee142951f48aaf94f4312409f8d133d.jpg"
          },
          {
            "text": "1 lemon, zested",
            "quantity": 1,
            "measure": "<unit>",
            "food": "lemon",
            "weight": 58,
            "foodCategory": "fruit",
            "foodId": "food_a6uzc62astrxcgbtzyq59b6fncrr",
            "image": "https://www.edamam.com/food-img/70a/70acba3d4c734d7c70ef4efeed85dc8f.jpg"
          },
          {
            "text": "kosher salt",
            "quantity": 0,
            "measure": null,
            "food": "kosher salt",
            "weight": 23.087816879997078,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_a1vgrj1bs8rd1majvmd9ubz8ttkg",
            "image": "https://www.edamam.com/food-img/694/6943ea510918c6025795e8dc6e6eaaeb.jpg"
          },
          {
            "text": "cracked black pepper",
            "quantity": 0,
            "measure": null,
            "food": "black pepper",
            "weight": 11.543908439998539,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_b6ywzluaaxv02wad7s1r9ag4py89",
            "image": "https://www.edamam.com/food-img/c6e/c6e5c3bd8d3bc15175d9766971a4d1b2.jpg"
          },
          {
            "text": "1 large onion, chopped",
            "quantity": 1,
            "measure": "<unit>",
            "food": "onion",
            "weight": 150,
            "foodCategory": "vegetables",
            "foodId": "food_bmrvi4ob4binw9a5m7l07amlfcoy",
            "image": "https://www.edamam.com/food-img/205/205e6bf2399b85d34741892ef91cc603.jpg"
          },
          {
            "text": "1/2 cup chicken stock",
            "quantity": 0.5,
            "measure": "cup",
            "food": "chicken stock",
            "weight": 120,
            "foodCategory": "canned soup",
            "foodId": "food_bptblvzambd16nbhewqmhaw1rnh5",
            "image": "https://www.edamam.com/food-img/26a/26a10c4cb4e07bab54d8a687ef5ac7d8.jpg"
          },
          {
            "text": "3 tablespoons Worcestershire sauce",
            "quantity": 3,
            "measure": "tablespoon",
            "food": "Worcestershire sauce",
            "weight": 51,
            "foodCategory": "canned soup",
            "foodId": "food_ahb8mscbejo58ubexo0itam1i74g",
            "image": "https://www.edamam.com/food-img/072/072b61dd1ad5bb641f05b14f716ba6d0.jpg"
          },
          {
            "text": "1 (4-pound) bone-in turkey breast",
            "quantity": 4,
            "measure": "pound",
            "food": "turkey breast",
            "weight": 1814.36948,
            "foodCategory": "Poultry",
            "foodId": "food_aijy334arptsr3b4zwpdrajqapl8",
            "image": "https://www.edamam.com/food-img/3d8/3d80f3f4fcb0efcf54d094c857d74926.jpg"
          },
          {
            "text": "4 demi French baguettes, sliced in half",
            "quantity": 4,
            "measure": "<unit>",
            "food": "baguettes",
            "weight": 1200,
            "foodCategory": "bread, rolls and tortillas",
            "foodId": "food_bz1n7y8bupmgp0anvyqmda9dwufz",
            "image": "https://www.edamam.com/food-img/470/47053c77e167539c64fef3f2a3249bb2.jpg"
          },
          {
            "text": "12 slices Swiss Cheese",
            "quantity": 12,
            "measure": "slice",
            "food": "Swiss Cheese",
            "weight": 336,
            "foodCategory": "Cheese",
            "foodId": "food_am9c0zybyfhgn9brc0imabzslets",
            "image": "https://www.edamam.com/food-img/419/419f6ce36db411c072d0dbf6c8510897.jpg"
          }
        ],
        "calories": 8031.129285423905,
        "totalWeight": 3859.513388439512,
        "totalTime": 375,
        "cuisineType": [
          "american"
        ],
        "mealType": [
          "lunch/dinner"
        ],
        "dishType": [
          "sandwiches"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 8031.129285423905,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 320.02449516153575,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 149.01005856668252,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 3.318332,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 93.9322608345712,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 44.1734542374286,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 687.3825694472602,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 652.6279606120087,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 34.75460883525146,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 74.95002101401599,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 0,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 585.4535633416888,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 1587.8361458,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 9117.120975567957,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 3727.6667435472214,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 970.9018911116184,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 7255.567006164616,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 73.40638389343889,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 53.81769326282717,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 6386.241884854681,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 1476.3375059176406,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 63.98119999922044,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 9.893574289674964,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 8.318519446989704,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 145.90443453746033,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 9.910386927158704,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 2227.9697416745803,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 859.9697416745806,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 804,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 18.2496966344,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 3.171,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 6.426336647775984,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 44.209378116277605,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 2031.4894896573069,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Blueberry Basil Margarita Cocktail recipes",
        "image": "https://media.wincacademy.nl/react/images/final-project/blueberry-margarita.jpeg",
        "url": "http://drinkwire.liquor.com/post/blueberry-basil-margarita-cocktail-recipe/",
        "yield": 4,
        "dietLabels": [
          "Low-Fat",
          "Low-Sodium"
        ],
        "healthLabels": [
          "Low Potassium",
          "Kidney-Friendly",
          "Keto-Friendly",
          "Vegan",
          "Vegetarian",
          "Pescatarian",
          "Paleo",
          "Dairy-Free",
          "Gluten-Free",
          "Wheat-Free",
          "Egg-Free",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "No oil added",
          "Sulfite-Free",
          "Kosher",
          "Alcohol-Cocktail"
        ],
        "cautions": [
          "Sulfites"
        ],
        "ingredientLines": [
          "2.0 oz. Tres Agaves Blanco Tequila",
          "1.0 oz. agave nectar",
          "12-15 blueberries",
          "1 lime squeezed",
          "A couple sprigs of basil"
        ],
        "ingredients": [
          {
            "text": "2.0 oz. Tres Agaves Blanco Tequila",
            "quantity": 2,
            "measure": "ounce",
            "food": "Tequila",
            "weight": 56.69904625,
            "foodCategory": "liquors and cocktails",
            "foodId": "food_ajguqpia53yz3oah6w2frad3tz65",
            "image": "https://www.edamam.com/food-img/c7f/c7fcc63de96b349534aade3de3f9fa7d.jpg"
          },
          {
            "text": "1.0 oz. agave nectar",
            "quantity": 1,
            "measure": "ounce",
            "food": "agave nectar",
            "weight": 28.349523125,
            "foodCategory": "sugar syrups",
            "foodId": "food_bj8pkd1bgey1rlbp58zagbjhpfi0",
            "image": "https://www.edamam.com/food-img/3b5/3b5425ed8e35a486b4138cc8720ae9e4.jpg"
          },
          {
            "text": "12-15 blueberries",
            "quantity": 13.5,
            "measure": "<unit>",
            "food": "blueberries",
            "weight": 18.360000000000003,
            "foodCategory": "fruit",
            "foodId": "food_bgkl0cuasoeomtbolalmcauhha54",
            "image": "https://www.edamam.com/food-img/f55/f55705a2a9ea9f7abf449a05fa968139.png"
          },
          {
            "text": "1 lime squeezed",
            "quantity": 1,
            "measure": "<unit>",
            "food": "lime",
            "weight": 67,
            "foodCategory": "fruit",
            "foodId": "food_av58muyb8kg92fbk0g8g8aui5knv",
            "image": "https://www.edamam.com/food-img/48a/48a123c9576647c4ada6a41df5eeb22a.jpg"
          },
          {
            "text": "A couple sprigs of basil",
            "quantity": 2,
            "measure": "sprig",
            "food": "basil",
            "weight": 4,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_bfeht3obd58c3gak5ehpibxgbbs6",
            "image": "https://www.edamam.com/food-img/5f1/5f1b05685ac2b404236a5d1c1f3c8c10.jpg"
          }
        ],
        "calories": 243.539632975,
        "totalWeight": 174.408569375,
        "totalTime": 15,
        "cuisineType": [
          "world"
        ],
        "mealType": [
          "lunch/dinner"
        ],
        "dishType": [
          "alcohol cocktail"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 243.539632975,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 0.22018800000000005,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 0.0215208,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 0,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 0.0248792,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 0.07921560000000001,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 31.37380157500001,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 27.57568541875001,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 3.7981161562500003,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 23.101117418750007,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 20.128161418750004,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 0.7308640000000001,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 0,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 2.2505904625000004,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 30.291600000000003,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 7.681600000000001,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 95.41118092500001,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 0.6028876185,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 0.1581556185,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 18.771161850000006,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 12.450800000000001,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 21.997920000000004,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 0.031655142775000006,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 0.026235561850000005,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 0.25419567601250004,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 0.0451241904625,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 9.181600000000001,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 9.181600000000001,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 0.28405199999999997,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 20.537480000000002,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 116.03912080250001,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Potato Gratin",
        "image": "https://media.wincacademy.nl/react/images/final-project/potatoes-gratin.webp",
        "url": "http://www.cookstr.com/recipes/potato-gratin-2",
        "yield": 12,
        "dietLabels": [],
        "healthLabels": [
          "Sugar-Conscious",
          "Vegetarian",
          "Pescatarian",
          "Gluten-Free",
          "Wheat-Free",
          "Egg-Free",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "Sulfite-Free",
          "Kosher"
        ],
        "cautions": [],
        "ingredientLines": [
          "1 cup milk",
          "1 cup heavy cream",
          "2 cups finely sliced leeks, white part only",
          "1 tablespoon roasted garlic pur\xE9e (see note)",
          "1 tablespoon chopped rosemary leaves",
          "Pinch freshly ground nutmeg",
          "Coarse salt and freshly ground white pepper to taste",
          "5 tablespoons unsalted butter, at room temperature",
          "4 large Yukon Gold potatoes, peeled and cut, crosswise, into 1/8-inch-thick slices"
        ],
        "ingredients": [
          {
            "text": "1 cup milk",
            "quantity": 1,
            "measure": "cup",
            "food": "milk",
            "weight": 244,
            "foodCategory": "Milk",
            "foodId": "food_b49rs1kaw0jktabzkg2vvanvvsis",
            "image": "https://www.edamam.com/food-img/7c9/7c9962acf83654a8d98ea6a2ade93735.jpg"
          },
          {
            "text": "1 cup heavy cream",
            "quantity": 1,
            "measure": "cup",
            "food": "heavy cream",
            "weight": 238,
            "foodCategory": "Dairy",
            "foodId": "food_bgtkr21b5v16mca246x9ebnaswyo",
            "image": "https://www.edamam.com/food-img/484/4848d71f6a14dd5076083f5e17925420.jpg"
          },
          {
            "text": "2 cups finely sliced leeks, white part only",
            "quantity": 2,
            "measure": "cup",
            "food": "leeks",
            "weight": 178,
            "foodCategory": "vegetables",
            "foodId": "food_a27jevnb06c1m9ax7k41xbbcwcuo",
            "image": "https://www.edamam.com/food-img/4ae/4ae9e09d029a28e0e2c64bdfdbf3f6ae.jpg"
          },
          {
            "text": "1 tablespoon roasted garlic pur\xE9e (see note)",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "garlic",
            "weight": 8.499999999856291,
            "foodCategory": "vegetables",
            "foodId": "food_avtcmx6bgjv1jvay6s6stan8dnyp",
            "image": "https://www.edamam.com/food-img/6ee/6ee142951f48aaf94f4312409f8d133d.jpg"
          },
          {
            "text": "1 tablespoon chopped rosemary leaves",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "rosemary",
            "weight": 1.7,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_b6tm2t2blxi7okaeiv91wb8bmygq",
            "image": "https://www.edamam.com/food-img/0ac/0ac8f7cf6f2d0ad7b1a2f9900fae44f3.jpg"
          },
          {
            "text": "Pinch freshly ground nutmeg",
            "quantity": 1,
            "measure": "pinch",
            "food": "ground nutmeg",
            "weight": 0.14583333352071937,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_aa8vp2kadkkiiubgpp48fazrqiq2",
            "image": "https://www.edamam.com/food-img/b9e/b9e54f78ae18cf99a6504b472ba25e7b.jpg"
          },
          {
            "text": "Coarse salt and freshly ground white pepper to taste",
            "quantity": 0,
            "measure": null,
            "food": "Coarse salt",
            "weight": 13.304075000000262,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_a1vgrj1bs8rd1majvmd9ubz8ttkg",
            "image": "https://www.edamam.com/food-img/694/6943ea510918c6025795e8dc6e6eaaeb.jpg"
          },
          {
            "text": "Coarse salt and freshly ground white pepper to taste",
            "quantity": 0,
            "measure": null,
            "food": "white pepper",
            "weight": 0,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_a443px0bncpqa5avv80p3anrp26k",
            "image": "https://www.edamam.com/food-img/4f0/4f0e35fe6c042996408b337fb550324a.jpg"
          },
          {
            "text": "5 tablespoons unsalted butter, at room temperature",
            "quantity": 5,
            "measure": "tablespoon",
            "food": "unsalted butter",
            "weight": 71,
            "foodCategory": "Dairy",
            "foodId": "food_awz3iefajbk1fwahq9logahmgltj",
            "image": "https://www.edamam.com/food-img/713/71397239b670d88c04faa8d05035cab4.jpg"
          },
          {
            "text": "4 large Yukon Gold potatoes, peeled and cut, crosswise, into 1/8-inch-thick slices",
            "quantity": 4,
            "measure": "<unit>",
            "food": "Yukon Gold potatoes",
            "weight": 1476,
            "foodCategory": "vegetables",
            "foodId": "food_abiw5baauresjmb6xpap2bg3otzu",
            "image": "https://www.edamam.com/food-img/651/6512e82417bce15c2899630c1a2799df.jpg"
          }
        ],
        "calories": 2739.76762500077,
        "totalWeight": 2229.800431236176,
        "totalTime": 120,
        "cuisineType": [
          "french"
        ],
        "mealType": [
          "lunch/dinner"
        ],
        "dishType": [
          "main course"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 2739.76762500077,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 155.63557208340066,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 96.38664016671514,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 2.32738,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 42.400860833339344,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 6.873602416666964,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 304.67288125004484,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 268.54834791667554,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 36.12453333336929,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 37.54896041667083,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 0,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 46.259086666668466,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 503.11,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 5156.393388500102,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 753.6314368300897,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 435.86342097933505,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 7098.92778449897,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 15.712683506415825,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 6.138100014571826,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 1287.6176250001793,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 1726.289291666676,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 316.5869749999608,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 1.4738665833336944,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 1.2360371249999487,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 16.685738375001428,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 5.0317103333318585,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 376.14883333347143,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 376.14883333347143,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 1.6471,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 5.9030000000000005,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 6.132799999999884,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 125.16649999999754,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 1690.0881846123998,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Seafood Casserole",
        "image": "https://media.wincacademy.nl/react/images/final-project/seafood-casserol.jpeg",
        "url": "http://www.bigoven.com/recipe/Seafood-Casserole/296427",
        "yield": 6,
        "dietLabels": [
          "Balanced"
        ],
        "healthLabels": [
          "Sugar-Conscious",
          "Pescatarian",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Kosher"
        ],
        "cautions": [
          "Sulfites",
          "FODMAP"
        ],
        "ingredientLines": [
          "6 oz pasta or noodles",
          "1/2 cup mayonnaise or salad dressing",
          "1/2 cup white wine",
          "1 can condensed cream of mushroom soup",
          "1 cup cheddar cheese",
          "1/2 tsp dry mustard",
          "8 oz, can tuna, shrimp or crab",
          "1 cup breadcrumbs"
        ],
        "ingredients": [
          {
            "text": "6 oz pasta or noodles",
            "quantity": 6,
            "measure": "ounce",
            "food": "pasta",
            "weight": 170.09713875,
            "foodCategory": "grains",
            "foodId": "food_a8hs60uayl5icia1qe8qoba1kwp8",
            "image": "https://www.edamam.com/food-img/296/296ff2b02ef3822928c3c923e22c7d19.jpg"
          },
          {
            "text": "1/2 cup mayonnaise or salad dressing",
            "quantity": 0.5,
            "measure": "cup",
            "food": "salad dressing",
            "weight": 125,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_a67f1v3boelh4wasob4qib34t5bv",
            "image": "https://www.edamam.com/food-img/241/24178db68d42001caf980f8f209534cb.jpg"
          },
          {
            "text": "1/2 cup white wine",
            "quantity": 0.5,
            "measure": "cup",
            "food": "white wine",
            "weight": 117.6,
            "foodCategory": "wines",
            "foodId": "food_bn44h7baron9ufaoxinmya8l0yye",
            "image": "https://www.edamam.com/food-img/a71/a718cf3c52add522128929f1f324d2ab.jpg"
          },
          {
            "text": "1 can condensed cream of mushroom soup",
            "quantity": 1,
            "measure": "can",
            "food": "condensed cream of mushroom soup",
            "weight": 303,
            "foodCategory": "canned soup",
            "foodId": "food_b628l7bbpw7rnqa1ri8egb0xetpn",
            "image": "https://www.edamam.com/food-img/545/545d0db4311588977bed0aabfa530c58.jpg"
          },
          {
            "text": "1 cup cheddar cheese",
            "quantity": 1,
            "measure": "cup",
            "food": "cheddar cheese",
            "weight": 132,
            "foodCategory": "Cheese",
            "foodId": "food_bhppgmha1u27voagb8eptbp9g376",
            "image": "https://www.edamam.com/food-img/bcd/bcd94dde1fcde1475b5bf0540f821c5d.jpg"
          },
          {
            "text": "1/2 tsp dry mustard",
            "quantity": 0.5,
            "measure": "teaspoon",
            "food": "dry mustard",
            "weight": 1,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_b0xqxo3a93nsz8a6ppdilau4ujwt",
            "image": "https://www.edamam.com/food-img/9ff/9ff9e6d04cbc71ff884f3212afa0adfd.jpg"
          },
          {
            "text": "8 oz, can tuna, shrimp or crab",
            "quantity": 8,
            "measure": "ounce",
            "food": "can tuna",
            "weight": 226.796185,
            "foodCategory": "canned seafood",
            "foodId": "food_a0jj77zb6yprvtasct45abh6qkxp",
            "image": "https://www.edamam.com/food-img/b53/b53adeb03d265a094fb598dd89f33450.jpg"
          },
          {
            "text": "1 cup breadcrumbs",
            "quantity": 1,
            "measure": "cup",
            "food": "breadcrumbs",
            "weight": 108,
            "foodCategory": "bread, rolls and tortillas",
            "foodId": "food_ata1dxza443wfda7jb4e5b3zwt9p",
            "image": "https://www.edamam.com/food-img/349/349f852497885b9d9c0b195ad0d0db8f.jpg"
          }
        ],
        "calories": 2690.7571038625,
        "totalWeight": 1183.49332375,
        "totalTime": 0,
        "cuisineType": [
          "italian"
        ],
        "mealType": [
          "lunch/dinner"
        ],
        "dishType": [
          "main course"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 2690.7571038625,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 134.158510171125,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 42.130519024687494,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 1.6305059237000001,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 35.1820880252125,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 44.719843295,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 233.57303350462502,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 221.026925064625,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 12.546108440000001,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 17.141053604625,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 0,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 116.85426525700001,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 216.28662660000003,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 4312.022405275,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 1212.5197505875,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 248.9446060875,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 1392.0777905625002,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 12.290660619250001,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 10.592083332875001,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 1541.4582893875,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 391.79535145,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 0.071,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 1.351416280375,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 1.3694170786500002,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 34.31560067035,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 1.2685977671750002,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 259.985332375,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 109.86533237500001,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 88.56,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 7.322902717500002,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 4.11955422,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 9.379734263125,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 194.99208950874998,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 668.15201569525,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Green coconut curry with salmon",
        "image": "https://media.wincacademy.nl/react/images/final-project/coconut-curry-salmon.jpeg",
        "url": "http://www.aliceincookingland.com/recipe/green-coconut-curry-salmon/",
        "yield": 18,
        "dietLabels": [],
        "healthLabels": [
          "Sugar-Conscious",
          "Pescatarian",
          "Dairy-Free",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Alcohol-Free",
          "Sulfite-Free"
        ],
        "cautions": [
          "Tree-Nuts",
          "Shellfish",
          "Sulfites",
          "FODMAP"
        ],
        "ingredientLines": [
          "1 1/2 lb salmon",
          "1 zuchinni finely chopped",
          "2 green peppers",
          "2 cloves garlic diced",
          "1 lb mushrooms sliced",
          "2 heads baby bok choy cut into fourths",
          "3 tsp ginger finely grated",
          "4 tbsp grapeseed oil",
          "2 14-oz cans coconut milk",
          "4 tbsp green curry paste",
          "2 tbsp fish sauce",
          "1 lime juiced",
          "1/2 cup fresh basil chopped",
          "2 green onions sliced",
          "1 tsp salt",
          "1 tsp pepper",
          "1 package Aisian noodles we used Soba"
        ],
        "ingredients": [
          {
            "text": "1 1/2 lb salmon",
            "quantity": 1.5,
            "measure": "pound",
            "food": "salmon",
            "weight": 680.388555,
            "foodCategory": "seafood",
            "foodId": "food_bhncugnadgibupafbeeapbislbom",
            "image": "https://www.edamam.com/food-img/9a0/9a0f38422e9f21dcedbc2dca0d8209ac.jpg"
          },
          {
            "text": "1 zuchinni finely chopped",
            "quantity": 1,
            "measure": "<unit>",
            "food": "zuchinni",
            "weight": 196,
            "foodCategory": "vegetables",
            "foodId": "food_avpihljbuwpd8ibbmahcabaros5s",
            "image": "https://www.edamam.com/food-img/f63/f637280594e4a731eccc1199194a8847.jpg"
          },
          {
            "text": "2 green peppers",
            "quantity": 2,
            "measure": "<unit>",
            "food": "green peppers",
            "weight": 232.57777777777778,
            "foodCategory": "vegetables",
            "foodId": "food_bz8rcwobbzm7zhb3wh2n7aznivou",
            "image": "https://www.edamam.com/food-img/629/629dc9fddc1f8aec27fa337dd6ce2b7c.jpg"
          },
          {
            "text": "2 cloves garlic diced",
            "quantity": 2,
            "measure": "clove",
            "food": "garlic",
            "weight": 6,
            "foodCategory": "vegetables",
            "foodId": "food_avtcmx6bgjv1jvay6s6stan8dnyp",
            "image": "https://www.edamam.com/food-img/6ee/6ee142951f48aaf94f4312409f8d133d.jpg"
          },
          {
            "text": "1 lb mushrooms sliced",
            "quantity": 1,
            "measure": "pound",
            "food": "mushrooms",
            "weight": 453.59237,
            "foodCategory": "vegetables",
            "foodId": "food_bvlose6arfl26ra396sjrb7hetqh",
            "image": "https://www.edamam.com/food-img/d63/d639cf4a2afc7407c1d1ce286028136b.jpg"
          },
          {
            "text": "2 heads baby bok choy cut into fourths",
            "quantity": 2,
            "measure": "head",
            "food": "bok choy",
            "weight": 151.99999999999983,
            "foodCategory": "vegetables",
            "foodId": "food_bq7w3usaxapk30b8utp6lasy79lv",
            "image": "https://www.edamam.com/food-img/c76/c7698a4dc6baecd186476820b6b91cdc.jpg"
          },
          {
            "text": "3 tsp ginger finely grated",
            "quantity": 3,
            "measure": "teaspoon",
            "food": "ginger",
            "weight": 6,
            "foodCategory": "vegetables",
            "foodId": "food_bi2ki2xb5zmmvbaiwf7ztbgktzp6",
            "image": "https://www.edamam.com/food-img/b9c/b9c06ef451ef29513880af0a53ebbaa6.jpg"
          },
          {
            "text": "4 tbsp grapeseed oil",
            "quantity": 4,
            "measure": "tablespoon",
            "food": "grapeseed oil",
            "weight": 54.4,
            "foodCategory": "Oils",
            "foodId": "food_br8vwihb5tm7wybd4ppzjaox5089",
            "image": "https://www.edamam.com/food-img/88b/88bb3399c7bf214d2bce6bd86780eaf2.jpg"
          },
          {
            "text": "2 14-oz cans coconut milk",
            "quantity": 28,
            "measure": "ounce",
            "food": "coconut milk",
            "weight": 793.7866475000001,
            "foodCategory": "non-dairy beverages",
            "foodId": "food_by1k6v2adj7drhbq9w1rpbpen9ms",
            "image": "https://www.edamam.com/food-img/671/671f7528eadb1b01efb53243d0ef0f80.JPG"
          },
          {
            "text": "4 tbsp green curry paste",
            "quantity": 4,
            "measure": "tablespoon",
            "food": "curry paste",
            "weight": 64,
            "foodCategory": "condiments and sauces",
            "foodId": "food_aojdol2are6zg7af2nincbe87jot",
            "image": "https://www.edamam.com/food-img/b6a/b6a9ebae5850f42eca0253827603ef9c.jpg"
          },
          {
            "text": "2 tbsp fish sauce",
            "quantity": 2,
            "measure": "tablespoon",
            "food": "fish sauce",
            "weight": 36,
            "foodCategory": "canned soup",
            "foodId": "food_ahlu6u3ab8bu1wap7cbqua3s1quk",
            "image": "https://www.edamam.com/food-img/7b5/7b58b769d8bf7b79acf12a76b79ea9bc.jpg"
          },
          {
            "text": "1 lime juiced",
            "quantity": 1,
            "measure": "<unit>",
            "food": "lime",
            "weight": 67,
            "foodCategory": "fruit",
            "foodId": "food_av58muyb8kg92fbk0g8g8aui5knv",
            "image": "https://www.edamam.com/food-img/48a/48a123c9576647c4ada6a41df5eeb22a.jpg"
          },
          {
            "text": "1/2 cup fresh basil chopped",
            "quantity": 0.5,
            "measure": "cup",
            "food": "fresh basil",
            "weight": 12,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_bfeht3obd58c3gak5ehpibxgbbs6",
            "image": "https://www.edamam.com/food-img/5f1/5f1b05685ac2b404236a5d1c1f3c8c10.jpg"
          },
          {
            "text": "2 green onions sliced",
            "quantity": 2,
            "measure": "<unit>",
            "food": "green onions",
            "weight": 30,
            "foodCategory": "vegetables",
            "foodId": "food_bknlkyzbuzo27pb11whr4bttkuy6",
            "image": "https://www.edamam.com/food-img/b89/b89986ed6aa466285bdd99bac34b3c46.jpg"
          },
          {
            "text": "1 tsp salt",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "salt",
            "weight": 6,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_btxz81db72hwbra2pncvebzzzum9",
            "image": "https://www.edamam.com/food-img/694/6943ea510918c6025795e8dc6e6eaaeb.jpg"
          },
          {
            "text": "1 tsp pepper",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "pepper",
            "weight": 2.9,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_b6ywzluaaxv02wad7s1r9ag4py89",
            "image": "https://www.edamam.com/food-img/c6e/c6e5c3bd8d3bc15175d9766971a4d1b2.jpg"
          },
          {
            "text": "1 package Aisian noodles we used Soba",
            "quantity": 1,
            "measure": "package",
            "food": "noodles",
            "weight": 340,
            "foodCategory": "grains",
            "foodId": "food_aefg3gqa71nrtpbhjfo3yb36kd81",
            "image": "https://www.edamam.com/food-img/800/800c9c0d7cef6b5474723682ffa2878d.jpg"
          }
        ],
        "calories": 5112.068417170556,
        "totalWeight": 3132.645350277778,
        "totalTime": 0,
        "cuisineType": [
          "nordic"
        ],
        "mealType": [
          "lunch/dinner"
        ],
        "dishType": [
          "main course"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 5112.068417170556,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 336.96978048289225,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 181.28297571055614,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 0.2074,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 47.68709068526722,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 73.26260006699724,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 328.1063749712389,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 297.98885939653667,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 30.11751557470222,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 32.25989848546667,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 0,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 230.65632545302884,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 665.70150452552,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 6120.048996514333,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 673.4619165553777,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 988.5084524161775,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 8413.89930292511,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 51.18356467470444,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 18.335398636711112,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 3885.2424455315554,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 246.90042395519998,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 345.5847355913334,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 6.220408624813333,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 4.799611279027777,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 114.07125079756834,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 7.403383890282219,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 1891.6150528181777,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 732.2150528181777,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 683.4000000000001,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 23.33407684378,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 1.9271847400000002,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 44.03291935599778,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 218.48374043807544,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 2193.2876144164557,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Vegan Herb Crackers recipes",
        "image": "https://media.wincacademy.nl/react/images/final-project/herb-crackers.jpeg",        
        "url": "https://elanaspantry.com/herb-crackers/",
        "yield": 15,
        "dietLabels": [
          "Low-Carb",
          "Low-Sodium"
        ],
        "healthLabels": [
          "Sugar-Conscious",
          "Low Potassium",
          "Kidney-Friendly",
          "Keto-Friendly",
          "Vegan",
          "Vegetarian",
          "Pescatarian",
          "Paleo",
          "Mediterranean",
          "Dairy-Free",
          "Gluten-Free",
          "Wheat-Free",
          "Egg-Free",
          "Peanut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "Sulfite-Free",
          "FODMAP-Free",
          "Kosher"
        ],
        "cautions": [
          "FODMAP"
        ],
        "ingredientLines": [
          "2 cups blanched almond flour (not almond meal)",
          "\xBE teaspoon celtic sea salt",
          "2 tablespoons herbes de provence",
          "1 tablespoon olive oil",
          "2 tablespoons water"
        ],
        "ingredients": [
          {
            "text": "2 cups blanched almond flour (not almond meal)",
            "quantity": 2,
            "measure": "cup",
            "food": "blanched almond flour",
            "weight": 224,
            "foodCategory": "grains",
            "foodId": "food_aquymekalw81cfbcaho71btv3lnt",
            "image": "https://www.edamam.com/food-img/4ce/4ce26863cf14ffeb473cc6f9edcc60f0.jpg"
          },
          {
            "text": "\xBE teaspoon celtic sea salt",
            "quantity": 0.75,
            "measure": "teaspoon",
            "food": "sea salt",
            "weight": 3.6406250001846567,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_a1vgrj1bs8rd1majvmd9ubz8ttkg",
            "image": "https://www.edamam.com/food-img/694/6943ea510918c6025795e8dc6e6eaaeb.jpg"
          },
          {
            "text": "2 tablespoons herbes de provence",
            "quantity": 2,
            "measure": "tablespoon",
            "food": "herbes de provence",
            "weight": 5.4,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_avsq22zadwyb5cb5sl1byaa4mbo8",
            "image": "https://www.edamam.com/food-img/89b/89b37a04e46e052671d73addcb84aa51.jpg"
          },
          {
            "text": "1 tablespoon olive oil",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "olive oil",
            "weight": 13.5,
            "foodCategory": "Oils",
            "foodId": "food_b1d1icuad3iktrbqby0hiagafaz7",
            "image": "https://www.edamam.com/food-img/4d6/4d651eaa8a353647746290c7a9b29d84.jpg"
          },
          {
            "text": "2 tablespoons water",
            "quantity": 2,
            "measure": "tablespoon",
            "food": "water",
            "weight": 29.573529562,
            "foodCategory": "water",
            "foodId": "food_a99vzubbk1ayrsad318rvbzr3dh0",
            "image": "https://www.edamam.com/food-img/5dd/5dd9d1361847b2ca53c4b19a8f92627e.jpg"
          }
        ],
        "calories": 1445.316,
        "totalWeight": 274.08661383452016,
        "totalTime": 30,
        "cuisineType": [
          "american"
        ],
        "mealType": [
          "breakfast"
        ],
        "dishType": [
          "starter"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 1445.316,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 125.81162,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 9.739500000000001,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 0,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 9.875115000000001,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 1.484865,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 46.10236,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 20.920359999999995,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 25.182000000000002,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 7.8203400000000025,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 0,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 50.60074000000001,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 0,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 633.6317435258399,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 260.2693461122648,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 12.191866138345203,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 1675.5672467418017,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 9.174523178099317,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 0.33829043722872015,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 1074.4284000000002,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 10.260000000000002,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 2.7,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 0.027702000000000004,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 0.021546000000000003,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 0.26676000000000005,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 0.029700000000000008,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 14.796000000000001,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 14.796000000000001,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 2.34117,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 100.71000000000001,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 29.967842200983043,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Baked Chicken Parm",
        "image": "https://media.wincacademy.nl/react/images/final-project/baked-chicken-parm.jpeg",
        "url": "https://food52.com/recipes/17016-baked-chicken-parm",
        "yield": 4,
        "dietLabels": [
          "High-Fiber",
          "Low-Fat"
        ],
        "healthLabels": [
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "Sulfite-Free"
        ],
        "cautions": [
          "Sulfites"
        ],
        "ingredientLines": [
          "1 tablespoon oil",
          "1 1/2 cup panko",
          "1/2 cup grated parmesan cheese",
          "1/4 teaspoon salt",
          "1/4 teaspoon ground black pepper",
          "1/8 teaspoon garlic powder",
          "1 teaspoon dried italian seasoning",
          "2 large eggs",
          "2 large boneless, skinless chicken breast halves",
          "1/2 cup grated sharp cheddar cheese or grated mozzarella cheese",
          "2 cups purchased marinara sauce",
          "4 servings angel hair pasta, prepared according to package instructions"
        ],
        "ingredients": [
          {
            "text": "1 tablespoon oil",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "oil",
            "weight": 14,
            "foodCategory": "Oils",
            "foodId": "food_bk9p9aaavhvoq4bqsnprobpsiuxs",
            "image": "https://www.edamam.com/food-img/07e/07e106ab3536d57428e5c46d009038f8.jpg"
          },
          {
            "text": "1 1/2 cup panko",
            "quantity": 1.5,
            "measure": "cup",
            "food": "panko",
            "weight": 90,
            "foodCategory": "grains",
            "foodId": "food_a9tnk2lbj0xkckbytqnx1ajhpqbp",
            "image": null
          },
          {
            "text": "1/2 cup grated parmesan cheese",
            "quantity": 0.5,
            "measure": "cup",
            "food": "parmesan cheese",
            "weight": 74.353125,
            "foodCategory": "Cheese",
            "foodId": "food_a104ppxa06d3emb272fkcab3cugd",
            "image": "https://www.edamam.com/food-img/f58/f588658627c59d5041e4664119829aa9.jpg"
          },
          {
            "text": "1/4 teaspoon salt",
            "quantity": 0.25,
            "measure": "teaspoon",
            "food": "salt",
            "weight": 1.5,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_btxz81db72hwbra2pncvebzzzum9",
            "image": "https://www.edamam.com/food-img/694/6943ea510918c6025795e8dc6e6eaaeb.jpg"
          },
          {
            "text": "1/4 teaspoon ground black pepper",
            "quantity": 0.25,
            "measure": "teaspoon",
            "food": "black pepper",
            "weight": 0.575,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_b6ywzluaaxv02wad7s1r9ag4py89",
            "image": "https://www.edamam.com/food-img/c6e/c6e5c3bd8d3bc15175d9766971a4d1b2.jpg"
          },
          {
            "text": "1/8 teaspoon garlic powder",
            "quantity": 0.125,
            "measure": "teaspoon",
            "food": "garlic powder",
            "weight": 0.3875,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_boq94r1a036492bdup9u1beyph0l",
            "image": "https://www.edamam.com/food-img/5c3/5c3db1d5a1a16b1f0a74796f74dd5985.jpg"
          },
          {
            "text": "1 teaspoon dried italian seasoning",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "italian seasoning",
            "weight": 1,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_avsq22zadwyb5cb5sl1byaa4mbo8",
            "image": "https://www.edamam.com/food-img/89b/89b37a04e46e052671d73addcb84aa51.jpg"
          },
          {
            "text": "2 large eggs",
            "quantity": 2,
            "measure": "<unit>",
            "food": "eggs",
            "weight": 100,
            "foodCategory": "Eggs",
            "foodId": "food_bhpradua77pk16aipcvzeayg732r",
            "image": "https://www.edamam.com/food-img/a7e/a7ec7c337cb47c6550b3b118e357f077.jpg"
          },
          {
            "text": "2 large boneless, skinless chicken breast halves",
            "quantity": 2,
            "measure": "half",
            "food": "boneless, skinless chicken breast",
            "weight": 217.5,
            "foodCategory": "Poultry",
            "foodId": "food_bdrxu94aj3x2djbpur8dhagfhkcn",
            "image": "https://www.edamam.com/food-img/da5/da510379d3650787338ca16fb69f4c94.jpg"
          },
          {
            "text": "1/2 cup grated sharp cheddar cheese or grated mozzarella cheese",
            "quantity": 0.5,
            "measure": "cup",
            "food": "cheddar cheese",
            "weight": 66,
            "foodCategory": "Cheese",
            "foodId": "food_bhppgmha1u27voagb8eptbp9g376",
            "image": "https://www.edamam.com/food-img/bcd/bcd94dde1fcde1475b5bf0540f821c5d.jpg"
          },
          {
            "text": "2 cups purchased marinara sauce",
            "quantity": 2,
            "measure": "cup",
            "food": "marinara sauce",
            "weight": 528,
            "foodCategory": "canned soup",
            "foodId": "food_a7hv5mybkkrs3ub78yhtxafs67bu",
            "image": "https://www.edamam.com/food-img/08b/08b3bb49c006689a458a8b9c4a4e0057.jpg"
          },
          {
            "text": "4 servings angel hair pasta, prepared according to package instructions",
            "quantity": 4,
            "measure": "serving",
            "food": "angel hair pasta",
            "weight": 1200,
            "foodCategory": "grains",
            "foodId": "food_a8hs60uayl5icia1qe8qoba1kwp8",
            "image": "https://www.edamam.com/food-img/296/296ff2b02ef3822928c3c923e22c7d19.jpg"
          }
        ],
        "calories": 6118.390125,
        "totalWeight": 2293.315625,
        "totalTime": 116,
        "cuisineType": [
          "mediterranean"
        ],
        "mealType": [
          "lunch/dinner"
        ],
        "dishType": [
          "main course"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 6118.390125,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 99.64538593750002,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 34.6237216875,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 0.913065,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 29.21728721875,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 17.610497531249997,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 1004.0793118749999,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 952.744961875,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 51.33435000000001,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 65.13982125000001,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 0,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 276.6349159375,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 659.2151250000001,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 4683.3015000000005,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 1981.3793750000002,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 857.972,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 5363.8595000000005,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 25.297121875000002,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 25.1352396875,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 3941.5084375,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 679.0112187500001,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 11.06465,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 1.5054243437500001,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 2.42291875,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 62.323053718749996,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 4.66494884375,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 376.59959375,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 376.59959375,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 2.8197875000000003,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 2.767765625,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 19.466153125,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 106.57482812500001,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 863.4466100000002,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Parmesan grissini",
        "image": "https://media.wincacademy.nl/react/images/final-project/parmesan-grissini.jpeg",
        "url": "https://www.goodfood.com.au/recipes/parmesan-grissini-20121001-33zi8",
        "yield": 6,
        "dietLabels": [
          "Low-Sodium"
        ],
        "healthLabels": [
          "Sugar-Conscious",
          "Low Potassium",
          "Kidney-Friendly",
          "Vegetarian",
          "Pescatarian",
          "Egg-Free",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "Kosher"
        ],
        "cautions": [
          "Sulfites"
        ],
        "ingredientLines": [
          "1 teaspoon (3 g) instant dried yeast",
          "a pinch of caster (superfine) sugar",
          "1 tablespoon extra virgin olive oil",
          "250 g (9 oz/2 cups) white strong flour",
          "60 g (2\xBC oz/\u2154 cup) grated parmesan cheese"
        ],
        "ingredients": [
          {
            "text": "1 teaspoon (3 g) instant dried yeast",
            "quantity": 3,
            "measure": "gram",
            "food": "yeast",
            "weight": 3,
            "foodCategory": "condiments and sauces",
            "foodId": "food_a2xisx4br72i19btvvxgzayoelqj",
            "image": "https://www.edamam.com/food-img/433/433749733fd8a22560cdb451b1317be1.jpg"
          },
          {
            "text": "a pinch of caster (superfine) sugar",
            "quantity": 1,
            "measure": "pinch",
            "food": "sugar",
            "weight": 0.2604166669968817,
            "foodCategory": "sugars",
            "foodId": "food_axi2ijobrk819yb0adceobnhm1c2",
            "image": "https://www.edamam.com/food-img/ecb/ecb3f5aaed96d0188c21b8369be07765.jpg"
          },
          {
            "text": "1 tablespoon extra virgin olive oil",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "extra virgin olive oil",
            "weight": 13.5,
            "foodCategory": "Oils",
            "foodId": "food_b1d1icuad3iktrbqby0hiagafaz7",
            "image": "https://www.edamam.com/food-img/4d6/4d651eaa8a353647746290c7a9b29d84.jpg"
          },
          {
            "text": "250 g (9 oz/2 cups) white strong flour",
            "quantity": 250,
            "measure": "gram",
            "food": "flour",
            "weight": 250,
            "foodCategory": "grains",
            "foodId": "food_ahebfs0a985an4aubqaebbipra58",
            "image": "https://www.edamam.com/food-img/b4c/b4c739e76a6f2172b7ad49d0aa41d5aa.jpg"
          },
          {
            "text": "60 g (2\xBC oz/\u2154 cup) grated parmesan cheese",
            "quantity": 60,
            "measure": "gram",
            "food": "parmesan cheese",
            "weight": 60,
            "foodCategory": "Cheese",
            "foodId": "food_a104ppxa06d3emb272fkcab3cugd",
            "image": "https://www.edamam.com/food-img/f58/f588658627c59d5041e4664119829aa9.jpg"
          }
        ],
        "calories": 1275.297812501278,
        "totalWeight": 326.7604166669969,
        "totalTime": 90,
        "cuisineType": [
          "french"
        ],
        "mealType": [
          "lunch/dinner"
        ],
        "dishType": [
          "biscuits and cookies"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 1275.297812501278,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 31.676299999999998,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 12.12761,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 0,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 14.705504999999999,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 2.7950150000000002,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 194.2039645836635,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 186.64696458366348,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 7.557,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 1.414895833662888,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 0.25989583366288793,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 48.48819999999999,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 40.8,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 832.40260416667,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 748.93760416667,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 83.02,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 351.4902083333399,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 3.557830208333498,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 3.6382260416667,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 705.51,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 124.19999999999999,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 0.009,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 0.6530999999999999,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 0.4192494791667294,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 4.4936,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 0.20959999999999995,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 139.39999999999998,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 139.39999999999998,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 0.7221,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 0.3,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 2.21925,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 9.909,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 47.4484520833334,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Easy Chili Almonds recipes",
        "image": "https://media.wincacademy.nl/react/images/final-project/easy-chili-almonds.jpeg",
        "url": "http://www.pumpkinnspice.com/2017/02/05/easy-chili-almonds/",
        "yield": 2,
        "dietLabels": [
          "High-Fiber",
          "Low-Carb"
        ],
        "healthLabels": [
          "Vegan",
          "Vegetarian",
          "Pescatarian",
          "Paleo",
          "Mediterranean",
          "DASH",
          "Dairy-Free",
          "Gluten-Free",
          "Wheat-Free",
          "Egg-Free",
          "Peanut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "Sulfite-Free",
          "Kosher"
        ],
        "cautions": [],
        "ingredientLines": [
          "2 cups California Almonds",
          "1 tablespoon olive oil",
          "1 1/2 teaspoons chili powder",
          "1 tablespoon kosher salt",
          "2 tablespoons fresh cilantro, chopped"
        ],
        "ingredients": [
          {
            "text": "2 cups California Almonds",
            "quantity": 2,
            "measure": "cup",
            "food": "Almonds",
            "weight": 286,
            "foodCategory": "plant-based protein",
            "foodId": "food_bq4d2wras281i0br37nrnaglo3yc",
            "image": "https://www.edamam.com/food-img/6c2/6c2dc21adf11afc4c8d390ee2f651e56.jpg"
          },
          {
            "text": "1 tablespoon olive oil",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "olive oil",
            "weight": 13.5,
            "foodCategory": "Oils",
            "foodId": "food_b1d1icuad3iktrbqby0hiagafaz7",
            "image": "https://www.edamam.com/food-img/4d6/4d651eaa8a353647746290c7a9b29d84.jpg"
          },
          {
            "text": "1 1/2 teaspoons chili powder",
            "quantity": 1.5,
            "measure": "teaspoon",
            "food": "chili powder",
            "weight": 4.050000000000001,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_aii2sclb4r123rbfr2ybjasrl3nc",
            "image": "https://www.edamam.com/food-img/e6f/e6f19043caefc23b5feda5520076617e.jpg"
          },
          {
            "text": "1 tablespoon kosher salt",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "kosher salt",
            "weight": 14.562499999753793,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_a1vgrj1bs8rd1majvmd9ubz8ttkg",
            "image": "https://www.edamam.com/food-img/694/6943ea510918c6025795e8dc6e6eaaeb.jpg"
          },
          {
            "text": "2 tablespoons fresh cilantro, chopped",
            "quantity": 2,
            "measure": "tablespoon",
            "food": "cilantro",
            "weight": 1.999999999966186,
            "foodCategory": "vegetables",
            "foodId": "food_alhzhuwb4lc7jnb5s6f02by60bzp",
            "image": "https://www.edamam.com/food-img/d57/d57e375b6ff99a90c7ee2b1990a1af36.jpg"
          }
        ],
        "calories": 1787.160999999992,
        "totalWeight": 307.0732646524249,
        "totalTime": 10,
        "cuisineType": [
          "american"
        ],
        "mealType": [
          "lunch/dinner"
        ],
        "dishType": [
          "main course"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 1787.160999999992,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 156.88853999999984,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 12.837790999999994,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 0.042899999999999994,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 100.22114049999989,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 37.00658799999999,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 63.71924999999876,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 26.50384999999971,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 37.21539999999905,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 12.749594999999704,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 0,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 61.07672999999927,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 0,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 710.5504139999216,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 784.5455835165673,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 778.7697326465158,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 2186.0318611720204,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 11.427276773352515,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 9.108873264652289,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 1388.7699999999836,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 66.80149999988606,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 0.5683499999908702,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 0.5977649999999773,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 3.2959899999999447,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 10.839559999999622,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 0.47960699999994966,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 128.21399999997902,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 128.21399999997902,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 76.83371999999916,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 18.60784999989518,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 14.895221529273739,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Korean Seasoned Potatoes (\uAC10\uC790 \uC870&",
        "image": "https://media.wincacademy.nl/react/images/final-project/korean-potatoes.webp",
        "url": "http://www.food.com/recipe/korean-seasoned-potatoes-44048-51088-51312-390718",
        "yield": 4,
        "dietLabels": [],
        "healthLabels": [
          "Sugar-Conscious",
          "Vegan",
          "Vegetarian",
          "Pescatarian",
          "Dairy-Free",
          "Egg-Free",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "Kosher"
        ],
        "cautions": [],
        "ingredientLines": [
          "2 medium potatoes",
          "2 tablespoons soy sauce",
          "2 teaspoons sugar (or sweetener of your choice)",
          "1 teaspoon garlic, minced",
          "2 teaspoons sesame seeds",
          "1 -2 teaspoon sesame seed oil",
          "4 tablespoons scallions, minced"
        ],
        "ingredients": [
          {
            "text": "2 medium potatoes",
            "quantity": 2,
            "measure": "<unit>",
            "food": "potatoes",
            "weight": 426,
            "foodCategory": "vegetables",
            "foodId": "food_abiw5baauresjmb6xpap2bg3otzu",
            "image": "https://www.edamam.com/food-img/651/6512e82417bce15c2899630c1a2799df.jpg"
          },
          {
            "text": "2 tablespoons soy sauce",
            "quantity": 2,
            "measure": "tablespoon",
            "food": "soy sauce",
            "weight": 32,
            "foodCategory": "plant-based protein",
            "foodId": "food_a5g9yevb1iactoaiimbvjbkrxueh",
            "image": "https://www.edamam.com/food-img/f56/f562e461eb0618f367f538b836c17b82.jpg"
          },
          {
            "text": "2 teaspoons sugar (or sweetener of your choice)",
            "quantity": 2,
            "measure": "teaspoon",
            "food": "sugar",
            "weight": 8.4,
            "foodCategory": "sugars",
            "foodId": "food_axi2ijobrk819yb0adceobnhm1c2",
            "image": "https://www.edamam.com/food-img/ecb/ecb3f5aaed96d0188c21b8369be07765.jpg"
          },
          {
            "text": "1 teaspoon garlic, minced",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "garlic",
            "weight": 2.8,
            "foodCategory": "vegetables",
            "foodId": "food_avtcmx6bgjv1jvay6s6stan8dnyp",
            "image": "https://www.edamam.com/food-img/6ee/6ee142951f48aaf94f4312409f8d133d.jpg"
          },
          {
            "text": "2 teaspoons sesame seeds",
            "quantity": 2,
            "measure": "teaspoon",
            "food": "sesame seeds",
            "weight": 6.000000000304327,
            "foodCategory": "plant-based protein",
            "foodId": "food_bvxfnx8bwz2q3abs04kd6bbuf9w8",
            "image": "https://www.edamam.com/food-img/291/291b355a7a0948716243164427697279.jpg"
          },
          {
            "text": "1 -2 teaspoon sesame seed oil",
            "quantity": 1.5,
            "measure": "teaspoon",
            "food": "oil",
            "weight": 6.75,
            "foodCategory": "Oils",
            "foodId": "food_bk9p9aaavhvoq4bqsnprobpsiuxs",
            "image": "https://www.edamam.com/food-img/07e/07e106ab3536d57428e5c46d009038f8.jpg"
          },
          {
            "text": "4 tablespoons scallions, minced",
            "quantity": 4,
            "measure": "tablespoon",
            "food": "scallions",
            "weight": 24,
            "foodCategory": "vegetables",
            "foodId": "food_bknlkyzbuzo27pb11whr4bttkuy6",
            "image": "https://www.edamam.com/food-img/b89/b89986ed6aa466285bdd99bac34b3c46.jpg"
          }
        ],
        "calories": 483.3900000017438,
        "totalWeight": 505.9500000003043,
        "totalTime": 20,
        "cuisineType": [
          "south east asian",
          "korean"
        ],
        "mealType": [
          "lunch/dinner"
        ],
        "dishType": [
          "main course"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 483.3900000017438,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 10.35560000015116,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 1.058849500021172,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 0.026662500000000002,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 5.440138000057089,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 3.498037000066261,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 88.49240000007136,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 77.47360000003545,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 11.018800000035911,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 12.439200000000914,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 8.3832,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 12.891080000053957,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 0,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 1788.3800000000335,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 142.6120000029672,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 148.2200000010682,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 2038.376000001424,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 5.06680000004428,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 2.105720000023585,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 346.8440000019142,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 12,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 89.3076,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 0.41762000000240723,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 0.22781600000075167,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 5.60926000001374,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 1.4006800000024042,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 93.9040000002952,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 93.9040000002952,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 1.3703900000007612,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 62.63435,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 384.2389200000143,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Oven Baked Mexican Rice recipes",
        "image": "https://media.wincacademy.nl/react/images/final-project/mexican-rice.webp",
        "url": "http://keciasflavorbreakthrough.com/oven-baked-mexican-rice/",
        "yield": 4,
        "dietLabels": [],
        "healthLabels": [
          "Pescatarian",
          "Gluten-Free",
          "Wheat-Free",
          "Egg-Free",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "No oil added",
          "Sulfite-Free",
          "Kosher"
        ],
        "cautions": [
          "Sulfites"
        ],
        "ingredientLines": [
          "1 cup whole grain rice",
          "2 cup chicken or vegetable broth",
          "1 cup tomato sauce",
          "6 scallions chopped, divided",
          "1 jalapeno pepper, seeds, veins removed and diced",
          "\xBD bell pepper diced",
          "1 clove garlic minced",
          "\xBD cup frozen sweet corn kernels, thawed",
          "1 tsp cilantro",
          "2 tsp cumin",
          "1 tsp chili powder",
          "2 tsp salt",
          "1/2 cup shredded cheddar or Mexican blend cheese"
        ],
        "ingredients": [
          {
            "text": "1 cup whole grain rice",
            "quantity": 1,
            "measure": "cup",
            "food": "whole grain rice",
            "weight": 190,
            "foodCategory": "grains",
            "foodId": "food_aro09r9avsklizbsberuoaegj0uh",
            "image": "https://www.edamam.com/food-img/c45/c453c255234a6f7f798d3f2aaa74bbcd.jpg"
          },
          {
            "text": "2 cup chicken or vegetable broth",
            "quantity": 2,
            "measure": "cup",
            "food": "vegetable broth",
            "weight": 454,
            "foodCategory": "Vegan products",
            "foodId": "food_bb2qjrjamst0vmam39stubtkmrs4",
            "image": "https://www.edamam.com/food-img/e61/e6184a8681b772e5198ef0ca1919e1b7.jpg"
          },
          {
            "text": "1 cup tomato sauce",
            "quantity": 1,
            "measure": "cup",
            "food": "tomato sauce",
            "weight": 245,
            "foodCategory": "canned vegetables",
            "foodId": "food_altklniaqmdz3eb1rlf1ybjv8ihn",
            "image": null
          },
          {
            "text": "6 scallions chopped, divided",
            "quantity": 6,
            "measure": "<unit>",
            "food": "scallions",
            "weight": 90,
            "foodCategory": "vegetables",
            "foodId": "food_bknlkyzbuzo27pb11whr4bttkuy6",
            "image": "https://www.edamam.com/food-img/b89/b89986ed6aa466285bdd99bac34b3c46.jpg"
          },
          {
            "text": "1 jalapeno pepper, seeds, veins removed and diced",
            "quantity": 1,
            "measure": "<unit>",
            "food": "jalapeno pepper",
            "weight": 14,
            "foodCategory": "vegetables",
            "foodId": "food_b7txsnbadj6plsbq27zvwah80r6y",
            "image": "https://www.edamam.com/food-img/0df/0df9aa459870a6d477b0925c1fdb6d4c.jpg"
          },
          {
            "text": "\xBD bell pepper diced",
            "quantity": 0.5,
            "measure": "<unit>",
            "food": "bell pepper",
            "weight": 59.5,
            "foodCategory": "vegetables",
            "foodId": "food_a8g63g7ak6bnmvbu7agxibp4a0dy",
            "image": "https://www.edamam.com/food-img/4dc/4dc48b1a506d334b4ab6671b9d56a18f.jpeg"
          },
          {
            "text": "1 clove garlic minced",
            "quantity": 1,
            "measure": "clove",
            "food": "garlic",
            "weight": 3,
            "foodCategory": "vegetables",
            "foodId": "food_avtcmx6bgjv1jvay6s6stan8dnyp",
            "image": "https://www.edamam.com/food-img/6ee/6ee142951f48aaf94f4312409f8d133d.jpg"
          },
          {
            "text": "\xBD cup frozen sweet corn kernels, thawed",
            "quantity": 0.5,
            "measure": "cup",
            "food": "corn kernels",
            "weight": 70.5,
            "foodCategory": "vegetables",
            "foodId": "food_bljsxw8akb9zr5aj5dahpay2gxsb",
            "image": "https://www.edamam.com/food-img/34c/34c09c7af85efb3a2025167cc38af8d1.jpg"
          },
          {
            "text": "1 tsp cilantro",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "cilantro",
            "weight": 0.33333333335024,
            "foodCategory": "vegetables",
            "foodId": "food_alhzhuwb4lc7jnb5s6f02by60bzp",
            "image": "https://www.edamam.com/food-img/d57/d57e375b6ff99a90c7ee2b1990a1af36.jpg"
          },
          {
            "text": "2 tsp cumin",
            "quantity": 2,
            "measure": "teaspoon",
            "food": "cumin",
            "weight": 4.2,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_a8jjbx4biqndasapojdb5by3e92e",
            "image": "https://www.edamam.com/food-img/07e/07e2a4eb77ce46591033846504817d35.jpg"
          },
          {
            "text": "1 tsp chili powder",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "chili powder",
            "weight": 2.7,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_aii2sclb4r123rbfr2ybjasrl3nc",
            "image": "https://www.edamam.com/food-img/e6f/e6f19043caefc23b5feda5520076617e.jpg"
          },
          {
            "text": "2 tsp salt",
            "quantity": 2,
            "measure": "teaspoon",
            "food": "salt",
            "weight": 12,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_btxz81db72hwbra2pncvebzzzum9",
            "image": "https://www.edamam.com/food-img/694/6943ea510918c6025795e8dc6e6eaaeb.jpg"
          },
          {
            "text": "1/2 cup shredded cheddar or Mexican blend cheese",
            "quantity": 0.5,
            "measure": "cup",
            "food": "Mexican blend cheese",
            "weight": 56,
            "foodCategory": "Cheese",
            "foodId": "food_ari4tsrahqllsdap5f2rkb5g60ng",
            "image": "https://www.edamam.com/food-img/8ee/8ee24c655103a961f2c48054b672a9db.jpg"
          }
        ],
        "calories": 1123.0241452052305,
        "totalWeight": 1192.4077378998313,
        "totalTime": 50,
        "cuisineType": [
          "mexican"
        ],
        "mealType": [
          "lunch/dinner"
        ],
        "dishType": [
          "main course"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 1123.0241452052305,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 24.70364773767342,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 10.97607104170667,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 0,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 7.384159168186714,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 3.43750068367334,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 192.94110791691398,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 175.34687236822018,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 17.594235548693803,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 17.516731647060148,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 0,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 36.73504390126037,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 53.2,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 2765.5383320000396,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 612.3098797637601,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 393.489078675556,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 2051.7486483513735,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 11.424348741549686,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 7.386391343193232,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 969.6826463092882,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 365.3858809112703,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 129.28132405812454,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 1.0456329733333447,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 0.6373697849600275,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 13.972286409053524,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 1.7363836725666917,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 160.10624152709713,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 186.89624152709712,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 0.6890773940000001,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 0.28166164000000005,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 6.9083901328137545,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 211.47728196646577,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 922.7590471832152,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Swedish Pancakes",
        "image": "https://media.wincacademy.nl/react/images/final-project/swedish-pancakes.webp",
        "url": "http://scratchthiswithsandy.com/2014/01/19/swedish-pancakes/",
        "yield": 6,
        "dietLabels": [
          "Balanced",
          "Low-Sodium"
        ],
        "healthLabels": [
          "Kidney-Friendly",
          "Vegetarian",
          "Pescatarian",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "Kosher"
        ],
        "cautions": [],
        "ingredientLines": [
          "* 4 egg",
          "* 2 cup milk",
          "* 3/4 cup flour",
          "* 1 tbl sugar",
          "* pinch of salt",
          "* 2 tbl melted butter"
        ],
        "ingredients": [
          {
            "text": "* 4 egg",
            "quantity": 4,
            "measure": "<unit>",
            "food": "egg",
            "weight": 172,
            "foodCategory": "Eggs",
            "foodId": "food_bhpradua77pk16aipcvzeayg732r",
            "image": "https://www.edamam.com/food-img/a7e/a7ec7c337cb47c6550b3b118e357f077.jpg"
          },
          {
            "text": "* 2 cup milk",
            "quantity": 2,
            "measure": "cup",
            "food": "milk",
            "weight": 488,
            "foodCategory": "Milk",
            "foodId": "food_b49rs1kaw0jktabzkg2vvanvvsis",
            "image": "https://www.edamam.com/food-img/7c9/7c9962acf83654a8d98ea6a2ade93735.jpg"
          },
          {
            "text": "* 3/4 cup flour",
            "quantity": 0.75,
            "measure": "cup",
            "food": "flour",
            "weight": 93.75,
            "foodCategory": "grains",
            "foodId": "food_ahebfs0a985an4aubqaebbipra58",
            "image": "https://www.edamam.com/food-img/b4c/b4c739e76a6f2172b7ad49d0aa41d5aa.jpg"
          },
          {
            "text": "* 1 tbl sugar",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "sugar",
            "weight": 12.4999999997887,
            "foodCategory": "sugars",
            "foodId": "food_axi2ijobrk819yb0adceobnhm1c2",
            "image": "https://www.edamam.com/food-img/ecb/ecb3f5aaed96d0188c21b8369be07765.jpg"
          },
          {
            "text": "* pinch of salt",
            "quantity": 1,
            "measure": "pinch",
            "food": "salt",
            "weight": 0.380208333815447,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_btxz81db72hwbra2pncvebzzzum9",
            "image": "https://www.edamam.com/food-img/694/6943ea510918c6025795e8dc6e6eaaeb.jpg"
          },
          {
            "text": "* 2 tbl melted butter",
            "quantity": 2,
            "measure": "tablespoon",
            "food": "butter",
            "weight": 28.4,
            "foodCategory": "Dairy",
            "foodId": "food_awz3iefajbk1fwahq9logahmgltj",
            "image": "https://www.edamam.com/food-img/713/71397239b670d88c04faa8d05035cab4.jpg"
          }
        ],
        "calories": 1136.8929999991822,
        "totalWeight": 795.030208333604,
        "totalTime": 0,
        "cuisineType": [
          "nordic"
        ],
        "mealType": [
          "breakfast"
        ],
        "dishType": [
          "pancake"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 1136.8929999991822,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 56.171189999999996,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 29.211744500000002,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 0.9963119999999999,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 16.3058465,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 5.489919499999999,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 108.71756499978872,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 106.18631499978872,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 2.53125,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 38.02556499978912,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 12.474999999789123,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 46.900975,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 749.6999999999999,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 606.5651460201889,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 668.8547500001135,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 90.63680208333815,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 988.9289166667011,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 4.266459687501484,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 4.707840208333794,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 858.546,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 693.9359999999999,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 0,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 0.40719999999999995,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 1.66029099999996,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 1.747123,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 0.5101819999999999,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 130.467,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 130.467,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 3.77508,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 10.21,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 2.86273,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 4.24925,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 577.3256204166676,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Pizza with taleggio, prosciutto and pear",
        "image": "https://media.wincacademy.nl/react/images/final-project/pizza-pear.jpeg",
        "url": "https://www.goodfood.com.au/recipes/pizza-with-taleggio-prosciutto-and-pear-20111018-29wks",
        "yield": 12,
        "dietLabels": [
          "Balanced"
        ],
        "healthLabels": [
          "Sugar-Conscious",
          "Egg-Free",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "Sulfite-Free"
        ],
        "cautions": [
          "Sulfites"
        ],
        "ingredientLines": [
          "500g flour",
          "1 tbsp instant yeast",
          "1 tsp salt",
          "300ml warm water",
          "2 tbsp olive oil",
          "For the topping",
          "1-2 tbsp olive oil",
          "300g taleggio",
          "8 slices prosciutto",
          "2 pears, finely sliced",
          "handful fresh rocket"
        ],
        "ingredients": [
          {
            "text": "500g flour",
            "quantity": 500,
            "measure": "gram",
            "food": "flour",
            "weight": 500,
            "foodCategory": "grains",
            "foodId": "food_ahebfs0a985an4aubqaebbipra58",
            "image": "https://www.edamam.com/food-img/b4c/b4c739e76a6f2172b7ad49d0aa41d5aa.jpg"
          },
          {
            "text": "1 tbsp instant yeast",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "yeast",
            "weight": 12,
            "foodCategory": "condiments and sauces",
            "foodId": "food_a2xisx4br72i19btvvxgzayoelqj",
            "image": "https://www.edamam.com/food-img/433/433749733fd8a22560cdb451b1317be1.jpg"
          },
          {
            "text": "1 tsp salt",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "salt",
            "weight": 6,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_btxz81db72hwbra2pncvebzzzum9",
            "image": "https://www.edamam.com/food-img/694/6943ea510918c6025795e8dc6e6eaaeb.jpg"
          },
          {
            "text": "300ml warm water",
            "quantity": 300,
            "measure": "milliliter",
            "food": "water",
            "weight": 300,
            "foodCategory": "water",
            "foodId": "food_a99vzubbk1ayrsad318rvbzr3dh0",
            "image": "https://www.edamam.com/food-img/5dd/5dd9d1361847b2ca53c4b19a8f92627e.jpg"
          },
          {
            "text": "2 tbsp olive oil",
            "quantity": 2,
            "measure": "tablespoon",
            "food": "olive oil",
            "weight": 27,
            "foodCategory": "Oils",
            "foodId": "food_b1d1icuad3iktrbqby0hiagafaz7",
            "image": "https://www.edamam.com/food-img/4d6/4d651eaa8a353647746290c7a9b29d84.jpg"
          },
          {
            "text": "1-2 tbsp olive oil",
            "quantity": 1.5,
            "measure": "tablespoon",
            "food": "olive oil",
            "weight": 20.25,
            "foodCategory": "Oils",
            "foodId": "food_b1d1icuad3iktrbqby0hiagafaz7",
            "image": "https://www.edamam.com/food-img/4d6/4d651eaa8a353647746290c7a9b29d84.jpg"
          },
          {
            "text": "300g taleggio",
            "quantity": 300,
            "measure": "gram",
            "food": "taleggio",
            "weight": 300,
            "foodCategory": "Cheese",
            "foodId": "food_b6s9dpea421339bjgiudnaoxh7nl",
            "image": "https://www.edamam.com/food-img/419/419fc950e8f2a589a11d63efb28b8bef.jpg"
          },
          {
            "text": "8 slices prosciutto",
            "quantity": 8,
            "measure": "slice",
            "food": "prosciutto",
            "weight": 120,
            "foodCategory": "cured meats",
            "foodId": "food_au1dzjfa990c8yap79k4nawq65y9",
            "image": "https://www.edamam.com/food-img/802/8029e7b80cce92694182b85a1ebd1822.jpg"
          },
          {
            "text": "2 pears, finely sliced",
            "quantity": 2,
            "measure": "<unit>",
            "food": "pears",
            "weight": 372.8888888888889,
            "foodCategory": "fruit",
            "foodId": "food_bq6stkiaxkwhxia9q4v7wanjnew0",
            "image": "https://www.edamam.com/food-img/65a/65aec51d264db28bbe27117c9fdaaca7.jpg"
          },
          {
            "text": "handful fresh rocket",
            "quantity": 1,
            "measure": "handful",
            "food": "rocket",
            "weight": 2.5,
            "foodCategory": "vegetables",
            "foodId": "food_a8z1kzrawhksuzav2g1irb6zf4zc",
            "image": "https://www.edamam.com/food-img/fa7/fa761a311efc0ec361a5eba4ed71870e.jpeg"
          }
        ],
        "calories": 3623.8616666666667,
        "totalWeight": 1654.638888888889,
        "totalTime": 120,
        "cuisineType": [
          "italian"
        ],
        "mealType": [
          "lunch/dinner"
        ],
        "dishType": [
          "main course"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 3623.8616666666667,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 136.36574444444446,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 56.61658555555556,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 0,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 61.39480416666666,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 10.733648055555555,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 445.1186277777778,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 416.7910722222223,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 28.327555555555556,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 39.137916666666676,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 0,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 150.66970000000003,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 300,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 5793.4688888888895,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 1301.6325,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 236.75722222222225,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 2264.848611111111,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 9.404700000000002,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 15.379438888888888,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 2085.086666666667,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 729.7038888888889,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 16.445222222222224,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 2.729046666666667,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 2.533501111111111,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 18.229176111111112,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 1.6949627777777776,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 631.3272222222222,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 631.3272222222222,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 4.9644,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 2.2800000000000002,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 8.504591666666666,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 55.11461111111112,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 897.795861111111,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Strawberry Cheesecake recipes",
        "image": "https://media.wincacademy.nl/react/images/final-project/strawberry-cheesecake.webp",
        "url": "http://allrecipes.com/recipe/222588/strawberry-cheesecake/",
        "yield": 12,
        "dietLabels": [],
        "healthLabels": [
          "Vegetarian",
          "Pescatarian",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "Kosher"
        ],
        "cautions": [
          "Gluten",
          "Wheat",
          "Sulfites"
        ],
        "ingredientLines": [
          "1 1/4 cups graham cracker crumbs",
          "1/4 cup white sugar",
          "2 teaspoons ground cinnamon",
          "1/3 cup butter, melted",
          "2 (10 ounce) packages frozen sweetened sliced strawberries, thawed and drained",
          "1 tablespoon cornstarch",
          "3 (8 ounce) packages cream cheese, softened",
          "1 (14 ounce) can sweetened condensed milk",
          "1/4 cup lemon juice",
          "1/2 teaspoon vanilla extract",
          "3 eggs",
          "1 tablespoon water (optional)"
        ],
        "ingredients": [
          {
            "text": "1 1/4 cups graham cracker crumbs",
            "quantity": 1.25,
            "measure": "cup",
            "food": "cracker crumbs",
            "weight": 65,
            "foodCategory": "crackers",
            "foodId": "food_bngjmfmb13ckgcaefl7gta8r5zx5",
            "image": "https://www.edamam.com/food-img/533/5335c3d911793785012a46379a6ad2d3.jpg"
          },
          {
            "text": "1/4 cup white sugar",
            "quantity": 0.25,
            "measure": "cup",
            "food": "white sugar",
            "weight": 50,
            "foodCategory": "sugars",
            "foodId": "food_axi2ijobrk819yb0adceobnhm1c2",
            "image": "https://www.edamam.com/food-img/ecb/ecb3f5aaed96d0188c21b8369be07765.jpg"
          },
          {
            "text": "2 teaspoons ground cinnamon",
            "quantity": 2,
            "measure": "teaspoon",
            "food": "ground cinnamon",
            "weight": 5.2,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_atjxtznauw5zabaixm24xa787onz",
            "image": "https://www.edamam.com/food-img/d4d/d4daa18b92c596a1c99c08537c38e65b.jpg"
          },
          {
            "text": "1/3 cup butter, melted",
            "quantity": 0.3333333333333333,
            "measure": "cup",
            "food": "butter",
            "weight": 75.66666666666666,
            "foodCategory": "Dairy",
            "foodId": "food_awz3iefajbk1fwahq9logahmgltj",
            "image": "https://www.edamam.com/food-img/713/71397239b670d88c04faa8d05035cab4.jpg"
          },
          {
            "text": "2 (10 ounce) packages frozen sweetened sliced strawberries, thawed and drained",
            "quantity": 20,
            "measure": "ounce",
            "food": "strawberries",
            "weight": 566.9904625,
            "foodCategory": "fruit",
            "foodId": "food_b4s2ibkbrrucmbabbaxhfau8ay42",
            "image": "https://www.edamam.com/food-img/00c/00c8851e401bf7975be7f73499b4b573.jpg"
          },
          {
            "text": "1 tablespoon cornstarch",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "cornstarch",
            "weight": 7.999999999864745,
            "foodCategory": null,
            "foodId": "food_bevnfkfbvjm45pbbgj9nsb3ypntm",
            "image": "https://www.edamam.com/food-img/f9b/f9b74d9495b40c0aea955c37a1fc39dc.jpg"
          },
          {
            "text": "3 (8 ounce) packages cream cheese, softened",
            "quantity": 24,
            "measure": "ounce",
            "food": "cream cheese",
            "weight": 680.388555,
            "foodCategory": "Cheese",
            "foodId": "food_a7rvc49a09a7yjbq3ekjbbauyoqa",
            "image": "https://www.edamam.com/food-img/ddd/dddce306e7ee41e8e07dc62e28cab94b.jpg"
          },
          {
            "text": "1 (14 ounce) can sweetened condensed milk",
            "quantity": 14,
            "measure": "ounce",
            "food": "sweetened condensed milk",
            "weight": 396.89332375000004,
            "foodCategory": "Milk",
            "foodId": "food_a89byenbz1jssabxmx7i6aa77jz1",
            "image": "https://www.edamam.com/food-img/bc9/bc97e9aa15ccef74dbad4d6267e30e3f.jpg"
          },
          {
            "text": "1/4 cup lemon juice",
            "quantity": 0.25,
            "measure": "cup",
            "food": "lemon juice",
            "weight": 61,
            "foodCategory": "100% juice",
            "foodId": "food_bglm6vxahuauteb0n6ynfbg9eryu",
            "image": "https://www.edamam.com/food-img/e31/e310952d214e78a4cb8b73f30ceeaaf2.jpg"
          },
          {
            "text": "1/2 teaspoon vanilla extract",
            "quantity": 0.5,
            "measure": "teaspoon",
            "food": "vanilla extract",
            "weight": 2.1,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_bh1wvnqaw3q7ciascfoygaabax2a",
            "image": "https://www.edamam.com/food-img/90f/90f910b0bf82750d4f6528263e014cca.jpg"
          },
          {
            "text": "3 eggs",
            "quantity": 3,
            "measure": "<unit>",
            "food": "eggs",
            "weight": 129,
            "foodCategory": "Eggs",
            "foodId": "food_bhpradua77pk16aipcvzeayg732r",
            "image": "https://www.edamam.com/food-img/a7e/a7ec7c337cb47c6550b3b118e357f077.jpg"
          },
          {
            "text": "1 tablespoon water (optional)",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "water",
            "weight": 14.786764781,
            "foodCategory": "water",
            "foodId": "food_a99vzubbk1ayrsad318rvbzr3dh0",
            "image": "https://www.edamam.com/food-img/5dd/5dd9d1361847b2ca53c4b19a8f92627e.jpg"
          }
        ],
        "calories": 5097.185375336985,
        "totalWeight": 2055.0257726975315,
        "totalTime": 645,
        "cuisineType": [
          "american"
        ],
        "mealType": [
          "lunch/dinner"
        ],
        "dishType": [
          "desserts"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 5097.185375336985,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 360.2325051190833,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 199.67873967423336,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 3.2287733333333333,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 93.42800230728746,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 25.31875591992914,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 393.92277982837663,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 378.0717705783778,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 15.851009249998782,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 323.13166435175,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 49.9,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 97.1447459855413,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 1525.9344739083335,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 3659.6764554620613,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 2110.1749002934275,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 274.24919523113937,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 3641.375844637496,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 11.102928053707698,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 10.184514197728019,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 2305.5836883874827,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 3514.3330755000006,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 367.5142183675,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 0.9711577467083332,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 3.5607334889666666,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 7.099651569875,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 1.0063791067374999,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 427.49071766249995,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 335.1907176625,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 54.599999999999994,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 4.724035345333334,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 8.5911179775,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 9.544035135416665,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 86.93748487916668,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 1181.137699732458,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Mushroom and Spinach Ravioli",
        "image": "https://media.wincacademy.nl/react/images/final-project/spinach-ravioli.jpeg",
        "url": "http://ourlifetastesgood.blogspot.com/2012/07/mushroom-and-spinach-ravioli-with-chive.html",
        "yield": 2,
        "dietLabels": [
          "High-Fiber"
        ],
        "healthLabels": [
          "Vegetarian",
          "Pescatarian",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "Sulfite-Free",
          "Kosher"
        ],
        "cautions": [
          "Sulfites"
        ],
        "ingredientLines": [
          "1 teaspoon olive oil",
          "1 1/2 teaspoons water (or more as needed)",
          "2 eggs",
          "2 cups all-purpose flour (or more as needed)",
          "1/4 teaspoon salt",
          "1 teaspoon olive oil",
          "1 clove garlic, minced",
          "1/2 chopped onion",
          "1 (8 ounce) package fresh mushrooms, chopped",
          "4 ounces cream cheese softened",
          "1/3 cup grated Parmesan Cheese",
          "1/2 cup Mozzarella Cheese",
          "1/2 cup frozen spinach, thawed and drained",
          "1 tablespoon chopped fresh chives",
          "1 tablespoon fresh parsley",
          "1/2 teaspoon ground cayenne pepper",
          "salt",
          "pepper",
          "1 egg white beaten",
          "3 tablespoons unsalted butter",
          "1 1/2 teaspoons chopped fresh chives"
        ],
        "ingredients": [
          {
            "text": "1 teaspoon olive oil",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "olive oil",
            "weight": 4.5,
            "foodCategory": "Oils",
            "foodId": "food_b1d1icuad3iktrbqby0hiagafaz7",
            "image": "https://www.edamam.com/food-img/4d6/4d651eaa8a353647746290c7a9b29d84.jpg"
          },
          {
            "text": "1 1/2 teaspoons water (or more as needed)",
            "quantity": 1.5,
            "measure": "teaspoon",
            "food": "water",
            "weight": 7.393382391,
            "foodCategory": "water",
            "foodId": "food_a99vzubbk1ayrsad318rvbzr3dh0",
            "image": "https://www.edamam.com/food-img/5dd/5dd9d1361847b2ca53c4b19a8f92627e.jpg"
          },
          {
            "text": "2 eggs",
            "quantity": 2,
            "measure": "<unit>",
            "food": "eggs",
            "weight": 86,
            "foodCategory": "Eggs",
            "foodId": "food_bhpradua77pk16aipcvzeayg732r",
            "image": "https://www.edamam.com/food-img/a7e/a7ec7c337cb47c6550b3b118e357f077.jpg"
          },
          {
            "text": "2 cups all-purpose flour (or more as needed)",
            "quantity": 2,
            "measure": "cup",
            "food": "all-purpose flour",
            "weight": 250,
            "foodCategory": "grains",
            "foodId": "food_ar3x97tbq9o9p6b6gzwj0am0c81l",
            "image": "https://www.edamam.com/food-img/368/368077bbcab62f862a8c766a56ea5dd1.jpg"
          },
          {
            "text": "1/4 teaspoon salt",
            "quantity": 0.25,
            "measure": "teaspoon",
            "food": "salt",
            "weight": 1.5,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_btxz81db72hwbra2pncvebzzzum9",
            "image": "https://www.edamam.com/food-img/694/6943ea510918c6025795e8dc6e6eaaeb.jpg"
          },
          {
            "text": "1 teaspoon olive oil",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "olive oil",
            "weight": 4.5,
            "foodCategory": "Oils",
            "foodId": "food_b1d1icuad3iktrbqby0hiagafaz7",
            "image": "https://www.edamam.com/food-img/4d6/4d651eaa8a353647746290c7a9b29d84.jpg"
          },
          {
            "text": "1 clove garlic, minced",
            "quantity": 1,
            "measure": "clove",
            "food": "garlic",
            "weight": 3,
            "foodCategory": "vegetables",
            "foodId": "food_avtcmx6bgjv1jvay6s6stan8dnyp",
            "image": "https://www.edamam.com/food-img/6ee/6ee142951f48aaf94f4312409f8d133d.jpg"
          },
          {
            "text": "1/2 chopped onion",
            "quantity": 0.5,
            "measure": "<unit>",
            "food": "onion",
            "weight": 62.5,
            "foodCategory": "vegetables",
            "foodId": "food_bmrvi4ob4binw9a5m7l07amlfcoy",
            "image": "https://www.edamam.com/food-img/205/205e6bf2399b85d34741892ef91cc603.jpg"
          },
          {
            "text": "1 (8 ounce) package fresh mushrooms, chopped",
            "quantity": 8,
            "measure": "ounce",
            "food": "mushrooms",
            "weight": 226.796185,
            "foodCategory": "vegetables",
            "foodId": "food_bvlose6arfl26ra396sjrb7hetqh",
            "image": "https://www.edamam.com/food-img/d63/d639cf4a2afc7407c1d1ce286028136b.jpg"
          },
          {
            "text": "4 ounces cream cheese softened",
            "quantity": 4,
            "measure": "ounce",
            "food": "cream cheese",
            "weight": 113.3980925,
            "foodCategory": "Cheese",
            "foodId": "food_a7rvc49a09a7yjbq3ekjbbauyoqa",
            "image": "https://www.edamam.com/food-img/ddd/dddce306e7ee41e8e07dc62e28cab94b.jpg"
          },
          {
            "text": "1/3 cup grated Parmesan Cheese",
            "quantity": 0.3333333333333333,
            "measure": "cup",
            "food": "Parmesan Cheese",
            "weight": 49.56875,
            "foodCategory": "Cheese",
            "foodId": "food_a104ppxa06d3emb272fkcab3cugd",
            "image": "https://www.edamam.com/food-img/f58/f588658627c59d5041e4664119829aa9.jpg"
          },
          {
            "text": "1/2 cup Mozzarella Cheese",
            "quantity": 0.5,
            "measure": "cup",
            "food": "Mozzarella Cheese",
            "weight": 129.9375,
            "foodCategory": "Cheese",
            "foodId": "food_acjhpy7bkl7a9qboztipaa2i9e4m",
            "image": "https://www.edamam.com/food-img/92d/92d92d4a4dfe8c025cea407c9ce764c3.jpg"
          },
          {
            "text": "1/2 cup frozen spinach, thawed and drained",
            "quantity": 0.5,
            "measure": "cup",
            "food": "spinach",
            "weight": 15,
            "foodCategory": "vegetables",
            "foodId": "food_aoceuc6bshdej1bbsdammbnj6l6o",
            "image": "https://www.edamam.com/food-img/e6e/e6e4be375c4554ce01c8ea75232efaa6.jpg"
          },
          {
            "text": "1 tablespoon chopped fresh chives",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "chives",
            "weight": 3,
            "foodCategory": "vegetables",
            "foodId": "food_btg1uzjak79lawbirsitkaeai60l",
            "image": "https://www.edamam.com/food-img/f3f/f3f48643a924ba174b894e979cb48620.jpg"
          },
          {
            "text": "1 tablespoon fresh parsley",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "parsley",
            "weight": 3.8,
            "foodCategory": "vegetables",
            "foodId": "food_b244pqdazw24zobr5vqu2bf0uid8",
            "image": "https://www.edamam.com/food-img/46a/46a132e96626d7989b4d6ed8c91f4da0.jpg"
          },
          {
            "text": "1/2 teaspoon ground cayenne pepper",
            "quantity": 0.5,
            "measure": "teaspoon",
            "food": "cayenne pepper",
            "weight": 0.9,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_a8iooz3aris8gba605l07brngnrx",
            "image": "https://www.edamam.com/food-img/374/3742b9434a0fb66a45e0dd6d227ba669.jpg"
          },
          {
            "text": "salt",
            "quantity": 0,
            "measure": null,
            "food": "salt",
            "weight": 6.193763459345999,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_btxz81db72hwbra2pncvebzzzum9",
            "image": "https://www.edamam.com/food-img/694/6943ea510918c6025795e8dc6e6eaaeb.jpg"
          },
          {
            "text": "pepper",
            "quantity": 0,
            "measure": null,
            "food": "pepper",
            "weight": 3.0968817296729996,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_b6ywzluaaxv02wad7s1r9ag4py89",
            "image": "https://www.edamam.com/food-img/c6e/c6e5c3bd8d3bc15175d9766971a4d1b2.jpg"
          },
          {
            "text": "1 egg white beaten",
            "quantity": 1,
            "measure": "<unit>",
            "food": "egg white",
            "weight": 26.4,
            "foodCategory": "Eggs",
            "foodId": "food_a7hurbpb20zs42bnwg2p8bca3ihs",
            "image": "https://www.edamam.com/food-img/b30/b304a020501418f9a63cf7f9359bc99d.jpg"
          },
          {
            "text": "3 tablespoons unsalted butter",
            "quantity": 3,
            "measure": "tablespoon",
            "food": "unsalted butter",
            "weight": 42.599999999999994,
            "foodCategory": "Dairy",
            "foodId": "food_awz3iefajbk1fwahq9logahmgltj",
            "image": "https://www.edamam.com/food-img/713/71397239b670d88c04faa8d05035cab4.jpg"
          },
          {
            "text": "1 1/2 teaspoons chopped fresh chives",
            "quantity": 1.5,
            "measure": "teaspoon",
            "food": "chives",
            "weight": 1.5,
            "foodCategory": "vegetables",
            "foodId": "food_btg1uzjak79lawbirsitkaeai60l",
            "image": "https://www.edamam.com/food-img/f3f/f3f48643a924ba174b894e979cb48620.jpg"
          }
        ],
        "calories": 2523.210560191479,
        "totalWeight": 1034.356009510093,
        "totalTime": 75,
        "cuisineType": [
          "italian"
        ],
        "mealType": [
          "snack"
        ],
        "dishType": [
          "main course"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 2523.210560191479,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 139.10042037038735,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 76.66771694127705,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 1.4291079999999998,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 41.58860721698228,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 8.370521302387136,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 218.72712386187592,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 206.98745093426865,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 11.739672927607268,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 14.017192025319906,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 0,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 101.38330313846303,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 685.5990267500001,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 2404.2923580980423,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 1609.214281027642,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 178.172863735545,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 1740.9563865685082,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 16.68506486148633,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 9.56972100746163,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 1691.469395282883,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 1318.3283641170117,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 22.894819885000004,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 2.306116973118047,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 3.3985371664384116,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 23.86636554774516,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 0.8420161031083486,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 888.1944240190444,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 233.19442401904442,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 385,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 2.77916245525,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 4.3905121750000005,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 5.1493016567386,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 167.2074463239747,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 561.1935454974051,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Cajun Pork Pinwheels",
        "image": "https://media.wincacademy.nl/react/images/final-project/cayun-pork-pinwheel.jpeg",
        "url": "https://www.bigoven.com/recipe/cajun-pork-pinwheels/158806",
        "yield": 6,
        "dietLabels": [
          "High-Protein",
          "Low-Carb",
          "Low-Sodium"
        ],
        "healthLabels": [
          "Sugar-Conscious",
          "Keto-Friendly",
          "Dairy-Free",
          "Gluten-Free",
          "Wheat-Free",
          "Egg-Free",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Crustacean-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "Sulfite-Free"
        ],
        "cautions": [],
        "ingredientLines": [
          "2 pork tenderloins ; about 1 pound each",
          "1 tablespoon Vegetable oil",
          "1 cup red bell pepper ; finely chopped",
          "1/2 cup Onion ; finely chopped",
          "1/2 cup celery ; finely chopped",
          "1 teaspoon dried thyme leaves ; crushed",
          "1/4 teaspoon Garlic salt",
          "1/2 teaspoon Ground red pepper",
          "1/2 teaspoon Paprika",
          "1 tablespoon fennel seed ; crushed",
          "1 teaspoon lemon-pepper seasoning ; (up to 3 teaspoons)"
        ],
        "ingredients": [
          {
            "text": "2 pork tenderloins ; about 1 pound each",
            "quantity": 2,
            "measure": "pound",
            "food": "pork tenderloins",
            "weight": 907.18474,
            "foodCategory": "meats",
            "foodId": "food_bgd2x5qbzpcbz0apfim52a8wr97x",
            "image": "https://www.edamam.com/food-img/4df/4dfc18749ffa490e3d4daf9dd2ea4d34.jpg"
          },
          {
            "text": "1 tablespoon Vegetable oil",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "Vegetable oil",
            "weight": 14,
            "foodCategory": "Oils",
            "foodId": "food_bt1mzi2ah2sfg8bv7no1qai83w8s",
            "image": "https://www.edamam.com/food-img/6e5/6e51a63a6300a8ea1b4c4cc68dfaba33.jpg"
          },
          {
            "text": "1 cup red bell pepper ; finely chopped",
            "quantity": 1,
            "measure": "cup",
            "food": "red bell pepper",
            "weight": 149,
            "foodCategory": "vegetables",
            "foodId": "food_a8g63g7ak6bnmvbu7agxibp4a0dy",
            "image": "https://www.edamam.com/food-img/4dc/4dc48b1a506d334b4ab6671b9d56a18f.jpeg"
          },
          {
            "text": "1/2 cup Onion ; finely chopped",
            "quantity": 0.5,
            "measure": "cup",
            "food": "Onion",
            "weight": 80,
            "foodCategory": "vegetables",
            "foodId": "food_bmrvi4ob4binw9a5m7l07amlfcoy",
            "image": "https://www.edamam.com/food-img/205/205e6bf2399b85d34741892ef91cc603.jpg"
          },
          {
            "text": "1/2 cup celery ; finely chopped",
            "quantity": 0.5,
            "measure": "cup",
            "food": "celery",
            "weight": 50.5,
            "foodCategory": "vegetables",
            "foodId": "food_bffeoksbyyur8ja4da73ub2xs57g",
            "image": "https://www.edamam.com/food-img/d91/d91d2aed1c36d8fad54c4d7dc58f5a18.jpg"
          },
          {
            "text": "1 teaspoon dried thyme leaves ; crushed",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "dried thyme",
            "weight": 1,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_avsq22zadwyb5cb5sl1byaa4mbo8",
            "image": "https://www.edamam.com/food-img/89b/89b37a04e46e052671d73addcb84aa51.jpg"
          },
          {
            "text": "1/4 teaspoon Garlic salt",
            "quantity": 0.25,
            "measure": "teaspoon",
            "food": "Garlic salt",
            "weight": 0.775,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_boq94r1a036492bdup9u1beyph0l",
            "image": "https://www.edamam.com/food-img/5c3/5c3db1d5a1a16b1f0a74796f74dd5985.jpg"
          },
          {
            "text": "1/2 teaspoon Ground red pepper",
            "quantity": 0.5,
            "measure": "teaspoon",
            "food": "red pepper",
            "weight": 1.5520833334120565,
            "foodCategory": "vegetables",
            "foodId": "food_a8g63g7ak6bnmvbu7agxibp4a0dy",
            "image": "https://www.edamam.com/food-img/4dc/4dc48b1a506d334b4ab6671b9d56a18f.jpeg"
          },
          {
            "text": "1/2 teaspoon Paprika",
            "quantity": 0.5,
            "measure": "teaspoon",
            "food": "Paprika",
            "weight": 1.15,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_a9dpcnjb883g67b3lq82ca0421ql",
            "image": "https://www.edamam.com/food-img/474/474d63763b9d8b9da98c5f43a114648c.jpg"
          },
          {
            "text": "1 tablespoon fennel seed ; crushed",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "fennel seed",
            "weight": 5.8,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_a7gzoswb5qrepsa8xcla8bxm5wla",
            "image": "https://www.edamam.com/food-img/a40/a4059150e503052ae5a390af6e666873.jpg"
          },
          {
            "text": "1 teaspoon lemon-pepper seasoning ; (up to 3 teaspoons)",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "seasoning",
            "weight": 1.5,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_aj7w3xab0epj7cbgkbkpwadysovd",
            "image": "https://www.edamam.com/food-img/c23/c23e20823b442067307aa436969358f1.jpg"
          }
        ],
        "calories": 1277.8849994333577,
        "totalWeight": 1212.4618233334124,
        "totalTime": 0,
        "cuisineType": [
          "american"
        ],
        "mealType": [
          "lunch/dinner"
        ],
        "dishType": [
          "main course"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 1277.8849994333577,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 46.243549005900235,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 11.316188002930023,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 0.41763718108000003,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 22.405505878150002,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 7.625709285193389,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 23.89075312500475,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 15.242159375003098,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 8.648593750001652,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 10.573730000003305,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 0,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 182.1281044945008,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 560.18657695,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 505.07734489333643,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 207.30192601333886,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 294.8478858100095,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 4104.8568726235,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 12.403798837433673,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 17.090634614433537,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 2208.340013956687,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 280.087270833457,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 201.65816041676715,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 8.631749814460042,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 3.1252729659434006,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 59.261679644134105,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 7.2544416604502295,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 108.37170833336955,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 108.37170833336955,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 4.481492615600001,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 2.585476509,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 7.9135315232679115,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 52.6461020833372,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 905.3225831408392,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Fire Roasted Tomato Soup recipes",
        "image": "https://media.wincacademy.nl/react/images/final-project/tomato-soup.jpeg",
        "url": "http://therecipecritic.com/2013/02/fire-roasted-tomato-soup/",
        "yield": 8,
        "dietLabels": [
          "High-Fiber"
        ],
        "healthLabels": [
          "Mediterranean",
          "Gluten-Free",
          "Wheat-Free",
          "Egg-Free",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Red-Meat-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Alcohol-Free",
          "Sulfite-Free"
        ],
        "cautions": [
          "Sulfites"
        ],
        "ingredientLines": [
          "1 medium onion, diced",
          "3 cloves garlic, minced",
          "1 T olive oil",
          "8 oz can tomato sauce",
          "6 oz can tomato paste",
          "28 oz can whole tomatoes",
          "2 14 oz cans fire roasted diced tomatoes",
          "2 cups water",
          "2 cups chicken broth",
          "2 tsp salt",
          "1/2 tsp pepper",
          "1 1/2 cups heavy cream",
          "1/4 cup parmesan cheese"
        ],
        "ingredients": [
          {
            "text": "1 medium onion, diced",
            "quantity": 1,
            "measure": "<unit>",
            "food": "onion",
            "weight": 110,
            "foodCategory": "vegetables",
            "foodId": "food_bmrvi4ob4binw9a5m7l07amlfcoy",
            "image": "https://www.edamam.com/food-img/205/205e6bf2399b85d34741892ef91cc603.jpg"
          },
          {
            "text": "3 cloves garlic, minced",
            "quantity": 3,
            "measure": "clove",
            "food": "garlic",
            "weight": 9,
            "foodCategory": "vegetables",
            "foodId": "food_avtcmx6bgjv1jvay6s6stan8dnyp",
            "image": "https://www.edamam.com/food-img/6ee/6ee142951f48aaf94f4312409f8d133d.jpg"
          },
          {
            "text": "1 T olive oil",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "olive oil",
            "weight": 4.5,
            "foodCategory": "Oils",
            "foodId": "food_b1d1icuad3iktrbqby0hiagafaz7",
            "image": "https://www.edamam.com/food-img/4d6/4d651eaa8a353647746290c7a9b29d84.jpg"
          },
          {
            "text": "8 oz can tomato sauce",
            "quantity": 8,
            "measure": "ounce",
            "food": "tomato sauce",
            "weight": 226.796185,
            "foodCategory": "canned vegetables",
            "foodId": "food_altklniaqmdz3eb1rlf1ybjv8ihn",
            "image": null
          },
          {
            "text": "6 oz can tomato paste",
            "quantity": 6,
            "measure": "ounce",
            "food": "tomato paste",
            "weight": 170.09713875,
            "foodCategory": "canned vegetables",
            "foodId": "food_auu2atfal07b6gbd1a5wsawy7u0s",
            "image": "https://www.edamam.com/food-img/aef/aef4e029118da71388e526086506053a.jpg"
          },
          {
            "text": "28 oz can whole tomatoes",
            "quantity": 28,
            "measure": "ounce",
            "food": "whole tomatoes",
            "weight": 793.7866475000001,
            "foodCategory": "canned vegetables",
            "foodId": "food_bnmkkwqa9h2p87bz171eoby0bsey",
            "image": "https://www.edamam.com/food-img/d4e/d4e8110d51db4311bc894167a8f77816.jpg"
          },
          {
            "text": "2 14 oz cans fire roasted diced tomatoes",
            "quantity": 28,
            "measure": "ounce",
            "food": "diced tomatoes",
            "weight": 793.7866475000001,
            "foodCategory": "canned vegetables",
            "foodId": "food_bnmkkwqa9h2p87bz171eoby0bsey",
            "image": "https://www.edamam.com/food-img/d4e/d4e8110d51db4311bc894167a8f77816.jpg"
          },
          {
            "text": "2 cups water",
            "quantity": 2,
            "measure": "cup",
            "food": "water",
            "weight": 474,
            "foodCategory": "water",
            "foodId": "food_a99vzubbk1ayrsad318rvbzr3dh0",
            "image": "https://www.edamam.com/food-img/5dd/5dd9d1361847b2ca53c4b19a8f92627e.jpg"
          },
          {
            "text": "2 cups chicken broth",
            "quantity": 2,
            "measure": "cup",
            "food": "chicken broth",
            "weight": 480,
            "foodCategory": "canned soup",
            "foodId": "food_bptblvzambd16nbhewqmhaw1rnh5",
            "image": "https://www.edamam.com/food-img/26a/26a10c4cb4e07bab54d8a687ef5ac7d8.jpg"
          },
          {
            "text": "2 tsp salt",
            "quantity": 2,
            "measure": "teaspoon",
            "food": "salt",
            "weight": 12,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_btxz81db72hwbra2pncvebzzzum9",
            "image": "https://www.edamam.com/food-img/694/6943ea510918c6025795e8dc6e6eaaeb.jpg"
          },
          {
            "text": "1/2 tsp pepper",
            "quantity": 0.5,
            "measure": "teaspoon",
            "food": "pepper",
            "weight": 1.45,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_b6ywzluaaxv02wad7s1r9ag4py89",
            "image": "https://www.edamam.com/food-img/c6e/c6e5c3bd8d3bc15175d9766971a4d1b2.jpg"
          },
          {
            "text": "1 1/2 cups heavy cream",
            "quantity": 1.5,
            "measure": "cup",
            "food": "heavy cream",
            "weight": 357,
            "foodCategory": "Dairy",
            "foodId": "food_bgtkr21b5v16mca246x9ebnaswyo",
            "image": "https://www.edamam.com/food-img/484/4848d71f6a14dd5076083f5e17925420.jpg"
          },
          {
            "text": "1/4 cup parmesan cheese",
            "quantity": 0.25,
            "measure": "cup",
            "food": "parmesan cheese",
            "weight": 37.1765625,
            "foodCategory": "Cheese",
            "foodId": "food_a104ppxa06d3emb272fkcab3cugd",
            "image": "https://www.edamam.com/food-img/f58/f588658627c59d5041e4664119829aa9.jpg"
          }
        ],
        "calories": 2098.9340903750003,
        "totalWeight": 3463.8814151342513,
        "totalTime": 55,
        "cuisineType": [
          "american"
        ],
        "mealType": [
          "lunch/dinner"
        ],
        "dishType": [
          "soup"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 2098.9340903750003,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 157.603754438375,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 91.36432640115001,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 0,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 47.8967418560875,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 8.816557503037501,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 141.57510001012503,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 98.60943194137502,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 42.96566806875,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 91.87988720825001,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 0,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 57.249755738250016,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 528.7700625,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 8040.563791133251,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 1367.2937993322207,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 345.2976253638426,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 6453.095646035741,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 18.285999876568027,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 6.353450237759252,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 1129.2093990125002,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 2046.1006295250002,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 267.21124150624996,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 9.616240673275,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 2.2471676422875,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 26.833612026075002,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 3.018696610325001,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 230.128036275,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 230.128036275,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 1.0887187500000002,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 2.6848828125,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 24.64674290825,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 85.70992423,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 3072.464483754519,
            "unit": "g"
          }
        }
      }
    },
    {
      "recipe": {
        "label": "Homemade Sweet Spaghetti Sauce",
        "image": "https://media.wincacademy.nl/react/images/final-project/sweet-spaghetti-sauce.jpeg",
        "url": "https://www.recipezazz.com/recipe/homemade-sweet-spaghetti-sauce-4752",
        "yield": 8,
        "dietLabels": [],
        "healthLabels": [
          "Dairy-Free",
          "Gluten-Free",
          "Wheat-Free",
          "Egg-Free",
          "Peanut-Free",
          "Tree-Nut-Free",
          "Soy-Free",
          "Fish-Free",
          "Shellfish-Free",
          "Pork-Free",
          "Crustacean-Free",
          "Celery-Free",
          "Mustard-Free",
          "Sesame-Free",
          "Lupine-Free",
          "Mollusk-Free",
          "Kosher"
        ],
        "cautions": [
          "Sulfites"
        ],
        "ingredientLines": [
          "1 tablespoon olive oil (or coconut oil)",
          "1 to 2 garlic cloves, minced",
          "1 pound ground turkey (or 1 pound lean ground beef, optional)",
          "1 can (32 ounce) tomato sauce (no-salt-added)",
          "8 ounces red wine",
          "24 ounces water (or use all water and no wine)",
          "3 cans (6 ounce) tomato paste",
          "3 to 4 tablespoons instant minced onion",
          "1/4 cup granulated sugar (more less to your taste)",
          "1/2 to 1 teaspoon salt (or 1/2 - 1 teaspoon salt substitute)",
          "1 teaspoon dried basil (see note)",
          "1/2 teaspoon dried oregano",
          "1 teaspoon onion powder"
        ],
        "ingredients": [
          {
            "text": "1 tablespoon olive oil (or coconut oil)",
            "quantity": 1,
            "measure": "tablespoon",
            "food": "olive oil",
            "weight": 13.5,
            "foodCategory": "Oils",
            "foodId": "food_b1d1icuad3iktrbqby0hiagafaz7",
            "image": "https://www.edamam.com/food-img/4d6/4d651eaa8a353647746290c7a9b29d84.jpg"
          },
          {
            "text": "1 to 2 garlic cloves, minced",
            "quantity": 1.5,
            "measure": "clove",
            "food": "garlic",
            "weight": 4.5,
            "foodCategory": "vegetables",
            "foodId": "food_avtcmx6bgjv1jvay6s6stan8dnyp",
            "image": "https://www.edamam.com/food-img/6ee/6ee142951f48aaf94f4312409f8d133d.jpg"
          },
          {
            "text": "1 pound ground turkey (or 1 pound lean ground beef, optional)",
            "quantity": 1,
            "measure": "pound",
            "food": "ground turkey",
            "weight": 453.59237,
            "foodCategory": "Poultry",
            "foodId": "food_av7gav4bs6txmfb85t0ruapws8if",
            "image": "https://www.edamam.com/food-img/c1a/c1a1663042ef7f4d6d50f1f6418aaac6.jpg"
          },
          {
            "text": "1 can (32 ounce) tomato sauce (no-salt-added)",
            "quantity": 32,
            "measure": "ounce",
            "food": "tomato sauce",
            "weight": 907.18474,
            "foodCategory": "canned vegetables",
            "foodId": "food_altklniaqmdz3eb1rlf1ybjv8ihn",
            "image": null
          },
          {
            "text": "8 ounces red wine",
            "quantity": 8,
            "measure": "ounce",
            "food": "red wine",
            "weight": 226.796185,
            "foodCategory": "wines",
            "foodId": "food_b5q0xv2ba8la5hbzdfzdgaca3fwu",
            "image": "https://www.edamam.com/food-img/82b/82b8d0db2d5c38fc7498a657c0afc4ee.JPG"
          },
          {
            "text": "24 ounces water (or use all water and no wine)",
            "quantity": 24,
            "measure": "ounce",
            "food": "water",
            "weight": 680.388555,
            "foodCategory": "water",
            "foodId": "food_a99vzubbk1ayrsad318rvbzr3dh0",
            "image": "https://www.edamam.com/food-img/5dd/5dd9d1361847b2ca53c4b19a8f92627e.jpg"
          },
          {
            "text": "3 cans (6 ounce) tomato paste",
            "quantity": 6,
            "measure": "ounce",
            "food": "tomato paste",
            "weight": 170.09713875,
            "foodCategory": "canned vegetables",
            "foodId": "food_auu2atfal07b6gbd1a5wsawy7u0s",
            "image": "https://www.edamam.com/food-img/aef/aef4e029118da71388e526086506053a.jpg"
          },
          {
            "text": "3 to 4 tablespoons instant minced onion",
            "quantity": 3.5,
            "measure": "tablespoon",
            "food": "onion",
            "weight": 35,
            "foodCategory": "vegetables",
            "foodId": "food_bmrvi4ob4binw9a5m7l07amlfcoy",
            "image": "https://www.edamam.com/food-img/205/205e6bf2399b85d34741892ef91cc603.jpg"
          },
          {
            "text": "1/4 cup granulated sugar (more less to your taste)",
            "quantity": 0.25,
            "measure": "cup",
            "food": "granulated sugar",
            "weight": 50,
            "foodCategory": "sugars",
            "foodId": "food_axi2ijobrk819yb0adceobnhm1c2",
            "image": "https://www.edamam.com/food-img/ecb/ecb3f5aaed96d0188c21b8369be07765.jpg"
          },
          {
            "text": "1/2 to 1 teaspoon salt (or 1/2 - 1 teaspoon salt substitute)",
            "quantity": 0.75,
            "measure": "teaspoon",
            "food": "salt",
            "weight": 4.5,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_btxz81db72hwbra2pncvebzzzum9",
            "image": "https://www.edamam.com/food-img/694/6943ea510918c6025795e8dc6e6eaaeb.jpg"
          },
          {
            "text": "1 teaspoon dried basil (see note)",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "dried basil",
            "weight": 0.7,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_abrithza96sev8ae5za0paqf42o0",
            "image": "https://www.edamam.com/food-img/49a/49a878702f9b654e1a965f2f2618a341.jpg"
          },
          {
            "text": "1/2 teaspoon dried oregano",
            "quantity": 0.5,
            "measure": "teaspoon",
            "food": "dried oregano",
            "weight": 0.5,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_bkkw6v3bdf0sqiazmzyuiax7i8jr",
            "image": "https://www.edamam.com/food-img/1b0/1b0eaffb1c261606e0d82fed8e9747a7.jpg"
          },
          {
            "text": "1 teaspoon onion powder",
            "quantity": 1,
            "measure": "teaspoon",
            "food": "onion powder",
            "weight": 2.4,
            "foodCategory": "Condiments and sauces",
            "foodId": "food_bmv8z27b1o25vcbu41ooyawd2zj4",
            "image": "https://www.edamam.com/food-img/1e7/1e73e6f5dd96bb233abc0fcc05fb0ec8.jpg"
          }
        ],
        "calories": 1565.9824562250003,
        "totalWeight": 2544.6589887499995,
        "totalTime": 0,
        "cuisineType": [
          "italian"
        ],
        "mealType": [
          "snack",
          "lunch/dinner"
        ],
        "dishType": [
          "condiments and sauces"
        ],
        "totalNutrients": {
          "ENERC_KCAL": {
            "label": "Energy",
            "quantity": 1565.9824562250003,
            "unit": "kcal"
          },
          "FAT": {
            "label": "Fat",
            "quantity": 51.898536314125,
            "unit": "g"
          },
          "FASAT": {
            "label": "Saturated",
            "quantity": 11.633647450949999,
            "unit": "g"
          },
          "FATRN": {
            "label": "Trans",
            "quantity": 0.4672001411,
            "unit": "g"
          },
          "FAMS": {
            "label": "Monounsaturated",
            "quantity": 22.346231165462502,
            "unit": "g"
          },
          "FAPU": {
            "label": "Polyunsaturated",
            "quantity": 12.825390744512502,
            "unit": "g"
          },
          "CHOCDF": {
            "label": "Carbs",
            "quantity": 143.58068906012502,
            "unit": "g"
          },
          "CHOCDF.net": {
            "label": "Carbohydrates (net)",
            "quantity": 121.46823527137502,
            "unit": "g"
          },
          "FIBTG": {
            "label": "Fiber",
            "quantity": 22.112453788749995,
            "unit": "g"
          },
          "SUGAR": {
            "label": "Sugars",
            "quantity": 106.04028459075,
            "unit": "g"
          },
          "SUGAR.added": {
            "label": "Sugars, added",
            "quantity": 49.9,
            "unit": "g"
          },
          "PROCNT": {
            "label": "Protein",
            "quantity": 108.69633054550003,
            "unit": "g"
          },
          "CHOLE": {
            "label": "Cholesterol",
            "quantity": 312.97873530000004,
            "unit": "mg"
          },
          "NA": {
            "label": "Sodium",
            "quantity": 5948.538027925,
            "unit": "mg"
          },
          "CA": {
            "label": "Calcium",
            "quantity": 362.68973530000005,
            "unit": "mg"
          },
          "MG": {
            "label": "Magnesium",
            "quantity": 359.52818212500006,
            "unit": "mg"
          },
          "K": {
            "label": "Potassium",
            "quantity": 5900.798736575001,
            "unit": "mg"
          },
          "FE": {
            "label": "Iron",
            "quantity": 20.922087522749997,
            "unit": "mg"
          },
          "ZN": {
            "label": "Zinc",
            "quantity": 14.389442611625002,
            "unit": "mg"
          },
          "P": {
            "label": "Phosphorus",
            "quantity": 1372.8893675125003,
            "unit": "mg"
          },
          "VITA_RAE": {
            "label": "Vitamin A",
            "quantity": 420.25694225000007,
            "unit": "\xB5g"
          },
          "VITC": {
            "label": "Vitamin C",
            "quantity": 105.32690518625,
            "unit": "mg"
          },
          "THIA": {
            "label": "Thiamin (B1)",
            "quantity": 0.6680063943000001,
            "unit": "mg"
          },
          "RIBF": {
            "label": "Riboflavin (B2)",
            "quantity": 1.6646896178375001,
            "unit": "mg"
          },
          "NIA": {
            "label": "Niacin (B3)",
            "quantity": 45.40809048785001,
            "unit": "mg"
          },
          "VITB6A": {
            "label": "Vitamin B6",
            "quantity": 4.07339265715,
            "unit": "mg"
          },
          "FOLDFE": {
            "label": "Folate equivalent (total)",
            "quantity": 147.753711,
            "unit": "\xB5g"
          },
          "FOLFD": {
            "label": "Folate (food)",
            "quantity": 147.753711,
            "unit": "\xB5g"
          },
          "FOLAC": {
            "label": "Folic acid",
            "quantity": 0,
            "unit": "\xB5g"
          },
          "VITB12": {
            "label": "Vitamin B12",
            "quantity": 4.535923700000001,
            "unit": "\xB5g"
          },
          "VITD": {
            "label": "Vitamin D",
            "quantity": 1.8143694800000003,
            "unit": "\xB5g"
          },
          "TOCPHA": {
            "label": "Vitamin E",
            "quantity": 22.906400355250003,
            "unit": "mg"
          },
          "VITK1": {
            "label": "Vitamin K",
            "quantity": 69.2513312775,
            "unit": "\xB5g"
          },
          "Sugar.alcohol": {
            "label": "Sugar alcohol",
            "quantity": 0,
            "unit": "g"
          },
          "WATER": {
            "label": "Water",
            "quantity": 2191.2693134367505,
            "unit": "g"
          }
        }
      }
    }
  ]
}`),xo=({children:e,...t})=>F(M2,{p:.3,size:"sm",variant:"solid",bgColor:"blue.400",color:"white",...t,children:e}),Zq=({clickFn:e,selectedRecipe:t})=>{const[n,r]=k.exports.useState(""),[o,a]=k.exports.useState(ls.hits);k.exports.useEffect(()=>{},[t]),console.log(ls.hits),console.log("appel",n),console.log("gevondenRecepten",o);const i=l=>{console.log("event:",l.target.value),r(l.target.value),s(l.target.value)},s=l=>{console.log("zoekwaarde:",l),console.log("data.hits.recipe",ls.hits.recipe);const u=ls.hits.filter(c=>c.recipe.label.toLowerCase().includes(l.toLowerCase()));console.log("gefilterd",u),a(u)};return ve(Qf,{flexDir:"column",bg:"lightgreen",children:[F(Zf,{type:"text",name:"name",value:n,onChange:i}),F(Jf,{templateColumns:"repeat(auto-fit, minmax(300px, 1fr)) ",gap:4,w:"100%",children:o.map(({recipe:l})=>(console.log("recept:",l),ve(Zl,{boxSize:"300px",height:"100%",bg:"blue.100",borderRadius:"lg",onClick:()=>e(l),children:[F(Uf,{src:l.image,objectFit:"cover",borderRadius:"lg",border:"2px",borderColor:"blue.300",height:200,width:300}),ve(vn,{children:[" name: ",l.label," "]}),ve(vn,{children:[" dish: ",l.dishType]}),ve(vn,{children:[" diet: ",l.dietLabel]}),F(Tr,{gap:2,children:l.dietLabels.map(u=>F(xo,{size:"md",children:u},u))}),F(Tr,{gap:2,children:l.cautions.map(u=>F(xo,{size:"md",children:u},u))}),F(vn,{children:"Healthlabels:"}),F(Tr,{gap:2,children:l.healthLabels.filter(u=>["Kosher","Vegan","Vegetarian","Gluten-Free"].includes(u)).map(u=>F(xo,{size:"md",children:u},u))})]})))})]})},Xq=({item:e,clickFn:t})=>(console.log("item",e),ve(Qf,{bgColor:"darkgreen.100",minH:"100vh",bg:"pink",flexDirection:"column",children:[F(Kf,{w:"fit-content",onClick:()=>t(),children:"Back to overview"}),ve(vn,{children:[" name: ",e.label," "]}),F(Uf,{src:e.image,objectFit:"cover",borderRadius:"lg",border:"2px",borderColor:"blue.300",height:100,width:190}),ve(vn,{children:[" dish: ",e.dishType]}),ve(vn,{children:["  diet: ",e.dietLabel]}),F(Tr,{gap:2,children:e.dietLabels.map(n=>F(xo,{size:"md",children:n},n))}),F(Tr,{gap:2,children:e.cautions.map(n=>F(xo,{size:"md",children:n},n))}),F(vn,{children:"Healthlabels:"}),F(Tr,{gap:2,children:e.healthLabels.filter(n=>["Vegan","Kosher"].includes(n)).map(n=>F(xo,{size:"md",children:n},n))}),F(Tq,{children:ve(I2,{variant:"simple",w:"100%",children:[F(R2,{children:"Imperial to metric conversion factors"}),F(Fq,{children:ve(Ph,{children:[F(Ah,{children:"Recept"}),F(Ah,{children:"Waarde"})]})}),F(Eq,{children:Object.keys(e.totalNutrients).map(n=>{const r=e.totalNutrients[n];return console.log("key:",n),console.log("nutrient:",r),console.log("nutrient.label:",r.label),ve(Ph,{children:[F(qh,{children:r.label}),ve(qh,{children:[Math.round(r.quantity)," ",r.unit]})]})})})]})})]})),Qq=()=>{const[e,t]=k.exports.useState();return console.log("selecteditem",e),F(Ma,{children:e?F(Xq,{item:e,clickFn:t}):F(Zq,{clickFn:t,selectedItem:e})})};Qd.createRoot(document.getElementById("root")).render(F(I.StrictMode,{children:F(Yq,{children:F(Qq,{})})}));
