(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const nm="modulepreload",im=function(n,t){return new URL(n,t).href},xu={},sm=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let r=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));s=r(e.map(h=>{if(h=im(h,i),h in xu)return;xu[h]=!0;const u=h.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(!!i)for(let v=a.length-1;v>=0;v--){const g=a[v];if(g.href===h&&(!u||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${p}`))return;const m=document.createElement("link");if(m.rel=u?"stylesheet":nm,u||(m.as="script"),m.crossOrigin="",m.href=h,l&&m.setAttribute("nonce",l),document.head.appendChild(m),u)return new Promise((v,g)=>{m.addEventListener("load",v),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},cp="duduri97-world-lang";function om(n,t,e){const i=new URLSearchParams(n).get("lang");return i==="ko"||i==="en"?i:t==="ko"||t==="en"?t:!e.length||e.some(s=>s.toLowerCase().startsWith("ko"))?"ko":"en"}function rm(n){try{localStorage.setItem(cp,n)}catch{}}function am(){if(typeof document>"u")return"ko";let n=null;try{n=localStorage.getItem(cp)}catch{}return om(location.search,n,navigator.languages??[navigator.language])}const Bi=am(),Cs=Bi==="en"?(await sm(async()=>{const{EN:n}=await import("./en-uilm7IDD.js");return{EN:n}},[],import.meta.url)).EN:null,cm=(n,t)=>n.replace(/\{(\d+)\}/g,(e,i)=>String(t[Number(i)])),b=n=>(Cs==null?void 0:Cs[n])??n;function ie(n,...t){const e=n.reduce((i,s,o)=>o?`${i}{${o-1}}${s}`:s,"");return cm(b(e),t)}function lm(n){if(document.documentElement.lang=Bi,!Cs)return;document.title=`${b("포트폴리오 월드")} — duduri97`;const t=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);for(;t.nextNode();){const e=t.currentNode,i=e.nodeValue.trim();i&&Cs[i]&&(e.nodeValue=e.nodeValue.replace(i,Cs[i]))}for(const e of n.querySelectorAll("[aria-label], [title]"))for(const i of["aria-label","title"]){const s=e.getAttribute(i);s&&Cs[s]&&e.setAttribute(i,Cs[s])}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const uf="174",hm=0,_u=1,fm=2,lp=1,hp=2,rs=3,Fs=0,Yn=1,Ke=2,Ds=0,or=1,qi=2,vu=3,yu=4,um=5,ro=100,dm=101,pm=102,mm=103,gm=104,xm=200,_m=201,vm=202,ym=203,th=204,eh=205,Mm=206,Sm=207,bm=208,wm=209,Em=210,Tm=211,Am=212,Rm=213,Cm=214,nh=0,ih=1,sh=2,ur=3,oh=4,rh=5,ah=6,ch=7,Uc=0,Pm=1,Im=2,Us=0,Lm=1,Dm=2,Um=3,Nm=4,zm=5,Fm=6,Om=7,fp=300,dr=301,pr=302,lh=303,hh=304,Nc=306,ea=1e3,lo=1001,fh=1002,hi=1003,km=1004,Ta=1005,Xi=1006,al=1007,ho=1008,fs=1009,up=1010,dp=1011,na=1012,df=1013,_o=1014,$i=1015,ua=1016,pf=1017,mf=1018,mr=1020,pp=35902,mp=1021,gp=1022,Li=1023,xp=1024,_p=1025,rr=1026,gr=1027,gf=1028,xf=1029,vp=1030,_f=1031,vf=1033,lc=33776,hc=33777,fc=33778,uc=33779,uh=35840,dh=35841,ph=35842,mh=35843,gh=36196,xh=37492,_h=37496,vh=37808,yh=37809,Mh=37810,Sh=37811,bh=37812,wh=37813,Eh=37814,Th=37815,Ah=37816,Rh=37817,Ch=37818,Ph=37819,Ih=37820,Lh=37821,dc=36492,Dh=36494,Uh=36495,yp=36283,Nh=36284,zh=36285,Fh=36286,Bm=3200,Hm=3201,yf=0,Vm=1,Ps="",Ze="srgb",xr="srgb-linear",vc="linear",$e="srgb",Ro=7680,Mu=519,Gm=512,Wm=513,Xm=514,Mp=515,$m=516,qm=517,Ym=518,jm=519,Oh=35044,Su="300 es",cs=2e3,yc=2001;class Sr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cl=Math.PI/180,kh=180/Math.PI;function ls(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function Ee(n,t,e){return Math.max(t,Math.min(e,n))}function Zm(n,t){return(n%t+t)%t}function ll(n,t,e){return(1-e)*n+e*t}function Gi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ve{constructor(t,e,i,s,o,r,a,c,l){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l)}set(t,e,i,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],p=i[2],f=i[5],m=i[8],v=s[0],g=s[3],d=s[6],y=s[1],M=s[4],x=s[7],T=s[2],w=s[5],A=s[8];return o[0]=r*v+a*y+c*T,o[3]=r*g+a*M+c*w,o[6]=r*d+a*x+c*A,o[1]=l*v+h*y+u*T,o[4]=l*g+h*M+u*w,o[7]=l*d+h*x+u*A,o[2]=p*v+f*y+m*T,o[5]=p*g+f*M+m*w,o[8]=p*d+f*x+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-i*o*h+i*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,p=a*c-h*o,f=l*o-r*c,m=e*u+i*p+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=u*v,t[1]=(s*l-h*i)*v,t[2]=(a*i-s*r)*v,t[3]=p*v,t[4]=(h*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(r*e-i*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hl.makeScale(t,e)),this}rotate(t){return this.premultiply(hl.makeRotation(-t)),this}translate(t,e){return this.premultiply(hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const hl=new ve;function Sp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Mc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Km(){const n=Mc("canvas");return n.style.display="block",n}const bu={};function no(n){n in bu||(bu[n]=!0,console.warn(n))}function Jm(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function Qm(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tg(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const wu=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){const n={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===$e&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===$e&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?vc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xr]:{primaries:t,whitePoint:i,transfer:vc,toXYZ:wu,fromXYZ:Eu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:i,transfer:$e,toXYZ:wu,fromXYZ:Eu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),n}const Ne=eg();function hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Co;class ng{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Co===void 0&&(Co=Mc("canvas")),Co.width=t.width,Co.height=t.height;const i=Co.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Co}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Mc("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=hs(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hs(e[i]/255)*255):e[i]=hs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ig=0;class Mf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(fl(s[r].image)):o.push(fl(s[r]))}else o=fl(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function fl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ng.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sg=0;class Vn extends Sr{constructor(t=Vn.DEFAULT_IMAGE,e=Vn.DEFAULT_MAPPING,i=lo,s=lo,o=Xi,r=ho,a=Li,c=fs,l=Vn.DEFAULT_ANISOTROPY,h=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=ls(),this.name="",this.source=new Mf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ea:t.x=t.x-Math.floor(t.x);break;case lo:t.x=t.x<0?0:1;break;case fh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ea:t.y=t.y-Math.floor(t.y);break;case lo:t.y=t.y<0?0:1;break;case fh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=fp;Vn.DEFAULT_ANISOTROPY=1;class hn{constructor(t=0,e=0,i=0,s=1){hn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const c=t.elements,l=c[0],h=c[4],u=c[8],p=c[1],f=c[5],m=c[9],v=c[2],g=c[6],d=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,x=(f+1)/2,T=(d+1)/2,w=(h+p)/4,A=(u+v)/4,L=(m+g)/4;return M>x&&M>T?M<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(M),s=w/i,o=A/i):x>T?x<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),i=w/s,o=L/s):T<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),i=A/o,s=L/o),this.set(i,s,o,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-v)/y,this.z=(p-h)/y,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class og extends Sr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new hn(0,0,t,e),this.scissorTest=!1,this.viewport=new hn(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new Vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Mf(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vo extends og{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class bp extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=lo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rg extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=lo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ds{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const p=o[r+0],f=o[r+1],m=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(u!==v||c!==p||l!==f||h!==m){let g=1-a;const d=c*p+l*f+h*m+u*v,y=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const T=Math.sqrt(M),w=Math.atan2(T,d*y);g=Math.sin(g*w)/T,a=Math.sin(a*w)/T}const x=a*y;if(c=c*g+p*x,l=l*g+f*x,h=h*g+m*x,u=u*g+v*x,g===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=o[r],p=o[r+1],f=o[r+2],m=o[r+3];return t[e]=a*m+h*u+c*f-l*p,t[e+1]=c*m+h*p+l*u-a*f,t[e+2]=l*m+h*f+a*p-c*u,t[e+3]=h*m-a*u-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(o/2),p=c(i/2),f=c(s/2),m=c(o/2);switch(r){case"XYZ":this._x=p*h*u+l*f*m,this._y=l*f*u-p*h*m,this._z=l*h*m+p*f*u,this._w=l*h*u-p*f*m;break;case"YXZ":this._x=p*h*u+l*f*m,this._y=l*f*u-p*h*m,this._z=l*h*m-p*f*u,this._w=l*h*u+p*f*m;break;case"ZXY":this._x=p*h*u-l*f*m,this._y=l*f*u+p*h*m,this._z=l*h*m+p*f*u,this._w=l*h*u-p*f*m;break;case"ZYX":this._x=p*h*u-l*f*m,this._y=l*f*u+p*h*m,this._z=l*h*m-p*f*u,this._w=l*h*u+p*f*m;break;case"YZX":this._x=p*h*u+l*f*m,this._y=l*f*u+p*h*m,this._z=l*h*m-p*f*u,this._w=l*h*u-p*f*m;break;case"XZY":this._x=p*h*u-l*f*m,this._y=l*f*u-p*h*m,this._z=l*h*m+p*f*u,this._w=l*h*u+p*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-i*l,this._z=o*h+r*l+i*c-s*a,this._w=r*h-i*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=r*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=o*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,i=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*i),h=2*(a*e-o*s),u=2*(o*i-r*e);return this.x=e+c*l+r*u-a*h,this.y=i+c*h+a*l-o*u,this.z=s+c*u+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-i*c,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ul.copy(this).projectOnVector(t),this.sub(ul)}reflect(t){return this.sub(ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ul=new k,Tu=new ds;class Mo{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Ai):Ai.fromBufferAttribute(o,r),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Aa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Aa.copy(i.boundingBox)),Aa.applyMatrix4(t.matrixWorld),this.union(Aa)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),Ra.subVectors(this.max,Rr),Po.subVectors(t.a,Rr),Io.subVectors(t.b,Rr),Lo.subVectors(t.c,Rr),ys.subVectors(Io,Po),Ms.subVectors(Lo,Io),js.subVectors(Po,Lo);let e=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-js.z,js.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,js.z,0,-js.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-js.y,js.x,0];return!dl(e,Po,Io,Lo,Ra)||(e=[1,0,0,0,1,0,0,0,1],!dl(e,Po,Io,Lo,Ra))?!1:(Ca.crossVectors(ys,Ms),e=[Ca.x,Ca.y,Ca.z],dl(e,Po,Io,Lo,Ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Qi=[new k,new k,new k,new k,new k,new k,new k,new k],Ai=new k,Aa=new Mo,Po=new k,Io=new k,Lo=new k,ys=new k,Ms=new k,js=new k,Rr=new k,Ra=new k,Ca=new k,Zs=new k;function dl(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Zs.fromArray(n,o);const a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),c=t.dot(Zs),l=e.dot(Zs),h=i.dot(Zs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const ag=new Mo,Cr=new k,pl=new k;class br{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):ag.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);const e=Cr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Cr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(pl)),this.expandByPoint(Cr.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ts=new k,ml=new k,Pa=new k,Ss=new k,gl=new k,Ia=new k,xl=new k;class Sf{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ml.copy(t).add(e).multiplyScalar(.5),Pa.copy(e).sub(t).normalize(),Ss.copy(this.origin).sub(ml);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Pa),a=Ss.dot(this.direction),c=-Ss.dot(Pa),l=Ss.lengthSq(),h=Math.abs(1-r*r);let u,p,f,m;if(h>0)if(u=r*c-a,p=r*a-c,m=o*h,u>=0)if(p>=-m)if(p<=m){const v=1/h;u*=v,p*=v,f=u*(u+r*p+2*a)+p*(r*u+p+2*c)+l}else p=o,u=Math.max(0,-(r*p+a)),f=-u*u+p*(p+2*c)+l;else p=-o,u=Math.max(0,-(r*p+a)),f=-u*u+p*(p+2*c)+l;else p<=-m?(u=Math.max(0,-(-r*o+a)),p=u>0?-o:Math.min(Math.max(-o,-c),o),f=-u*u+p*(p+2*c)+l):p<=m?(u=0,p=Math.min(Math.max(-o,-c),o),f=p*(p+2*c)+l):(u=Math.max(0,-(r*o+a)),p=u>0?o:Math.min(Math.max(-o,-c),o),f=-u*u+p*(p+2*c)+l);else p=r>0?-o:o,u=Math.max(0,-(r*p+a)),f=-u*u+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ml).addScaledVector(Pa,p),f}intersectSphere(t,e){ts.subVectors(t.center,this.origin);const i=ts.dot(this.direction),s=ts.dot(ts)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(o=(t.min.y-p.y)*h,r=(t.max.y-p.y)*h):(o=(t.max.y-p.y)*h,r=(t.min.y-p.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,i,s,o){gl.subVectors(e,t),Ia.subVectors(i,t),xl.crossVectors(gl,Ia);let r=this.direction.dot(xl),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ss.subVectors(this.origin,t);const c=a*this.direction.dot(Ia.crossVectors(Ss,Ia));if(c<0)return null;const l=a*this.direction.dot(gl.cross(Ss));if(l<0||c+l>r)return null;const h=-a*Ss.dot(xl);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Se{constructor(t,e,i,s,o,r,a,c,l,h,u,p,f,m,v,g){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l,h,u,p,f,m,v,g)}set(t,e,i,s,o,r,a,c,l,h,u,p,f,m,v,g){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=o,d[5]=r,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=m,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Do.setFromMatrixColumn(t,0).length(),o=1/Do.setFromMatrixColumn(t,1).length(),r=1/Do.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const p=r*h,f=r*u,m=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=p-v*l,e[9]=-a*c,e[2]=v-p*l,e[6]=m+f*l,e[10]=r*c}else if(t.order==="YXZ"){const p=c*h,f=c*u,m=l*h,v=l*u;e[0]=p+v*a,e[4]=m*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-m,e[6]=v+p*a,e[10]=r*c}else if(t.order==="ZXY"){const p=c*h,f=c*u,m=l*h,v=l*u;e[0]=p-v*a,e[4]=-r*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=r*h,e[9]=v-p*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const p=r*h,f=r*u,m=a*h,v=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=p*l+v,e[1]=c*u,e[5]=v*l+p,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const p=r*c,f=r*l,m=a*c,v=a*l;e[0]=c*h,e[4]=v-p*u,e[8]=m*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=p-v*u}else if(t.order==="XZY"){const p=r*c,f=r*l,m=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=p*u+v,e[5]=r*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cg,t,lg)}lookAt(t,e,i){const s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),bs.crossVectors(i,ri),bs.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),bs.crossVectors(i,ri)),bs.normalize(),La.crossVectors(ri,bs),s[0]=bs.x,s[4]=La.x,s[8]=ri.x,s[1]=bs.y,s[5]=La.y,s[9]=ri.y,s[2]=bs.z,s[6]=La.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],p=i[9],f=i[13],m=i[2],v=i[6],g=i[10],d=i[14],y=i[3],M=i[7],x=i[11],T=i[15],w=s[0],A=s[4],L=s[8],_=s[12],E=s[1],N=s[5],z=s[9],D=s[13],O=s[2],G=s[6],F=s[10],$=s[14],V=s[3],et=s[7],j=s[11],st=s[15];return o[0]=r*w+a*E+c*O+l*V,o[4]=r*A+a*N+c*G+l*et,o[8]=r*L+a*z+c*F+l*j,o[12]=r*_+a*D+c*$+l*st,o[1]=h*w+u*E+p*O+f*V,o[5]=h*A+u*N+p*G+f*et,o[9]=h*L+u*z+p*F+f*j,o[13]=h*_+u*D+p*$+f*st,o[2]=m*w+v*E+g*O+d*V,o[6]=m*A+v*N+g*G+d*et,o[10]=m*L+v*z+g*F+d*j,o[14]=m*_+v*D+g*$+d*st,o[3]=y*w+M*E+x*O+T*V,o[7]=y*A+M*N+x*G+T*et,o[11]=y*L+M*z+x*F+T*j,o[15]=y*_+M*D+x*$+T*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],p=t[10],f=t[14],m=t[3],v=t[7],g=t[11],d=t[15];return m*(+o*c*u-s*l*u-o*a*p+i*l*p+s*a*f-i*c*f)+v*(+e*c*f-e*l*p+o*r*p-s*r*f+s*l*h-o*c*h)+g*(+e*l*u-e*a*f-o*r*u+i*r*f+o*a*h-i*l*h)+d*(-s*a*h-e*c*u+e*a*p+s*r*u-i*r*p+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],p=t[10],f=t[11],m=t[12],v=t[13],g=t[14],d=t[15],y=u*g*l-v*p*l+v*c*f-a*g*f-u*c*d+a*p*d,M=m*p*l-h*g*l-m*c*f+r*g*f+h*c*d-r*p*d,x=h*v*l-m*u*l+m*a*f-r*v*f-h*a*d+r*u*d,T=m*u*c-h*v*c-m*a*p+r*v*p+h*a*g-r*u*g,w=e*y+i*M+s*x+o*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=y*A,t[1]=(v*p*o-u*g*o-v*s*f+i*g*f+u*s*d-i*p*d)*A,t[2]=(a*g*o-v*c*o+v*s*l-i*g*l-a*s*d+i*c*d)*A,t[3]=(u*c*o-a*p*o-u*s*l+i*p*l+a*s*f-i*c*f)*A,t[4]=M*A,t[5]=(h*g*o-m*p*o+m*s*f-e*g*f-h*s*d+e*p*d)*A,t[6]=(m*c*o-r*g*o-m*s*l+e*g*l+r*s*d-e*c*d)*A,t[7]=(r*p*o-h*c*o+h*s*l-e*p*l-r*s*f+e*c*f)*A,t[8]=x*A,t[9]=(m*u*o-h*v*o-m*i*f+e*v*f+h*i*d-e*u*d)*A,t[10]=(r*v*o-m*a*o+m*i*l-e*v*l-r*i*d+e*a*d)*A,t[11]=(h*a*o-r*u*o-h*i*l+e*u*l+r*i*f-e*a*f)*A,t[12]=T*A,t[13]=(h*v*s-m*u*s+m*i*p-e*v*p-h*i*g+e*u*g)*A,t[14]=(m*a*s-r*v*s-m*i*c+e*v*c+r*i*g-e*a*g)*A,t[15]=(r*u*s-h*a*s+h*i*c-e*u*c-r*i*p+e*a*p)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,u=a+a,p=o*l,f=o*h,m=o*u,v=r*h,g=r*u,d=a*u,y=c*l,M=c*h,x=c*u,T=i.x,w=i.y,A=i.z;return s[0]=(1-(v+d))*T,s[1]=(f+x)*T,s[2]=(m-M)*T,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(p+d))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(m+M)*A,s[9]=(g-y)*A,s[10]=(1-(p+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=Do.set(s[0],s[1],s[2]).length();const r=Do.set(s[4],s[5],s[6]).length(),a=Do.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Ri.copy(this);const l=1/o,h=1/r,u=1/a;return Ri.elements[0]*=l,Ri.elements[1]*=l,Ri.elements[2]*=l,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=u,Ri.elements[9]*=u,Ri.elements[10]*=u,e.setFromRotationMatrix(Ri),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=cs){const c=this.elements,l=2*o/(e-t),h=2*o/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s);let f,m;if(a===cs)f=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===yc)f=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=cs){const c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(r-o),p=(e+t)*l,f=(i+s)*h;let m,v;if(a===cs)m=(r+o)*u,v=-2*u;else if(a===yc)m=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Do=new k,Ri=new Se,cg=new k(0,0,0),lg=new k(1,1,1),bs=new k,La=new k,ri=new k,Au=new Se,Ru=new ds;class Si{constructor(t=0,e=0,i=0,s=Si.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ee(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Au,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Si.DEFAULT_ORDER="XYZ";class bf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let hg=0;const Cu=new k,Uo=new ds,es=new Se,Da=new k,Pr=new k,fg=new k,ug=new ds,Pu=new k(1,0,0),Iu=new k(0,1,0),Lu=new k(0,0,1),Du={type:"added"},dg={type:"removed"},No={type:"childadded",child:null},_l={type:"childremoved",child:null};class _n extends Sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();const t=new k,e=new Si,i=new ds,s=new k(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new ve}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=_n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Uo.setFromAxisAngle(t,e),this.quaternion.multiply(Uo),this}rotateOnWorldAxis(t,e){return Uo.setFromAxisAngle(t,e),this.quaternion.premultiply(Uo),this}rotateX(t){return this.rotateOnAxis(Pu,t)}rotateY(t){return this.rotateOnAxis(Iu,t)}rotateZ(t){return this.rotateOnAxis(Lu,t)}translateOnAxis(t,e){return Cu.copy(t).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pu,t)}translateY(t){return this.translateOnAxis(Iu,t)}translateZ(t){return this.translateOnAxis(Lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Da.copy(t):Da.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(Pr,Da,this.up):es.lookAt(Da,Pr,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),Uo.setFromRotationMatrix(es),this.quaternion.premultiply(Uo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Du),No.child=t,this.dispatchEvent(No),No.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dg),_l.child=t,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),es.multiply(t.parent.matrixWorld)),t.applyMatrix4(es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Du),No.child=t,this.dispatchEvent(No),No.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,fg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),p=r(t.skeletons),f=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}_n.DEFAULT_UP=new k(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ci=new k,ns=new k,vl=new k,is=new k,zo=new k,Fo=new k,Uu=new k,yl=new k,Ml=new k,Sl=new k,bl=new hn,wl=new hn,El=new hn;class _i{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ci.subVectors(t,e),s.cross(Ci);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Ci.subVectors(s,e),ns.subVectors(i,e),vl.subVectors(t,e);const r=Ci.dot(Ci),a=Ci.dot(ns),c=Ci.dot(vl),l=ns.dot(ns),h=ns.dot(vl),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const p=1/u,f=(l*c-a*h)*p,m=(r*h-a*c)*p;return o.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,i,s,o,r,a,c){return this.getBarycoord(t,e,i,s,is)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,is.x),c.addScaledVector(r,is.y),c.addScaledVector(a,is.z),c)}static getInterpolatedAttribute(t,e,i,s,o,r){return bl.setScalar(0),wl.setScalar(0),El.setScalar(0),bl.fromBufferAttribute(t,e),wl.fromBufferAttribute(t,i),El.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(bl,o.x),r.addScaledVector(wl,o.y),r.addScaledVector(El,o.z),r}static isFrontFacing(t,e,i,s){return Ci.subVectors(i,e),ns.subVectors(t,e),Ci.cross(ns).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Ci.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return _i.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return _i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;zo.subVectors(s,i),Fo.subVectors(o,i),yl.subVectors(t,i);const c=zo.dot(yl),l=Fo.dot(yl);if(c<=0&&l<=0)return e.copy(i);Ml.subVectors(t,s);const h=zo.dot(Ml),u=Fo.dot(Ml);if(h>=0&&u<=h)return e.copy(s);const p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(i).addScaledVector(zo,r);Sl.subVectors(t,o);const f=zo.dot(Sl),m=Fo.dot(Sl);if(m>=0&&f<=m)return e.copy(o);const v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(Fo,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Uu.subVectors(o,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Uu,a);const d=1/(g+v+p);return r=v*d,a=p*d,e.copy(i).addScaledVector(zo,r).addScaledVector(Fo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function Tl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Qt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ne.workingColorSpace){if(t=Zm(t,1),e=Ee(e,0,1),i=Ee(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Tl(r,o,t+1/3),this.g=Tl(r,o,t),this.b=Tl(r,o,t-1/3)}return Ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Ze){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){const i=wp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Ne.fromWorkingColorSpace(Fn.copy(this),t),Math.round(Ee(Fn.r*255,0,255))*65536+Math.round(Ee(Fn.g*255,0,255))*256+Math.round(Ee(Fn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.fromWorkingColorSpace(Fn.copy(this),e);const i=Fn.r,s=Fn.g,o=Fn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case i:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-i)/u+2;break;case o:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=Ze){Ne.fromWorkingColorSpace(Fn.copy(this),t);const e=Fn.r,i=Fn.g,s=Fn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+e,ws.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ws),t.getHSL(Ua);const i=ll(ws.h,Ua.h,e),s=ll(ws.s,Ua.s,e),o=ll(ws.l,Ua.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new Qt;Qt.NAMES=wp;let pg=0;class Bs extends Sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=or,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=eh,this.blendEquation=ro,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(i.blending=this.blending),this.side!==Fs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==th&&(i.blendSrc=this.blendSrc),this.blendDst!==eh&&(i.blendDst=this.blendDst),this.blendEquation!==ro&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ro&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ro&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ro&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class cn extends Bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xn=new k,Na=new yt;let mg=0;class An{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Oh,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Na.fromBufferAttribute(this,e),Na.applyMatrix3(t),this.setXY(e,Na.x,Na.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array),o=qe(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oh&&(t.usage=this.usage),t}}class Ep extends An{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Tp extends An{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class be extends An{constructor(t,e,i){super(new Float32Array(t),e,i)}}let gg=0;const mi=new Se,Al=new _n,Oo=new k,ai=new Mo,Ir=new Mo,Tn=new k;class un extends Sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sp(t)?Tp:Ep)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new ve().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return Al.lookAt(t),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oo).negate(),this.translate(Oo.x,Oo.y,Oo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new be(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];ai.setFromBufferAttribute(o),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const i=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(ai.min,Ir.min),ai.expandByPoint(Tn),Tn.addVectors(ai.max,Ir.max),ai.expandByPoint(Tn)):(ai.expandByPoint(Ir.min),ai.expandByPoint(Ir.max))}ai.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)Tn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Tn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Tn.fromBufferAttribute(a,l),c&&(Oo.fromBufferAttribute(t,l),Tn.add(Oo)),s=Math.max(s,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<i.count;L++)a[L]=new k,c[L]=new k;const l=new k,h=new k,u=new k,p=new yt,f=new yt,m=new yt,v=new k,g=new k;function d(L,_,E){l.fromBufferAttribute(i,L),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,E),p.fromBufferAttribute(o,L),f.fromBufferAttribute(o,_),m.fromBufferAttribute(o,E),h.sub(l),u.sub(l),f.sub(p),m.sub(p);const N=1/(f.x*m.y-m.x*f.y);isFinite(N)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(N),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(N),a[L].add(v),a[_].add(v),a[E].add(v),c[L].add(g),c[_].add(g),c[E].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,_=y.length;L<_;++L){const E=y[L],N=E.start,z=E.count;for(let D=N,O=N+z;D<O;D+=3)d(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new k,x=new k,T=new k,w=new k;function A(L){T.fromBufferAttribute(s,L),w.copy(T);const _=a[L];M.copy(_),M.sub(T.multiplyScalar(T.dot(_))).normalize(),x.crossVectors(w,_);const N=x.dot(c[L])<0?-1:1;r.setXYZW(L,M.x,M.y,M.z,N)}for(let L=0,_=y.length;L<_;++L){const E=y[L],N=E.start,z=E.count;for(let D=N,O=N+z;D<O;D+=3)A(t.getX(D+0)),A(t.getX(D+1)),A(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);const s=new k,o=new k,r=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(t)for(let p=0,f=t.count;p<f;p+=3){const m=t.getX(p+0),v=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,p=new l.constructor(c.length*h);let f=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let d=0;d<h;d++)p[m++]=l[f++]}return new An(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new un,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const p=l[h],f=t(p,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nu=new Se,Ks=new Sf,za=new br,zu=new k,Fa=new k,Oa=new k,ka=new k,Rl=new k,Ba=new k,Fu=new k,Ha=new k;class ce extends _n{constructor(t=new un,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Ba.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(Rl.fromBufferAttribute(u,t),r?Ba.addScaledVector(Rl,h):Ba.addScaledVector(Rl.sub(e),h))}e.add(Ba)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(o),Ks.copy(t.ray).recast(t.near),!(za.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(za,zu)===null||Ks.origin.distanceToSquared(zu)>(t.far-t.near)**2))&&(Nu.copy(o).invert(),Ks.copy(t.ray).applyMatrix4(Nu),!(i.boundingBox!==null&&Ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,p=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,v=p.length;m<v;m++){const g=p[m],d=r[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,T=M;x<T;x+=3){const w=a.getX(x),A=a.getX(x+1),L=a.getX(x+2);s=Va(this,d,t,i,l,h,u,w,A,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,d=v;g<d;g+=3){const y=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);s=Va(this,r,t,i,l,h,u,y,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,v=p.length;m<v;m++){const g=p[m],d=r[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,T=M;x<T;x+=3){const w=x,A=x+1,L=x+2;s=Va(this,d,t,i,l,h,u,w,A,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,d=v;g<d;g+=3){const y=g,M=g+1,x=g+2;s=Va(this,r,t,i,l,h,u,y,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function xg(n,t,e,i,s,o,r,a){let c;if(t.side===Yn?c=i.intersectTriangle(r,o,s,!0,a):c=i.intersectTriangle(s,o,r,t.side===Fs,a),c===null)return null;Ha.copy(a),Ha.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ha);return l<e.near||l>e.far?null:{distance:l,point:Ha.clone(),object:n}}function Va(n,t,e,i,s,o,r,a,c,l){n.getVertexPosition(a,Fa),n.getVertexPosition(c,Oa),n.getVertexPosition(l,ka);const h=xg(n,t,e,i,Fa,Oa,ka,Fu);if(h){const u=new k;_i.getBarycoord(Fu,Fa,Oa,ka,u),s&&(h.uv=_i.getInterpolatedAttribute(s,a,c,l,u,new yt)),o&&(h.uv1=_i.getInterpolatedAttribute(o,a,c,l,u,new yt)),r&&(h.normal=_i.getInterpolatedAttribute(r,a,c,l,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new k,materialIndex:0};_i.getNormal(Fa,Oa,ka,p.normal),h.face=p,h.barycoord=u}return h}class vt extends un{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],u=[];let p=0,f=0;m("z","y","x",-1,-1,i,e,t,r,o,0),m("z","y","x",1,-1,i,e,-t,r,o,1),m("x","z","y",1,1,t,i,e,s,r,2),m("x","z","y",1,-1,t,i,-e,s,r,3),m("x","y","z",1,-1,t,e,i,s,o,4),m("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(c),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function m(v,g,d,y,M,x,T,w,A,L,_){const E=x/A,N=T/L,z=x/2,D=T/2,O=w/2,G=A+1,F=L+1;let $=0,V=0;const et=new k;for(let j=0;j<F;j++){const st=j*N-D;for(let gt=0;gt<G;gt++){const Xt=gt*E-z;et[v]=Xt*y,et[g]=st*M,et[d]=O,l.push(et.x,et.y,et.z),et[v]=0,et[g]=0,et[d]=w>0?1:-1,h.push(et.x,et.y,et.z),u.push(gt/A),u.push(1-j/L),$+=1}}for(let j=0;j<L;j++)for(let st=0;st<A;st++){const gt=p+st+G*j,Xt=p+st+G*(j+1),J=p+(st+1)+G*(j+1),Mt=p+(st+1)+G*j;c.push(gt,Xt,Mt),c.push(Xt,J,Mt),V+=6}a.addGroup(f,V,_),f+=V,p+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _r(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function $n(n){const t={};for(let e=0;e<n.length;e++){const i=_r(n[e]);for(const s in i)t[s]=i[s]}return t}function _g(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ap(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}const vg={clone:_r,merge:$n};var yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Os extends Bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yg,this.fragmentShader=Mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=_g(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Rp extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=cs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Es=new k,Ou=new yt,ku=new yt;class gi extends Rp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=kh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kh*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,Ou,ku),e.subVectors(ku,Ou)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(cl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ko=-90,Bo=1;class Sg extends _n{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new gi(ko,Bo,t,e);s.layers=this.layers,this.add(s);const o=new gi(ko,Bo,t,e);o.layers=this.layers,this.add(o);const r=new gi(ko,Bo,t,e);r.layers=this.layers,this.add(r);const a=new gi(ko,Bo,t,e);a.layers=this.layers,this.add(a);const c=new gi(ko,Bo,t,e);c.layers=this.layers,this.add(c);const l=new gi(ko,Bo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===cs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===yc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Cp extends Vn{constructor(t,e,i,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:dr,super(t,e,i,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bg extends vo{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Cp(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vt(5,5,5),o=new Os({name:"CubemapFromEquirect",uniforms:_r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:Ds});o.uniforms.tEquirect.value=e;const r=new ce(s,o),a=e.minFilter;return e.minFilter===ho&&(e.minFilter=Xi),new Sg(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}class it extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wg={type:"move"};class Cl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),d=this._getHandJoint(l,v);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&p>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new it;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class wf{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Qt(t),this.near=e,this.far=i}clone(){return new wf(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Eg extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Tg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oh,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ls()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ls()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xn=new k;class Sc{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix4(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyNormalMatrix(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.transformDirection(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array),o=qe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Sc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hs extends Bs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ho;const Lr=new k,Vo=new k,Go=new k,Wo=new yt,Dr=new yt,Pp=new Se,Ga=new k,Ur=new k,Wa=new k,Bu=new yt,Pl=new yt,Hu=new yt;class So extends _n{constructor(t=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",Ho===void 0){Ho=new un;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Tg(e,5);Ho.setIndex([0,1,2,0,2,3]),Ho.setAttribute("position",new Sc(i,3,0,!1)),Ho.setAttribute("uv",new Sc(i,2,3,!1))}this.geometry=Ho,this.material=t,this.center=new yt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vo.setFromMatrixScale(this.matrixWorld),Pp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Go.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vo.multiplyScalar(-Go.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;Xa(Ga.set(-.5,-.5,0),Go,r,Vo,s,o),Xa(Ur.set(.5,-.5,0),Go,r,Vo,s,o),Xa(Wa.set(.5,.5,0),Go,r,Vo,s,o),Bu.set(0,0),Pl.set(1,0),Hu.set(1,1);let a=t.ray.intersectTriangle(Ga,Ur,Wa,!1,Lr);if(a===null&&(Xa(Ur.set(-.5,.5,0),Go,r,Vo,s,o),Pl.set(0,1),a=t.ray.intersectTriangle(Ga,Wa,Ur,!1,Lr),a===null))return;const c=t.ray.origin.distanceTo(Lr);c<t.near||c>t.far||e.push({distance:c,point:Lr.clone(),uv:_i.getInterpolation(Lr,Ga,Ur,Wa,Bu,Pl,Hu,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Xa(n,t,e,i,s,o){Wo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Dr.x=o*Wo.x-s*Wo.y,Dr.y=s*Wo.x+o*Wo.y):Dr.copy(Wo),n.copy(t),n.x+=Dr.x,n.y+=Dr.y,n.applyMatrix4(Pp)}class Ag extends Vn{constructor(t=null,e=1,i=1,s,o,r,a,c,l=hi,h=hi,u,p){super(null,r,a,c,l,h,s,o,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vu extends An{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xo=new Se,Gu=new Se,$a=[],Wu=new Mo,Rg=new Se,Nr=new ce,zr=new br;class rn extends ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Rg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xo),Wu.copy(t.boundingBox).applyMatrix4(Xo),this.boundingBox.union(Wu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new br),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xo),zr.copy(t.boundingSphere).applyMatrix4(Xo),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(i),t.ray.intersectsSphere(zr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Xo),Gu.multiplyMatrices(i,Xo),Nr.matrixWorld=Gu,Nr.raycast(t,$a);for(let r=0,a=$a.length;r<a;r++){const c=$a[r];c.instanceId=o,c.object=this,e.push(c)}$a.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ag(new Float32Array(s*this.count),s,this.count,gf,$i));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Il=new k,Cg=new k,Pg=new ve;class io{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Il.subVectors(i,e).cross(Cg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Il),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Pg.getNormalMatrix(t),s=this.coplanarPoint(Il).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Js=new br,qa=new k;class Ef{constructor(t=new io,e=new io,i=new io,s=new io,o=new io,r=new io){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=cs){const i=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],p=s[7],f=s[8],m=s[9],v=s[10],g=s[11],d=s[12],y=s[13],M=s[14],x=s[15];if(i[0].setComponents(c-o,p-l,g-f,x-d).normalize(),i[1].setComponents(c+o,p+l,g+f,x+d).normalize(),i[2].setComponents(c+r,p+h,g+m,x+y).normalize(),i[3].setComponents(c-r,p-h,g-m,x-y).normalize(),i[4].setComponents(c-a,p-u,g-v,x-M).normalize(),e===cs)i[5].setComponents(c+a,p+u,g+v,x+M).normalize();else if(e===yc)i[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){return Js.center.set(0,0,0),Js.radius=.7071067811865476,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(qa.x=s.normal.x>0?t.max.x:t.min.x,qa.y=s.normal.y>0?t.max.y:t.min.y,qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Tf extends Bs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const bc=new k,wc=new k,Xu=new Se,Fr=new Sf,Ya=new br,Ll=new k,$u=new k;class Ig extends _n{constructor(t=new un,e=new Tf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)bc.fromBufferAttribute(e,s-1),wc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=bc.distanceTo(wc);t.setAttribute("lineDistance",new be(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=o,t.ray.intersectsSphere(Ya)===!1)return;Xu.copy(s).invert(),Fr.copy(t.ray).applyMatrix4(Xu);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){const f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=l){const d=h.getX(v),y=h.getX(v+1),M=ja(this,t,Fr,c,d,y,v);M&&e.push(M)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(f),d=ja(this,t,Fr,c,v,g,m-1);d&&e.push(d)}}else{const f=Math.max(0,r.start),m=Math.min(p.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=l){const d=ja(this,t,Fr,c,v,v+1,v);d&&e.push(d)}if(this.isLineLoop){const v=ja(this,t,Fr,c,m-1,f,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ja(n,t,e,i,s,o,r){const a=n.geometry.attributes.position;if(bc.fromBufferAttribute(a,s),wc.fromBufferAttribute(a,o),e.distanceSqToSegment(bc,wc,Ll,$u)>i)return;Ll.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ll);if(!(l<t.near||l>t.far))return{distance:l,point:$u.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const qu=new k,Yu=new k;class Ip extends Ig{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)qu.fromBufferAttribute(e,s),Yu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+qu.distanceTo(Yu);t.setAttribute("lineDistance",new be(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ni extends Vn{constructor(t,e,i,s,o,r,a,c,l){super(t,e,i,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Lp extends Vn{constructor(t,e,i,s,o,r,a,c,l,h=rr){if(h!==rr&&h!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===rr&&(i=_o),i===void 0&&h===gr&&(i=mr),super(null,s,o,r,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hi,this.minFilter=c!==void 0?c:hi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mf(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Yi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(o-1);const h=i[s],p=i[s+1]-h,f=(r-h)/p;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new yt:new k);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new k,s=[],o=[],r=[],a=new k,c=new Se;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new k)}o[0]=new k,r[0]=new k;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Ee(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,m))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(Ee(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let m=1;m<=t;m++)o[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Af extends Yi{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new yt){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*h-f*u+this.aX,l=p*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Lg extends Af{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Rf(){let n=0,t=0,e=0,i=0;function s(o,r,a,c){n=o,t=a,e=-3*o+3*r-2*a-c,i=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,u){let p=(r-o)/l-(a-o)/(l+h)+(a-r)/h,f=(a-r)/h-(c-r)/(h+u)+(c-a)/u;p*=h,f*=h,s(r,a,p,f)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const Za=new k,Dl=new Rf,Ul=new Rf,Nl=new Rf;class Dg extends Yi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Za.subVectors(s[0],s[1]).add(s[0]),l=Za);const u=s[a%o],p=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Za.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Za),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Dl.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,m,v,g),Ul.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,m,v,g),Nl.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),Ul.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),Nl.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return i.set(Dl.calc(c),Ul.calc(c),Nl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ju(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+o+r)*c+(-3*e+3*i-2*o-r)*a+o*n+e}function Ug(n,t){const e=1-n;return e*e*t}function Ng(n,t){return 2*(1-n)*n*t}function zg(n,t){return n*n*t}function $r(n,t,e,i){return Ug(n,t)+Ng(n,e)+zg(n,i)}function Fg(n,t){const e=1-n;return e*e*e*t}function Og(n,t){const e=1-n;return 3*e*e*n*t}function kg(n,t){return 3*(1-n)*n*n*t}function Bg(n,t){return n*n*n*t}function qr(n,t,e,i,s){return Fg(n,t)+Og(n,e)+kg(n,i)+Bg(n,s)}class Dp extends Yi{constructor(t=new yt,e=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new yt){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(qr(t,s.x,o.x,r.x,a.x),qr(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hg extends Yi{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(qr(t,s.x,o.x,r.x,a.x),qr(t,s.y,o.y,r.y,a.y),qr(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Up extends Yi{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vg extends Yi{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Np extends Yi{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set($r(t,s.x,o.x,r.x),$r(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gg extends Yi{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set($r(t,s.x,o.x,r.x),$r(t,s.y,o.y,r.y),$r(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zp extends Yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return i.set(ju(a,c.x,l.x,h.x,u.x),ju(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new yt().fromArray(s))}return this}}var Bh=Object.freeze({__proto__:null,ArcCurve:Lg,CatmullRomCurve3:Dg,CubicBezierCurve:Dp,CubicBezierCurve3:Hg,EllipseCurve:Af,LineCurve:Up,LineCurve3:Vg,QuadraticBezierCurve:Np,QuadraticBezierCurve3:Gg,SplineCurve:zp});class Wg extends Yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bh[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Bh[s.type]().fromJSON(s))}return this}}class Hh extends Wg{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Up(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new Np(this.currentPoint.clone(),new yt(t,e),new yt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new Dp(this.currentPoint.clone(),new yt(t,e),new yt(i,s),new yt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new zp(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,o,r,a,c),this}absellipse(t,e,i,s,o,r,a,c){const l=new Af(t,e,i,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class zc extends un{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ee(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,u=new k,p=new yt,f=new k,m=new k,v=new k;let g=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,f.x=d*1,f.y=-g,f.z=d*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,f.x=d*1,f.y=-g,f.z=d*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=e;y++){const M=i+y*h*s,x=Math.sin(M),T=Math.cos(M);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*x,u.y=t[w].y,u.z=t[w].x*T,r.push(u.x,u.y,u.z),p.x=y/e,p.y=w/(t.length-1),a.push(p.x,p.y);const A=c[3*w+0]*x,L=c[3*w+1],_=c[3*w+0]*T;l.push(A,L,_)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const x=M+y*t.length,T=x,w=x+t.length,A=x+t.length+1,L=x+1;o.push(T,w,L),o.push(A,L,w)}this.setIndex(o),this.setAttribute("position",new be(r,3)),this.setAttribute("uv",new be(a,2)),this.setAttribute("normal",new be(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zc(t.points,t.segments,t.phiStart,t.phiLength)}}class fo extends zc{constructor(t=1,e=1,i=4,s=8){const o=new Hh;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new fo(t.radius,t.length,t.capSegments,t.radialSegments)}}class Di extends un{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new k,h=new yt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const f=i+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[p]/t+1)/2,h.y=(r[p+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(a,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Tt extends un{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],p=[],f=[];let m=0;const v=[],g=i/2;let d=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(p,3)),this.setAttribute("uv",new be(f,2));function y(){const x=new k,T=new k;let w=0;const A=(e-t)/i;for(let L=0;L<=o;L++){const _=[],E=L/o,N=E*(e-t)+t;for(let z=0;z<=s;z++){const D=z/s,O=D*c+a,G=Math.sin(O),F=Math.cos(O);T.x=N*G,T.y=-E*i+g,T.z=N*F,u.push(T.x,T.y,T.z),x.set(G,A,F).normalize(),p.push(x.x,x.y,x.z),f.push(D,1-E),_.push(m++)}v.push(_)}for(let L=0;L<s;L++)for(let _=0;_<o;_++){const E=v[_][L],N=v[_+1][L],z=v[_+1][L+1],D=v[_][L+1];(t>0||_!==0)&&(h.push(E,N,D),w+=3),(e>0||_!==o-1)&&(h.push(N,z,D),w+=3)}l.addGroup(d,w,0),d+=w}function M(x){const T=m,w=new yt,A=new k;let L=0;const _=x===!0?t:e,E=x===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*E,0),p.push(0,E,0),f.push(.5,.5),m++;const N=m;for(let z=0;z<=s;z++){const O=z/s*c+a,G=Math.cos(O),F=Math.sin(O);A.x=_*F,A.y=g*E,A.z=_*G,u.push(A.x,A.y,A.z),p.push(0,E,0),w.x=G*.5+.5,w.y=F*.5*E+.5,f.push(w.x,w.y),m++}for(let z=0;z<s;z++){const D=T+z,O=N+z;x===!0?h.push(O,O+1,D):h.push(O+1,O,D),L+=3}l.addGroup(d,L,x===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tn extends Tt{constructor(t=1,e=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new tn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fc extends un{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),l(i),h(),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(o.slice(),3)),this.setAttribute("uv",new be(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new k,x=new k,T=new k;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],x),f(e[w+2],T),c(M,x,T,y)}function c(y,M,x,T){const w=T+1,A=[];for(let L=0;L<=w;L++){A[L]=[];const _=y.clone().lerp(x,L/w),E=M.clone().lerp(x,L/w),N=w-L;for(let z=0;z<=N;z++)z===0&&L===w?A[L][z]=_:A[L][z]=_.clone().lerp(E,z/N)}for(let L=0;L<w;L++)for(let _=0;_<2*(w-L)-1;_++){const E=Math.floor(_/2);_%2===0?(p(A[L][E+1]),p(A[L+1][E]),p(A[L][E])):(p(A[L][E+1]),p(A[L+1][E+1]),p(A[L+1][E]))}}function l(y){const M=new k;for(let x=0;x<o.length;x+=3)M.x=o[x+0],M.y=o[x+1],M.z=o[x+2],M.normalize().multiplyScalar(y),o[x+0]=M.x,o[x+1]=M.y,o[x+2]=M.z}function h(){const y=new k;for(let M=0;M<o.length;M+=3){y.x=o[M+0],y.y=o[M+1],y.z=o[M+2];const x=g(y)/2/Math.PI+.5,T=d(y)/Math.PI+.5;r.push(x,1-T)}m(),u()}function u(){for(let y=0;y<r.length;y+=6){const M=r[y+0],x=r[y+2],T=r[y+4],w=Math.max(M,x,T),A=Math.min(M,x,T);w>.9&&A<.1&&(M<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),T<.2&&(r[y+4]+=1))}}function p(y){o.push(y.x,y.y,y.z)}function f(y,M){const x=y*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function m(){const y=new k,M=new k,x=new k,T=new k,w=new yt,A=new yt,L=new yt;for(let _=0,E=0;_<o.length;_+=9,E+=6){y.set(o[_+0],o[_+1],o[_+2]),M.set(o[_+3],o[_+4],o[_+5]),x.set(o[_+6],o[_+7],o[_+8]),w.set(r[E+0],r[E+1]),A.set(r[E+2],r[E+3]),L.set(r[E+4],r[E+5]),T.copy(y).add(M).add(x).divideScalar(3);const N=g(T);v(w,E+0,y,N),v(A,E+2,M,N),v(L,E+4,x,N)}}function v(y,M,x,T){T<0&&y.x===1&&(r[M]=y.x-1),x.x===0&&x.z===0&&(r[M]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fc(t.vertices,t.indices,t.radius,t.details)}}class Cf extends Fc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Cf(t.radius,t.detail)}}class da extends Hh{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Hh().fromJSON(s))}return this}}class Xg{static triangulate(t,e,i=2){const s=e&&e.length,o=s?e[0]*i:t.length;let r=Fp(t,0,o,i,!0);const a=[];if(!r||r.next===r.prev)return a;let c,l,h,u,p,f,m;if(s&&(r=Zg(t,e,r,i)),t.length>80*i){c=h=t[0],l=u=t[1];for(let v=i;v<o;v+=i)p=t[v],f=t[v+1],p<c&&(c=p),f<l&&(l=f),p>h&&(h=p),f>u&&(u=f);m=Math.max(h-c,u-l),m=m!==0?32767/m:0}return ia(r,a,i,c,l,m,0),a}}function Fp(n,t,e,i,s){let o,r;if(s===ax(n,t,e,i)>0)for(o=t;o<e;o+=i)r=Zu(o,n[o],n[o+1],r);else for(o=e-i;o>=t;o-=i)r=Zu(o,n[o],n[o+1],r);return r&&Oc(r,r.next)&&(oa(r),r=r.next),r}function yo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Oc(e,e.next)||an(e.prev,e,e.next)===0)){if(oa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ia(n,t,e,i,s,o,r){if(!n)return;!r&&o&&ex(n,i,s,o);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,o?qg(n,i,s,o):$g(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),oa(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=Yg(yo(n),t,e),ia(n,t,e,i,s,o,2)):r===2&&jg(n,t,e,i,s,o):ia(yo(n),t,e,i,s,o,1);break}}}function $g(n){const t=n.prev,e=n,i=n.next;if(an(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,c=e.y,l=i.y,h=s<o?s<r?s:r:o<r?o:r,u=a<c?a<l?a:l:c<l?c:l,p=s>o?s>r?s:r:o>r?o:r,f=a>c?a>l?a:l:c>l?c:l;let m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=p&&m.y>=u&&m.y<=f&&Qo(s,a,o,c,r,l,m.x,m.y)&&an(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qg(n,t,e,i){const s=n.prev,o=n,r=n.next;if(an(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,u=o.y,p=r.y,f=a<c?a<l?a:l:c<l?c:l,m=h<u?h<p?h:p:u<p?u:p,v=a>c?a>l?a:l:c>l?c:l,g=h>u?h>p?h:p:u>p?u:p,d=Vh(f,m,t,e,i),y=Vh(v,g,t,e,i);let M=n.prevZ,x=n.nextZ;for(;M&&M.z>=d&&x&&x.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==r&&Qo(a,h,c,u,l,p,M.x,M.y)&&an(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==r&&Qo(a,h,c,u,l,p,x.x,x.y)&&an(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=d;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==r&&Qo(a,h,c,u,l,p,M.x,M.y)&&an(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==r&&Qo(a,h,c,u,l,p,x.x,x.y)&&an(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Yg(n,t,e){let i=n;do{const s=i.prev,o=i.next.next;!Oc(s,o)&&Op(s,i,i.next,o)&&sa(s,o)&&sa(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),oa(i),oa(i.next),i=n=o),i=i.next}while(i!==n);return yo(i)}function jg(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&sx(r,a)){let c=kp(r,a);r=yo(r,r.next),c=yo(c,c.next),ia(r,t,e,i,s,o,0),ia(c,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function Zg(n,t,e,i){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*i,c=o<r-1?t[o+1]*i:n.length,l=Fp(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(ix(l));for(s.sort(Kg),o=0;o<s.length;o++)e=Jg(s[o],e);return e}function Kg(n,t){return n.x-t.x}function Jg(n,t){const e=Qg(n,t);if(!e)return t;const i=kp(e,n);return yo(i,i.next),yo(e,e.next)}function Qg(n,t){let e=t,i=-1/0,s;const o=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const p=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=o&&p>i&&(i=p,s=e.x<e.next.x?e:e.next,p===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&Qo(r<l?o:i,r,c,l,r<l?i:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),sa(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&tx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function tx(n,t){return an(n.prev,n,t.prev)<0&&an(t.next,n,n.next)<0}function ex(n,t,e,i){let s=n;do s.z===0&&(s.z=Vh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,nx(s)}function nx(n){let t,e,i,s,o,r,a,c,l=1;do{for(e=n,n=null,o=null,r=0;e;){for(r++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,l*=2}while(r>1);return n}function Vh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ix(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Qo(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function sx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ox(n,t)&&(sa(n,t)&&sa(t,n)&&rx(n,t)&&(an(n.prev,n,t.prev)||an(n,t.prev,t))||Oc(n,t)&&an(n.prev,n,n.next)>0&&an(t.prev,t,t.next)>0)}function an(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Oc(n,t){return n.x===t.x&&n.y===t.y}function Op(n,t,e,i){const s=Ja(an(n,t,e)),o=Ja(an(n,t,i)),r=Ja(an(e,i,n)),a=Ja(an(e,i,t));return!!(s!==o&&r!==a||s===0&&Ka(n,e,t)||o===0&&Ka(n,i,t)||r===0&&Ka(e,n,i)||a===0&&Ka(e,t,i))}function Ka(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ja(n){return n>0?1:n<0?-1:0}function ox(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Op(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function sa(n,t){return an(n.prev,n,n.next)<0?an(n,t,n.next)>=0&&an(n,n.prev,t)>=0:an(n,t,n.prev)<0||an(n,n.next,t)<0}function rx(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function kp(n,t){const e=new Gh(n.i,n.x,n.y),i=new Gh(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Zu(n,t,e,i){const s=new Gh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function oa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ax(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class Ns{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return Ns.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];Ku(t),Ju(i,t);let r=t.length;e.forEach(Ku);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,Ju(i,e[c]);const a=Xg.triangulate(i,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Ku(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ju(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class pa extends un{constructor(t=new da([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:cx;let M,x=!1,T,w,A,L;d&&(M=d.getSpacedPoints(h),x=!0,p=!1,T=d.computeFrenetFrames(h,!1),w=new k,A=new k,L=new k),p||(g=0,f=0,m=0,v=0);const _=a.extractPoints(l);let E=_.shape;const N=_.holes;if(!Ns.isClockWise(E)){E=E.reverse();for(let pt=0,lt=N.length;pt<lt;pt++){const I=N[pt];Ns.isClockWise(I)&&(N[pt]=I.reverse())}}const D=Ns.triangulateShape(E,N),O=E;for(let pt=0,lt=N.length;pt<lt;pt++){const I=N[pt];E=E.concat(I)}function G(pt,lt,I){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),pt.clone().addScaledVector(lt,I)}const F=E.length,$=D.length;function V(pt,lt,I){let Yt,mt,Dt;const St=pt.x-lt.x,Zt=pt.y-lt.y,zt=I.x-pt.x,U=I.y-pt.y,C=St*St+Zt*Zt,Z=St*U-Zt*zt;if(Math.abs(Z)>Number.EPSILON){const nt=Math.sqrt(C),ot=Math.sqrt(zt*zt+U*U),B=lt.x-Zt/nt,Ct=lt.y+St/nt,At=I.x-U/ot,Vt=I.y+zt/ot,le=((At-B)*U-(Vt-Ct)*zt)/(St*U-Zt*zt);Yt=B+St*le-pt.x,mt=Ct+Zt*le-pt.y;const xt=Yt*Yt+mt*mt;if(xt<=2)return new yt(Yt,mt);Dt=Math.sqrt(xt/2)}else{let nt=!1;St>Number.EPSILON?zt>Number.EPSILON&&(nt=!0):St<-Number.EPSILON?zt<-Number.EPSILON&&(nt=!0):Math.sign(Zt)===Math.sign(U)&&(nt=!0),nt?(Yt=-Zt,mt=St,Dt=Math.sqrt(C)):(Yt=St,mt=Zt,Dt=Math.sqrt(C/2))}return new yt(Yt/Dt,mt/Dt)}const et=[];for(let pt=0,lt=O.length,I=lt-1,Yt=pt+1;pt<lt;pt++,I++,Yt++)I===lt&&(I=0),Yt===lt&&(Yt=0),et[pt]=V(O[pt],O[I],O[Yt]);const j=[];let st,gt=et.concat();for(let pt=0,lt=N.length;pt<lt;pt++){const I=N[pt];st=[];for(let Yt=0,mt=I.length,Dt=mt-1,St=Yt+1;Yt<mt;Yt++,Dt++,St++)Dt===mt&&(Dt=0),St===mt&&(St=0),st[Yt]=V(I[Yt],I[Dt],I[St]);j.push(st),gt=gt.concat(st)}for(let pt=0;pt<g;pt++){const lt=pt/g,I=f*Math.cos(lt*Math.PI/2),Yt=m*Math.sin(lt*Math.PI/2)+v;for(let mt=0,Dt=O.length;mt<Dt;mt++){const St=G(O[mt],et[mt],Yt);Q(St.x,St.y,-I)}for(let mt=0,Dt=N.length;mt<Dt;mt++){const St=N[mt];st=j[mt];for(let Zt=0,zt=St.length;Zt<zt;Zt++){const U=G(St[Zt],st[Zt],Yt);Q(U.x,U.y,-I)}}}const Xt=m+v;for(let pt=0;pt<F;pt++){const lt=p?G(E[pt],gt[pt],Xt):E[pt];x?(A.copy(T.normals[0]).multiplyScalar(lt.x),w.copy(T.binormals[0]).multiplyScalar(lt.y),L.copy(M[0]).add(A).add(w),Q(L.x,L.y,L.z)):Q(lt.x,lt.y,0)}for(let pt=1;pt<=h;pt++)for(let lt=0;lt<F;lt++){const I=p?G(E[lt],gt[lt],Xt):E[lt];x?(A.copy(T.normals[pt]).multiplyScalar(I.x),w.copy(T.binormals[pt]).multiplyScalar(I.y),L.copy(M[pt]).add(A).add(w),Q(L.x,L.y,L.z)):Q(I.x,I.y,u/h*pt)}for(let pt=g-1;pt>=0;pt--){const lt=pt/g,I=f*Math.cos(lt*Math.PI/2),Yt=m*Math.sin(lt*Math.PI/2)+v;for(let mt=0,Dt=O.length;mt<Dt;mt++){const St=G(O[mt],et[mt],Yt);Q(St.x,St.y,u+I)}for(let mt=0,Dt=N.length;mt<Dt;mt++){const St=N[mt];st=j[mt];for(let Zt=0,zt=St.length;Zt<zt;Zt++){const U=G(St[Zt],st[Zt],Yt);x?Q(U.x,U.y+M[h-1].y,M[h-1].x+I):Q(U.x,U.y,u+I)}}}J(),Mt();function J(){const pt=s.length/3;if(p){let lt=0,I=F*lt;for(let Yt=0;Yt<$;Yt++){const mt=D[Yt];dt(mt[2]+I,mt[1]+I,mt[0]+I)}lt=h+g*2,I=F*lt;for(let Yt=0;Yt<$;Yt++){const mt=D[Yt];dt(mt[0]+I,mt[1]+I,mt[2]+I)}}else{for(let lt=0;lt<$;lt++){const I=D[lt];dt(I[2],I[1],I[0])}for(let lt=0;lt<$;lt++){const I=D[lt];dt(I[0]+F*h,I[1]+F*h,I[2]+F*h)}}i.addGroup(pt,s.length/3-pt,0)}function Mt(){const pt=s.length/3;let lt=0;Rt(O,lt),lt+=O.length;for(let I=0,Yt=N.length;I<Yt;I++){const mt=N[I];Rt(mt,lt),lt+=mt.length}i.addGroup(pt,s.length/3-pt,1)}function Rt(pt,lt){let I=pt.length;for(;--I>=0;){const Yt=I;let mt=I-1;mt<0&&(mt=pt.length-1);for(let Dt=0,St=h+g*2;Dt<St;Dt++){const Zt=F*Dt,zt=F*(Dt+1),U=lt+Yt+Zt,C=lt+mt+Zt,Z=lt+mt+zt,nt=lt+Yt+zt;Et(U,C,Z,nt)}}}function Q(pt,lt,I){c.push(pt),c.push(lt),c.push(I)}function dt(pt,lt,I){bt(pt),bt(lt),bt(I);const Yt=s.length/3,mt=y.generateTopUV(i,s,Yt-3,Yt-2,Yt-1);de(mt[0]),de(mt[1]),de(mt[2])}function Et(pt,lt,I,Yt){bt(pt),bt(lt),bt(Yt),bt(lt),bt(I),bt(Yt);const mt=s.length/3,Dt=y.generateSideWallUV(i,s,mt-6,mt-3,mt-2,mt-1);de(Dt[0]),de(Dt[1]),de(Dt[3]),de(Dt[1]),de(Dt[2]),de(Dt[3])}function bt(pt){s.push(c[pt*3+0]),s.push(c[pt*3+1]),s.push(c[pt*3+2])}function de(pt){o.push(pt.x),o.push(pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return lx(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bh[s.type]().fromJSON(s)),new pa(i,t.options)}}const cx={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new yt(o,r),new yt(a,c),new yt(l,h)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],p=t[s*3],f=t[s*3+1],m=t[s*3+2],v=t[o*3],g=t[o*3+1],d=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new yt(r,1-c),new yt(l,1-u),new yt(p,1-m),new yt(v,1-d)]:[new yt(a,1-c),new yt(h,1-u),new yt(f,1-m),new yt(g,1-d)]}};function lx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class bo extends Fc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bo(t.radius,t.detail)}}class fn extends un{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,p=e/c,f=[],m=[],v=[],g=[];for(let d=0;d<h;d++){const y=d*p-r;for(let M=0;M<l;M++){const x=M*u-o;m.push(x,-y,0),v.push(0,0,1),g.push(M/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){const M=y+l*d,x=y+l*(d+1),T=y+1+l*(d+1),w=y+1+l*d;f.push(M,x,w),f.push(x,T,w)}this.setIndex(f),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.width,t.height,t.widthSegments,t.heightSegments)}}class wo extends un{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const p=(e-t)/s,f=new k,m=new yt;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){const d=o+g/i*r;f.x=u*Math.cos(d),f.y=u*Math.sin(d),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=p}for(let v=0;v<s;v++){const g=v*(i+1);for(let d=0;d<i;d++){const y=d+g,M=y,x=y+i+1,T=y+i+2,w=y+1;a.push(M,x,w),a.push(x,T,w)}}this.setIndex(a),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class kc extends un{constructor(t=new da([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute("uv",new be(r,2));function l(h){const u=s.length/3,p=h.extractPoints(e);let f=p.shape;const m=p.holes;Ns.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,d=m.length;g<d;g++){const y=m[g];Ns.isClockWise(y)===!0&&(m[g]=y.reverse())}const v=Ns.triangulateShape(f,m);for(let g=0,d=m.length;g<d;g++){const y=m[g];f=f.concat(y)}for(let g=0,d=f.length;g<d;g++){const y=f[g];s.push(y.x,y.y,0),o.push(0,0,1),r.push(y.x,y.y)}for(let g=0,d=v.length;g<d;g++){const y=v[g],M=y[0]+u,x=y[1]+u,T=y[2]+u;i.push(M,x,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return hx(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new kc(i,t.curveSegments)}}function hx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class jt extends un{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new k,p=new k,f=[],m=[],v=[],g=[];for(let d=0;d<=i;d++){const y=[],M=d/i;let x=0;d===0&&r===0?x=.5/e:d===i&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const w=T/e;u.x=-t*Math.cos(s+w*o)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(s+w*o)*Math.sin(r+M*a),m.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),g.push(w+x,1-M),y.push(l++)}h.push(y)}for(let d=0;d<i;d++)for(let y=0;y<e;y++){const M=h[d][y+1],x=h[d][y],T=h[d+1][y],w=h[d+1][y+1];(d!==0||r>0)&&f.push(M,x,w),(d!==i-1||c<Math.PI)&&f.push(x,T,w)}this.setIndex(f),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class jn extends un{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new k,u=new k,p=new k;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){const v=m/s*o,g=f/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(m/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){const v=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,d=(s+1)*(f-1)+m,y=(s+1)*f+m;r.push(v,g,y),r.push(g,d,y)}this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Pf extends un{constructor(t=1,e=.4,i=64,s=8,o=2,r=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:s,p:o,q:r},i=Math.floor(i),s=Math.floor(s);const a=[],c=[],l=[],h=[],u=new k,p=new k,f=new k,m=new k,v=new k,g=new k,d=new k;for(let M=0;M<=i;++M){const x=M/i*o*Math.PI*2;y(x,o,r,t,f),y(x+.01,o,r,t,m),g.subVectors(m,f),d.addVectors(m,f),v.crossVectors(g,d),d.crossVectors(v,g),v.normalize(),d.normalize();for(let T=0;T<=s;++T){const w=T/s*Math.PI*2,A=-e*Math.cos(w),L=e*Math.sin(w);u.x=f.x+(A*d.x+L*v.x),u.y=f.y+(A*d.y+L*v.y),u.z=f.z+(A*d.z+L*v.z),c.push(u.x,u.y,u.z),p.subVectors(u,f).normalize(),l.push(p.x,p.y,p.z),h.push(M/i),h.push(T/s)}}for(let M=1;M<=i;M++)for(let x=1;x<=s;x++){const T=(s+1)*(M-1)+(x-1),w=(s+1)*M+(x-1),A=(s+1)*M+x,L=(s+1)*(M-1)+x;a.push(T,w,L),a.push(w,A,L)}this.setIndex(a),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(h,2));function y(M,x,T,w,A){const L=Math.cos(M),_=Math.sin(M),E=T/x*M,N=Math.cos(E);A.x=w*(2+N)*.5*L,A.y=w*(2+N)*_*.5,A.z=w*Math.sin(E)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pf(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class fx extends un{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new k,o=new k;if(t.index!==null){const r=t.attributes.position,a=t.index;let c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){const u=c[l],p=u.start,f=u.count;for(let m=p,v=p+f;m<v;m+=3)for(let g=0;g<3;g++){const d=a.getX(m+g),y=a.getX(m+(g+1)%3);s.fromBufferAttribute(r,d),o.fromBufferAttribute(r,y),Qu(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}}else{const r=t.attributes.position;for(let a=0,c=r.count/3;a<c;a++)for(let l=0;l<3;l++){const h=3*a+l,u=3*a+(l+1)%3;s.fromBufferAttribute(r,h),o.fromBufferAttribute(r,u),Qu(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}this.setAttribute("position",new be(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Qu(n,t,e){const i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}class vr extends Bs{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Qt(16777215),this.specular=new Qt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yf,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ge extends Bs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yf,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ux extends Bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class dx extends Bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Bp extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class px extends Bp{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const zl=new Se,td=new k,ed=new k;class mx{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ef,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;td.setFromMatrixPosition(t.matrixWorld),e.position.copy(td),ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ed),e.updateMatrixWorld(),zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Hp extends Rp{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class gx extends mx{constructor(){super(new Hp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xx extends Bp{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new gx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class _x extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class vx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=nd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function nd(){return performance.now()}const id=new Se;class sd{constructor(t,e,i=0,s=1/0){this.ray=new Sf(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new bf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return id.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(id),this}intersectObject(t,e=!0,i=[]){return Wh(t,this,i,e),i.sort(od),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Wh(t[s],this,i,e);return i.sort(od),i}}function od(n,t){return n.distance-t.distance}function Wh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Wh(o[r],t,e,!0)}}function rd(n,t,e,i){const s=yx(i);switch(e){case mp:return n*t;case xp:return n*t;case _p:return n*t*2;case gf:return n*t/s.components*s.byteLength;case xf:return n*t/s.components*s.byteLength;case vp:return n*t*2/s.components*s.byteLength;case _f:return n*t*2/s.components*s.byteLength;case gp:return n*t*3/s.components*s.byteLength;case Li:return n*t*4/s.components*s.byteLength;case vf:return n*t*4/s.components*s.byteLength;case lc:case hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fc:case uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dh:case mh:return Math.max(n,16)*Math.max(t,8)/4;case uh:case ph:return Math.max(n,8)*Math.max(t,8)/2;case gh:case xh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _h:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Mh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case bh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case wh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Th:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ph:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Lh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case dc:case Dh:case Uh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case yp:case Nh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case zh:case Fh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yx(n){switch(n){case fs:case up:return{byteLength:1,components:1};case na:case dp:case ua:return{byteLength:2,components:1};case pf:case mf:return{byteLength:2,components:4};case _o:case df:case $i:return{byteLength:4,components:1};case pp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uf);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vp(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Mx(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let p=0;for(let f=1;f<u.length;f++){const m=u[p],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++p,u[p]=v)}u.length=p+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var Sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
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
#endif`,wx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ex=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rx=`#ifdef USE_AOMAP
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
#endif`,Cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Px=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ux=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nx=`#ifdef USE_IRIDESCENCE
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
#endif`,zx=`#ifdef USE_BUMPMAP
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Xx=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,$x=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,qx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,o_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l_=`#ifdef USE_GRADIENTMAP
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
}`,h_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d_=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,p_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,m_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,y_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,M_=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,S_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,b_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I_=`#if defined( USE_POINTS_UV )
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
#endif`,L_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`#ifdef USE_MORPHTARGETS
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
#endif`,O_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,B_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W_=`#ifdef USE_NORMALMAP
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
#endif`,X_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,K_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,ov=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,rv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mv=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sv=`uniform sampler2D t2D;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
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
}`,Rv=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cv=`#define DISTANCE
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
}`,Pv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`uniform float scale;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,zv=`uniform vec3 diffuse;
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
}`,Fv=`#define LAMBERT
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
}`,Ov=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,kv=`#define MATCAP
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
}`,Bv=`#define MATCAP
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
}`,Hv=`#define NORMAL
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
}`,Vv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gv=`#define PHONG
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
}`,Wv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xv=`#define STANDARD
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
}`,$v=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,qv=`#define TOON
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
}`,Yv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jv=`uniform float size;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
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
}`,Jv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qv=`uniform float rotation;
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
}`,t1=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:Sx,alphahash_pars_fragment:bx,alphamap_fragment:wx,alphamap_pars_fragment:Ex,alphatest_fragment:Tx,alphatest_pars_fragment:Ax,aomap_fragment:Rx,aomap_pars_fragment:Cx,batching_pars_vertex:Px,batching_vertex:Ix,begin_vertex:Lx,beginnormal_vertex:Dx,bsdfs:Ux,iridescence_fragment:Nx,bumpmap_pars_fragment:zx,clipping_planes_fragment:Fx,clipping_planes_pars_fragment:Ox,clipping_planes_pars_vertex:kx,clipping_planes_vertex:Bx,color_fragment:Hx,color_pars_fragment:Vx,color_pars_vertex:Gx,color_vertex:Wx,common:Xx,cube_uv_reflection_fragment:$x,defaultnormal_vertex:qx,displacementmap_pars_vertex:Yx,displacementmap_vertex:jx,emissivemap_fragment:Zx,emissivemap_pars_fragment:Kx,colorspace_fragment:Jx,colorspace_pars_fragment:Qx,envmap_fragment:t_,envmap_common_pars_fragment:e_,envmap_pars_fragment:n_,envmap_pars_vertex:i_,envmap_physical_pars_fragment:p_,envmap_vertex:s_,fog_vertex:o_,fog_pars_vertex:r_,fog_fragment:a_,fog_pars_fragment:c_,gradientmap_pars_fragment:l_,lightmap_pars_fragment:h_,lights_lambert_fragment:f_,lights_lambert_pars_fragment:u_,lights_pars_begin:d_,lights_toon_fragment:m_,lights_toon_pars_fragment:g_,lights_phong_fragment:x_,lights_phong_pars_fragment:__,lights_physical_fragment:v_,lights_physical_pars_fragment:y_,lights_fragment_begin:M_,lights_fragment_maps:S_,lights_fragment_end:b_,logdepthbuf_fragment:w_,logdepthbuf_pars_fragment:E_,logdepthbuf_pars_vertex:T_,logdepthbuf_vertex:A_,map_fragment:R_,map_pars_fragment:C_,map_particle_fragment:P_,map_particle_pars_fragment:I_,metalnessmap_fragment:L_,metalnessmap_pars_fragment:D_,morphinstance_vertex:U_,morphcolor_vertex:N_,morphnormal_vertex:z_,morphtarget_pars_vertex:F_,morphtarget_vertex:O_,normal_fragment_begin:k_,normal_fragment_maps:B_,normal_pars_fragment:H_,normal_pars_vertex:V_,normal_vertex:G_,normalmap_pars_fragment:W_,clearcoat_normal_fragment_begin:X_,clearcoat_normal_fragment_maps:$_,clearcoat_pars_fragment:q_,iridescence_pars_fragment:Y_,opaque_fragment:j_,packing:Z_,premultiplied_alpha_fragment:K_,project_vertex:J_,dithering_fragment:Q_,dithering_pars_fragment:tv,roughnessmap_fragment:ev,roughnessmap_pars_fragment:nv,shadowmap_pars_fragment:iv,shadowmap_pars_vertex:sv,shadowmap_vertex:ov,shadowmask_pars_fragment:rv,skinbase_vertex:av,skinning_pars_vertex:cv,skinning_vertex:lv,skinnormal_vertex:hv,specularmap_fragment:fv,specularmap_pars_fragment:uv,tonemapping_fragment:dv,tonemapping_pars_fragment:pv,transmission_fragment:mv,transmission_pars_fragment:gv,uv_pars_fragment:xv,uv_pars_vertex:_v,uv_vertex:vv,worldpos_vertex:yv,background_vert:Mv,background_frag:Sv,backgroundCube_vert:bv,backgroundCube_frag:wv,cube_vert:Ev,cube_frag:Tv,depth_vert:Av,depth_frag:Rv,distanceRGBA_vert:Cv,distanceRGBA_frag:Pv,equirect_vert:Iv,equirect_frag:Lv,linedashed_vert:Dv,linedashed_frag:Uv,meshbasic_vert:Nv,meshbasic_frag:zv,meshlambert_vert:Fv,meshlambert_frag:Ov,meshmatcap_vert:kv,meshmatcap_frag:Bv,meshnormal_vert:Hv,meshnormal_frag:Vv,meshphong_vert:Gv,meshphong_frag:Wv,meshphysical_vert:Xv,meshphysical_frag:$v,meshtoon_vert:qv,meshtoon_frag:Yv,points_vert:jv,points_frag:Zv,shadow_vert:Kv,shadow_frag:Jv,sprite_vert:Qv,sprite_frag:t1},Nt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Hi={basic:{uniforms:$n([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:$n([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:$n([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:$n([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:$n([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:$n([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:$n([Nt.points,Nt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:$n([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:$n([Nt.common,Nt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:$n([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:$n([Nt.sprite,Nt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distanceRGBA:{uniforms:$n([Nt.common,Nt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distanceRGBA_vert,fragmentShader:Me.distanceRGBA_frag},shadow:{uniforms:$n([Nt.lights,Nt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Hi.physical={uniforms:$n([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const Qa={r:0,b:0,g:0},Qs=new Si,e1=new Se;function n1(n,t,e,i,s,o,r){const a=new Qt(0);let c=o===!0?0:1,l,h,u=null,p=0,f=null;function m(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const T=m(M);T===null?d(a,c):T&&T.isColor&&(d(T,1),x=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,x){const T=m(x);T&&(T.isCubeTexture||T.mapping===Nc)?(h===void 0&&(h=new ce(new vt(1,1,1),new Os({name:"BackgroundCubeMaterial",uniforms:_r(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qs.copy(x.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(e1.makeRotationFromEuler(Qs)),h.material.toneMapped=Ne.getTransfer(T.colorSpace)!==$e,(u!==T||p!==T.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,p=T.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ce(new fn(2,2),new Os({name:"BackgroundMaterial",uniforms:_r(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(T.colorSpace)!==$e,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||p!==T.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,p=T.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,x){M.getRGB(Qa,Ap(n)),i.buffers.color.setClear(Qa.r,Qa.g,Qa.b,x,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(a,c)},render:v,addToRenderList:g,dispose:y}}function i1(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let o=s,r=!1;function a(E,N,z,D,O){let G=!1;const F=u(D,z,N);o!==F&&(o=F,l(o.object)),G=f(E,D,z,O),G&&m(E,D,z,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,x(E,N,z,D),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,N,z){const D=z.wireframe===!0;let O=i[E.id];O===void 0&&(O={},i[E.id]=O);let G=O[N.id];G===void 0&&(G={},O[N.id]=G);let F=G[D];return F===void 0&&(F=p(c()),G[D]=F),F}function p(E){const N=[],z=[],D=[];for(let O=0;O<e;O++)N[O]=0,z[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:D,object:E,attributes:{},index:null}}function f(E,N,z,D){const O=o.attributes,G=N.attributes;let F=0;const $=z.getAttributes();for(const V in $)if($[V].location>=0){const j=O[V];let st=G[V];if(st===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(st=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(st=E.instanceColor)),j===void 0||j.attribute!==st||st&&j.data!==st.data)return!0;F++}return o.attributesNum!==F||o.index!==D}function m(E,N,z,D){const O={},G=N.attributes;let F=0;const $=z.getAttributes();for(const V in $)if($[V].location>=0){let j=G[V];j===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(j=E.instanceColor));const st={};st.attribute=j,j&&j.data&&(st.data=j.data),O[V]=st,F++}o.attributes=O,o.attributesNum=F,o.index=D}function v(){const E=o.newAttributes;for(let N=0,z=E.length;N<z;N++)E[N]=0}function g(E){d(E,0)}function d(E,N){const z=o.newAttributes,D=o.enabledAttributes,O=o.attributeDivisors;z[E]=1,D[E]===0&&(n.enableVertexAttribArray(E),D[E]=1),O[E]!==N&&(n.vertexAttribDivisor(E,N),O[E]=N)}function y(){const E=o.newAttributes,N=o.enabledAttributes;for(let z=0,D=N.length;z<D;z++)N[z]!==E[z]&&(n.disableVertexAttribArray(z),N[z]=0)}function M(E,N,z,D,O,G,F){F===!0?n.vertexAttribIPointer(E,N,z,O,G):n.vertexAttribPointer(E,N,z,D,O,G)}function x(E,N,z,D){v();const O=D.attributes,G=z.getAttributes(),F=N.defaultAttributeValues;for(const $ in G){const V=G[$];if(V.location>=0){let et=O[$];if(et===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(et=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(et=E.instanceColor)),et!==void 0){const j=et.normalized,st=et.itemSize,gt=t.get(et);if(gt===void 0)continue;const Xt=gt.buffer,J=gt.type,Mt=gt.bytesPerElement,Rt=J===n.INT||J===n.UNSIGNED_INT||et.gpuType===df;if(et.isInterleavedBufferAttribute){const Q=et.data,dt=Q.stride,Et=et.offset;if(Q.isInstancedInterleavedBuffer){for(let bt=0;bt<V.locationSize;bt++)d(V.location+bt,Q.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let bt=0;bt<V.locationSize;bt++)g(V.location+bt);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let bt=0;bt<V.locationSize;bt++)M(V.location+bt,st/V.locationSize,J,j,dt*Mt,(Et+st/V.locationSize*bt)*Mt,Rt)}else{if(et.isInstancedBufferAttribute){for(let Q=0;Q<V.locationSize;Q++)d(V.location+Q,et.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Q=0;Q<V.locationSize;Q++)g(V.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let Q=0;Q<V.locationSize;Q++)M(V.location+Q,st/V.locationSize,J,j,st*Mt,st/V.locationSize*Q*Mt,Rt)}}else if(F!==void 0){const j=F[$];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(V.location,j);break;case 3:n.vertexAttrib3fv(V.location,j);break;case 4:n.vertexAttrib4fv(V.location,j);break;default:n.vertexAttrib1fv(V.location,j)}}}}y()}function T(){L();for(const E in i){const N=i[E];for(const z in N){const D=N[z];for(const O in D)h(D[O].object),delete D[O];delete N[z]}delete i[E]}}function w(E){if(i[E.id]===void 0)return;const N=i[E.id];for(const z in N){const D=N[z];for(const O in D)h(D[O].object),delete D[O];delete N[z]}delete i[E.id]}function A(E){for(const N in i){const z=i[N];if(z[E.id]===void 0)continue;const D=z[E.id];for(const O in D)h(D[O].object),delete D[O];delete z[E.id]}}function L(){_(),r=!0,o!==s&&(o=s,l(o.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function s1(n,t,e){let i;function s(l){i=l}function o(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function r(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function c(l,h,u,p){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)r(l[m],h[m],p[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*p[v];e.update(m,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function o1(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==Li&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===ua&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==fs&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==$i&&!L)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:T,maxSamples:w}}function r1(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new io,a=new ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const f=u.length!==0||p||i!==0||s;return s=p,i=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,d=n.get(u);if(!s||m===null||m.length===0||o&&!g)o?h(null):l();else{const y=o?0:i,M=y*4;let x=d.clippingState||null;c.value=x,x=h(m,p,M,f);for(let T=0;T!==M;++T)x[T]=e[T];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,f,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const d=f+v*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<d)&&(g=new Float32Array(d));for(let M=0,x=f;M!==v;++M,x+=4)r.copy(u[M]).applyMatrix4(y,a),r.normal.toArray(g,x),g[x+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function a1(n){let t=new WeakMap;function e(r,a){return a===lh?r.mapping=dr:a===hh&&(r.mapping=pr),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===lh||a===hh)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new bg(c.height);return l.fromEquirectangularTexture(n,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const tr=4,ad=[.125,.215,.35,.446,.526,.582],ao=20,Fl=new Hp,cd=new Qt;let Ol=null,kl=0,Bl=0,Hl=!1;const so=(1+Math.sqrt(5))/2,$o=1/so,ld=[new k(-so,$o,0),new k(so,$o,0),new k(-$o,0,so),new k($o,0,so),new k(0,so,-$o),new k(0,so,$o),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],c1=new k;class hd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=c1}=o;Ol=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ol,kl,Bl),this._renderer.xr.enabled=Hl,t.scissorTest=!1,tc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===dr||t.mapping===pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ol=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xi,minFilter:Xi,generateMipmaps:!1,type:ua,format:Li,colorSpace:xr,depthBuffer:!1},s=fd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fd(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l1(o)),this._blurMaterial=h1(o,t,e)}return s}_compileMaterial(t){const e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,Fl)}_sceneToCubeUV(t,e,i,s,o){const c=new gi(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(cd),u.toneMapping=Us,u.autoClear=!1;const m=new cn({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),v=new ce(new vt,m);let g=!1;const d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,g=!0):(m.color.copy(cd),g=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[y],o.y,o.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[y],o.z)):(c.up.set(0,l[y],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[y]));const x=this._cubeSize;tc(s,M*x,y>2?x:0,x,x),u.setRenderTarget(s),g&&u.render(v,c),u.render(t,c)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=d}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===dr||t.mapping===pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ud());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new ce(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;tc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,Fl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=ld[(s-o-1)%ld.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ce(this._lodPlanes[s],l),p=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*ao-1),v=o/m,g=isFinite(o)?1+Math.floor(h*v):ao;g>ao&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ao}`);const d=[];let y=0;for(let A=0;A<ao;++A){const L=A/v,_=Math.exp(-L*L/2);d.push(_),A===0?y+=_:A<g&&(y+=2*_)}for(let A=0;A<d.length;A++)d[A]=d[A]/y;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=d,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:M}=this;p.dTheta.value=m,p.mipInt.value=M-i;const x=this._sizeLods[s],T=3*x*(s>M-tr?s-M+tr:0),w=4*(this._cubeSize-x);tc(e,T,w,3*x,2*x),c.setRenderTarget(e),c.render(u,Fl)}}function l1(n){const t=[],e=[],i=[];let s=n;const o=n-tr+1+ad.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>n-tr?c=ad[r-n+tr-1]:r===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,g=2,d=1,y=new Float32Array(v*m*f),M=new Float32Array(g*m*f),x=new Float32Array(d*m*f);for(let w=0;w<f;w++){const A=w%3*2/3-1,L=w>2?0:-1,_=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];y.set(_,v*m*w),M.set(p,g*m*w);const E=[w,w,w,w,w,w];x.set(E,d*m*w)}const T=new un;T.setAttribute("position",new An(y,v)),T.setAttribute("uv",new An(M,g)),T.setAttribute("faceIndex",new An(x,d)),t.push(T),s>tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function fd(n,t,e){const i=new vo(n,t,e);return i.texture.mapping=Nc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function h1(n,t,e){const i=new Float32Array(ao),s=new k(0,1,0);return new Os({name:"SphericalGaussianBlur",defines:{n:ao,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:If(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function ud(){return new Os({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:If(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function dd(){return new Os({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:If(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function If(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function f1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===lh||c===hh,h=c===dr||c===pr;if(l||h){let u=t.get(a);const p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new hd(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new hd(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function u1(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&no("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function d1(n,t,e,i){const s={},o=new WeakMap;function r(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",r),delete s[p.id];const f=o.get(p);f&&(t.remove(f),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,e.memory.geometries++),p}function c(u){const p=u.attributes;for(const f in p)t.update(p[f],n.ARRAY_BUFFER)}function l(u){const p=[],f=u.index,m=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let M=0,x=y.length;M<x;M+=3){const T=y[M+0],w=y[M+1],A=y[M+2];p.push(T,w,w,A,A,T)}}else if(m!==void 0){const y=m.array;v=m.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const T=M+0,w=M+1,A=M+2;p.push(T,w,w,A,A,T)}}else return;const g=new(Sp(p)?Tp:Ep)(p,1);g.version=v;const d=o.get(u);d&&t.remove(d),o.set(u,g)}function h(u){const p=o.get(u);if(p){const f=u.index;f!==null&&p.version<f.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function p1(n,t,e){let i;function s(p){i=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function c(p,f){n.drawElements(i,f,o,p*r),e.update(f,i,1)}function l(p,f,m){m!==0&&(n.drawElementsInstanced(i,f,o,p*r,m),e.update(f,i,m))}function h(p,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,p,0,m);let g=0;for(let d=0;d<m;d++)g+=f[d];e.update(g,i,1)}function u(p,f,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<p.length;d++)l(p[d]/r,f[d],v[d]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,o,p,0,v,0,m);let d=0;for(let y=0;y<m;y++)d+=f[y]*v[y];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function m1(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function g1(n,t,e){const i=new WeakMap,s=new hn;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let p=i.get(a);if(p===void 0||p.count!==u){let _=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;f===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let x=a.attributes.position.count*M,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const w=new Float32Array(x*T*4*u),A=new bp(w,x,T,u);A.type=$i,A.needsUpdate=!0;const L=M*4;for(let E=0;E<u;E++){const N=g[E],z=d[E],D=y[E],O=x*T*4*E;for(let G=0;G<N.count;G++){const F=G*L;f===!0&&(s.fromBufferAttribute(N,G),w[O+F+0]=s.x,w[O+F+1]=s.y,w[O+F+2]=s.z,w[O+F+3]=0),m===!0&&(s.fromBufferAttribute(z,G),w[O+F+4]=s.x,w[O+F+5]=s.y,w[O+F+6]=s.z,w[O+F+7]=0),v===!0&&(s.fromBufferAttribute(D,G),w[O+F+8]=s.x,w[O+F+9]=s.y,w[O+F+10]=s.z,w[O+F+11]=D.itemSize===4?s.w:1)}}p={count:u,texture:A,size:new yt(x,T)},i.set(a,p),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:o}}function x1(n,t,e,i){let s=new WeakMap;function o(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const Gp=new Vn,pd=new Lp(1,1),Wp=new bp,Xp=new rg,$p=new Cp,md=[],gd=[],xd=new Float32Array(16),_d=new Float32Array(9),vd=new Float32Array(4);function wr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=md[s];if(o===void 0&&(o=new Float32Array(s),md[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function Mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Bc(n,t){let e=gd[t];e===void 0&&(e=new Int32Array(t),gd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function _1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function v1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2fv(this.addr,t),Sn(e,t)}}function y1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;n.uniform3fv(this.addr,t),Sn(e,t)}}function M1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4fv(this.addr,t),Sn(e,t)}}function S1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,i))return;vd.set(i),n.uniformMatrix2fv(this.addr,!1,vd),Sn(e,i)}}function b1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,i))return;_d.set(i),n.uniformMatrix3fv(this.addr,!1,_d),Sn(e,i)}}function w1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,i))return;xd.set(i),n.uniformMatrix4fv(this.addr,!1,xd),Sn(e,i)}}function E1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function T1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2iv(this.addr,t),Sn(e,t)}}function A1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3iv(this.addr,t),Sn(e,t)}}function R1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4iv(this.addr,t),Sn(e,t)}}function C1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function P1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2uiv(this.addr,t),Sn(e,t)}}function I1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3uiv(this.addr,t),Sn(e,t)}}function L1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4uiv(this.addr,t),Sn(e,t)}}function D1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(pd.compareFunction=Mp,o=pd):o=Gp,e.setTexture2D(t||o,s)}function U1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Xp,s)}function N1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||$p,s)}function z1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Wp,s)}function F1(n){switch(n){case 5126:return _1;case 35664:return v1;case 35665:return y1;case 35666:return M1;case 35674:return S1;case 35675:return b1;case 35676:return w1;case 5124:case 35670:return E1;case 35667:case 35671:return T1;case 35668:case 35672:return A1;case 35669:case 35673:return R1;case 5125:return C1;case 36294:return P1;case 36295:return I1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return z1}}function O1(n,t){n.uniform1fv(this.addr,t)}function k1(n,t){const e=wr(t,this.size,2);n.uniform2fv(this.addr,e)}function B1(n,t){const e=wr(t,this.size,3);n.uniform3fv(this.addr,e)}function H1(n,t){const e=wr(t,this.size,4);n.uniform4fv(this.addr,e)}function V1(n,t){const e=wr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function G1(n,t){const e=wr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function W1(n,t){const e=wr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function X1(n,t){n.uniform1iv(this.addr,t)}function $1(n,t){n.uniform2iv(this.addr,t)}function q1(n,t){n.uniform3iv(this.addr,t)}function Y1(n,t){n.uniform4iv(this.addr,t)}function j1(n,t){n.uniform1uiv(this.addr,t)}function Z1(n,t){n.uniform2uiv(this.addr,t)}function K1(n,t){n.uniform3uiv(this.addr,t)}function J1(n,t){n.uniform4uiv(this.addr,t)}function Q1(n,t,e){const i=this.cache,s=t.length,o=Bc(e,s);Mn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Gp,o[r])}function ty(n,t,e){const i=this.cache,s=t.length,o=Bc(e,s);Mn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Xp,o[r])}function ey(n,t,e){const i=this.cache,s=t.length,o=Bc(e,s);Mn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||$p,o[r])}function ny(n,t,e){const i=this.cache,s=t.length,o=Bc(e,s);Mn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Wp,o[r])}function iy(n){switch(n){case 5126:return O1;case 35664:return k1;case 35665:return B1;case 35666:return H1;case 35674:return V1;case 35675:return G1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return $1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return j1;case 36294:return Z1;case 36295:return K1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ny}}class sy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=F1(e.type)}}class oy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iy(e.type)}}class ry{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const Vl=/(\w+)(\])?(\[|\.)?/g;function yd(n,t){n.seq.push(t),n.map[t.id]=t}function ay(n,t,e){const i=n.name,s=i.length;for(Vl.lastIndex=0;;){const o=Vl.exec(i),r=Vl.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){yd(e,l===void 0?new sy(a,n,t):new oy(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new ry(a),yd(e,u)),e=u}}}class pc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);ay(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Md(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const cy=37297;let ly=0;function hy(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const Sd=new ve;function fy(n){Ne._getMatrix(Sd,Ne.workingColorSpace,n);const t=`mat3( ${Sd.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(n)){case vc:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function bd(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+hy(n.getShaderSource(t),r)}else return s}function uy(n,t){const e=fy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dy(n,t){let e;switch(t){case Lm:e="Linear";break;case Dm:e="Reinhard";break;case Um:e="Cineon";break;case Nm:e="ACESFilmic";break;case Fm:e="AgX";break;case Om:e="Neutral";break;case zm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ec=new k;function py(){Ne.getLuminanceCoefficients(ec);const n=ec.x.toFixed(4),t=ec.y.toFixed(4),e=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function my(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function gy(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xy(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Br(n){return n!==""}function wd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ed(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _y=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(n){return n.replace(_y,yy)}const vy=new Map;function yy(n,t){let e=Me[t];if(e===void 0){const i=vy.get(t);if(i!==void 0)e=Me[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Xh(e)}const My=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Td(n){return n.replace(My,Sy)}function Sy(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Ad(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function by(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===lp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===rs&&(t="SHADOWMAP_TYPE_VSM"),t}function wy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case dr:case pr:t="ENVMAP_TYPE_CUBE";break;case Nc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ey(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case pr:t="ENVMAP_MODE_REFRACTION";break}return t}function Ty(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Uc:t="ENVMAP_BLENDING_MULTIPLY";break;case Pm:t="ENVMAP_BLENDING_MIX";break;case Im:t="ENVMAP_BLENDING_ADD";break}return t}function Ay(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ry(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=by(e),l=wy(e),h=Ey(e),u=Ty(e),p=Ay(e),f=my(e),m=gy(o),v=s.createProgram();let g,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Br).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Br).join(`
`),d.length>0&&(d+=`
`)):(g=[Ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),d=[Ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Us?"#define TONE_MAPPING":"",e.toneMapping!==Us?Me.tonemapping_pars_fragment:"",e.toneMapping!==Us?dy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,uy("linearToOutputTexel",e.outputColorSpace),py(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),r=Xh(r),r=wd(r,e),r=Ed(r,e),a=Xh(a),a=wd(a,e),a=Ed(a,e),r=Td(r),a=Td(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=y+g+r,x=y+d+a,T=Md(s,s.VERTEX_SHADER,M),w=Md(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(N){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(T).trim(),O=s.getShaderInfoLog(w).trim();let G=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,w);else{const $=bd(s,T,"vertex"),V=bd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+z+`
`+$+`
`+V)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(D===""||O==="")&&(F=!1);F&&(N.diagnostics={runnable:G,programLog:z,vertexShader:{log:D,prefix:g},fragmentShader:{log:O,prefix:d}})}s.deleteShader(T),s.deleteShader(w),L=new pc(s,v),_=xy(s,v)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,cy)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ly++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=w,this}let Cy=0;class Py{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Iy(t),e.set(t,i)),i}}class Iy{constructor(t){this.id=Cy++,this.code=t,this.usedTimes=0}}function Ly(n,t,e,i,s,o,r){const a=new bf,c=new Py,l=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,E,N,z,D){const O=z.fog,G=D.geometry,F=_.isMeshStandardMaterial?z.environment:null,$=(_.isMeshStandardMaterial?e:t).get(_.envMap||F),V=$&&$.mapping===Nc?$.image.height:null,et=m[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const j=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,st=j!==void 0?j.length:0;let gt=0;G.morphAttributes.position!==void 0&&(gt=1),G.morphAttributes.normal!==void 0&&(gt=2),G.morphAttributes.color!==void 0&&(gt=3);let Xt,J,Mt,Rt;if(et){const Te=Hi[et];Xt=Te.vertexShader,J=Te.fragmentShader}else Xt=_.vertexShader,J=_.fragmentShader,c.update(_),Mt=c.getVertexShaderID(_),Rt=c.getFragmentShaderID(_);const Q=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),Et=D.isInstancedMesh===!0,bt=D.isBatchedMesh===!0,de=!!_.map,pt=!!_.matcap,lt=!!$,I=!!_.aoMap,Yt=!!_.lightMap,mt=!!_.bumpMap,Dt=!!_.normalMap,St=!!_.displacementMap,Zt=!!_.emissiveMap,zt=!!_.metalnessMap,U=!!_.roughnessMap,C=_.anisotropy>0,Z=_.clearcoat>0,nt=_.dispersion>0,ot=_.iridescence>0,B=_.sheen>0,Ct=_.transmission>0,At=C&&!!_.anisotropyMap,Vt=Z&&!!_.clearcoatMap,le=Z&&!!_.clearcoatNormalMap,xt=Z&&!!_.clearcoatRoughnessMap,$t=ot&&!!_.iridescenceMap,oe=ot&&!!_.iridescenceThicknessMap,re=B&&!!_.sheenColorMap,Gt=B&&!!_.sheenRoughnessMap,ye=!!_.specularMap,me=!!_.specularColorMap,Oe=!!_.specularIntensityMap,W=Ct&&!!_.transmissionMap,Lt=Ct&&!!_.thicknessMap,rt=!!_.gradientMap,ht=!!_.alphaMap,Ft=_.alphaTest>0,Ut=!!_.alphaHash,he=!!_.extensions;let Le=Us;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Le=n.toneMapping);const ze={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:Xt,fragmentShader:J,defines:_.defines,customVertexShaderID:Mt,customFragmentShaderID:Rt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:bt,batchingColor:bt&&D._colorsTexture!==null,instancing:Et,instancingColor:Et&&D.instanceColor!==null,instancingMorph:Et&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:xr,alphaToCoverage:!!_.alphaToCoverage,map:de,matcap:pt,envMap:lt,envMapMode:lt&&$.mapping,envMapCubeUVHeight:V,aoMap:I,lightMap:Yt,bumpMap:mt,normalMap:Dt,displacementMap:p&&St,emissiveMap:Zt,normalMapObjectSpace:Dt&&_.normalMapType===Vm,normalMapTangentSpace:Dt&&_.normalMapType===yf,metalnessMap:zt,roughnessMap:U,anisotropy:C,anisotropyMap:At,clearcoat:Z,clearcoatMap:Vt,clearcoatNormalMap:le,clearcoatRoughnessMap:xt,dispersion:nt,iridescence:ot,iridescenceMap:$t,iridescenceThicknessMap:oe,sheen:B,sheenColorMap:re,sheenRoughnessMap:Gt,specularMap:ye,specularColorMap:me,specularIntensityMap:Oe,transmission:Ct,transmissionMap:W,thicknessMap:Lt,gradientMap:rt,opaque:_.transparent===!1&&_.blending===or&&_.alphaToCoverage===!1,alphaMap:ht,alphaTest:Ft,alphaHash:Ut,combine:_.combine,mapUv:de&&v(_.map.channel),aoMapUv:I&&v(_.aoMap.channel),lightMapUv:Yt&&v(_.lightMap.channel),bumpMapUv:mt&&v(_.bumpMap.channel),normalMapUv:Dt&&v(_.normalMap.channel),displacementMapUv:St&&v(_.displacementMap.channel),emissiveMapUv:Zt&&v(_.emissiveMap.channel),metalnessMapUv:zt&&v(_.metalnessMap.channel),roughnessMapUv:U&&v(_.roughnessMap.channel),anisotropyMapUv:At&&v(_.anisotropyMap.channel),clearcoatMapUv:Vt&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:le&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:re&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&v(_.sheenRoughnessMap.channel),specularMapUv:ye&&v(_.specularMap.channel),specularColorMapUv:me&&v(_.specularColorMap.channel),specularIntensityMapUv:Oe&&v(_.specularIntensityMap.channel),transmissionMapUv:W&&v(_.transmissionMap.channel),thicknessMapUv:Lt&&v(_.thicknessMap.channel),alphaMapUv:ht&&v(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Dt||C),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(de||ht),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:dt,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:gt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,decodeVideoTexture:de&&_.map.isVideoTexture===!0&&Ne.getTransfer(_.map.colorSpace)===$e,decodeVideoTextureEmissive:Zt&&_.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(_.emissiveMap.colorSpace)===$e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ke,flipSided:_.side===Yn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:he&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&_.extensions.multiDraw===!0||bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function d(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const N in _.defines)E.push(N),E.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(y(E,_),M(E,_),E.push(n.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function y(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function M(_,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){const E=m[_.type];let N;if(E){const z=Hi[E];N=vg.clone(z.uniforms)}else N=_.uniforms;return N}function T(_,E){let N;for(let z=0,D=h.length;z<D;z++){const O=h[z];if(O.cacheKey===E){N=O,++N.usedTimes;break}}return N===void 0&&(N=new Ry(n,E,_,o),h.push(N)),N}function w(_){if(--_.usedTimes===0){const E=h.indexOf(_);h[E]=h[h.length-1],h.pop(),_.destroy()}}function A(_){c.remove(_)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:L}}function Dy(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,c){n.get(r)[a]=c}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function Uy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Rd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Cd(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(u,p,f,m,v,g){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},n[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=m,d.renderOrder=u.renderOrder,d.z=v,d.group=g),t++,d}function a(u,p,f,m,v,g){const d=r(u,p,f,m,v,g);f.transmission>0?i.push(d):f.transparent===!0?s.push(d):e.push(d)}function c(u,p,f,m,v,g){const d=r(u,p,f,m,v,g);f.transmission>0?i.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,p){e.length>1&&e.sort(u||Uy),i.length>1&&i.sort(p||Rd),s.length>1&&s.sort(p||Rd)}function h(){for(let u=t,p=n.length;u<p;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function Ny(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new Cd,n.set(i,[r])):s>=o.length?(r=new Cd,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function zy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Qt};break;case"SpotLight":e={position:new k,direction:new k,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function Fy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Oy=0;function ky(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function By(n){const t=new zy,e=Fy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);const s=new k,o=new Se,r=new Se;function a(l){let h=0,u=0,p=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,m=0,v=0,g=0,d=0,y=0,M=0,x=0,T=0,w=0,A=0;l.sort(ky);for(let _=0,E=l.length;_<E;_++){const N=l[_],z=N.color,D=N.intensity,O=N.distance,G=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=z.r*D,u+=z.g*D,p+=z.b*D;else if(N.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(N.sh.coefficients[F],D);A++}else if(N.isDirectionalLight){const F=t.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const $=N.shadow,V=e.get(N);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=G,i.directionalShadowMatrix[f]=N.shadow.matrix,y++}i.directional[f]=F,f++}else if(N.isSpotLight){const F=t.get(N);F.position.setFromMatrixPosition(N.matrixWorld),F.color.copy(z).multiplyScalar(D),F.distance=O,F.coneCos=Math.cos(N.angle),F.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),F.decay=N.decay,i.spot[v]=F;const $=N.shadow;if(N.map&&(i.spotLightMap[T]=N.map,T++,$.updateMatrices(N),N.castShadow&&w++),i.spotLightMatrix[v]=$.matrix,N.castShadow){const V=e.get(N);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=G,x++}v++}else if(N.isRectAreaLight){const F=t.get(N);F.color.copy(z).multiplyScalar(D),F.halfWidth.set(N.width*.5,0,0),F.halfHeight.set(0,N.height*.5,0),i.rectArea[g]=F,g++}else if(N.isPointLight){const F=t.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),F.distance=N.distance,F.decay=N.decay,N.castShadow){const $=N.shadow,V=e.get(N);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=N.shadow.matrix,M++}i.point[m]=F,m++}else if(N.isHemisphereLight){const F=t.get(N);F.skyColor.copy(N.color).multiplyScalar(D),F.groundColor.copy(N.groundColor).multiplyScalar(D),i.hemi[d]=F,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;const L=i.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==g||L.hemiLength!==d||L.numDirectionalShadows!==y||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==T||L.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,L.directionalLength=f,L.pointLength=m,L.spotLength=v,L.rectAreaLength=g,L.hemiLength=d,L.numDirectionalShadows=y,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=T,L.numLightProbes=A,i.version=Oy++)}function c(l,h){let u=0,p=0,f=0,m=0,v=0;const g=h.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){const M=l[d];if(M.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(M.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const x=i.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),r.identity(),o.copy(M.matrixWorld),o.premultiply(g),r.extractRotation(o),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),m++}else if(M.isPointLight){const x=i.point[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:i}}function Pd(n){const t=new By(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function o(h){e.push(h)}function r(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Hy(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Pd(n),t.set(s,[a])):o>=r.length?(a=new Pd(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Wy(n,t,e){let i=new Ef;const s=new yt,o=new yt,r=new hn,a=new ux({depthPacking:Hm}),c=new dx,l={},h=e.maxTextureSize,u={[Fs]:Yn,[Yn]:Fs,[Ke]:Ke},p=new Os({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Vy,fragmentShader:Gy}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const m=new un;m.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ce(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lp;let d=this.type;this.render=function(w,A,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const _=n.getRenderTarget(),E=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Ds),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const D=d!==rs&&this.type===rs,O=d===rs&&this.type!==rs;for(let G=0,F=w.length;G<F;G++){const $=w[G],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const et=V.getFrameExtents();if(s.multiply(et),o.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/et.x),s.x=o.x*et.x,V.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/et.y),s.y=o.y*et.y,V.mapSize.y=o.y)),V.map===null||D===!0||O===!0){const st=this.type!==rs?{minFilter:hi,magFilter:hi}:{};V.map!==null&&V.map.dispose(),V.map=new vo(s.x,s.y,st),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const j=V.getViewportCount();for(let st=0;st<j;st++){const gt=V.getViewport(st);r.set(o.x*gt.x,o.y*gt.y,o.x*gt.z,o.y*gt.w),z.viewport(r),V.updateMatrices($,st),i=V.getFrustum(),x(A,L,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===rs&&y(V,L),V.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(_,E,N)};function y(w,A){const L=t.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vo(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,L,p,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,L,f,v,null)}function M(w,A,L,_){let E=null;const N=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)E=N;else if(E=L.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=E.uuid,D=A.uuid;let O=l[z];O===void 0&&(O={},l[z]=O);let G=O[D];G===void 0&&(G=E.clone(),O[D]=G,A.addEventListener("dispose",T)),E=G}if(E.visible=A.visible,E.wireframe=A.wireframe,_===rs?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:u[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,L.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const z=n.properties.get(E);z.light=L}return E}function x(w,A,L,_,E){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===rs)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const D=t.update(w),O=w.material;if(Array.isArray(O)){const G=D.groups;for(let F=0,$=G.length;F<$;F++){const V=G[F],et=O[V.materialIndex];if(et&&et.visible){const j=M(w,et,_,E);w.onBeforeShadow(n,w,A,L,D,j,V),n.renderBufferDirect(L,null,D,j,w,V),w.onAfterShadow(n,w,A,L,D,j,V)}}}else if(O.visible){const G=M(w,O,_,E);w.onBeforeShadow(n,w,A,L,D,G,null),n.renderBufferDirect(L,null,D,G,w,null),w.onAfterShadow(n,w,A,L,D,G,null)}}const z=w.children;for(let D=0,O=z.length;D<O;D++)x(z[D],A,L,_,E)}function T(w){w.target.removeEventListener("dispose",T);for(const L in l){const _=l[L],E=w.target.uuid;E in _&&(_[E].dispose(),delete _[E])}}}const Xy={[nh]:ih,[sh]:ah,[oh]:ch,[ur]:rh,[ih]:nh,[ah]:sh,[ch]:oh,[rh]:ur};function $y(n,t){function e(){let W=!1;const Lt=new hn;let rt=null;const ht=new hn(0,0,0,0);return{setMask:function(Ft){rt!==Ft&&!W&&(n.colorMask(Ft,Ft,Ft,Ft),rt=Ft)},setLocked:function(Ft){W=Ft},setClear:function(Ft,Ut,he,Le,ze){ze===!0&&(Ft*=Le,Ut*=Le,he*=Le),Lt.set(Ft,Ut,he,Le),ht.equals(Lt)===!1&&(n.clearColor(Ft,Ut,he,Le),ht.copy(Lt))},reset:function(){W=!1,rt=null,ht.set(-1,0,0,0)}}}function i(){let W=!1,Lt=!1,rt=null,ht=null,Ft=null;return{setReversed:function(Ut){if(Lt!==Ut){const he=t.get("EXT_clip_control");Lt?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT);const Le=Ft;Ft=null,this.setClear(Le)}Lt=Ut},getReversed:function(){return Lt},setTest:function(Ut){Ut?Q(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(Ut){rt!==Ut&&!W&&(n.depthMask(Ut),rt=Ut)},setFunc:function(Ut){if(Lt&&(Ut=Xy[Ut]),ht!==Ut){switch(Ut){case nh:n.depthFunc(n.NEVER);break;case ih:n.depthFunc(n.ALWAYS);break;case sh:n.depthFunc(n.LESS);break;case ur:n.depthFunc(n.LEQUAL);break;case oh:n.depthFunc(n.EQUAL);break;case rh:n.depthFunc(n.GEQUAL);break;case ah:n.depthFunc(n.GREATER);break;case ch:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Ut}},setLocked:function(Ut){W=Ut},setClear:function(Ut){Ft!==Ut&&(Lt&&(Ut=1-Ut),n.clearDepth(Ut),Ft=Ut)},reset:function(){W=!1,rt=null,ht=null,Ft=null,Lt=!1}}}function s(){let W=!1,Lt=null,rt=null,ht=null,Ft=null,Ut=null,he=null,Le=null,ze=null;return{setTest:function(Te){W||(Te?Q(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(Te){Lt!==Te&&!W&&(n.stencilMask(Te),Lt=Te)},setFunc:function(Te,Zn,en){(rt!==Te||ht!==Zn||Ft!==en)&&(n.stencilFunc(Te,Zn,en),rt=Te,ht=Zn,Ft=en)},setOp:function(Te,Zn,en){(Ut!==Te||he!==Zn||Le!==en)&&(n.stencilOp(Te,Zn,en),Ut=Te,he=Zn,Le=en)},setLocked:function(Te){W=Te},setClear:function(Te){ze!==Te&&(n.clearStencil(Te),ze=Te)},reset:function(){W=!1,Lt=null,rt=null,ht=null,Ft=null,Ut=null,he=null,Le=null,ze=null}}}const o=new e,r=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},p=new WeakMap,f=[],m=null,v=!1,g=null,d=null,y=null,M=null,x=null,T=null,w=null,A=new Qt(0,0,0),L=0,_=!1,E=null,N=null,z=null,D=null,O=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,$=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=$>=2);let et=null,j={};const st=n.getParameter(n.SCISSOR_BOX),gt=n.getParameter(n.VIEWPORT),Xt=new hn().fromArray(st),J=new hn().fromArray(gt);function Mt(W,Lt,rt,ht){const Ft=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(W,Ut),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let he=0;he<rt;he++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Lt,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,Ft):n.texImage2D(Lt+he,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ft);return Ut}const Rt={};Rt[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Rt[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Rt[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),r.setFunc(ur),mt(!1),Dt(_u),Q(n.CULL_FACE),I(Ds);function Q(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function dt(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function Et(W,Lt){return u[W]!==Lt?(n.bindFramebuffer(W,Lt),u[W]=Lt,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Lt),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Lt),!0):!1}function bt(W,Lt){let rt=f,ht=!1;if(W){rt=p.get(Lt),rt===void 0&&(rt=[],p.set(Lt,rt));const Ft=W.textures;if(rt.length!==Ft.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,he=Ft.length;Ut<he;Ut++)rt[Ut]=n.COLOR_ATTACHMENT0+Ut;rt.length=Ft.length,ht=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ht=!0);ht&&n.drawBuffers(rt)}function de(W){return m!==W?(n.useProgram(W),m=W,!0):!1}const pt={[ro]:n.FUNC_ADD,[dm]:n.FUNC_SUBTRACT,[pm]:n.FUNC_REVERSE_SUBTRACT};pt[mm]=n.MIN,pt[gm]=n.MAX;const lt={[xm]:n.ZERO,[_m]:n.ONE,[vm]:n.SRC_COLOR,[th]:n.SRC_ALPHA,[Em]:n.SRC_ALPHA_SATURATE,[bm]:n.DST_COLOR,[Mm]:n.DST_ALPHA,[ym]:n.ONE_MINUS_SRC_COLOR,[eh]:n.ONE_MINUS_SRC_ALPHA,[wm]:n.ONE_MINUS_DST_COLOR,[Sm]:n.ONE_MINUS_DST_ALPHA,[Tm]:n.CONSTANT_COLOR,[Am]:n.ONE_MINUS_CONSTANT_COLOR,[Rm]:n.CONSTANT_ALPHA,[Cm]:n.ONE_MINUS_CONSTANT_ALPHA};function I(W,Lt,rt,ht,Ft,Ut,he,Le,ze,Te){if(W===Ds){v===!0&&(dt(n.BLEND),v=!1);return}if(v===!1&&(Q(n.BLEND),v=!0),W!==um){if(W!==g||Te!==_){if((d!==ro||x!==ro)&&(n.blendEquation(n.FUNC_ADD),d=ro,x=ro),Te)switch(W){case or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qi:n.blendFunc(n.ONE,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,M=null,T=null,w=null,A.set(0,0,0),L=0,g=W,_=Te}return}Ft=Ft||Lt,Ut=Ut||rt,he=he||ht,(Lt!==d||Ft!==x)&&(n.blendEquationSeparate(pt[Lt],pt[Ft]),d=Lt,x=Ft),(rt!==y||ht!==M||Ut!==T||he!==w)&&(n.blendFuncSeparate(lt[rt],lt[ht],lt[Ut],lt[he]),y=rt,M=ht,T=Ut,w=he),(Le.equals(A)===!1||ze!==L)&&(n.blendColor(Le.r,Le.g,Le.b,ze),A.copy(Le),L=ze),g=W,_=!1}function Yt(W,Lt){W.side===Ke?dt(n.CULL_FACE):Q(n.CULL_FACE);let rt=W.side===Yn;Lt&&(rt=!rt),mt(rt),W.blending===or&&W.transparent===!1?I(Ds):I(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),r.setFunc(W.depthFunc),r.setTest(W.depthTest),r.setMask(W.depthWrite),o.setMask(W.colorWrite);const ht=W.stencilWrite;a.setTest(ht),ht&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Zt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(W){E!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),E=W)}function Dt(W){W!==hm?(Q(n.CULL_FACE),W!==N&&(W===_u?n.cullFace(n.BACK):W===fm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),N=W}function St(W){W!==z&&(F&&n.lineWidth(W),z=W)}function Zt(W,Lt,rt){W?(Q(n.POLYGON_OFFSET_FILL),(D!==Lt||O!==rt)&&(n.polygonOffset(Lt,rt),D=Lt,O=rt)):dt(n.POLYGON_OFFSET_FILL)}function zt(W){W?Q(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function U(W){W===void 0&&(W=n.TEXTURE0+G-1),et!==W&&(n.activeTexture(W),et=W)}function C(W,Lt,rt){rt===void 0&&(et===null?rt=n.TEXTURE0+G-1:rt=et);let ht=j[rt];ht===void 0&&(ht={type:void 0,texture:void 0},j[rt]=ht),(ht.type!==W||ht.texture!==Lt)&&(et!==rt&&(n.activeTexture(rt),et=rt),n.bindTexture(W,Lt||Rt[W]),ht.type=W,ht.texture=Lt)}function Z(){const W=j[et];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function nt(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function B(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ct(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function At(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function le(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xt(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $t(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function oe(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function re(W){Xt.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Xt.copy(W))}function Gt(W){J.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),J.copy(W))}function ye(W,Lt){let rt=l.get(Lt);rt===void 0&&(rt=new WeakMap,l.set(Lt,rt));let ht=rt.get(W);ht===void 0&&(ht=n.getUniformBlockIndex(Lt,W.name),rt.set(W,ht))}function me(W,Lt){const ht=l.get(Lt).get(W);c.get(Lt)!==ht&&(n.uniformBlockBinding(Lt,ht,W.__bindingPointIndex),c.set(Lt,ht))}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},et=null,j={},u={},p=new WeakMap,f=[],m=null,v=!1,g=null,d=null,y=null,M=null,x=null,T=null,w=null,A=new Qt(0,0,0),L=0,_=!1,E=null,N=null,z=null,D=null,O=null,Xt.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Q,disable:dt,bindFramebuffer:Et,drawBuffers:bt,useProgram:de,setBlending:I,setMaterial:Yt,setFlipSided:mt,setCullFace:Dt,setLineWidth:St,setPolygonOffset:Zt,setScissorTest:zt,activeTexture:U,bindTexture:C,unbindTexture:Z,compressedTexImage2D:nt,compressedTexImage3D:ot,texImage2D:$t,texImage3D:oe,updateUBOMapping:ye,uniformBlockBinding:me,texStorage2D:le,texStorage3D:xt,texSubImage2D:B,texSubImage3D:Ct,compressedTexSubImage2D:At,compressedTexSubImage3D:Vt,scissor:re,viewport:Gt,reset:Oe}}function qy(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap;let u;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,C){return f?new OffscreenCanvas(U,C):Mc("canvas")}function v(U,C,Z){let nt=1;const ot=zt(U);if((ot.width>Z||ot.height>Z)&&(nt=Z/Math.max(ot.width,ot.height)),nt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const B=Math.floor(nt*ot.width),Ct=Math.floor(nt*ot.height);u===void 0&&(u=m(B,Ct));const At=C?m(B,Ct):u;return At.width=B,At.height=Ct,At.getContext("2d").drawImage(U,0,0,B,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+B+"x"+Ct+")."),At}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),U;return U}function g(U){return U.generateMipmaps}function d(U){n.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(U,C,Z,nt,ot=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let B=C;if(C===n.RED&&(Z===n.FLOAT&&(B=n.R32F),Z===n.HALF_FLOAT&&(B=n.R16F),Z===n.UNSIGNED_BYTE&&(B=n.R8)),C===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(B=n.R8UI),Z===n.UNSIGNED_SHORT&&(B=n.R16UI),Z===n.UNSIGNED_INT&&(B=n.R32UI),Z===n.BYTE&&(B=n.R8I),Z===n.SHORT&&(B=n.R16I),Z===n.INT&&(B=n.R32I)),C===n.RG&&(Z===n.FLOAT&&(B=n.RG32F),Z===n.HALF_FLOAT&&(B=n.RG16F),Z===n.UNSIGNED_BYTE&&(B=n.RG8)),C===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(B=n.RG8UI),Z===n.UNSIGNED_SHORT&&(B=n.RG16UI),Z===n.UNSIGNED_INT&&(B=n.RG32UI),Z===n.BYTE&&(B=n.RG8I),Z===n.SHORT&&(B=n.RG16I),Z===n.INT&&(B=n.RG32I)),C===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(B=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(B=n.RGB16UI),Z===n.UNSIGNED_INT&&(B=n.RGB32UI),Z===n.BYTE&&(B=n.RGB8I),Z===n.SHORT&&(B=n.RGB16I),Z===n.INT&&(B=n.RGB32I)),C===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(B=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(B=n.RGBA16UI),Z===n.UNSIGNED_INT&&(B=n.RGBA32UI),Z===n.BYTE&&(B=n.RGBA8I),Z===n.SHORT&&(B=n.RGBA16I),Z===n.INT&&(B=n.RGBA32I)),C===n.RGB&&Z===n.UNSIGNED_INT_5_9_9_9_REV&&(B=n.RGB9_E5),C===n.RGBA){const Ct=ot?vc:Ne.getTransfer(nt);Z===n.FLOAT&&(B=n.RGBA32F),Z===n.HALF_FLOAT&&(B=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(B=Ct===$e?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(B=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(B=n.RGB5_A1)}return(B===n.R16F||B===n.R32F||B===n.RG16F||B===n.RG32F||B===n.RGBA16F||B===n.RGBA32F)&&t.get("EXT_color_buffer_float"),B}function x(U,C){let Z;return U?C===null||C===_o||C===mr?Z=n.DEPTH24_STENCIL8:C===$i?Z=n.DEPTH32F_STENCIL8:C===na&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===_o||C===mr?Z=n.DEPTH_COMPONENT24:C===$i?Z=n.DEPTH_COMPONENT32F:C===na&&(Z=n.DEPTH_COMPONENT16),Z}function T(U,C){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==hi&&U.minFilter!==Xi?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function w(U){const C=U.target;C.removeEventListener("dispose",w),L(C),C.isVideoTexture&&h.delete(C)}function A(U){const C=U.target;C.removeEventListener("dispose",A),E(C)}function L(U){const C=i.get(U);if(C.__webglInit===void 0)return;const Z=U.source,nt=p.get(Z);if(nt){const ot=nt[C.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&_(U),Object.keys(nt).length===0&&p.delete(Z)}i.remove(U)}function _(U){const C=i.get(U);n.deleteTexture(C.__webglTexture);const Z=U.source,nt=p.get(Z);delete nt[C.__cacheKey],r.memory.textures--}function E(U){const C=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(C.__webglFramebuffer[nt]))for(let ot=0;ot<C.__webglFramebuffer[nt].length;ot++)n.deleteFramebuffer(C.__webglFramebuffer[nt][ot]);else n.deleteFramebuffer(C.__webglFramebuffer[nt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[nt])}else{if(Array.isArray(C.__webglFramebuffer))for(let nt=0;nt<C.__webglFramebuffer.length;nt++)n.deleteFramebuffer(C.__webglFramebuffer[nt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let nt=0;nt<C.__webglColorRenderbuffer.length;nt++)C.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[nt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const Z=U.textures;for(let nt=0,ot=Z.length;nt<ot;nt++){const B=i.get(Z[nt]);B.__webglTexture&&(n.deleteTexture(B.__webglTexture),r.memory.textures--),i.remove(Z[nt])}i.remove(U)}let N=0;function z(){N=0}function D(){const U=N;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),N+=1,U}function O(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function G(U,C){const Z=i.get(U);if(U.isVideoTexture&&St(U),U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){const nt=U.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Z,U,C);return}}e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+C)}function F(U,C){const Z=i.get(U);if(U.version>0&&Z.__version!==U.version){J(Z,U,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+C)}function $(U,C){const Z=i.get(U);if(U.version>0&&Z.__version!==U.version){J(Z,U,C);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+C)}function V(U,C){const Z=i.get(U);if(U.version>0&&Z.__version!==U.version){Mt(Z,U,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+C)}const et={[ea]:n.REPEAT,[lo]:n.CLAMP_TO_EDGE,[fh]:n.MIRRORED_REPEAT},j={[hi]:n.NEAREST,[km]:n.NEAREST_MIPMAP_NEAREST,[Ta]:n.NEAREST_MIPMAP_LINEAR,[Xi]:n.LINEAR,[al]:n.LINEAR_MIPMAP_NEAREST,[ho]:n.LINEAR_MIPMAP_LINEAR},st={[Gm]:n.NEVER,[jm]:n.ALWAYS,[Wm]:n.LESS,[Mp]:n.LEQUAL,[Xm]:n.EQUAL,[Ym]:n.GEQUAL,[$m]:n.GREATER,[qm]:n.NOTEQUAL};function gt(U,C){if(C.type===$i&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Xi||C.magFilter===al||C.magFilter===Ta||C.magFilter===ho||C.minFilter===Xi||C.minFilter===al||C.minFilter===Ta||C.minFilter===ho)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,et[C.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,et[C.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,et[C.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,j[C.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,j[C.minFilter]),C.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,st[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===hi||C.minFilter!==Ta&&C.minFilter!==ho||C.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Xt(U,C){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",w));const nt=C.source;let ot=p.get(nt);ot===void 0&&(ot={},p.set(nt,ot));const B=O(C);if(B!==U.__cacheKey){ot[B]===void 0&&(ot[B]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),ot[B].usedTimes++;const Ct=ot[U.__cacheKey];Ct!==void 0&&(ot[U.__cacheKey].usedTimes--,Ct.usedTimes===0&&_(C)),U.__cacheKey=B,U.__webglTexture=ot[B].texture}return Z}function J(U,C,Z){let nt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(nt=n.TEXTURE_3D);const ot=Xt(U,C),B=C.source;e.bindTexture(nt,U.__webglTexture,n.TEXTURE0+Z);const Ct=i.get(B);if(B.version!==Ct.__version||ot===!0){e.activeTexture(n.TEXTURE0+Z);const At=Ne.getPrimaries(Ne.workingColorSpace),Vt=C.colorSpace===Ps?null:Ne.getPrimaries(C.colorSpace),le=C.colorSpace===Ps||At===Vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let xt=v(C.image,!1,s.maxTextureSize);xt=Zt(C,xt);const $t=o.convert(C.format,C.colorSpace),oe=o.convert(C.type);let re=M(C.internalFormat,$t,oe,C.colorSpace,C.isVideoTexture);gt(nt,C);let Gt;const ye=C.mipmaps,me=C.isVideoTexture!==!0,Oe=Ct.__version===void 0||ot===!0,W=B.dataReady,Lt=T(C,xt);if(C.isDepthTexture)re=x(C.format===gr,C.type),Oe&&(me?e.texStorage2D(n.TEXTURE_2D,1,re,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,re,xt.width,xt.height,0,$t,oe,null));else if(C.isDataTexture)if(ye.length>0){me&&Oe&&e.texStorage2D(n.TEXTURE_2D,Lt,re,ye[0].width,ye[0].height);for(let rt=0,ht=ye.length;rt<ht;rt++)Gt=ye[rt],me?W&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Gt.width,Gt.height,$t,oe,Gt.data):e.texImage2D(n.TEXTURE_2D,rt,re,Gt.width,Gt.height,0,$t,oe,Gt.data);C.generateMipmaps=!1}else me?(Oe&&e.texStorage2D(n.TEXTURE_2D,Lt,re,xt.width,xt.height),W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt.width,xt.height,$t,oe,xt.data)):e.texImage2D(n.TEXTURE_2D,0,re,xt.width,xt.height,0,$t,oe,xt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){me&&Oe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,re,ye[0].width,ye[0].height,xt.depth);for(let rt=0,ht=ye.length;rt<ht;rt++)if(Gt=ye[rt],C.format!==Li)if($t!==null)if(me){if(W)if(C.layerUpdates.size>0){const Ft=rd(Gt.width,Gt.height,C.format,C.type);for(const Ut of C.layerUpdates){const he=Gt.data.subarray(Ut*Ft/Gt.data.BYTES_PER_ELEMENT,(Ut+1)*Ft/Gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,Ut,Gt.width,Gt.height,1,$t,he)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,Gt.width,Gt.height,xt.depth,$t,Gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,re,Gt.width,Gt.height,xt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?W&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,Gt.width,Gt.height,xt.depth,$t,oe,Gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,re,Gt.width,Gt.height,xt.depth,0,$t,oe,Gt.data)}else{me&&Oe&&e.texStorage2D(n.TEXTURE_2D,Lt,re,ye[0].width,ye[0].height);for(let rt=0,ht=ye.length;rt<ht;rt++)Gt=ye[rt],C.format!==Li?$t!==null?me?W&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,Gt.width,Gt.height,$t,Gt.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,re,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?W&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Gt.width,Gt.height,$t,oe,Gt.data):e.texImage2D(n.TEXTURE_2D,rt,re,Gt.width,Gt.height,0,$t,oe,Gt.data)}else if(C.isDataArrayTexture)if(me){if(Oe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,re,xt.width,xt.height,xt.depth),W)if(C.layerUpdates.size>0){const rt=rd(xt.width,xt.height,C.format,C.type);for(const ht of C.layerUpdates){const Ft=xt.data.subarray(ht*rt/xt.data.BYTES_PER_ELEMENT,(ht+1)*rt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,xt.width,xt.height,1,$t,oe,Ft)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,$t,oe,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,re,xt.width,xt.height,xt.depth,0,$t,oe,xt.data);else if(C.isData3DTexture)me?(Oe&&e.texStorage3D(n.TEXTURE_3D,Lt,re,xt.width,xt.height,xt.depth),W&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,$t,oe,xt.data)):e.texImage3D(n.TEXTURE_3D,0,re,xt.width,xt.height,xt.depth,0,$t,oe,xt.data);else if(C.isFramebufferTexture){if(Oe)if(me)e.texStorage2D(n.TEXTURE_2D,Lt,re,xt.width,xt.height);else{let rt=xt.width,ht=xt.height;for(let Ft=0;Ft<Lt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,re,rt,ht,0,$t,oe,null),rt>>=1,ht>>=1}}else if(ye.length>0){if(me&&Oe){const rt=zt(ye[0]);e.texStorage2D(n.TEXTURE_2D,Lt,re,rt.width,rt.height)}for(let rt=0,ht=ye.length;rt<ht;rt++)Gt=ye[rt],me?W&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,$t,oe,Gt):e.texImage2D(n.TEXTURE_2D,rt,re,$t,oe,Gt);C.generateMipmaps=!1}else if(me){if(Oe){const rt=zt(xt);e.texStorage2D(n.TEXTURE_2D,Lt,re,rt.width,rt.height)}W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,$t,oe,xt)}else e.texImage2D(n.TEXTURE_2D,0,re,$t,oe,xt);g(C)&&d(nt),Ct.__version=B.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Mt(U,C,Z){if(C.image.length!==6)return;const nt=Xt(U,C),ot=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Z);const B=i.get(ot);if(ot.version!==B.__version||nt===!0){e.activeTexture(n.TEXTURE0+Z);const Ct=Ne.getPrimaries(Ne.workingColorSpace),At=C.colorSpace===Ps?null:Ne.getPrimaries(C.colorSpace),Vt=C.colorSpace===Ps||Ct===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);const le=C.isCompressedTexture||C.image[0].isCompressedTexture,xt=C.image[0]&&C.image[0].isDataTexture,$t=[];for(let ht=0;ht<6;ht++)!le&&!xt?$t[ht]=v(C.image[ht],!0,s.maxCubemapSize):$t[ht]=xt?C.image[ht].image:C.image[ht],$t[ht]=Zt(C,$t[ht]);const oe=$t[0],re=o.convert(C.format,C.colorSpace),Gt=o.convert(C.type),ye=M(C.internalFormat,re,Gt,C.colorSpace),me=C.isVideoTexture!==!0,Oe=B.__version===void 0||nt===!0,W=ot.dataReady;let Lt=T(C,oe);gt(n.TEXTURE_CUBE_MAP,C);let rt;if(le){me&&Oe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,ye,oe.width,oe.height);for(let ht=0;ht<6;ht++){rt=$t[ht].mipmaps;for(let Ft=0;Ft<rt.length;Ft++){const Ut=rt[Ft];C.format!==Li?re!==null?me?W&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,0,0,Ut.width,Ut.height,re,Ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,ye,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,0,0,Ut.width,Ut.height,re,Gt,Ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,ye,Ut.width,Ut.height,0,re,Gt,Ut.data)}}}else{if(rt=C.mipmaps,me&&Oe){rt.length>0&&Lt++;const ht=zt($t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,ye,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(xt){me?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,$t[ht].width,$t[ht].height,re,Gt,$t[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ye,$t[ht].width,$t[ht].height,0,re,Gt,$t[ht].data);for(let Ft=0;Ft<rt.length;Ft++){const he=rt[Ft].image[ht].image;me?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,0,0,he.width,he.height,re,Gt,he.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,ye,he.width,he.height,0,re,Gt,he.data)}}else{me?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,re,Gt,$t[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ye,re,Gt,$t[ht]);for(let Ft=0;Ft<rt.length;Ft++){const Ut=rt[Ft];me?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,0,0,re,Gt,Ut.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,ye,re,Gt,Ut.image[ht])}}}g(C)&&d(n.TEXTURE_CUBE_MAP),B.__version=ot.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Rt(U,C,Z,nt,ot,B){const Ct=o.convert(Z.format,Z.colorSpace),At=o.convert(Z.type),Vt=M(Z.internalFormat,Ct,At,Z.colorSpace),le=i.get(C),xt=i.get(Z);if(xt.__renderTarget=C,!le.__hasExternalTextures){const $t=Math.max(1,C.width>>B),oe=Math.max(1,C.height>>B);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,B,Vt,$t,oe,C.depth,0,Ct,At,null):e.texImage2D(ot,B,Vt,$t,oe,0,Ct,At,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),Dt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,ot,xt.__webglTexture,0,mt(C)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,ot,xt.__webglTexture,B),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(U,C,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,U),C.depthBuffer){const nt=C.depthTexture,ot=nt&&nt.isDepthTexture?nt.type:null,B=x(C.stencilBuffer,ot),Ct=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=mt(C);Dt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,B,C.width,C.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,B,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,B,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,U)}else{const nt=C.textures;for(let ot=0;ot<nt.length;ot++){const B=nt[ot],Ct=o.convert(B.format,B.colorSpace),At=o.convert(B.type),Vt=M(B.internalFormat,Ct,At,B.colorSpace),le=mt(C);Z&&Dt(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,Vt,C.width,C.height):Dt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,Vt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Vt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=i.get(C.depthTexture);nt.__renderTarget=C,(!nt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),G(C.depthTexture,0);const ot=nt.__webglTexture,B=mt(C);if(C.depthTexture.format===rr)Dt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0);else if(C.depthTexture.format===gr)Dt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Et(U){const C=i.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const nt=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),nt){const ot=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,nt.removeEventListener("dispose",ot)};nt.addEventListener("dispose",ot),C.__depthDisposeCallback=ot}C.__boundDepthTexture=nt}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");dt(C.__webglFramebuffer,U)}else if(Z){C.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[nt]),C.__webglDepthbuffer[nt]===void 0)C.__webglDepthbuffer[nt]=n.createRenderbuffer(),Q(C.__webglDepthbuffer[nt],U,!1);else{const ot=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=C.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,B),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,B)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Q(C.__webglDepthbuffer,U,!1);else{const nt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(U,C,Z){const nt=i.get(U);C!==void 0&&Rt(nt.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Et(U)}function de(U){const C=U.texture,Z=i.get(U),nt=i.get(C);U.addEventListener("dispose",A);const ot=U.textures,B=U.isWebGLCubeRenderTarget===!0,Ct=ot.length>1;if(Ct||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=C.version,r.memory.textures++),B){Z.__webglFramebuffer=[];for(let At=0;At<6;At++)if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer[At]=[];for(let Vt=0;Vt<C.mipmaps.length;Vt++)Z.__webglFramebuffer[At][Vt]=n.createFramebuffer()}else Z.__webglFramebuffer[At]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer=[];for(let At=0;At<C.mipmaps.length;At++)Z.__webglFramebuffer[At]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let At=0,Vt=ot.length;At<Vt;At++){const le=i.get(ot[At]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),r.memory.textures++)}if(U.samples>0&&Dt(U)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let At=0;At<ot.length;At++){const Vt=ot[At];Z.__webglColorRenderbuffer[At]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[At]);const le=o.convert(Vt.format,Vt.colorSpace),xt=o.convert(Vt.type),$t=M(Vt.internalFormat,le,xt,Vt.colorSpace,U.isXRRenderTarget===!0),oe=mt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,$t,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,Z.__webglColorRenderbuffer[At])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(Z.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(B){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),gt(n.TEXTURE_CUBE_MAP,C);for(let At=0;At<6;At++)if(C.mipmaps&&C.mipmaps.length>0)for(let Vt=0;Vt<C.mipmaps.length;Vt++)Rt(Z.__webglFramebuffer[At][Vt],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Vt);else Rt(Z.__webglFramebuffer[At],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);g(C)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let At=0,Vt=ot.length;At<Vt;At++){const le=ot[At],xt=i.get(le);e.bindTexture(n.TEXTURE_2D,xt.__webglTexture),gt(n.TEXTURE_2D,le),Rt(Z.__webglFramebuffer,U,le,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,0),g(le)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let At=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(At=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,nt.__webglTexture),gt(At,C),C.mipmaps&&C.mipmaps.length>0)for(let Vt=0;Vt<C.mipmaps.length;Vt++)Rt(Z.__webglFramebuffer[Vt],U,C,n.COLOR_ATTACHMENT0,At,Vt);else Rt(Z.__webglFramebuffer,U,C,n.COLOR_ATTACHMENT0,At,0);g(C)&&d(At),e.unbindTexture()}U.depthBuffer&&Et(U)}function pt(U){const C=U.textures;for(let Z=0,nt=C.length;Z<nt;Z++){const ot=C[Z];if(g(ot)){const B=y(U),Ct=i.get(ot).__webglTexture;e.bindTexture(B,Ct),d(B),e.unbindTexture()}}}const lt=[],I=[];function Yt(U){if(U.samples>0){if(Dt(U)===!1){const C=U.textures,Z=U.width,nt=U.height;let ot=n.COLOR_BUFFER_BIT;const B=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(U),At=C.length>1;if(At)for(let Vt=0;Vt<C.length;Vt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Vt=0;Vt<C.length;Vt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),At){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Vt]);const le=i.get(C[Vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,Z,nt,0,0,Z,nt,ot,n.NEAREST),c===!0&&(lt.length=0,I.length=0,lt.push(n.COLOR_ATTACHMENT0+Vt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(lt.push(B),I.push(B),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),At)for(let Vt=0;Vt<C.length;Vt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Vt]);const le=i.get(C[Vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,le,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const C=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function mt(U){return Math.min(s.maxSamples,U.samples)}function Dt(U){const C=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function St(U){const C=r.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function Zt(U,C){const Z=U.colorSpace,nt=U.format,ot=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==xr&&Z!==Ps&&(Ne.getTransfer(Z)===$e?(nt!==Li||ot!==fs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),C}function zt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=z,this.setTexture2D=G,this.setTexture2DArray=F,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=bt,this.setupRenderTarget=de,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Dt}function Yy(n,t){function e(i,s=Ps){let o;const r=Ne.getTransfer(s);if(i===fs)return n.UNSIGNED_BYTE;if(i===pf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===up)return n.BYTE;if(i===dp)return n.SHORT;if(i===na)return n.UNSIGNED_SHORT;if(i===df)return n.INT;if(i===_o)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===ua)return n.HALF_FLOAT;if(i===mp)return n.ALPHA;if(i===gp)return n.RGB;if(i===Li)return n.RGBA;if(i===xp)return n.LUMINANCE;if(i===_p)return n.LUMINANCE_ALPHA;if(i===rr)return n.DEPTH_COMPONENT;if(i===gr)return n.DEPTH_STENCIL;if(i===gf)return n.RED;if(i===xf)return n.RED_INTEGER;if(i===vp)return n.RG;if(i===_f)return n.RG_INTEGER;if(i===vf)return n.RGBA_INTEGER;if(i===lc||i===hc||i===fc||i===uc)if(r===$e)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===lc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===lc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uh||i===dh||i===ph||i===mh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===uh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ph)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gh||i===xh||i===_h)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===gh||i===xh)return r===$e?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===_h)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vh||i===yh||i===Mh||i===Sh||i===bh||i===wh||i===Eh||i===Th||i===Ah||i===Rh||i===Ch||i===Ph||i===Ih||i===Lh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===vh)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yh)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mh)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sh)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bh)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wh)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Eh)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Th)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ah)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rh)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ch)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ph)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ih)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lh)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dc||i===Dh||i===Uh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===dc)return r===$e?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yp||i===Nh||i===zh||i===Fh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===dc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Nh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zy=`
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

}`;class Ky{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Vn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Os({vertexShader:jy,fragmentShader:Zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jy extends Sr{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,p=null,f=null,m=null;const v=new Ky,g=e.getContextAttributes();let d=null,y=null;const M=[],x=[],T=new yt;let w=null;const A=new gi;A.viewport=new hn;const L=new gi;L.viewport=new hn;const _=[A,L],E=new _x;let N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Mt=M[J];return Mt===void 0&&(Mt=new Cl,M[J]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(J){let Mt=M[J];return Mt===void 0&&(Mt=new Cl,M[J]=Mt),Mt.getGripSpace()},this.getHand=function(J){let Mt=M[J];return Mt===void 0&&(Mt=new Cl,M[J]=Mt),Mt.getHandSpace()};function D(J){const Mt=x.indexOf(J.inputSource);if(Mt===-1)return;const Rt=M[Mt];Rt!==void 0&&(Rt.update(J.inputSource,J.frame,l||r),Rt.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",G);for(let J=0;J<M.length;J++){const Mt=x[J];Mt!==null&&(x[J]=null,M[J].disconnect(Mt))}N=null,z=null,v.reset(),t.setRenderTarget(d),f=null,p=null,u=null,s=null,y=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",O),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Q=null,dt=null;g.depth&&(dt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=g.stencil?gr:rr,Q=g.stencil?mr:_o);const Et={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:o};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(Et),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new vo(p.textureWidth,p.textureHeight,{format:Li,type:fs,depthTexture:new Lp(p.textureWidth,p.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const Rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new vo(f.framebufferWidth,f.framebufferHeight,{format:Li,type:fs,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(J){for(let Mt=0;Mt<J.removed.length;Mt++){const Rt=J.removed[Mt],Q=x.indexOf(Rt);Q>=0&&(x[Q]=null,M[Q].disconnect(Rt))}for(let Mt=0;Mt<J.added.length;Mt++){const Rt=J.added[Mt];let Q=x.indexOf(Rt);if(Q===-1){for(let Et=0;Et<M.length;Et++)if(Et>=x.length){x.push(Rt),Q=Et;break}else if(x[Et]===null){x[Et]=Rt,Q=Et;break}if(Q===-1)break}const dt=M[Q];dt&&dt.connect(Rt)}}const F=new k,$=new k;function V(J,Mt,Rt){F.setFromMatrixPosition(Mt.matrixWorld),$.setFromMatrixPosition(Rt.matrixWorld);const Q=F.distanceTo($),dt=Mt.projectionMatrix.elements,Et=Rt.projectionMatrix.elements,bt=dt[14]/(dt[10]-1),de=dt[14]/(dt[10]+1),pt=(dt[9]+1)/dt[5],lt=(dt[9]-1)/dt[5],I=(dt[8]-1)/dt[0],Yt=(Et[8]+1)/Et[0],mt=bt*I,Dt=bt*Yt,St=Q/(-I+Yt),Zt=St*-I;if(Mt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Zt),J.translateZ(St),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),dt[10]===-1)J.projectionMatrix.copy(Mt.projectionMatrix),J.projectionMatrixInverse.copy(Mt.projectionMatrixInverse);else{const zt=bt+St,U=de+St,C=mt-Zt,Z=Dt+(Q-Zt),nt=pt*de/U*zt,ot=lt*de/U*zt;J.projectionMatrix.makePerspective(C,Z,nt,ot,zt,U),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function et(J,Mt){Mt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Mt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Mt=J.near,Rt=J.far;v.texture!==null&&(v.depthNear>0&&(Mt=v.depthNear),v.depthFar>0&&(Rt=v.depthFar)),E.near=L.near=A.near=Mt,E.far=L.far=A.far=Rt,(N!==E.near||z!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),N=E.near,z=E.far),A.layers.mask=J.layers.mask|2,L.layers.mask=J.layers.mask|4,E.layers.mask=A.layers.mask|L.layers.mask;const Q=J.parent,dt=E.cameras;et(E,Q);for(let Et=0;Et<dt.length;Et++)et(dt[Et],Q);dt.length===2?V(E,A,L):E.projectionMatrix.copy(A.projectionMatrix),j(J,E,Q)};function j(J,Mt,Rt){Rt===null?J.matrix.copy(Mt.matrixWorld):(J.matrix.copy(Rt.matrixWorld),J.matrix.invert(),J.matrix.multiply(Mt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Mt.projectionMatrix),J.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=kh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(J){c=J,p!==null&&(p.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(E)};let st=null;function gt(J,Mt){if(h=Mt.getViewerPose(l||r),m=Mt,h!==null){const Rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Q=!1;Rt.length!==E.cameras.length&&(E.cameras.length=0,Q=!0);for(let bt=0;bt<Rt.length;bt++){const de=Rt[bt];let pt=null;if(f!==null)pt=f.getViewport(de);else{const I=u.getViewSubImage(p,de);pt=I.viewport,bt===0&&(t.setRenderTargetTextures(y,I.colorTexture,p.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(y))}let lt=_[bt];lt===void 0&&(lt=new gi,lt.layers.enable(bt),lt.viewport=new hn,_[bt]=lt),lt.matrix.fromArray(de.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(de.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(pt.x,pt.y,pt.width,pt.height),bt===0&&(E.matrix.copy(lt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Q===!0&&E.cameras.push(lt)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const bt=u.getDepthInformation(Rt[0]);bt&&bt.isValid&&bt.texture&&v.init(t,bt,s.renderState)}}for(let Rt=0;Rt<M.length;Rt++){const Q=x[Rt],dt=M[Rt];Q!==null&&dt!==void 0&&dt.update(Q,Mt,l||r)}st&&st(J,Mt),Mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Mt}),m=null}const Xt=new Vp;Xt.setAnimationLoop(gt),this.setAnimationLoop=function(J){st=J},this.dispose=function(){}}}const to=new Si,Qy=new Se;function tM(n,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Ap(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,y,M,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(g,d):d.isMeshToonMaterial?(o(g,d),u(g,d)):d.isMeshPhongMaterial?(o(g,d),h(g,d)):d.isMeshStandardMaterial?(o(g,d),p(g,d),d.isMeshPhysicalMaterial&&f(g,d,x)):d.isMeshMatcapMaterial?(o(g,d),m(g,d)):d.isMeshDepthMaterial?o(g,d):d.isMeshDistanceMaterial?(o(g,d),v(g,d)):d.isMeshNormalMaterial?o(g,d):d.isLineBasicMaterial?(r(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,y,M):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Yn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Yn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const y=t.get(d),M=y.envMap,x=y.envMapRotation;M&&(g.envMap.value=M,to.copy(x),to.x*=-1,to.y*=-1,to.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(to.y*=-1,to.z*=-1),g.envMapRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(to)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function r(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,y,M){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*y,g.scale.value=M*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function p(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function f(g,d,y){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Yn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){const y=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eM(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const x=M.program;i.uniformBlockBinding(y,x)}function l(y,M){let x=s[y.id];x===void 0&&(m(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",g));const T=M.program;i.updateUBOMapping(y,T);const w=t.render.frame;o[y.id]!==w&&(p(y),o[y.id]=w)}function h(y){const M=u();y.__bindingPointIndex=M;const x=n.createBuffer(),T=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function u(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const M=s[y.id],x=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,A=x.length;w<A;w++){const L=Array.isArray(x[w])?x[w]:[x[w]];for(let _=0,E=L.length;_<E;_++){const N=L[_];if(f(N,w,_,T)===!0){const z=N.__offset,D=Array.isArray(N.value)?N.value:[N.value];let O=0;for(let G=0;G<D.length;G++){const F=D[G],$=v(F);typeof F=="number"||typeof F=="boolean"?(N.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,z+O,N.__data)):F.isMatrix3?(N.__data[0]=F.elements[0],N.__data[1]=F.elements[1],N.__data[2]=F.elements[2],N.__data[3]=0,N.__data[4]=F.elements[3],N.__data[5]=F.elements[4],N.__data[6]=F.elements[5],N.__data[7]=0,N.__data[8]=F.elements[6],N.__data[9]=F.elements[7],N.__data[10]=F.elements[8],N.__data[11]=0):(F.toArray(N.__data,O),O+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,M,x,T){const w=y.value,A=M+"_"+x;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{const L=T[A];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return T[A]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function m(y){const M=y.uniforms;let x=0;const T=16;for(let A=0,L=M.length;A<L;A++){const _=Array.isArray(M[A])?M[A]:[M[A]];for(let E=0,N=_.length;E<N;E++){const z=_[E],D=Array.isArray(z.value)?z.value:[z.value];for(let O=0,G=D.length;O<G;O++){const F=D[O],$=v(F),V=x%T,et=V%$.boundary,j=V+et;x+=et,j!==0&&T-j<$.storage&&(x+=T-j),z.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=$.storage}}}const w=x%T;return w>0&&(x+=T-w),y.__size=x,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){const M=y.target;M.removeEventListener("dispose",g);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function d(){for(const y in s)n.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:c,update:l,dispose:d}}class nM{constructor(t={}){const{canvas:e=Km(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,d=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=Us,this.toneMappingExposure=1;const x=this;let T=!1,w=0,A=0,L=null,_=-1,E=null;const N=new hn,z=new hn;let D=null;const O=new Qt(0);let G=0,F=e.width,$=e.height,V=1,et=null,j=null;const st=new hn(0,0,F,$),gt=new hn(0,0,F,$);let Xt=!1;const J=new Ef;let Mt=!1,Rt=!1;this.transmissionResolutionScale=1;const Q=new Se,dt=new Se,Et=new k,bt=new hn,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function lt(){return L===null?V:1}let I=i;function Yt(P,X){return e.getContext(P,X)}try{const P={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${uf}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),I===null){const X="webgl2";if(I=Yt(X,P),I===null)throw Yt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let mt,Dt,St,Zt,zt,U,C,Z,nt,ot,B,Ct,At,Vt,le,xt,$t,oe,re,Gt,ye,me,Oe,W;function Lt(){mt=new u1(I),mt.init(),me=new Yy(I,mt),Dt=new o1(I,mt,t,me),St=new $y(I,mt),Dt.reverseDepthBuffer&&p&&St.buffers.depth.setReversed(!0),Zt=new m1(I),zt=new Dy,U=new qy(I,mt,St,zt,Dt,me,Zt),C=new a1(x),Z=new f1(x),nt=new Mx(I),Oe=new i1(I,nt),ot=new d1(I,nt,Zt,Oe),B=new x1(I,ot,nt,Zt),re=new g1(I,Dt,U),xt=new r1(zt),Ct=new Ly(x,C,Z,mt,Dt,Oe,xt),At=new tM(x,zt),Vt=new Ny,le=new Hy(mt),oe=new n1(x,C,Z,St,B,f,c),$t=new Wy(x,B,Dt),W=new eM(I,Zt,Dt,St),Gt=new s1(I,mt,Zt),ye=new p1(I,mt,Zt),Zt.programs=Ct.programs,x.capabilities=Dt,x.extensions=mt,x.properties=zt,x.renderLists=Vt,x.shadowMap=$t,x.state=St,x.info=Zt}Lt();const rt=new Jy(x,I);this.xr=rt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const P=mt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=mt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(P){P!==void 0&&(V=P,this.setSize(F,$,!1))},this.getSize=function(P){return P.set(F,$)},this.setSize=function(P,X,Y=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,$=X,e.width=Math.floor(P*V),e.height=Math.floor(X*V),Y===!0&&(e.style.width=P+"px",e.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(F*V,$*V).floor()},this.setDrawingBufferSize=function(P,X,Y){F=P,$=X,V=Y,e.width=Math.floor(P*Y),e.height=Math.floor(X*Y),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(N)},this.getViewport=function(P){return P.copy(st)},this.setViewport=function(P,X,Y,tt){P.isVector4?st.set(P.x,P.y,P.z,P.w):st.set(P,X,Y,tt),St.viewport(N.copy(st).multiplyScalar(V).round())},this.getScissor=function(P){return P.copy(gt)},this.setScissor=function(P,X,Y,tt){P.isVector4?gt.set(P.x,P.y,P.z,P.w):gt.set(P,X,Y,tt),St.scissor(z.copy(gt).multiplyScalar(V).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(P){St.setScissorTest(Xt=P)},this.setOpaqueSort=function(P){et=P},this.setTransparentSort=function(P){j=P},this.getClearColor=function(P){return P.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,Y=!0){let tt=0;if(P){let q=!1;if(L!==null){const _t=L.texture.format;q=_t===vf||_t===_f||_t===xf}if(q){const _t=L.texture.type,Pt=_t===fs||_t===_o||_t===na||_t===mr||_t===pf||_t===mf,Wt=oe.getClearColor(),Ot=oe.getClearAlpha(),fe=Wt.r,pe=Wt.g,ee=Wt.b;Pt?(m[0]=fe,m[1]=pe,m[2]=ee,m[3]=Ot,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=fe,v[1]=pe,v[2]=ee,v[3]=Ot,I.clearBufferiv(I.COLOR,0,v))}else tt|=I.COLOR_BUFFER_BIT}X&&(tt|=I.DEPTH_BUFFER_BIT),Y&&(tt|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),oe.dispose(),Vt.dispose(),le.dispose(),zt.dispose(),C.dispose(),Z.dispose(),B.dispose(),Oe.dispose(),W.dispose(),Ct.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Vs),rt.removeEventListener("sessionend",Gs),ui.stop()};function ht(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const P=Zt.autoReset,X=$t.enabled,Y=$t.autoUpdate,tt=$t.needsUpdate,q=$t.type;Lt(),Zt.autoReset=P,$t.enabled=X,$t.autoUpdate=Y,$t.needsUpdate=tt,$t.type=q}function Ut(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function he(P){const X=P.target;X.removeEventListener("dispose",he),Le(X)}function Le(P){ze(P),zt.remove(P)}function ze(P){const X=zt.get(P).programs;X!==void 0&&(X.forEach(function(Y){Ct.releaseProgram(Y)}),P.isShaderMaterial&&Ct.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,Y,tt,q,_t){X===null&&(X=de);const Pt=q.isMesh&&q.matrixWorld.determinant()<0,Wt=vn(P,X,Y,tt,q);St.setMaterial(tt,Pt);let Ot=Y.index,fe=1;if(tt.wireframe===!0){if(Ot=ot.getWireframeAttribute(Y),Ot===void 0)return;fe=2}const pe=Y.drawRange,ee=Y.attributes.position;let ne=pe.start*fe,xe=(pe.start+pe.count)*fe;_t!==null&&(ne=Math.max(ne,_t.start*fe),xe=Math.min(xe,(_t.start+_t.count)*fe)),Ot!==null?(ne=Math.max(ne,0),xe=Math.min(xe,Ot.count)):ee!=null&&(ne=Math.max(ne,0),xe=Math.min(xe,ee.count));const nn=xe-ne;if(nn<0||nn===1/0)return;Oe.setup(q,tt,Wt,Y,Ot);let te,Ae=Gt;if(Ot!==null&&(te=nt.get(Ot),Ae=ye,Ae.setIndex(te)),q.isMesh)tt.wireframe===!0?(St.setLineWidth(tt.wireframeLinewidth*lt()),Ae.setMode(I.LINES)):Ae.setMode(I.TRIANGLES);else if(q.isLine){let Kt=tt.linewidth;Kt===void 0&&(Kt=1),St.setLineWidth(Kt*lt()),q.isLineSegments?Ae.setMode(I.LINES):q.isLineLoop?Ae.setMode(I.LINE_LOOP):Ae.setMode(I.LINE_STRIP)}else q.isPoints?Ae.setMode(I.POINTS):q.isSprite&&Ae.setMode(I.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)no("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ae.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Kt=q._multiDrawStarts,dn=q._multiDrawCounts,De=q._multiDrawCount,Jn=Ot?nt.get(Ot).bytesPerElement:1,Ni=zt.get(tt).currentProgram.getUniforms();for(let Dn=0;Dn<De;Dn++)Ni.setValue(I,"_gl_DrawID",Dn),Ae.render(Kt[Dn]/Jn,dn[Dn])}else if(q.isInstancedMesh)Ae.renderInstances(ne,nn,q.count);else if(Y.isInstancedBufferGeometry){const Kt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,dn=Math.min(Y.instanceCount,Kt);Ae.renderInstances(ne,nn,dn)}else Ae.render(ne,nn)};function Te(P,X,Y){P.transparent===!0&&P.side===Ke&&P.forceSinglePass===!1?(P.side=Yn,P.needsUpdate=!0,bi(P,X,Y),P.side=Fs,P.needsUpdate=!0,bi(P,X,Y),P.side=Ke):bi(P,X,Y)}this.compile=function(P,X,Y=null){Y===null&&(Y=P),d=le.get(Y),d.init(X),M.push(d),Y.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),P!==Y&&P.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights();const tt=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const _t=q.material;if(_t)if(Array.isArray(_t))for(let Pt=0;Pt<_t.length;Pt++){const Wt=_t[Pt];Te(Wt,Y,q),tt.add(Wt)}else Te(_t,Y,q),tt.add(_t)}),d=M.pop(),tt},this.compileAsync=function(P,X,Y=null){const tt=this.compile(P,X,Y);return new Promise(q=>{function _t(){if(tt.forEach(function(Pt){zt.get(Pt).currentProgram.isReady()&&tt.delete(Pt)}),tt.size===0){q(P);return}setTimeout(_t,10)}mt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Zn=null;function en(P){Zn&&Zn(P)}function Vs(){ui.stop()}function Gs(){ui.start()}const ui=new Vp;ui.setAnimationLoop(en),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(P){Zn=P,rt.setAnimationLoop(P),P===null?ui.stop():ui.start()},rt.addEventListener("sessionstart",Vs),rt.addEventListener("sessionend",Gs),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(X),X=rt.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,X,L),d=le.get(P,M.length),d.init(X),M.push(d),dt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.setFromProjectionMatrix(dt),Rt=this.localClippingEnabled,Mt=xt.init(this.clippingPlanes,Rt),g=Vt.get(P,y.length),g.init(),y.push(g),rt.enabled===!0&&rt.isPresenting===!0){const _t=x.xr.getDepthSensingMesh();_t!==null&&ps(_t,X,-1/0,x.sortObjects)}ps(P,X,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(et,j),pt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,pt&&oe.addToRenderList(g,P),this.info.render.frame++,Mt===!0&&xt.beginShadows();const Y=d.state.shadowsArray;$t.render(Y,P,X),Mt===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=g.opaque,q=g.transmissive;if(d.setupLights(),X.isArrayCamera){const _t=X.cameras;if(q.length>0)for(let Pt=0,Wt=_t.length;Pt<Wt;Pt++){const Ot=_t[Pt];Kn(tt,q,P,Ot)}pt&&oe.render(P);for(let Pt=0,Wt=_t.length;Pt<Wt;Pt++){const Ot=_t[Pt];ms(g,P,Ot,Ot.viewport)}}else q.length>0&&Kn(tt,q,P,X),pt&&oe.render(P),ms(g,P,X);L!==null&&A===0&&(U.updateMultisampleRenderTarget(L),U.updateRenderTargetMipmap(L)),P.isScene===!0&&P.onAfterRender(x,P,X),Oe.resetDefaultState(),_=-1,E=null,M.pop(),M.length>0?(d=M[M.length-1],Mt===!0&&xt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ps(P,X,Y,tt){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)Y=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||J.intersectsSprite(P)){tt&&bt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(dt);const Pt=B.update(P),Wt=P.material;Wt.visible&&g.push(P,Pt,Wt,Y,bt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||J.intersectsObject(P))){const Pt=B.update(P),Wt=P.material;if(tt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),bt.copy(P.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),bt.copy(Pt.boundingSphere.center)),bt.applyMatrix4(P.matrixWorld).applyMatrix4(dt)),Array.isArray(Wt)){const Ot=Pt.groups;for(let fe=0,pe=Ot.length;fe<pe;fe++){const ee=Ot[fe],ne=Wt[ee.materialIndex];ne&&ne.visible&&g.push(P,Pt,ne,Y,bt.z,ee)}}else Wt.visible&&g.push(P,Pt,Wt,Y,bt.z,null)}}const _t=P.children;for(let Pt=0,Wt=_t.length;Pt<Wt;Pt++)ps(_t[Pt],X,Y,tt)}function ms(P,X,Y,tt){const q=P.opaque,_t=P.transmissive,Pt=P.transparent;d.setupLightsView(Y),Mt===!0&&xt.setGlobalState(x.clippingPlanes,Y),tt&&St.viewport(N.copy(tt)),q.length>0&&bn(q,X,Y),_t.length>0&&bn(_t,X,Y),Pt.length>0&&bn(Pt,X,Y),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Kn(P,X,Y,tt){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[tt.id]===void 0&&(d.state.transmissionRenderTarget[tt.id]=new vo(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?ua:fs,minFilter:ho,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));const _t=d.state.transmissionRenderTarget[tt.id],Pt=tt.viewport||N;_t.setSize(Pt.z*x.transmissionResolutionScale,Pt.w*x.transmissionResolutionScale);const Wt=x.getRenderTarget();x.setRenderTarget(_t),x.getClearColor(O),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),pt&&oe.render(Y);const Ot=x.toneMapping;x.toneMapping=Us;const fe=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),d.setupLightsView(tt),Mt===!0&&xt.setGlobalState(x.clippingPlanes,tt),bn(P,Y,tt),U.updateMultisampleRenderTarget(_t),U.updateRenderTargetMipmap(_t),mt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let ee=0,ne=X.length;ee<ne;ee++){const xe=X[ee],nn=xe.object,te=xe.geometry,Ae=xe.material,Kt=xe.group;if(Ae.side===Ke&&nn.layers.test(tt.layers)){const dn=Ae.side;Ae.side=Yn,Ae.needsUpdate=!0,Ui(nn,Y,tt,te,Ae,Kt),Ae.side=dn,Ae.needsUpdate=!0,pe=!0}}pe===!0&&(U.updateMultisampleRenderTarget(_t),U.updateRenderTargetMipmap(_t))}x.setRenderTarget(Wt),x.setClearColor(O,G),fe!==void 0&&(tt.viewport=fe),x.toneMapping=Ot}function bn(P,X,Y){const tt=X.isScene===!0?X.overrideMaterial:null;for(let q=0,_t=P.length;q<_t;q++){const Pt=P[q],Wt=Pt.object,Ot=Pt.geometry,fe=tt===null?Pt.material:tt,pe=Pt.group;Wt.layers.test(Y.layers)&&Ui(Wt,X,Y,Ot,fe,pe)}}function Ui(P,X,Y,tt,q,_t){P.onBeforeRender(x,X,Y,tt,q,_t),P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(x,X,Y,tt,P,_t),q.transparent===!0&&q.side===Ke&&q.forceSinglePass===!1?(q.side=Yn,q.needsUpdate=!0,x.renderBufferDirect(Y,X,tt,q,P,_t),q.side=Fs,q.needsUpdate=!0,x.renderBufferDirect(Y,X,tt,q,P,_t),q.side=Ke):x.renderBufferDirect(Y,X,tt,q,P,_t),P.onAfterRender(x,X,Y,tt,q,_t)}function bi(P,X,Y){X.isScene!==!0&&(X=de);const tt=zt.get(P),q=d.state.lights,_t=d.state.shadowsArray,Pt=q.state.version,Wt=Ct.getParameters(P,q.state,_t,X,Y),Ot=Ct.getProgramCacheKey(Wt);let fe=tt.programs;tt.environment=P.isMeshStandardMaterial?X.environment:null,tt.fog=X.fog,tt.envMap=(P.isMeshStandardMaterial?Z:C).get(P.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,fe===void 0&&(P.addEventListener("dispose",he),fe=new Map,tt.programs=fe);let pe=fe.get(Ot);if(pe!==void 0){if(tt.currentProgram===pe&&tt.lightsStateVersion===Pt)return gs(P,Wt),pe}else Wt.uniforms=Ct.getUniforms(P),P.onBeforeCompile(Wt,x),pe=Ct.acquireProgram(Wt,Ot),fe.set(Ot,pe),tt.uniforms=Wt.uniforms;const ee=tt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ee.clippingPlanes=xt.uniform),gs(P,Wt),tt.needsLights=Ei(P),tt.lightsStateVersion=Pt,tt.needsLights&&(ee.ambientLightColor.value=q.state.ambient,ee.lightProbe.value=q.state.probe,ee.directionalLights.value=q.state.directional,ee.directionalLightShadows.value=q.state.directionalShadow,ee.spotLights.value=q.state.spot,ee.spotLightShadows.value=q.state.spotShadow,ee.rectAreaLights.value=q.state.rectArea,ee.ltc_1.value=q.state.rectAreaLTC1,ee.ltc_2.value=q.state.rectAreaLTC2,ee.pointLights.value=q.state.point,ee.pointLightShadows.value=q.state.pointShadow,ee.hemisphereLights.value=q.state.hemi,ee.directionalShadowMap.value=q.state.directionalShadowMap,ee.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ee.spotShadowMap.value=q.state.spotShadowMap,ee.spotLightMatrix.value=q.state.spotLightMatrix,ee.spotLightMap.value=q.state.spotLightMap,ee.pointShadowMap.value=q.state.pointShadowMap,ee.pointShadowMatrix.value=q.state.pointShadowMatrix),tt.currentProgram=pe,tt.uniformsList=null,pe}function Er(P){if(P.uniformsList===null){const X=P.currentProgram.getUniforms();P.uniformsList=pc.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function gs(P,X){const Y=zt.get(P);Y.outputColorSpace=X.outputColorSpace,Y.batching=X.batching,Y.batchingColor=X.batchingColor,Y.instancing=X.instancing,Y.instancingColor=X.instancingColor,Y.instancingMorph=X.instancingMorph,Y.skinning=X.skinning,Y.morphTargets=X.morphTargets,Y.morphNormals=X.morphNormals,Y.morphColors=X.morphColors,Y.morphTargetsCount=X.morphTargetsCount,Y.numClippingPlanes=X.numClippingPlanes,Y.numIntersection=X.numClipIntersection,Y.vertexAlphas=X.vertexAlphas,Y.vertexTangents=X.vertexTangents,Y.toneMapping=X.toneMapping}function vn(P,X,Y,tt,q){X.isScene!==!0&&(X=de),U.resetTextureUnits();const _t=X.fog,Pt=tt.isMeshStandardMaterial?X.environment:null,Wt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:xr,Ot=(tt.isMeshStandardMaterial?Z:C).get(tt.envMap||Pt),fe=tt.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pe=!!Y.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),ee=!!Y.morphAttributes.position,ne=!!Y.morphAttributes.normal,xe=!!Y.morphAttributes.color;let nn=Us;tt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(nn=x.toneMapping);const te=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ae=te!==void 0?te.length:0,Kt=zt.get(tt),dn=d.state.lights;if(Mt===!0&&(Rt===!0||P!==E)){const Rn=P===E&&tt.id===_;xt.setState(tt,P,Rn)}let De=!1;tt.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==dn.state.version||Kt.outputColorSpace!==Wt||q.isBatchedMesh&&Kt.batching===!1||!q.isBatchedMesh&&Kt.batching===!0||q.isBatchedMesh&&Kt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Kt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Kt.instancing===!1||!q.isInstancedMesh&&Kt.instancing===!0||q.isSkinnedMesh&&Kt.skinning===!1||!q.isSkinnedMesh&&Kt.skinning===!0||q.isInstancedMesh&&Kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Kt.instancingMorph===!1&&q.morphTexture!==null||Kt.envMap!==Ot||tt.fog===!0&&Kt.fog!==_t||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==xt.numPlanes||Kt.numIntersection!==xt.numIntersection)||Kt.vertexAlphas!==fe||Kt.vertexTangents!==pe||Kt.morphTargets!==ee||Kt.morphNormals!==ne||Kt.morphColors!==xe||Kt.toneMapping!==nn||Kt.morphTargetsCount!==Ae)&&(De=!0):(De=!0,Kt.__version=tt.version);let Jn=Kt.currentProgram;De===!0&&(Jn=bi(tt,X,q));let Ni=!1,Dn=!1,Gn=!1;const We=Jn.getUniforms(),Un=Kt.uniforms;if(St.useProgram(Jn.program)&&(Ni=!0,Dn=!0,Gn=!0),tt.id!==_&&(_=tt.id,Dn=!0),Ni||E!==P){St.buffers.depth.getReversed()?(Q.copy(P.projectionMatrix),Qm(Q),tg(Q),We.setValue(I,"projectionMatrix",Q)):We.setValue(I,"projectionMatrix",P.projectionMatrix),We.setValue(I,"viewMatrix",P.matrixWorldInverse);const En=We.map.cameraPosition;En!==void 0&&En.setValue(I,Et.setFromMatrixPosition(P.matrixWorld)),Dt.logarithmicDepthBuffer&&We.setValue(I,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&We.setValue(I,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,Dn=!0,Gn=!0)}if(q.isSkinnedMesh){We.setOptional(I,q,"bindMatrix"),We.setOptional(I,q,"bindMatrixInverse");const Rn=q.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),We.setValue(I,"boneTexture",Rn.boneTexture,U))}q.isBatchedMesh&&(We.setOptional(I,q,"batchingTexture"),We.setValue(I,"batchingTexture",q._matricesTexture,U),We.setOptional(I,q,"batchingIdTexture"),We.setValue(I,"batchingIdTexture",q._indirectTexture,U),We.setOptional(I,q,"batchingColorTexture"),q._colorsTexture!==null&&We.setValue(I,"batchingColorTexture",q._colorsTexture,U));const wn=Y.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&re.update(q,Y,Jn),(Dn||Kt.receiveShadow!==q.receiveShadow)&&(Kt.receiveShadow=q.receiveShadow,We.setValue(I,"receiveShadow",q.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Un.envMap.value=Ot,Un.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&X.environment!==null&&(Un.envMapIntensity.value=X.environmentIntensity),Dn&&(We.setValue(I,"toneMappingExposure",x.toneMappingExposure),Kt.needsLights&&wi(Un,Gn),_t&&tt.fog===!0&&At.refreshFogUniforms(Un,_t),At.refreshMaterialUniforms(Un,tt,V,$,d.state.transmissionRenderTarget[P.id]),pc.upload(I,Er(Kt),Un,U)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(pc.upload(I,Er(Kt),Un,U),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&We.setValue(I,"center",q.center),We.setValue(I,"modelViewMatrix",q.modelViewMatrix),We.setValue(I,"normalMatrix",q.normalMatrix),We.setValue(I,"modelMatrix",q.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const Rn=tt.uniformsGroups;for(let En=0,ji=Rn.length;En<ji;En++){const Zi=Rn[En];W.update(Zi,Jn),W.bind(Zi,Jn)}}return Jn}function wi(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function Ei(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(P,X,Y){zt.get(P.texture).__webglTexture=X,zt.get(P.depthTexture).__webglTexture=Y;const tt=zt.get(P);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Y===void 0,tt.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,X){const Y=zt.get(P);Y.__webglFramebuffer=X,Y.__useDefaultFramebuffer=X===void 0};const ii=I.createFramebuffer();this.setRenderTarget=function(P,X=0,Y=0){L=P,w=X,A=Y;let tt=!0,q=null,_t=!1,Pt=!1;if(P){const Ot=zt.get(P);if(Ot.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(I.FRAMEBUFFER,null),tt=!1;else if(Ot.__webglFramebuffer===void 0)U.setupRenderTarget(P);else if(Ot.__hasExternalTextures)U.rebindTextures(P,zt.get(P.texture).__webglTexture,zt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ee=P.depthTexture;if(Ot.__boundDepthTexture!==ee){if(ee!==null&&zt.has(ee)&&(P.width!==ee.image.width||P.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(P)}}const fe=P.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(Pt=!0);const pe=zt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(pe[X])?q=pe[X][Y]:q=pe[X],_t=!0):P.samples>0&&U.useMultisampledRTT(P)===!1?q=zt.get(P).__webglMultisampledFramebuffer:Array.isArray(pe)?q=pe[Y]:q=pe,N.copy(P.viewport),z.copy(P.scissor),D=P.scissorTest}else N.copy(st).multiplyScalar(V).floor(),z.copy(gt).multiplyScalar(V).floor(),D=Xt;if(Y!==0&&(q=ii),St.bindFramebuffer(I.FRAMEBUFFER,q)&&tt&&St.drawBuffers(P,q),St.viewport(N),St.scissor(z),St.setScissorTest(D),_t){const Ot=zt.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ot.__webglTexture,Y)}else if(Pt){const Ot=zt.get(P.texture),fe=X;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ot.__webglTexture,Y,fe)}else if(P!==null&&Y!==0){const Ot=zt.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ot.__webglTexture,Y)}_=-1},this.readRenderTargetPixels=function(P,X,Y,tt,q,_t,Pt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=zt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pt!==void 0&&(Wt=Wt[Pt]),Wt){St.bindFramebuffer(I.FRAMEBUFFER,Wt);try{const Ot=P.texture,fe=Ot.format,pe=Ot.type;if(!Dt.textureFormatReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-tt&&Y>=0&&Y<=P.height-q&&I.readPixels(X,Y,tt,q,me.convert(fe),me.convert(pe),_t)}finally{const Ot=L!==null?zt.get(L).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(P,X,Y,tt,q,_t,Pt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=zt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pt!==void 0&&(Wt=Wt[Pt]),Wt){const Ot=P.texture,fe=Ot.format,pe=Ot.type;if(!Dt.textureFormatReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=P.width-tt&&Y>=0&&Y<=P.height-q){St.bindFramebuffer(I.FRAMEBUFFER,Wt);const ee=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ee),I.bufferData(I.PIXEL_PACK_BUFFER,_t.byteLength,I.STREAM_READ),I.readPixels(X,Y,tt,q,me.convert(fe),me.convert(pe),0);const ne=L!==null?zt.get(L).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,ne);const xe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Jm(I,xe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ee),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,_t),I.deleteBuffer(ee),I.deleteSync(xe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,X=null,Y=0){P.isTexture!==!0&&(no("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,P=arguments[1]);const tt=Math.pow(2,-Y),q=Math.floor(P.image.width*tt),_t=Math.floor(P.image.height*tt),Pt=X!==null?X.x:0,Wt=X!==null?X.y:0;U.setTexture2D(P,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,Pt,Wt,q,_t),St.unbindTexture()};const xs=I.createFramebuffer(),si=I.createFramebuffer();this.copyTextureToTexture=function(P,X,Y=null,tt=null,q=0,_t=null){P.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,P=arguments[1],X=arguments[2],_t=arguments[3]||0,Y=null),_t===null&&(q!==0?(no("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=q,q=0):_t=0);let Pt,Wt,Ot,fe,pe,ee,ne,xe,nn;const te=P.isCompressedTexture?P.mipmaps[_t]:P.image;if(Y!==null)Pt=Y.max.x-Y.min.x,Wt=Y.max.y-Y.min.y,Ot=Y.isBox3?Y.max.z-Y.min.z:1,fe=Y.min.x,pe=Y.min.y,ee=Y.isBox3?Y.min.z:0;else{const wn=Math.pow(2,-q);Pt=Math.floor(te.width*wn),Wt=Math.floor(te.height*wn),P.isDataArrayTexture?Ot=te.depth:P.isData3DTexture?Ot=Math.floor(te.depth*wn):Ot=1,fe=0,pe=0,ee=0}tt!==null?(ne=tt.x,xe=tt.y,nn=tt.z):(ne=0,xe=0,nn=0);const Ae=me.convert(X.format),Kt=me.convert(X.type);let dn;X.isData3DTexture?(U.setTexture3D(X,0),dn=I.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(U.setTexture2DArray(X,0),dn=I.TEXTURE_2D_ARRAY):(U.setTexture2D(X,0),dn=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,X.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,X.unpackAlignment);const De=I.getParameter(I.UNPACK_ROW_LENGTH),Jn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ni=I.getParameter(I.UNPACK_SKIP_PIXELS),Dn=I.getParameter(I.UNPACK_SKIP_ROWS),Gn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,te.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,te.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,fe),I.pixelStorei(I.UNPACK_SKIP_ROWS,pe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ee);const We=P.isDataArrayTexture||P.isData3DTexture,Un=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){const wn=zt.get(P),Rn=zt.get(X),En=zt.get(wn.__renderTarget),ji=zt.get(Rn.__renderTarget);St.bindFramebuffer(I.READ_FRAMEBUFFER,En.__webglFramebuffer),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,ji.__webglFramebuffer);for(let Zi=0;Zi<Ot;Zi++)We&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.get(P).__webglTexture,q,ee+Zi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.get(X).__webglTexture,_t,nn+Zi)),I.blitFramebuffer(fe,pe,Pt,Wt,ne,xe,Pt,Wt,I.DEPTH_BUFFER_BIT,I.NEAREST);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(q!==0||P.isRenderTargetTexture||zt.has(P)){const wn=zt.get(P),Rn=zt.get(X);St.bindFramebuffer(I.READ_FRAMEBUFFER,xs),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,si);for(let En=0;En<Ot;En++)We?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wn.__webglTexture,q,ee+En):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,wn.__webglTexture,q),Un?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Rn.__webglTexture,_t,nn+En):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Rn.__webglTexture,_t),q!==0?I.blitFramebuffer(fe,pe,Pt,Wt,ne,xe,Pt,Wt,I.COLOR_BUFFER_BIT,I.NEAREST):Un?I.copyTexSubImage3D(dn,_t,ne,xe,nn+En,fe,pe,Pt,Wt):I.copyTexSubImage2D(dn,_t,ne,xe,fe,pe,Pt,Wt);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Un?P.isDataTexture||P.isData3DTexture?I.texSubImage3D(dn,_t,ne,xe,nn,Pt,Wt,Ot,Ae,Kt,te.data):X.isCompressedArrayTexture?I.compressedTexSubImage3D(dn,_t,ne,xe,nn,Pt,Wt,Ot,Ae,te.data):I.texSubImage3D(dn,_t,ne,xe,nn,Pt,Wt,Ot,Ae,Kt,te):P.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,_t,ne,xe,Pt,Wt,Ae,Kt,te.data):P.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,_t,ne,xe,te.width,te.height,Ae,te.data):I.texSubImage2D(I.TEXTURE_2D,_t,ne,xe,Pt,Wt,Ae,Kt,te);I.pixelStorei(I.UNPACK_ROW_LENGTH,De),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Jn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ni),I.pixelStorei(I.UNPACK_SKIP_ROWS,Dn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Gn),_t===0&&X.generateMipmaps&&I.generateMipmap(dn),St.unbindTexture()},this.copyTextureToTexture3D=function(P,X,Y=null,tt=null,q=0){return P.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,tt=arguments[1]||null,P=arguments[2],X=arguments[3],q=arguments[4]||0),no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,X,Y,tt,q)},this.initRenderTarget=function(P){zt.get(P).__webglFramebuffer===void 0&&U.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?U.setTextureCube(P,0):P.isData3DTexture?U.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?U.setTexture2DArray(P,0):U.setTexture2D(P,0),St.unbindTexture()},this.resetState=function(){w=0,A=0,L=null,St.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}}const ra=[125.6,36.2],on=1200,Pi=600,On=3,vi=on*On,$h="샘플시",qp=["가람구","나래구","다온구","라온구","마루구","바름구","새솔구","아라구","자람구"],Yr=8,Id=2019,iM=2025,Yp=110574,jp=111320*Math.cos(ra[1]*Math.PI/180);function mn(n,t){return[Number((ra[0]+n/jp).toFixed(7)),Number((ra[1]+t/Yp).toFixed(7))]}function Zp(n,t){return[(n-ra[0])*jp,(t-ra[1])*Yp]}function Hc(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Or(n,t,e,i){return[[mn(n,t),mn(e,t),mn(e,i),mn(n,i),mn(n,t)]]}function nc(n){return qp[n]}function sM(n,t){return`${qp[n].slice(0,2)}${t+1}동`}const Ld=400,oM=760;function rM(n,t){const[e,i]=Zp(n,t),s=[{e:3e3,n:3e3,h:140,r:380},{e:2650,n:2700,h:85,r:260}];let o=6+.0022*(e+i);for(const c of s){const l=(e-c.e)**2+(i-c.n)**2;o+=c.h*Math.exp(-l/(2*c.r*c.r))}const r=Math.max(0,-e,e-vi,-i,i-vi),a=r>=Ld?0:.5+.5*Math.cos(Math.PI*r/Ld);return Math.max(0,o*a)}const Dd=["주거","주거","주거","상업","업무","공공"];function aM(n=20261218){const t=Hc(n),e=[],i=[],s=[],o=[],r=[];for(let g=0;g<On;g++)for(let d=0;d<On;d++){const y=g*On+d,M=d*on,x=g*on;e.push({type:"Feature",id:`GU-${y+1}`,geometry:{type:"Polygon",coordinates:Or(M,x,M+on,x+on)},properties:{kind:"gu",name:nc(y),city:$h,areaKm2:(on/1e3)**2}});const T=mn(M+on/2,x+on/2);r.push({name:`${nc(y)} 중심`,kind:"행정구역",lon:T[0],lat:T[1]});for(let w=0;w<2;w++)for(let A=0;A<2;A++){const L=w*2+A,_=M+A*Pi,E=x+w*Pi,N=sM(y,L);i.push({type:"Feature",id:`DONG-${y+1}-${L+1}`,geometry:{type:"Polygon",coordinates:Or(_,E,_+Pi,E+Pi)},properties:{kind:"dong",name:N,gu:nc(y),city:$h}});const z=mn(_+Pi/2,E+Pi/2);if(r.push({name:N,kind:"행정구역",lon:z[0],lat:z[1]}),y!==Yr)for(let D=0;D<5;D++)for(let O=0;O<5;O++){if(t()<.42)continue;const G=104,F=_+40+O*G,$=E+40+D*G,V=22+t()*52,et=18+t()*48,j=Dd[Math.floor(t()*Dd.length)],st=j==="업무"?8+Math.floor(t()*22):j==="상업"?3+Math.floor(t()*10):2+Math.floor(t()*18),gt=t()<.72?1985+Math.floor(t()*34):Id+Math.floor(t()*(iM-Id+1)),Xt=String(o.length+1).padStart(4,"0");o.push({type:"Feature",id:`BLD-${Xt}`,geometry:{type:"Polygon",coordinates:Or(F,$,F+V,$+et)},properties:{kind:"building",name:`샘플 건물 ${Xt}`,use:j,floors:st,heightM:Number((st*3.3).toFixed(1)),builtYear:gt,gu:nc(y),dong:N}})}}}const a=Yr%On*on,c=Math.floor(Yr/On)*on;s.push({type:"Feature",id:"PARK-1",geometry:{type:"Polygon",coordinates:Or(a+30,c+30,a+on-30,c+on-30)},properties:{kind:"park",name:"샘플산 근린공원",areaM2:(on-60)**2}});for(const[g,d,y]of[[2,1500,300],[3,300,1500]])s.push({type:"Feature",id:`PARK-${g}`,geometry:{type:"Polygon",coordinates:Or(d,y,d+160,y+120)},properties:{kind:"park",name:`샘플 소공원 ${g-1}`,areaM2:19200}});const l=mn(3e3,3e3);r.push({name:"샘플산 정상",kind:"지형",lon:l[0],lat:l[1]});const h=[],u=[];for(let g=0;g<=On*2;g++){const d=g*Pi,y=g%2===0,M=y?h:u,x=T=>({kind:"road",name:`${y?"샘플대로":"샘플로"} ${T}${g+1}`,roadClass:y?"대로":"중로",widthM:y?30:15});M.push({type:"Feature",id:`ROAD-EW-${g+1}`,geometry:{type:"LineString",coordinates:[mn(0,d),mn(vi,d)]},properties:x("동서")}),M.push({type:"Feature",id:`ROAD-NS-${g+1}`,geometry:{type:"LineString",coordinates:[mn(d,0),mn(d,vi)]},properties:x("남북")})}const p=[],f=[],m=[];for(let g=0;g<=On*2;g++)for(let d=0;d<=On*2;d++){if(t()<.45)continue;const y=String(p.length+1).padStart(3,"0");p.push({type:"Feature",id:`CCTV-${y}`,geometry:{type:"Point",coordinates:mn(g*Pi+8,d*Pi+8)},properties:{kind:"cctv",name:`샘플 CCTV ${y}`,purpose:t()<.5?"방범":"교통",installedYear:2012+Math.floor(t()*13)}})}for(let g=0;g<70;g++){const d=t()<.5,y=Math.floor(t()*(On*2+1))*Pi,M=30+t()*(vi-60),x=String(g+1).padStart(3,"0");f.push({type:"Feature",id:`HYD-${x}`,geometry:{type:"Point",coordinates:d?mn(y+12,M):mn(M,y+12)},properties:{kind:"hydrant",name:`샘플 소화전 ${x}`,type:t()<.7?"지상식":"지하식"}})}for(let g=0;g<=On;g++)for(let d=300;d<vi;d+=600){const y=g*on;for(const[M,x,T]of[[y+18,d,"남북"],[d,y+18,"동서"]]){const w=String(m.length+1).padStart(3,"0");m.push({type:"Feature",id:`BUS-${w}`,geometry:{type:"Point",coordinates:mn(M,x)},properties:{kind:"busStop",name:`샘플 정류장 ${w}`,road:`샘플대로 ${T}${g*2+1}`}}),m.length%6===1&&r.push({name:`샘플 정류장 ${w}`,kind:"정류장",lon:mn(M,x)[0],lat:mn(M,x)[1]})}}const v=g=>({type:"FeatureCollection",features:g});return{gu:v(e),dong:v(i),roadMajor:v(h),roadMinor:v(u),building:v(o),cctv:v(p),hydrant:v(f),busStop:v(m),park:v(s),land:v([cM()]),places:r}}function ma(n){return(vi/2+oM)/(Math.abs(Math.cos(n))**6+Math.abs(Math.sin(n))**6)**.16666666666666666+90*Math.sin(3*n+1)+60*Math.sin(7*n+2)+30*Math.sin(13*n)}function cM(){const n=vi/2,t=[],e=144;for(let i=0;i<e;i++){const s=i/e*Math.PI*2,o=ma(s);t.push(mn(n+o*Math.cos(s),n+o*Math.sin(s)))}return t.push(t[0]),{type:"Feature",id:"LAND-1",geometry:{type:"Polygon",coordinates:[t]},properties:{kind:"land",name:`${$h} 본섬`}}}mn(vi/2,vi/2);const Qn=6,aa=vi/2,Ud=4,Ve=-.35;function Vc(n,t){return[(n-aa)/Qn,-(t-aa)/Qn]}function Kp(n,t){return[n*Qn+aa,-t*Qn+aa]}function lM(n,t){const e=Math.atan2(-t,n);return ma(e)/Qn}function yr(n,t){return lM(n,t)-Math.hypot(n,t)}function Jp(n,t){const e=Math.min(1,Math.max(0,t/14)),i=.25+e*.35,s=Math.max(n,i)*e+(1-e)*i;return t>=0?s:Math.max(-4,Ve-.1+t*.35)}function Lf(n,t){const[e,i]=Kp(n,t),[s,o]=mn(e,i);return Jp(rM(s,o)/Qn,yr(n,t))}const Hn={x:0,z:668};function Df(n){return 152+16*Math.sin(3*n+1.1)+9*Math.sin(5*n+.4)}function us(n,t){const e=n-Hn.x,i=t-Hn.z;return Df(Math.atan2(-i,e))-Math.hypot(e,i)}const gn={x:30,z:770,h:13,r:38},Fe={x:-60,z:665,rx:17,rz:12};function Gc(n,t){return(1-Math.hypot((n-Fe.x)/Fe.rx,(t-Fe.z)/Fe.rz))*Math.min(Fe.rx,Fe.rz)}function ca(n,t){const e=(n-gn.x)**2+(t-gn.z)**2,i=1+gn.h*Math.exp(-e/(2*gn.r*gn.r)),s=Gc(n,t),o=s>-1?Math.min(1,(s+1)/3)*.9:0;return Jp(i,us(n,t))-o}const Jt={x:0,z0:398,z1:532,half:6.5};function Uf(n,t){return t<Jt.z0||t>Jt.z1?-1/0:Jt.half-Math.abs(n-Jt.x)}const Nd=Lf(Jt.x,Jt.z0),hM=ca(Jt.x,Jt.z1);function Hr(n){const t=Math.min(1,Math.max(0,(n-Jt.z0)/(Jt.z1-Jt.z0)));return Nd+(hM-Nd)*t+2.4*Math.sin(Math.PI*t)}const In={x:72,z0:404,z1:570,half:4.5};let Qp=!1;function Gl(n){Qp=n}function Nf(n,t){return!Qp||t<In.z0||t>In.z1?-1/0:In.half-Math.abs(n-In.x)}const t0=Ve+.3,Is={water:{name:"물 위",x:-206,z:668,hx:42,hz:26,y:Ve+.05,spawn:[-171,668]},ship:{name:"배 위",x:230,z:668,hx:8.5,hz:4.6,y:Ve+2,spawn:[226,668]},belly:{name:"물고기 뱃속",x:420,z:668,hx:21,hz:7.5,y:Ve+.6,spawn:[404,668]}};let ks=null;function fM(n){ks=n}function Wl(){return ks}function zf(n,t){if(!ks)return-1/0;const e=Is[ks];return Math.min(e.hx-Math.abs(n-e.x),e.hz-Math.abs(t-e.z))}function e0(n,t){return Math.max(yr(n,t),us(n,t),Uf(n,t),Nf(n,t),zf(n,t))}function Ht(n,t){if(Uf(n,t)>-1.5)return Hr(t);const e=us(n,t)>yr(n,t)?ca(n,t):Lf(n,t);return Nf(n,t)>-1.5?Math.max(e,t0):ks&&zf(n,t)>0?Is[ks].y:e}function ic(n,t){if(Uf(n,t)>0)return"돌다리";if(Nf(n,t)>0&&yr(n,t)<=0&&us(n,t)<=0)return"바닷길";if(us(n,t)>0)return"한옥 마을";if(ks&&zf(n,t)>0)return Is[ks].name;if(yr(n,t)<=0)return"바다";if(Math.abs(n)<100&&Math.abs(t)<100)return"프로젝트 캠퍼스";const e=Vc(3e3,3e3);return Math.hypot(n-e[0],t-e[1])<85?"전망 언덕":Math.abs(n)<300&&Math.abs(t)<300?"샘플시 도심":"바닷가"}const Xl="https://duduri97.github.io/",er=Vc(3e3,3e3),Ue=[{key:"twin",no:1,emoji:"🏙️",name:b("3D 디지털 트윈"),place:b("관제센터"),line:b("설비 1만 대와 땅속 관로를 2D 지도와 3D로 함께 봐요."),stat:b("설비 10,000대 · Draw Call 1회"),href:`${Xl}realtime-3d-twin/?from=world#preset=subsurface`,repo:"realtime-3d-twin",x:-52,z:-50,hx:11,hz:8,door:[-52,-36]},{key:"qa",no:2,emoji:"✅",name:b("공간데이터 QA"),place:b("검수소"),line:b("꼬인 도형을 찾아 고치고, 검사를 통과한 버전만 배포해요."),stat:b("면적 왜곡 +59.1% 보정"),href:`${Xl}spatial-data-qa/?from=world`,repo:"spatial-data-qa",x:52,z:-50,hx:9,hz:7,door:[52,-37]},{key:"api",no:3,emoji:"⚡",name:b("공간 OpenAPI"),place:b("타일 공장"),line:b("지도 타일과 공간분석을 API로 내주는 게이트웨이예요."),stat:b("벡터 타일 11,182 TPS"),href:"https://github.com/duduri97/spatial-openapi-sdk",repo:"spatial-openapi-sdk",x:-52,z:52,hx:10,hz:8,door:[-52,38]},{key:"sql",no:4,emoji:"🐘",name:b("SQL 튜닝 실험실"),place:b("도서관"),line:b("느린 조회를 실행계획으로 찾아 인덱스로 줄여요."),stat:b("읽은 버퍼 281 → 23"),href:"https://github.com/duduri97/sql-tuning-lab",repo:"sql-tuning-lab",x:52,z:52,hx:10,hz:7,door:[52,39]},{key:"map",no:5,emoji:"🗺️",name:b("2D·3D 지도 뷰어"),place:b("언덕 위 전망대"),line:b("이 섬을 2D 지도와 3D 지형으로 오가며 봐요. 같은 섬이에요!"),stat:b("2D ↔ 3D 전환 · 위치 그대로"),href:`${Xl}spatial-map-viewer/?from=world`,repo:"spatial-map-viewer",x:er[0],z:er[1],hx:3.2,hz:3.2,door:[er[0]-7,er[1]+7]}],uM=[0,26],Wi=16,dM=4.5;function qh(n,t,e,i){const s=i[0]-e[0],o=i[1]-e[1],r=Math.max(0,Math.min(1,((n-e[0])*s+(t-e[1])*o)/(s*s+o*o)));return Math.hypot(n-(e[0]+r*s),t-(e[1]+r*o))}function pM(n,t){return Math.min(...Ue.map(e=>qh(n,t,[0,0],e.door)))}function zd(n,t,e){const i=Ue.find(r=>r.key===e);if(!i)return[];if(qh(n,t,[0,0],i.door)<3||Math.hypot(n-i.door[0],t-i.door[1])<12)return[i.door];const s=Ue.find(r=>qh(n,t,[0,0],r.door)<3),o=[];return!s&&Math.hypot(n,t)>Wi&&o.push(mM(n,t)),o.push([0,0],i.door),o}function mM(n,t){let e=[0,0],i=1/0;for(const s of Ue){const[o,r]=s.door,a=Math.max(0,Math.min(1,(n*o+t*r)/(o*o+r*r))),c=[a*o,a*r],l=Math.hypot(n-c[0],t-c[1]);l<i&&(i=l,e=c)}return e}function gM(n,t,e=0){const[i,s]=Kp(n,t),o=Ud%On,r=Math.floor(Ud/On);return i>o*on-e&&i<(o+1)*on+e&&s>r*on-e&&s<(r+1)*on+e}function Fd(n){const t=n.map(([c,l])=>Vc(...Zp(c,l))),e=t.map(c=>c[0]),i=t.map(c=>c[1]),s=Math.min(...e),o=Math.max(...e),r=Math.min(...i),a=Math.max(...i);return{x:(s+o)/2,z:(r+a)/2,hx:(o-s)/2,hz:(a-r)/2}}function Od(n,t,e,i=0){return e.some(s=>{const o=s.horizontal?t:n,r=s.horizontal?n:t;return Math.abs(o-s.at)<s.width/2+i&&r>s.from-i&&r<s.to+i})}function xM(n=20261218){const t=aM(n),e=[];for(const f of t.building.features){if(f.geometry.type!=="Polygon")continue;const m=Fd(f.geometry.coordinates[0]);if(gM(m.x,m.z,0))continue;const v=Math.max(1.2,f.properties.heightM/Qn);e.push({...m,height:v,base:Ht(m.x,m.z)-.2,use:f.properties.use})}const i=[],s=vi/Qn/2;for(let f=0;f<=On*2;f++){const m=(f*Pi-aa)/Qn,v=f%2===0,g=(v?30:15)/Qn,d=on/2/Qn,y=Math.abs(m)<1?[[-s,-d],[d,s]]:[[-s,s]];for(const[M,x]of y)i.push({horizontal:!0,at:-m,from:M,to:x,width:g,major:v}),i.push({horizontal:!1,at:m,from:M,to:x,width:g,major:v})}const o=t.park.features.filter(f=>f.geometry.type==="Polygon").map(f=>Fd(f.geometry.coordinates[0])),r=[],a=Hc(n+7),c=(f,m)=>Od(f,m,i,1.2)||Math.hypot(f,m)<Wi+3||Math.abs(f)<7&&m>0&&m<48||pM(f,m)<dM||Ue.some(v=>Math.abs(f-v.x)<v.hx+4&&Math.abs(m-v.z)<v.hz+4)||e.some(v=>Math.abs(f-v.x)<v.hx+1.2&&Math.abs(m-v.z)<v.hz+1.2),l=(f,m,v)=>{yr(f,m)<3||c(f,m)||r.push({x:f,z:m,y:Ht(f,m),scale:v,kind:a()<.6?0:1})},h=Yr%On*on,u=Math.floor(Yr/On)*on;for(let f=0;f<900;f++){const[m,v]=Vc(h+40+a()*(on-80),u+40+a()*(on-80));Math.hypot(m-er[0],v-er[1])<12||l(m,v,.8+a()*.9)}for(let f=0;f<260;f++){const m=(a()-.5)*190,v=(a()-.5)*190;l(m,v,.7+a()*.6)}for(let f=0;f<900;f++){const m=a()*Math.PI*2,v=ma(m)/Qn*(.62+a()*.33),g=v*Math.cos(m),d=-v*Math.sin(m);Math.abs(g)<s+4&&Math.abs(d)<s+4||l(g,d,.8+a()*.8)}for(const f of i.filter(m=>m.major))for(let m=f.from+6;m<f.to-6;m+=9){const v=f.width/2+1.6;for(const g of[-1,1]){const d=f.horizontal?m:f.at+g*v,y=f.horizontal?f.at+g*v:m;Od(d,y,i,.4)||l(d,y,.55+a()*.25)}}const p=(f,m,v)=>Math.abs(f-Jt.x)<7+v&&m>40&&m<Jt.z0+6;return{buildings:e.filter(f=>!p(f.x,f.z,f.hx+1)),trees:r.filter(f=>!p(f.x,f.z,1)),roads:i,parks:o}}function _M(n,t,e=9){let i=null,s=1/0;for(const o of Ue){const r=Math.max(0,Math.abs(n-o.x)-o.hx),a=Math.max(0,Math.abs(t-o.z)-o.hz),c=Math.hypot(r,a);c<e&&c<s&&(i=o,s=c)}return i}const n0=9,i0=19,vM=9.5,yM=26,MM=.65,SM=2.5,bM=1.6;class kd{constructor(t,e=20){this.boxes=t,this.cell=e;for(const i of t)for(const s of this.keysFor(i.x-i.hx,i.z-i.hz,i.x+i.hx,i.z+i.hz)){const o=this.cells.get(s);o?o.push(i):this.cells.set(s,[i])}}cells=new Map;keysFor(t,e,i,s){const o=[];for(let r=Math.floor(t/this.cell);r<=Math.floor(i/this.cell);r++)for(let a=Math.floor(e/this.cell);a<=Math.floor(s/this.cell);a++)o.push(`${r},${a}`);return o}near(t,e,i){const s=new Set;for(const o of this.keysFor(t-i,e-i,t+i,e+i))for(const r of this.cells.get(o)??[])s.add(r);return[...s]}get size(){return this.boxes.length}}function wM(n,t,e,i){const s=Math.max(0,Math.abs(n-i.x)-i.hx),o=Math.max(0,Math.abs(t-i.z)-i.hz);return s*s+o*o<e*e}function EM(n,t){return e0(n,t)<SM||Gc(n,t)>-.8}function uo(n,t,e,i=MM){return EM(n,t)?!0:e.near(n,t,i+1).some(s=>wM(n,t,i,s))}function qo(n,t){return{x:n,z:t,y:Ht(n,t),vy:0,heading:Math.PI,grounded:!0,moving:!1,running:!1}}function TM(n){let t=n.forward,e=n.right;const i=Math.hypot(t,e);if(i<.05)return[0,0];i>1&&(t/=i,e/=i);const s=n.run?i0:n0,o=-Math.sin(n.yaw),r=-Math.cos(n.yaw),a=Math.cos(n.yaw),c=-Math.sin(n.yaw);return[(o*t+a*e)*s,(r*t+c*e)*s]}function AM(n,t,e,i,s,o){const r={...n},a=(u,p)=>{if(uo(u,p,o))return!1;const f=Math.hypot(u-r.x,p-r.z),m=Ht(u,p)-Ht(r.x,r.z);return r.grounded&&f>0&&m/f>bM?!1:(r.x=u,r.z=p,!0)},c=t!==0&&a(r.x+t*s,r.z),l=e!==0&&a(r.x,r.z+e*s);r.moving=c||l,Math.hypot(t,e)>.1&&(r.heading=Math.atan2(t,e));const h=Ht(r.x,r.z);return i&&r.grounded&&(r.vy=vM,r.grounded=!1),r.grounded?r.y-h>.6?r.grounded=!1:r.y=h:(r.vy-=yM*s,r.y+=r.vy*s,r.y<=h&&(r.y=h,r.vy=0,r.grounded=!0)),r}function RM(n,t,e){const i=t[0]-n.x,s=t[1]-n.z,o=Math.hypot(i,s);if(o<.8)return null;const r=Math.min(e?i0:n0,o*4);return[i/o*r,s/o*r]}const Yh=new Map;function CM(n){const t=String(n);let e=Yh.get(t);return e||Yh.set(t,e=new Ge({vertexColors:!0,side:n})),e}const s0=n=>Yh.get(String(n.side))===n;function jh(n){return s0(n)?!0:n.type==="MeshLambertMaterial"&&!n.name&&!n.map&&!n.transparent&&!n.flatShading&&!n.vertexColors&&n.alphaTest===0&&!n.emissiveMap&&(n.emissive.getHex()===0||n.emissiveIntensity===0)}function PM(n){return jh(n)?`plain|${n.side}`:n.type!=="MeshLambertMaterial"||n.name||n.map||n.emissiveMap||n.vertexColors?n.uuid:[n.color.getHex(),n.emissive.getHex(),n.emissiveIntensity,n.side,n.transparent,n.opacity,n.depthWrite,n.flatShading].join("|")}function IM(n){var m,v;let t=0,e=0;for(const{mesh:g}of n.parts){const{position:d}=g.geometry.attributes;t+=d.count,e+=((m=g.geometry.index)==null?void 0:m.count)??d.count}const i=!n.plain&&!!n.material.map,s=new Float32Array(t*3),o=new Float32Array(t*3),r=n.plain?new Float32Array(t*3):null,a=i?new Float32Array(t*2):null,c=t>65535?new Uint32Array(e):new Uint16Array(e),l=new k,h=new ve;let u=0,p=0;for(const{mesh:g,matrix:d}of n.parts){const y=g.geometry,M=y.attributes.position,x=y.attributes.normal;h.getNormalMatrix(d);const T=g.material.color,w=s0(g.material)?y.attributes.color:null;for(let _=0;_<M.count;_++)l.fromBufferAttribute(M,_).applyMatrix4(d).toArray(s,(u+_)*3),l.fromBufferAttribute(x,_).applyMatrix3(h).normalize().toArray(o,(u+_)*3),r&&w?r.set([w.getX(_),w.getY(_),w.getZ(_)],(u+_)*3):r&&T.toArray(r,(u+_)*3),a&&a.set([y.attributes.uv.getX(_),y.attributes.uv.getY(_)],(u+_)*2);const A=d.determinant()<0,L=((v=y.index)==null?void 0:v.count)??M.count;for(let _=0;_<L;_++){const E=A?_-_%3+(2-_%3):_;c[p+_]=u+(y.index?y.index.getX(E):E)}u+=M.count,p+=L}const f=new un;return f.setAttribute("position",new An(s,3)),f.setAttribute("normal",new An(o,3)),r&&f.setAttribute("color",new An(r,3)),a&&f.setAttribute("uv",new An(a,2)),f.setIndex(new An(c,1)),f}const Bd=new Map;function kt(n,{keep:t=[],key:e}={}){const i=new Set(t),s=new Map,o=[],r=(c,l)=>{for(const h of c.children){if(i.has(h))continue;if(!h.visible)throw new Error("bake: a hidden part would be shown for good, keep it instead");h.updateMatrix();const u=l.clone().multiply(h.matrix);r(h,u);const p=h;if(!p.isMesh||h.isInstancedMesh)continue;const f=p.material,m=`${PM(f)}|${p.castShadow}|${p.receiveShadow}|${p.renderOrder}`;let v=s.get(m);v||s.set(m,v={plain:jh(f),material:jh(f)?CM(f.side):f,parts:[]}),v.parts.push({mesh:p,matrix:u}),o.push(h)}};r(n,new Se);let a=e?Bd.get(e):void 0;a||(a=[...s.values()].map(IM),e&&Bd.set(e,a));for(const c of o){if(LM(c,i))throw new Error("bake: a kept part hangs below a merged one");c.removeFromParent()}return[...s.values()].forEach((c,l)=>{const h=c.parts[0].mesh,u=new ce(a[l],c.material);u.castShadow=h.castShadow,u.receiveShadow=h.receiveShadow,u.renderOrder=h.renderOrder,n.add(u)}),o0(n,i),n}function LM(n,t){let e=!1;return n.traverse(i=>e||=t.has(i)),e}function o0(n,t){for(const e of[...n.children])t.has(e)||(o0(e,t),e.type==="Group"&&!e.children.length&&e.removeFromParent())}const Zh=540,Kh="#4f46e5",DM={주거:"#f6efe4",상업:"#fde3cc",업무:"#dfe5ff",공공:"#d6f3e4"};function Ce(n,t={}){return new Ge({color:n,flatShading:!0,...t})}function Re(n,t,e=!0){const i=new ce(n,t);return i.castShadow=e,i.receiveShadow=!0,i}function fi(n,t,e,i){return n.position.set(t,e,i),n}function r0(n,t,e=0,i=0,s=Zh){const o=document.createElement("canvas");o.width=o.height=t;const r=o.getContext("2d"),a=t/(s*2),c=m=>(m-e+s)*a,l=m=>(m-i+s)*a,h=m=>{r.beginPath();for(let v=0;v<=180;v++){const g=v/180*Math.PI*2,d=ma(g)/Qn-m,y=d*Math.cos(g),M=-d*Math.sin(g);v===0?r.moveTo(c(y),l(M)):r.lineTo(c(y),l(M))}r.closePath()};r.fillStyle="#9ed8e6",r.fillRect(0,0,t,t),h(-10),r.fillStyle="#bfe6e6",r.fill(),h(0),r.fillStyle="#f1e3c2",r.fill(),h(9),r.fillStyle="#bfe0a2",r.fill();const u=Ue.find(m=>m.key==="map"),p=r.createRadialGradient(c(u.x),l(u.z),0,c(u.x),l(u.z),110*a);p.addColorStop(0,"#9cc98a"),p.addColorStop(1,"rgba(156, 201, 138, 0)"),r.fillStyle=p,r.fillRect(0,0,t,t),r.fillStyle="#cdeab0";for(const m of n.parks)r.fillRect(c(m.x-m.hx),l(m.z-m.hz),m.hx*2*a,m.hz*2*a);for(const m of n.roads){const v=m.width*a,g=(m.to-m.from)*a,d=m.horizontal?c(m.from):c(m.at)-v/2,y=m.horizontal?l(m.at)-v/2:l(m.from);r.fillStyle="#e7e2d8",m.horizontal?r.fillRect(d,y-2,g,v+4):r.fillRect(d-2,y,v+4,g),r.fillStyle=m.major?"#8d8f99":"#a3a5ad",m.horizontal?r.fillRect(d,y,g,v):r.fillRect(d,y,v,g),m.major&&(r.strokeStyle="#f5f5f4",r.lineWidth=Math.max(1,a*.25),r.setLineDash([a*3,a*3]),r.beginPath(),m.horizontal?(r.moveTo(c(m.from),l(m.at)),r.lineTo(c(m.to),l(m.at))):(r.moveTo(c(m.at),l(m.from)),r.lineTo(c(m.at),l(m.to))),r.stroke(),r.setLineDash([]))}const f="#f1eee8";r.lineCap="round";for(const[m,v]of[[5.2,"#ddd7cc"],[4,f]]){r.strokeStyle=v,r.lineWidth=a*m;for(const g of[...Ue.map(d=>d.door),[Jt.x,Jt.z0+2]])r.beginPath(),r.moveTo(c(0),l(0)),r.lineTo(c(g[0]),l(g[1])),r.stroke()}for(const m of Ue)r.fillStyle="#ddd7cc",r.fillRect(c(m.x-m.hx-3.6),l(m.z-m.hz-3.6),(m.hx+3.6)*2*a,(m.hz+3.6)*2*a),r.fillStyle=f,r.fillRect(c(m.x-m.hx-3),l(m.z-m.hz-3),(m.hx+3)*2*a,(m.hz+3)*2*a);r.fillStyle="#ddd7cc",r.beginPath(),r.arc(c(0),l(0),(Wi+.6)*a,0,Math.PI*2),r.fill(),r.fillStyle=f,r.beginPath(),r.arc(c(0),l(0),Wi*a,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(79, 70, 229, 0.35)",r.lineWidth=a*.35;for(const m of[Wi*.62,Wi-1.4])r.beginPath(),r.arc(c(0),l(0),m*a,0,Math.PI*2),r.stroke();r.fillStyle="rgba(79, 70, 229, 0.22)";for(let m=0;m<4;m++){const v=m*Math.PI/2,g=Wi-1.4;r.beginPath(),r.moveTo(c(Math.cos(v)*g),l(Math.sin(v)*g)),r.lineTo(c(Math.cos(v+.5)*5.5),l(Math.sin(v+.5)*5.5)),r.lineTo(c(Math.cos(v-.5)*5.5),l(Math.sin(v-.5)*5.5)),r.closePath(),r.fill()}return o}function UM(n,t){const i=new fn(Zh*2,Zh*2,360,360);i.rotateX(-Math.PI/2);const s=i.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,Lf(s.getX(a),s.getZ(a)));i.computeVertexNormals();const o=new ni(r0(n,2048));o.colorSpace=Ze,o.anisotropy=t;const r=new ce(i,new Ge({map:o}));return r.receiveShadow=!0,r.name="ground",r}const $l=115;function NM(n,t,e){const i=new fn($l*2,$l*2,92,92);i.rotateX(-Math.PI/2);const s=i.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,Ht(s.getX(a),s.getZ(a))+.05);i.computeVertexNormals();const o=new ni(r0(n,e,0,0,$l));o.colorSpace=Ze,o.anisotropy=t;const r=new ce(i,new Ge({map:o,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return r.receiveShadow=!0,r.name="campus",r}function zM(n){const t=new it;t.name="buildings";const e=n.buildings.length,i=new rn(new vt(1,1,1).translate(0,.5,0),Ce("#ffffff"),e),s=new rn(new vt(1,1,1).translate(0,.5,0),Ce("#ffffff"),e),o=new Se,r=new Qt;n.buildings.forEach((a,c)=>{o.makeScale(a.hx*2,a.height,a.hz*2).setPosition(a.x,a.base,a.z),i.setMatrixAt(c,o),r.set(DM[a.use]??"#f4f4f5"),i.setColorAt(c,r),o.makeScale(a.hx*2+.35,.35,a.hz*2+.35).setPosition(a.x,a.base+a.height,a.z),s.setMatrixAt(c,o),s.setColorAt(c,r.multiplyScalar(.86))});for(const a of[i,s])a.castShadow=!0,a.receiveShadow=!0,t.add(a);return t}function FM(n){const t=new it,e=n.trees,i=e.filter(m=>m.kind===0),s=e.filter(m=>m.kind===1),o=new rn(new Tt(.18,.26,1.4,5).translate(0,.7,0),Ce("#9a7458"),e.length),r=new rn(new tn(1.25,3,7).translate(0,2.7,0),Ce("#ffffff"),i.length),a=new rn(new bo(1.25,0).translate(0,2.3,0),Ce("#ffffff"),s.length),c=new Se,l=new ds,h=new k,u=new k,p=new Qt,f=["#6fb36a","#5ea860","#86c27a","#4f9a5c","#9ccc7e"];e.forEach((m,v)=>{l.setFromAxisAngle(new k(0,1,0),(m.x*13+m.z*7)%6.28),c.compose(u.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),o.setMatrixAt(v,c)}),i.forEach((m,v)=>{l.setFromAxisAngle(new k(0,1,0),m.x*5%6.28),c.compose(u.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),r.setMatrixAt(v,c),r.setColorAt(v,p.set(f[v%f.length]))}),s.forEach((m,v)=>{l.setFromAxisAngle(new k(0,1,0),m.z*5%6.28),c.compose(u.set(m.x,m.y-.1,m.z),l,h.set(m.scale,m.scale*.9,m.scale)),a.setMatrixAt(v,c),a.setColorAt(v,p.set(f[(v+2)%f.length]))});for(const m of[o,r,a])m.castShadow=!0,m.receiveShadow=!0,t.add(m);return t}function OM(){const n=new it,t=new Ge({color:"#ffffff",flatShading:!0,transparent:!0,opacity:.94}),e=new bo(1,1);for(let i=0;i<16;i++){const s=new it,o=4+i%3;for(let c=0;c<o;c++){const l=new ce(e,t),h=5+(i*7+c*3)%5;l.scale.set(h*1.3,h*.75,h),l.position.set(c*6-o*3,c*5%3*1.5,c*7%5-2),s.add(l)}const r=i/16*Math.PI*2,a=140+i*53%260;s.position.set(Math.cos(r)*a,70+i*17%35,Math.sin(r)*a),n.add(s)}for(const i of[...n.children])kt(i);return n.update=(i,s)=>{for(const o of n.children)o.position.x+=s*2.2,o.position.x>520&&(o.position.x=-520)},n}function kM(n){var s;const t=document.createElement("canvas");t.width=640,t.height=144;const e=new ni(t);e.colorSpace=Ze,e.anisotropy=4;const i=()=>{const o=t.getContext("2d");o.clearRect(0,0,t.width,t.height),o.fillStyle="#ffffff",o.beginPath(),o.roundRect(4,4,t.width-8,t.height-8,30),o.fill(),o.lineWidth=6,o.strokeStyle="#e4e4e7",o.stroke(),o.fillStyle=Kh,o.beginPath(),o.arc(78,72,42,0,Math.PI*2),o.fill(),o.fillStyle="#ffffff",o.font="700 50px 'Pretendard Variable', Pretendard, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(String(n.no),78,75),o.fillStyle="#18181b",o.textAlign="left",o.font="800 60px 'Pretendard Variable', Pretendard, sans-serif",o.fillText(n.place.replace(b("언덕 위 "),""),140,76),e.needsUpdate=!0};return i(),(s=document.fonts)==null||s.ready.then(i).catch(()=>{}),e}function ga(n,t,e,i={}){const s=new ce(new fn(7,1.575),new cn({map:kM(t),transparent:!0}));s.position.set(0,i.signY??4,(i.signZ??e)+.08),n.add(s),i.door&&(n.add(fi(Re(new vt(2.4,2.8,.3),Ce(i.door),!1),0,1.4,e)),n.add(fi(Re(new vt(3.2,.25,1.4),Ce("#d4d4d8"),!1),0,3,e+.6)));const o=new Ge({color:"#c7d2fe",emissive:"#818cf8",emissiveIntensity:.25});for(const r of i.windows??[])for(let a=-t.hx+1.8;a<=t.hx-1.8+.01;a+=2.6)Math.abs(a)<2.2&&r<5||n.add(fi(Re(new vt(1.5,1.1,.2),o,!1),a,r,e))}function Ff(n,t,e="#f4f2fb"){return Re(new vt(n.hx*2,t,n.hz*2).translate(0,t/2,0),Ce(e))}function BM(n){const t=new it;t.add(Ff(n,9,"#383d52")),ga(t,n,n.hz,{door:"#a5b4fc",signY:3.9});const e=Re(new vt(n.hx*2+.1,1.6,n.hz*2+.1).translate(0,6.2,0),new Ge({color:"#6366f1",emissive:"#4f46e5",emissiveIntensity:.9}),!1);t.add(e);const i=Re(new jt(2,12,8,0,Math.PI*2,0,Math.PI/2.4),Ce("#e4e4e7"));i.rotation.x=Math.PI*.75,i.position.set(n.hx-4,10.5,-n.hz+3),t.add(i),t.add(fi(Re(new Tt(.2,.2,2),Ce("#a1a1aa")),n.hx-4,9.8,-n.hz+3));const s=new it;s.position.set(-n.hx-7,0,6);const o=Ce("#e9d8b4");for(const[a,c,l,h]of[[12,.6,0,-4],[12,.6,0,4],[.6,8,-6,0],[.6,8,6,0]])s.add(fi(Re(new vt(a,.9,c),o),l,.45,h));return s.add(fi(Re(new vt(11.4,.1,7.4),Ce("#5b4636"),!1),0,.12,0)),["#ef4444","#f59e0b","#3b82f6","#10b981","#a855f7","#64748b"].forEach((a,c)=>{const l=Re(new Tt(.32,.32,13,10),Ce(a));l.rotation.z=Math.PI/2,l.position.set(0,.45+c%2*.2,-3+c*1.2),s.add(l)}),t.add(s),kt(t,{keep:[e,i]}),t.update=a=>{e.material.emissiveIntensity=.75+Math.sin(a*2.4)*.2,i.rotation.y=a*.4},t}function HM(n){const t=new it;t.add(Ff(n,6.5,"#f0fdf4")),ga(t,n,n.hz,{door:"#10b981",windows:[1.6,5.4]}),t.add(fi(Re(new vt(n.hx*2+.6,.6,n.hz*2+.6),Ce("#d9d5ee")),0,6.8,0));const e=new it,i=new Ge({color:"#10b981",emissive:"#059669",emissiveIntensity:.35}),s=Re(new vt(1.2,3.2,.8),i);s.position.set(-1.1,1.4,0),s.rotation.z=Math.PI/4;const o=Re(new vt(1.2,6,.8),i);o.position.set(1.4,2.5,0),o.rotation.z=-Math.PI/6,e.add(s,o),e.position.set(0,7.2,0),t.add(e);const r=Re(new vt(2.6,.7,16),Ce("#3f3f46"));r.position.set(n.hx+3.4,.35,0),t.add(r);const a=[],c=new Tt(.9,.9,.9,6);for(let l=0;l<5;l++){const h=Re(c,Ce("#f97316"));h.position.set(n.hx+3.4,1.2,-7+l*3.5),t.add(h),a.push(h)}return kt(e),kt(t,{keep:[e,...a]}),t.update=l=>{e.rotation.y=Math.sin(l*.8)*.4,a.forEach((h,u)=>{const p=((l*2.2+u*3.5)%17.5+17.5)%17.5-8.75;h.position.z=p;const f=p>0;h.rotation.z=f?0:.6,h.material.color.set(f?"#10b981":"#f97316")})},t}function VM(n){const t=new it;t.add(Ff(n,6,"#eef0f7")),ga(t,n,n.hz,{door:"#4f46e5",windows:[1.6]});const e=new da([new yt(0,0),new yt(5,0),new yt(5,2.6)]),i=new pa(e,{depth:n.hz*2,bevelEnabled:!1}).translate(0,0,-n.hz);for(let l=0;l<4;l++)t.add(fi(Re(i,Ce("#c7cbe0")),-n.hx+l*5,6,0));const s=Re(new Tt(1.1,1.4,9,10),Ce("#4f46e5"));s.position.set(n.hx-3,10,-n.hz+3),t.add(s),kt(t);const o=["#818cf8","#a5b4fc","#6366f1","#c7d2fe"],r=14,a=new rn(new vt(1.5,.18,1.5),Ce("#ffffff"),r);a.receiveShadow=!0,a.frustumCulled=!1;for(let l=0;l<r;l++)a.setColorAt(l,new Qt(o[l%o.length]));t.add(a);const c=new _n;return t.update=l=>{for(let h=0;h<r;h++){const u=((l*.35+h/r)%1+1)%1;c.position.set(n.hx-3+Math.sin(h*2.1+u*3)*u*3,15+u*16,-n.hz+3+Math.cos(h*1.3)*u*3),c.rotation.set(u*2+h,u*3,0),c.scale.setScalar(1-u*.6),c.updateMatrix(),a.setMatrixAt(h,c.matrix)}a.instanceMatrix.needsUpdate=!0},t}function GM(n){const t=new it;t.add(fi(Re(new vt(n.hx*2+2,.8,n.hz*2+2),Ce("#e7e2d8")),0,.4,0)),t.add(fi(Re(new vt(n.hx*2-3,6.5,n.hz*2-3),Ce("#faf7f0")),0,4,-.8)),ga(t,n,n.hz-2.3,{door:"#7c6a58",signY:4.6,signZ:n.hz});for(let c=0;c<6;c++){if(c===2||c===3)continue;const l=Re(new Tt(.45,.5,6.2,10),Ce("#ffffff"));l.position.set(-n.hx+2+c*((n.hx*2-4)/5),3.9,n.hz-.6),t.add(l)}const e=Re(new Tt(.01,n.hx+1.6,3,4,1).rotateY(Math.PI/4).scale(1,1,(n.hz+1.6)/(n.hx+1.6)),Ce("#d9d5ee"));e.position.set(0,8.5,0),t.add(e);const i=new it,s=new Ge({color:"#4f46e5",emissive:"#4338ca",emissiveIntensity:.25}),o=Ce("#a5b4fc"),r=Ce("#d4d4d8"),a=[[0,6,!0],[-2.6,3.6,!0],[2.6,3.6,!0],[-3.6,1.2,!1],[-1.6,1.2,!1],[1.6,1.2,!1],[3.6,1.2,!1]];for(const[c,l,h]of a)i.add(fi(Re(new vt(h?1.6:1.1,.7,.7),h?s:o),c,l,0));for(const[c,l]of[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]]){const h=new k(a[c][0],a[c][1],0),u=new k(a[l][0],a[l][1],0),p=h.distanceTo(u),f=Re(new Tt(.08,.08,p,5),r,!1);f.position.copy(h.clone().add(u).multiplyScalar(.5)),f.quaternion.setFromUnitVectors(new k(0,1,0),u.clone().sub(h).normalize()),i.add(f)}return kt(i),i.position.set(n.hx+5,.8,n.hz-1),t.add(i),kt(t,{keep:[i]}),t.update=c=>{i.rotation.y=Math.sin(c*.5)*.6},t}function WM(n){const t=new it,e=Re(new Tt(.7,1.3,16,10),Ce("#f4f2fb"));e.position.y=8,t.add(e);const i=Re(new Tt(3.2,2.6,1.2,16),Ce("#4f46e5"));i.position.y=16.2,t.add(i);const s=Re(new jn(3.1,.12,6,24),Ce("#e4e4e7"));s.rotation.x=Math.PI/2,s.position.y=17.4,t.add(s);const o=Re(new jt(1.7,16,12),new Ge({color:"#a5b4fc",wireframe:!1}));o.position.y=19;const r=new Ip(new fx(new jt(1.75,10,8)),new Tf({color:"#4338ca"}));o.add(r),t.add(o);const a=Re(new Tt(.25,.35,2.2,8),Ce("#3f3f46"));a.rotation.z=Math.PI/2.6,a.position.set(-5,1.4,4);const c=new it;ga(c,n,0,{signY:2.6});for(const l of[-2.6,2.6])c.add(fi(Re(new Tt(.12,.12,2.2,6),Ce("#a1a1aa")),l,1.1,-.05));return c.position.set(-1.5,0,8.5),c.rotation.y=-Math.PI/4,t.add(c),t.add(a,fi(Re(new Tt(.08,.08,1.4,5),Ce("#71717a")),-5,.7,4)),kt(t,{keep:[o]}),t.update=l=>{o.rotation.y=l*.5},t}function XM(){const n={twin:BM,qa:HM,api:VM,sql:GM,map:WM};return Ue.map(t=>{const e=n[t.key](t);return e.position.set(t.x,Ht(t.x,t.z)-.15,t.z),t.key!=="map"&&t.z>0&&(e.rotation.y=Math.PI),e.name=`landmark-${t.key}`,e})}function $M(){const n=new it,t=Ht(0,0),e=Re(new Tt(4.2,4.6,.8,24),Ce("#e7e2d8"));e.position.set(0,t+.4,0);const i=Re(new Tt(3.7,3.7,.2,24),new Ge({color:"#8fd0ea"}),!1);i.position.set(0,t+.75,0);const s=new it,o=Re(new jt(1.1,16,12),Ce(Kh));o.position.y=2.6;const r=Re(new tn(.8,1.8,16).rotateX(Math.PI),Ce(Kh));r.position.y=1.4;const a=Re(new jt(.42,12,8),Ce("#ffffff"),!1);a.position.set(0,2.6,.85),s.add(o,r,a),s.position.set(0,t+.6,0),n.add(e,i,s);for(let c=0;c<6;c++){const l=c/6*Math.PI*2,h=Re(new vt(2.6,.5,.9),Ce("#b08a6a"));h.position.set(Math.cos(l)*11,Ht(Math.cos(l)*11,Math.sin(l)*11)+.45,Math.sin(l)*11),h.rotation.y=-l+Math.PI/2,n.add(h)}return kt(s),kt(n,{keep:[s]}),n.update=c=>{s.position.y=t+.8+Math.sin(c*1.6)*.25,s.rotation.y=c*.6},n}function qM(n,t){const e=new Eg;e.background=new Qt("#d4eaf7"),e.fog=new wf("#d4eaf7",280,1e3);const i=new px("#ffffff","#a9c99a",1.9);e.add(i);const s=new xx("#fff6e8",2.4);s.position.set(60,110,40),s.castShadow=!t.lowPower,s.shadow.mapSize.set(2048,2048);const o=s.shadow.camera;o.left=-70,o.right=70,o.top=70,o.bottom=-70,o.near=10,o.far=320,s.shadow.bias=-6e-4,s.shadow.normalBias=.04,e.add(s,s.target);const r=UM(n,t.anisotropy);e.add(r,NM(n,t.anisotropy,t.lowPower?1024:2048));const a=new ce(new fn(6e3,6e3).rotateX(-Math.PI/2),new vr({color:"#7cc6e2",shininess:80,specular:"#ffffff",transparent:!0,opacity:.82}));a.position.y=Ve,e.add(a),e.add(zM(n)),e.add(FM(n));const c=[],l=OM();e.add(l),c.push(l);const h=$M();e.add(h),c.push(h);for(const u of XM())u.name="landmark",e.add(u),c.push(u);return{scene:e,ground:r,sun:s,hemi:i,sea:a,animated:c}}const Jh=8,Qh=5.5,YM=.35,Ii=535;function jM(n,t,e,i){const s=i[0]-e[0],o=i[1]-e[1],r=Math.max(0,Math.min(1,((n-e[0])*s+(t-e[1])*o)/(s*s+o*o)));return Math.hypot(n-(e[0]+r*s),t-(e[1]+r*o))}function ZM(n=20261218){const t=[],e=(x,T,w)=>t.push({x,z:T,hx:Jh,hz:Qh,facing:w,tint:t.length%3});for(const x of[-78,-52,-26,26,52,78])e(x,592,1);for(const x of[-78,-52,-26,26,52,78])e(x,618,-1);for(const x of[26,52,78])e(x,667,1);for(const x of[-52,-26,26,52,78])e(x,693,-1);e(-30,560,-1),e(30,560,-1);const i=[],s=(x,T,w)=>i.push({x:(x+T)/2,z:w,hx:(T-x)/2,hz:YM});for(const x of t){const T=x.z+x.facing*(x.hz+2.2);s(x.x-x.hx-1,x.x-2,T),s(x.x+2,x.x+x.hx+1,T),s(x.x-x.hx-1,x.x+x.hx+1,x.z-x.facing*(x.hz+1.5))}const o={x:0,z:Ii,opening:3.2,width:9};s(o.width,50,Ii),s(-50,-o.width,Ii);const r=[{x:(o.opening+o.width)/2,z:Ii,hx:(o.width-o.opening)/2,hz:1.2},{x:-(o.opening+o.width)/2,z:Ii,hx:(o.width-o.opening)/2,hz:1.2}],a={x:-36,z:664,hx:4.5,hz:4.5},c=[{x:4.8,z:552},{x:-4.8,z:578},{x:39,z:608.5},{x:-39,z:601.5},{x:4.8,z:640},{x:-4.8,z:700},{x:39,z:676.5},{x:-4.8,z:735}],l=[{x:65,z:620,hx:2,hz:1.5},{x:-65,z:620,hx:2,hz:1.5},{x:65,z:594,hx:2,hz:1.5}],h=[{x:-13,z:526},{x:13,z:526},{x:gn.x-3,z:gn.z+2},{x:gn.x+3,z:gn.z-1},{x:gn.x,z:gn.z+4}],u={x:13,z:590},p={x:0,z:590,r:14},f=[{a:[0,528],b:[0,748],width:7},{a:[-96,605],b:[96,605],width:7},{a:[-40,680],b:[100,680],width:7},{a:[0,748],b:[gn.x,gn.z],width:4}],m=[...t.map(x=>({x:x.x,z:x.z,hx:x.hx+.5,hz:x.hz+.5})),...i,...r,a,...l,...c.map(x=>({x:x.x,z:x.z,hx:.25,hz:.25})),...h.map(x=>({x:x.x,z:x.z,hx:.2,hz:.2})),{x:u.x,z:u.z,hx:1,hz:1}],v=Hc(n+31),g=(x,T,w)=>us(x,T)<4||Gc(x,T)>-3||f.some(A=>jM(x,T,A.a,A.b)<A.width/2+w)||Math.hypot(x-p.x,T-p.z)<p.r+w||m.some(A=>Math.abs(x-A.x)<A.hx+w+1&&Math.abs(T-A.z)<A.hz+w+1)||Math.abs(x)<12&&T<Ii+4,d=[],y=[];for(let x=0;x<700&&d.length<150;x++){const T=x%2===0,w=v()*Math.PI*2,A=T?Math.sqrt(v())*52:95+v()*55,L=T?gn.x+Math.cos(w)*A:Hn.x+Math.cos(w)*A,_=T?gn.z+Math.sin(w)*A:Hn.z+Math.sin(w)*A;g(L,_,1.5)||d.push({x:L,z:_,y:ca(L,_),scale:.8+v()*.6,kind:0})}const M=[[-80,645],[-45,648],[-82,684],[-62,686],[-30,648],[92,600],[-92,612],[96,686],[18,742],[-18,742],[44,640],[-44,632]];for(const[x,T]of M)g(x,T,.8)||y.push({x,z:T,y:ca(x,T),scale:.9+v()*.3,kind:1});return m.push(...[...d,...y].map(x=>({x:x.x,z:x.z,hx:.35*x.scale,hz:.35*x.scale}))),{houses:t,walls:i,gate:o,pavilion:a,lanterns:c,jars:l,sotdae:h,bigTree:u,yard:p,lanes:f,pines:d,cherries:y,colliders:m}}const co=[{id:"guide",name:b("안내 로봇 또롱"),x:9,z:22,heading:Math.PI,look:6,lines:[b("어서 와요! 이 섬에는 프로젝트 건물 5곳이 있어요."),b("길바닥에 반짝이는 엽전 30개가 숨어 있어요. 🪙"),b("스쿠터 옆에서 E 를 누르면 탈 수 있어요. 🛴"),b("남쪽 산책로 끝 돌다리를 건너면 한옥 마을이에요.")]},{id:"tile",name:b("타일 공장 반장"),x:-36,z:31,heading:Math.PI/2,look:5,lines:[b("타일 상자가 잔뜩 쌓였어요. 📦"),b("옆의 노란 표시에서 E 를 누르면 배달 미션이 시작돼요."),b("언덕 위 전망대까지 90초! 스쿠터를 타면 금방이에요.")]},{id:"qa",name:b("검수 고양이 냥검"),x:67,z:-31,heading:-Math.PI/2,look:3,lines:[b("큰일이에요, 도형이 꼬였어요! 🧩"),b("주황색으로 빙글빙글 도는 도형 5개를 찾아 주세요."),b("미니맵의 노란 길을 따라가면 가장 가까운 곳이 보여요.")]},{id:"fisher",name:b("낚시 할아버지"),x:11,z:388,heading:Math.PI/2,look:2,lines:[b("허허, 이 돌다리를 건너면 한옥 마을이라네."),b("마을 뒷산에는 솟대가 있지. 새가 마을을 지켜 준다네.")]},{id:"gate",name:b("문지기 달이"),x:-8,z:550,heading:Math.PI,look:0,lines:[b("한옥 마을에 온 걸 환영해요! 🏯"),b("해가 지면 청사초롱을 켜 줄래요? 옆의 표시에서 E 를 눌러요."),b("밤에는 등불 덕분에 길이 환하답니다. 🏮")]},{id:"poet",name:b("정자 선비"),x:-36,z:674,heading:0,look:1,lines:[b("연못에 연꽃이 피었구려. 🪷"),b("정자에 앉아 바람을 맞으면 시가 절로 나온다오.")]},{id:"kid",name:b("마을 꼬마 별이"),x:-9,z:597,heading:Math.PI/2,look:4,lines:[b("느티나무 아래에서 춤춰 볼래? 2번 키를 눌러 봐! 💃"),b("1번 키를 누르면 손을 흔들 수 있어. 👋")]}],a0=3.4;function KM(n,t){let e=null,i=a0;for(const s of co){const o=Math.hypot(s.x-n,s.z-t);o<i&&(e=s,i=o)}return e}function Hd(n,t,e=!0){const i=n.trees.map(o=>({x:o.x,z:o.z,hx:.3*o.scale,hz:.3*o.scale})),s=e?co.map(o=>({x:o.x,z:o.z,hx:.55,hz:.55})):[];return[...n.buildings,...Ue,...i,...t.colliders,...s]}function Vd(n,t,e,i){const s=us(n,t)>0||t>Jt.z1,o=us(e,i)>0||i>Jt.z1;if(Math.abs(n-Jt.x)<Jt.half&&t>=Jt.z0&&t<=Jt.z1)return[[Jt.x,o?Ii+8:Jt.z0-8],[e,i]];if(s===o)return[[e,i]];const a=s?[Jt.x,Ii+8]:[Jt.x,Jt.z0-8],c=s?[Jt.x,Jt.z0-8]:[Jt.x,Ii+8];return[a,c,[e,i]]}const jr=205,JM="#3f4650",Of="#8a5a35",c0="#f6f0e2",kf="#cbbfa8";function se(n,t={}){return new Ge({color:n,...t})}function Ie(n,t,e=!0){const i=new ce(n,t);return i.castShadow=e,i.receiveShadow=!0,i}const Mi=(n,t)=>ca(n,t);function QM(n,t){const e=document.createElement("canvas");e.width=e.height=t;const i=e.getContext("2d"),s=t/(jr*2),o=l=>(l-Hn.x+jr)*s,r=l=>(l-Hn.z+jr)*s,a=l=>{i.beginPath();for(let h=0;h<=120;h++){const u=h/120*Math.PI*2,p=Df(u)-l,f=Hn.x+p*Math.cos(u),m=Hn.z-p*Math.sin(u);h===0?i.moveTo(o(f),r(m)):i.lineTo(o(f),r(m))}i.closePath()};i.fillStyle="#9ed8e6",i.fillRect(0,0,t,t),a(-10),i.fillStyle="#bfe6e6",i.fill(),a(0),i.fillStyle="#f1e3c2",i.fill(),a(9),i.fillStyle="#b9dc9c",i.fill();const c=i.createRadialGradient(o(gn.x),r(gn.z),0,o(gn.x),r(gn.z),70*s);c.addColorStop(0,"#86b978"),c.addColorStop(1,"rgba(134, 185, 120, 0)"),i.fillStyle=c,i.fillRect(0,0,t,t),i.lineCap="round";for(const[l,h]of[[1.4,"#cdb68e"],[0,"#e2cfa8"]]){i.strokeStyle=h;for(const u of n.lanes)i.lineWidth=(u.width+l)*s,i.beginPath(),i.moveTo(o(u.a[0]),r(u.a[1])),i.lineTo(o(u.b[0]),r(u.b[1])),i.stroke()}i.fillStyle="#e8d9b8";for(const l of n.houses)i.fillRect(o(l.x-l.hx-1),r(l.z-l.hz-1.5),(l.hx+1)*2*s,(l.hz+3.7)*s*2-4.4*s);i.fillStyle="#dcc79f",i.beginPath(),i.arc(o(n.yard.x),r(n.yard.z),n.yard.r*s,0,Math.PI*2),i.fill(),i.fillStyle="#a89c86",i.beginPath(),i.ellipse(o(Fe.x),r(Fe.z),(Fe.rx+1.2)*s,(Fe.rz+1.2)*s,0,0,Math.PI*2),i.fill(),i.fillStyle="#6fb7c4",i.beginPath(),i.ellipse(o(Fe.x),r(Fe.z),Fe.rx*s,Fe.rz*s,0,0,Math.PI*2),i.fill(),i.fillStyle="#d6cdbb";for(let l=520;l<534;l+=3)i.fillRect(o(-2.5),r(l),5*s,1.6*s);return e}function tS(n,t,e){const i=e?150:220,s=new fn(jr*2,jr*2,i,i);s.rotateX(-Math.PI/2),s.translate(Hn.x,0,Hn.z);const o=s.attributes.position;for(let c=0;c<o.count;c++){const l=Mi(o.getX(c),o.getZ(c));o.setY(c,l<Ve?l-.3:l)}s.computeVertexNormals();const r=new ni(QM(n,e?1024:2048));r.colorSpace=Ze,r.anisotropy=t;const a=new ce(s,new Ge({map:r}));return a.receiveShadow=!0,a.name="village-ground",a}function Wc(n,t,e){const o=new fn(2,2,24,12),r=o.attributes.position;for(let a=0;a<r.count;a++){const c=r.getX(a),l=r.getY(a),h=1-Math.abs(l),u=1-.06*(1-c*c);let p=e*Math.pow(h,1.6)*u;const f=Math.max(0,Math.abs(c)-.72)/.28;p*=1-f*f*.55*h;const m=Math.pow(Math.abs(c),6)*.55+Math.pow(Math.abs(l),6)*.12*Math.pow(Math.abs(c),2);p+=m*e*.32,r.setXYZ(a,c*n,p,-l*t)}return o.computeVertexNormals(),o}function Bf(){const n=document.createElement("canvas");n.width=128,n.height=128;const t=n.getContext("2d");t.fillStyle="#555c66",t.fillRect(0,0,128,128);for(let i=0;i<128;i+=16){const s=t.createLinearGradient(i,0,i+16,0);s.addColorStop(0,"#3a4048"),s.addColorStop(.5,"#6b737e"),s.addColorStop(1,"#3a4048"),t.fillStyle=s,t.fillRect(i+1,0,14,128)}const e=new ni(n);return e.colorSpace=Ze,e.wrapS=e.wrapT=ea,e.repeat.set(6,3),e}function eS(){const n=document.createElement("canvas");n.width=256,n.height=96;const t=n.getContext("2d");t.fillStyle=c0,t.fillRect(0,0,256,96),t.fillStyle=Of,t.fillRect(0,0,256,7),t.fillRect(0,89,256,7);for(const i of[0,62,125,188,250])t.fillRect(i,0,7,96);for(const i of[72,135,198]){t.fillStyle="#fbf4dc",t.fillRect(i,14,44,70),t.strokeStyle="#9a6a42",t.lineWidth=2,t.strokeRect(i,14,44,70),t.lineWidth=1.2;for(let s=i+7;s<i+44;s+=7.3)t.beginPath(),t.moveTo(s,14),t.lineTo(s,84),t.stroke();for(let s=22;s<84;s+=9)t.beginPath(),t.moveTo(i,s),t.lineTo(i+44,s),t.stroke()}const e=new ni(n);return e.colorSpace=Ze,e}function nS(){const n=document.createElement("canvas");n.width=256,n.height=96;const t=n.getContext("2d");t.fillStyle="#000000",t.fillRect(0,0,256,96),t.fillStyle="#ffffff";for(const i of[72,135,198])t.fillRect(i+2,16,40,66);const e=new ni(n);return e.colorSpace=Ze,e}function iS(n){const t=new it;t.name="houses";const e=n.houses.length,i=Jh*2-3,s=Qh*2-3,o=se("#ffffff",{map:eS(),emissiveMap:nS(),emissive:"#ffb347",emissiveIntensity:0}),r=new rn(new vt(i+1.4,.9,s+1.4).translate(0,.45,0),se(kf),e),a=new rn(new vt(i,2.6,s).translate(0,.9+1.3,0),o,e),c=se("#ffffff",{map:Bf(),side:Ke}),l=new rn(Wc(Jh+.6,Qh+.8,3.1).translate(0,3.35,0),c,e),h=new rn(new vt(i-1,.45,.6).translate(0,3.35+3,0),se("#2f343b"),e),u=new rn(new Tt(.2,.22,2.6,8).translate(0,.9+1.3,0),se(Of),e*4),p=new Se,f=new Se,m=new Qt,v=["#ffffff","#f4efe6","#ece6da"];n.houses.forEach((g,d)=>{const y=Mi(g.x,g.z)-.1;p.makeRotationY(g.facing===1?0:Math.PI).setPosition(g.x,y,g.z),r.setMatrixAt(d,p),a.setMatrixAt(d,p),a.setColorAt(d,m.set(v[g.tint])),l.setMatrixAt(d,p),l.setColorAt(d,m.set(g.tint===1?"#e2e6ea":"#ffffff")),h.setMatrixAt(d,p),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([M,x],T)=>{f.makeTranslation(M*(i/2+.5),0,x*(s/2+.5)),u.setMatrixAt(d*4+T,p.clone().multiply(f))})});for(const g of[r,a,l,h,u])g.castShadow=!0,g.receiveShadow=!0,t.add(g);return{group:t,windows:o}}function sS(n){const t=new it,e=n.walls.length,i=new rn(new vt(1,1.25,1).translate(0,.62,0),se("#d9cfbc"),e),s=new rn(new vt(1,.3,1).translate(0,1.38,0),se(JM),e),o=new Se;n.walls.forEach((r,a)=>{const c=Math.min(Mi(r.x-r.hx,r.z),Mi(r.x+r.hx,r.z),Mi(r.x,r.z))-.15;o.makeScale(r.hx*2,1,Math.max(.5,r.hz*2)).setPosition(r.x,c,r.z),i.setMatrixAt(a,o),o.makeScale(r.hx*2+.3,1,Math.max(.5,r.hz*2)+.5).setPosition(r.x,c,r.z),s.setMatrixAt(a,o)});for(const r of[i,s])r.castShadow=!0,r.receiveShadow=!0,t.add(r);return t}function oS(n){const t=new it,e=Mi(n.gate.x,n.gate.z),i=se(Of);for(const c of[-1,1]){const l=Ie(new vt(.6,4.4,.6),i);l.position.set(c*(n.gate.opening+.3),2.2,0);const h=Ie(new vt(n.gate.width-n.gate.opening-.6,2.8,2),se(c0));h.position.set(c*((n.gate.width+n.gate.opening)/2+.3),1.4,0);const u=Ie(new vt(n.gate.opening-.3,3.2,.15),se("#9b6b43"));u.position.set(c*(n.gate.opening+.25),1.6,1.2),u.rotation.y=c*1.4,u.position.x=c*(n.gate.opening+.05)-c*.1,t.add(l,h,u)}const s=Ie(new vt(n.gate.opening*2+1.6,.5,.7),i);s.position.y=4.2;const o=Ie(Wc(n.gate.width+1.2,2.4,1.9),se("#ffffff",{map:Bf(),side:Ke}));o.position.y=4.45;const r=Ie(new vt(2.4,.8,.12),se("#1f2a44"));r.position.set(0,3.55,.42);const a=new ce(new fn(2.2,.7),new cn({map:rS("한옥 마을","#fcd34d","#1f2a44"),transparent:!0}));return a.position.set(0,3.55,.49),t.add(s,o,r,a),kt(t),t.name="gate",t.position.set(n.gate.x,e-.05,n.gate.z),t}function rS(n,t,e){const i=document.createElement("canvas");i.width=256,i.height=80;const s=i.getContext("2d");s.fillStyle=e,s.fillRect(0,0,256,80),s.fillStyle=t,s.font='700 44px Pretendard, "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(n,128,42);const o=new ni(i);return o.colorSpace=Ze,o}function aS(n){const t=new it,e=n.pavilion,i=Mi(e.x,e.z),s=Ie(new vt(e.hx*2,.4,e.hz*2),se("#a87b52"));s.position.y=1;const o=Ie(new vt(e.hx*2+.6,.8,e.hz*2+.6),se(kf));o.position.y=.4,t.add(s,o);for(const l of[-1,1]){for(const u of[-1,1]){const p=Ie(new Tt(.25,.28,3.4,10),se("#b4432f"));p.position.set(l*(e.hx-.5),2.9,u*(e.hz-.5)),t.add(p)}const h=Ie(new vt(.15,.6,e.hz*2-1),se("#b4432f"));h.position.set(l*(e.hx-.5),1.5,0),t.add(h)}const r=Ie(new vt(e.hx*2,.4,e.hz*2),se("#2f6b5e"));r.position.y=4.6;const a=Ie(Wc(e.hx+1.8,e.hz+1.8,2.8),se("#ffffff",{map:Bf(),side:Ke}));a.position.y=4.8;const c=Ie(new jt(.4,10,8),se("#2f343b"));return c.position.y=7.6,t.add(r,a,c),kt(t),t.name="pavilion",t.position.set(e.x,i-.05,e.z),t}function cS(){const n=new it,t=new ce(new Di(1,40).rotateX(-Math.PI/2),new vr({color:"#5fb2c2",shininess:90,specular:"#ffffff",transparent:!0,opacity:.88}));t.scale.set(Fe.rx+.2,1,Fe.rz+.2),t.position.set(Fe.x,Mi(Fe.x+Fe.rx+2,Fe.z)-.35,Fe.z),t.receiveShadow=!0,n.add(t);const e=new Di(.8,10).rotateX(-Math.PI/2),i=se("#3f9b4f",{side:Ke}),s=se("#f9a8d4"),o=[];for(let a=0;a<16;a++){const c=a*2.4,l=.35+a*37%10/16,h=Fe.x+Math.cos(c)*Fe.rx*l*.85,u=Fe.z+Math.sin(c)*Fe.rz*l*.85;if(Gc(h,u)<1.2)continue;const p=new ce(e,i);if(p.position.set(h,t.position.y+.03,u),p.scale.setScalar(.7+a%3*.25),n.add(p),a%3===0){const f=new ce(new bo(.32,0),s);f.position.set(h,t.position.y+.3,u),o.push(f),n.add(f)}}const r=new ce(new jn(3.2,.5,6,18,Math.PI),se("#d6cdbb"));return r.scale.set(1,.55,2.6),r.position.set(Fe.x,t.position.y-.1,Fe.z),r.castShadow=!0,n.add(r),kt(n,{keep:o}),n.update=a=>o.forEach((c,l)=>c.position.y=t.position.y+.3+Math.sin(a*1.5+l)*.04),n}function lS(n){const t=new it,e=new jt(.55,12,10),i=new Tt(.32,.4,.14,12),s=se("#6b3f22"),o=se("#4a2a16");for(const r of n.jars){const a=Mi(r.x,r.z),c=Ie(new vt(r.hx*2,.35,r.hz*2),se(kf));c.position.set(r.x,a+.1,r.z),t.add(c);for(let l=0;l<5;l++){const h=[1,.8,1.15,.7,.9][l],u=r.x-r.hx+.6+l%3*((r.hx*2-1.2)/2),p=r.z+(l<3?-.5:.55),f=Ie(e,s);f.scale.set(h,h*1.1,h),f.position.set(u,a+.3+.55*h,p);const m=Ie(i,o);m.scale.setScalar(h),m.position.set(u,a+.3+1.15*h,p),t.add(f,m)}}return kt(t)}function hS(n){const t=new it,e=[];for(const i of n.sotdae){const s=Mi(i.x,i.z),o=6+(i.x*7+i.z)%3,r=Ie(new Tt(.1,.14,o,6),se("#9a7b5c"));r.position.set(i.x,s+o/2,i.z);const a=new it,c=Ie(new fo(.18,.5,4,8).rotateX(Math.PI/2),se("#c9a77c")),l=Ie(new jt(.17,8,6),se("#c9a77c"));l.position.set(0,.12,.42);const h=Ie(new tn(.06,.2,5).rotateX(Math.PI/2),se("#e9b949"));h.position.set(0,.1,.6),a.add(c,l,h),a.position.set(i.x,s+o+.15,i.z),a.rotation.y=i.x*3%6.28,e.push(kt(a)),t.add(r,a)}return kt(t,{keep:e}),t.update=i=>e.forEach((s,o)=>s.rotation.z=Math.sin(i*.8+o)*.05),t}function fS(n){const t=new it,e=Mi(n.bigTree.x,n.bigTree.z),i=Ie(new Tt(.7,1.1,5,8),se("#7a5a3f"));i.position.y=2.5,t.add(i);const s=se("#5f9f55",{flatShading:!0});s.name="big-tree-leaf";for(const[r,a,c,l]of[[0,7,0,4.2],[2.6,6,1.2,2.8],[-2.4,6.3,-1,3],[.6,8.6,-1.4,2.6],[-1,6,2.4,2.4]]){const h=Ie(new bo(l,1),s);h.position.set(r,a,c),t.add(h)}const o=Ie(new jn(1.15,.08,5,18).rotateX(Math.PI/2),se("#f5e7c6"));return o.position.y=2.2,t.add(o),kt(t),t.position.set(n.bigTree.x,e-.1,n.bigTree.z),t}function uS(n){const t=new it,e=new Se,i=new ds,s=new k,o=new k,r=new k(0,1,0),a=new rn(new Tt(.18,.3,3.4,6).translate(0,1.7,0),se("#a4573a"),n.pines.length),c=[new rn(new tn(1.9,1.3,7).translate(.4,3.1,0),se("#3d7a4a",{flatShading:!0}),n.pines.length),new rn(new tn(1.5,1.2,7).translate(-.3,4,.2),se("#468a52",{flatShading:!0}),n.pines.length),new rn(new tn(1,1.1,7).translate(.1,4.8,0),se("#52985c",{flatShading:!0}),n.pines.length)];n.pines.forEach((f,m)=>{i.setFromAxisAngle(r,(f.x*11+f.z*5)%6.28),e.compose(o.set(f.x,f.y-.1,f.z),i,s.setScalar(f.scale)),a.setMatrixAt(m,e);for(const v of c)v.setMatrixAt(m,e)});const l=n.cherries,h=new rn(new Tt(.16,.24,2,6).translate(0,1,0),se("#6e4b3a"),l.length),u=new rn(new bo(1.6,1).translate(0,2.9,0),se("#ffffff",{flatShading:!0}),l.length*2),p=new Qt;l.forEach((f,m)=>{i.setFromAxisAngle(r,f.z*3%6.28),e.compose(o.set(f.x,f.y-.1,f.z),i,s.setScalar(f.scale)),h.setMatrixAt(m,e),u.setMatrixAt(m*2,e),u.setColorAt(m*2,p.set("#f9c5d8")),e.compose(o.set(f.x+.9*f.scale,f.y+.5,f.z+.4),i,s.setScalar(f.scale*.65)),u.setMatrixAt(m*2+1,e),u.setColorAt(m*2+1,p.set("#fbd7e4"))});for(const f of[a,...c,h,u])f.castShadow=!0,f.receiveShadow=!0,t.add(f);return t}function dS(n){const t=new it,e=[],i=[],s=Eo(),o=new Tt(.1,.13,3.2,6),r=new vt(.9,.1,.1),a=new Tt(.36,.36,.42,10),c=new Tt(.36,.3,.4,10),l=[],h=new it;for(const u of n.lanterns){const p=new it,f=Mi(u.x,u.z),m=Ie(o,se("#6b4a32"));m.position.y=1.6;const v=Ie(r,se("#6b4a32"));v.position.set(.4,3.1,0);const g=new it,d=se("#d33a2c",{emissive:"#ff5a3c",emissiveIntensity:0}),y=se("#2f5bb7",{emissive:"#5b8cff",emissiveIntensity:0});e.push(d,y);const M=Ie(a,d,!1);M.position.y=.2;const x=Ie(c,y,!1);x.position.y=-.2;const T=Ie(new tn(.08,.35,5),se("#f59e0b"),!1);T.position.y=-.58,T.rotation.x=Math.PI,g.add(M,x,T),g.position.set(.8,2.6,0);const w=new So(new Hs({map:s,color:"#ffb36b",transparent:!0,opacity:0,depthWrite:!1,blending:qi}));w.scale.setScalar(4.5),w.position.set(.8,2.6,0),w.visible=!1,i.push(w),p.add(g,w),p.position.set(u.x,f-.05,u.z),p.rotation.y=u.x>0?0:Math.PI,l.push(g);const A=new it;A.add(m,v),A.position.copy(p.position),A.rotation.copy(p.rotation),h.add(A),t.add(p)}return t.add(kt(h)),t.update=u=>l.forEach((p,f)=>p.rotation.z=Math.sin(u*1.2+f)*.06),{group:t,mats:e,glows:i}}function Eo(){const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new ni(n)}function pS(){const n=new it,t=Jt.z1-Jt.z0,e=40,i=new fn(Jt.half*2,t,2,e);i.rotateX(-Math.PI/2);const s=i.attributes.position;for(let h=0;h<s.count;h++){const u=s.getZ(h)+Jt.z0+t/2;s.setXYZ(h,s.getX(h)+Jt.x,Hr(u)+.02,u)}i.computeVertexNormals();const o=(()=>{const h=document.createElement("canvas");h.width=64,h.height=64;const u=h.getContext("2d");u.fillStyle="#d8cfbf",u.fillRect(0,0,64,64),u.strokeStyle="#b9ae99",u.lineWidth=2;for(let f=0;f<=64;f+=16)u.beginPath(),u.moveTo(0,f),u.lineTo(64,f),u.stroke();u.beginPath(),u.moveTo(32,0),u.lineTo(32,64),u.stroke();const p=new ni(u.canvas);return p.colorSpace=Ze,p.wrapS=p.wrapT=ea,p.repeat.set(3,40),p})(),r=new ce(i,se("#ffffff",{map:o}));r.receiveShadow=!0,r.name="bridge-deck",n.add(r);const a=i.clone();a.translate(0,-.9,0),n.add(new ce(a,se("#a99f8d",{side:Ke})));const c=se("#cfc5b2"),l=se("#8c8170");for(const h of[-1,1])for(let u=0;u<e;u++){const p=Jt.z0+u/e*t,f=Jt.z0+(u+1)/e*t,m=Hr(p),v=Hr(f),g=Ie(new vt(.5,.9,f-p+.05),c);if(g.position.set(Jt.x+h*(Jt.half-.25),(m+v)/2+.45,(p+f)/2),g.rotation.x=-Math.atan2(v-m,f-p),n.add(g),u%4===0){const d=Ie(new vt(.75,1.5,.75),l);d.position.set(Jt.x+h*(Jt.half-.25),m+.75,p),n.add(d)}}for(let h=1;h<8;h++){const u=Jt.z0+h/8*t,p=Hr(u)-.9,f=p+4,m=Ie(new vt(Jt.half*1.6,f,2.2),se("#b7ad9a"));m.position.set(Jt.x,p-f/2,u),n.add(m)}return kt(n,{keep:[r]})}function mS(){const n=new it,t=[],e=[[-28,455,.4,"#c2410c"],[-36,480,-.3,"#0e7490"],[30,470,2.6,"#a16207"],[44,448,2.9,"#be123c"],[-52,500,.9,"#4d7c0f"]];for(const[i,s,o,r]of e){const a=new it,c=Ie(new Tt(1.2,.8,5,10,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),se(r));c.rotation.z=Math.PI,c.scale.set(1,.7,1);const l=Ie(new vt(2,.15,.6),se("#e7d3b0"));l.position.y=.05;const h=Ie(new Tt(.06,.06,3,5),se("#6b4a32"));h.position.y=1.5;const u=Ie(new fn(1.4,2),se("#fdf6e3",{side:Ke}));u.position.set(0,1.8,.7),u.rotation.y=Math.PI/2,a.add(c,l,h,u),kt(a),a.position.set(i,Ve+.1,s),a.rotation.y=o,t.push(a),n.add(a)}return n.update=i=>t.forEach((s,o)=>{s.position.y=Ve+.1+Math.sin(i*1.3+o*1.7)*.12,s.rotation.z=Math.sin(i*1.1+o)*.05}),n}function gS(n,t){const e=new it;e.name="village";const i=tS(n,t.anisotropy,t.lowPower),s=iS(n),o=dS(n),r=cS(),a=hS(n),c=mS();e.add(i,s.group,sS(n),oS(n),aS(n),r,lS(n),a,fS(n),uS(n),o.group,pS(),c);const l=n.lanterns.map(()=>!1);let h=0;const u=p=>{const f=l[p]?.4+h*1.6:0;o.mats[p*2].emissiveIntensity=f,o.mats[p*2+1].emissiveIntensity=f*.8,o.glows[p].material.opacity=l[p]?h*.85:0,o.glows[p].visible=o.glows[p].material.opacity>.01};return{group:e,ground:i,animated:[r,a,c,o.group],setNight(p){h=p,s.windows.emissiveIntensity=p*1.2,l.forEach((f,m)=>u(m))},setLantern(p,f){l[p]=f,u(p)}}}const l0={hanbok:{top:"#fde68a",bottom:"#f472b6",accent:"#ef4444",skin:"#ffe4cf",hair:"#2b2118"},robot:{top:"#fafafa",bottom:"#d4d4d8",accent:"#4f46e5",skin:"#fafafa",hair:"#1e1b4b"},cat:{top:"#60a5fa",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#fdba74",hair:"#fdba74"}},qn=[{kind:"hanbok",palette:{top:"#bbf7d0",bottom:"#1d4ed8",accent:"#7c3aed",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"hanbok",palette:{top:"#fbcfe8",bottom:"#7c3aed",accent:"#f59e0b",skin:"#f9d7bf",hair:"#3f2d20"}},{kind:"hanbok",palette:{top:"#ffffff",bottom:"#94a3b8",accent:"#0ea5e9",skin:"#f6d2b8",hair:"#d4d4d8"}},{kind:"cat",palette:{top:"#fca5a5",bottom:"#7f1d1d",accent:"#fef3c7",skin:"#e5e7eb",hair:"#e5e7eb"}},{kind:"cat",palette:{top:"#a7f3d0",bottom:"#065f46",accent:"#fde68a",skin:"#57534e",hair:"#57534e"}},{kind:"hanbok",palette:{top:"#fed7aa",bottom:"#15803d",accent:"#dc2626",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"robot",palette:{top:"#e0f2fe",bottom:"#bae6fd",accent:"#0d9488",skin:"#e0f2fe",hair:"#134e4a"}}],cr={x:0,z:0,far:1/0};function h0(n){const t=n.matrixWorld.elements;return Math.hypot(t[12]-cr.x,t[14]-cr.z)>cr.far}const Gd=new Map;function f0(n,t={}){const e=n+JSON.stringify(t);let i=Gd.get(e);return i||(i=new Ge({color:n,...t}),Gd.set(e,i)),i}function Pe(n,t,e=0,i=0,s=0,o){const r=new ce(n,f0(t,o));return r.position.set(e,i,s),r.castShadow=!0,r}const xS=1.72,yn=.62;function Wd(n,t="#1f1a17",e="#fda4af"){for(const s of[-1,1]){const o=Pe(new jt(.09,10,8),t,s*.21,.04,yn-.06);o.scale.set(1,1.25,.6);const r=Pe(new jt(.03,6,5),"#ffffff",s*.21+.03,.08,yn-.01),a=Pe(new jt(.09,10,6),e,s*.36,-.12,yn-.14);a.scale.set(1.3,.7,.4),n.add(o,r,a)}const i=Pe(new jn(.06,.018,5,10,Math.PI),"#7c2d12",0,-.14,yn-.03);i.rotation.z=Math.PI,n.add(i)}function ei(n,t=l0[n]){const e=new it;e.kind=n;const i=new it,s=new it;s.position.y=xS;const o=Pe(new fo(.36,.28,6,14),t.top,0,.98,0);i.add(o);const r=[-.17,.17].map(p=>{const f=new it;f.add(Pe(new fo(.12,.2,4,8),t.bottom,0,-.2,0));const m=Pe(new jt(.15,10,8),n==="robot"?t.accent:"#3f3f46",0,-.4,.05);return m.scale.set(1,.6,1.35),f.add(m),f.position.set(p,.62,0),f}),a=[-1,1].map(p=>{const f=new it;return f.add(Pe(new fo(.1,.26,4,8),t.top,0,-.2,0)),f.add(Pe(new jt(.11,8,6),t.skin,0,-.42,0)),f.position.set(p*.44,1.18,0),f});if(n==="hanbok"){const p=Pe(new Tt(.3,.55,.62,16),t.bottom,0,.62,0);i.add(p);const f=Pe(new vt(.08,.34,.05),t.accent,.1,.98,.37);f.rotation.z=.25,i.add(f);const m=["#ef4444","#f59e0b","#22c55e","#3b82f6","#a855f7"];a.forEach(x=>{m.forEach((T,w)=>x.add(Pe(new Tt(.112,.112,.055,10),T,0,-.08-w*.055,0)))});const v=Pe(new jt(yn,22,18),t.skin),g=Pe(new jt(yn+.03,22,14,0,Math.PI*2,0,Math.PI*.55),t.hair);g.rotation.x=-.25;const d=Pe(new jt(yn+.035,18,8,-Math.PI*.42,Math.PI*.84,Math.PI*.18,Math.PI*.18),t.hair),y=Pe(new fo(.1,.4,4,8),t.hair,0,-.35,-.55);y.rotation.x=.4;const M=Pe(new vt(.22,.1,.04),t.accent,0,-.62,-.66);s.add(v,g,d,y,M),Wd(s)}else if(n==="robot"){const p=Pe(new Tt(.38,.38,.12,16),t.accent,0,.88,0),f=Pe(new vt(.5,.45,.24),t.accent,0,1.05,-.42);i.add(p,f);const m=Pe(new jt(yn,22,18),t.skin),v=Pe(new jt(yn-.04,22,12,-Math.PI/2.4,Math.PI/1.2,Math.PI/3.4,Math.PI/3),t.hair);v.position.z=.08;const g=f0("#a5b4fc",{emissive:"#818cf8",emissiveIntensity:.9});for(const M of[-1,1]){const x=new ce(new jt(.09,10,8),g);x.position.set(M*.2,.04,yn-.02),x.scale.set(1,1.3,.5),s.add(x)}const d=Pe(new Tt(.03,.03,.4,6),"#71717a",0,yn+.15,0),y=Pe(new jt(.1,10,8),t.accent,0,yn+.38,0,{emissive:t.accent,emissiveIntensity:.6});y.name="bulb";for(const M of[-1,1])s.add(Pe(new Tt(.12,.12,.1,12).rotateZ(Math.PI/2),t.accent,M*(yn+.02),0,0));s.add(m,v,d,y)}else{const p=Pe(new Tt(.38,.4,.42,14),t.bottom,0,1,0),f=Pe(new vt(.46,.36,.3),"#b45309",0,1.02,-.44),m=Pe(new vt(.06,.8,.06),"#78350f",.1,1.05,.36);m.rotation.z=.6;const v=Pe(new jn(.28,.07,6,12,Math.PI*1.2),t.skin,0,.75,-.42);v.rotation.y=Math.PI/2,v.name="tail",i.add(p,f,m,v);const g=Pe(new jt(yn,22,18),t.skin);g.scale.set(1.06,.95,1);const d=Pe(new jt(.2,12,10),"#ffffff",0,-.16,yn-.12);d.scale.set(1.3,.8,.8);const y=Pe(new jt(.05,8,6),"#f472b6",0,-.09,yn+.02);for(const T of[-1,1]){const w=Pe(new tn(.18,.32,4),t.skin,T*.36,yn-.02,0);w.rotation.z=-T*.35;const A=Pe(new tn(.1,.2,4),"#fda4af",T*.36,yn-.04,.07);A.rotation.z=-T*.35,s.add(w,A)}const M=Pe(new jt(yn+.03,20,10,0,Math.PI*2,0,Math.PI*.32),t.top),x=Pe(new Tt(.34,.34,.04,16,1,!1,-Math.PI/2,Math.PI),t.top,0,.44,.32);s.add(g,d,y,M,x),Wd(s,"#1f1a17","#fecdd3")}const c=s.getObjectByName("bulb"),l=i.getObjectByName("tail"),h=`${n}|${Object.values(t).join()}`;kt(i,{keep:l?[l]:[],key:`${h}|body`}),kt(s,{keep:c?[c]:[],key:`${h}|head`}),r.forEach(p=>kt(p,{key:`${h}|leg`})),a.forEach(p=>kt(p,{key:`${h}|arm`})),i.add(s),e.head=s;const u=new it;return u.add(i,...r,...a),e.add(u),e.animate=(p,f)=>{if(u.visible=!h0(e),!u.visible)return;const m=Math.min(1,f.speed/9),v=7+f.speed*.5;let g=f.grounded?Math.sin(p*v)*.75*m:.4,d=-g*.8,y=g*.8,M=0,x=0,T=f.grounded?Math.abs(Math.sin(p*v))*.1*m:0,w=0;f.riding?(g=0,r[0].rotation.x=r[1].rotation.x=-.25,d=y=-1.1,T=Math.sin(p*18)*.015*Math.min(1,f.speed/10)):(r[0].rotation.x=g,r[1].rotation.x=-g),f.emote===1&&f.speed<.5?(y=Math.PI*.95,x=.75+Math.sin(p*10)*.3):f.emote===2&&f.speed<.5?(w=p*5,d=Math.PI*.85+Math.sin(p*8)*.3,y=Math.PI*.85-Math.sin(p*8)*.3,T=Math.abs(Math.sin(p*8))*.25):f.speed<.3&&f.grounded&&!f.riding&&(s.rotation.y=Math.sin(p*.7)*.35,T=Math.sin(p*2.2)*.025),(f.speed>=.3||f.emote)&&(s.rotation.y*=.85),a[0].rotation.x=d,a[1].rotation.x=y,a[0].rotation.z=M,a[1].rotation.z=x,i.position.y=T,u.rotation.y=w,s.rotation.z=f.grounded?Math.sin(p*v*.5)*.05*m:0;const A=f.landed<.18?Math.sin(f.landed/.18*Math.PI)*.22:0,L=f.grounded?0:.08;e.scale.set(1+A*.6,1-A+L,1+A*.6),c&&c.scale.setScalar(1+Math.sin(p*5)*.15),l&&(l.rotation.z=Math.sin(p*3)*.3)},e}const Fi={max:30,accel:20,brake:42,drag:1.4,turn:2.3,radius:1.05,maxSlope:.9,reach:3.2};function _S(n,t,e,i=0){return{id:n,x:t,z:e,y:Ht(t,e),heading:i,speed:0,bumped:!1}}function vS(n,t,e,i){const s={...n,bumped:!1},o=Math.max(-1,Math.min(1,t.throttle));o>0?s.speed=s.speed<0?ql(s.speed,0,Fi.brake*e):Math.min(Fi.max,s.speed+Fi.accel*o*e):o<0?s.speed=s.speed>0?ql(s.speed,0,Fi.brake*e):Math.max(-7,s.speed+Fi.accel*.6*o*e):s.speed=ql(s.speed,0,(Fi.drag+Math.abs(s.speed)*.05)*e*4);const r=Math.min(1,Math.abs(s.speed)/6)*Math.sign(s.speed);s.heading-=Math.max(-1,Math.min(1,t.steer))*Fi.turn*r*e;const a=Math.sin(s.heading)*s.speed*e,c=Math.cos(s.heading)*s.speed*e,l=(h,u)=>{if(uo(h,u,i,Fi.radius))return!1;const p=Math.hypot(h-s.x,u-s.z),f=Ht(h,u)-Ht(s.x,s.z);return!(p>0&&f/p>Fi.maxSlope)};return(a!==0||c!==0)&&(l(s.x+a,s.z+c)?(s.x+=a,s.z+=c):Math.abs(a)>Math.abs(c)*.35&&l(s.x+a,s.z)?(s.x+=a,s.speed*=.9):Math.abs(c)>Math.abs(a)*.35&&l(s.x,s.z+c)?(s.z+=c,s.speed*=.9):(s.speed*=-.25,s.bumped=!0)),s.y=Ht(s.x,s.z),s}function ql(n,t,e){return n>t?Math.max(t,n-e):Math.min(t,n+e)}function yS(n,t,e,i=Fi.reach){let s=null,o=i;for(const r of n){const a=Math.hypot(r.x-t,r.z-e);a<o&&(s=r,o=a)}return s}function MS(n,t){const e=Math.cos(n.heading),i=-Math.sin(n.heading);return[[n.x+e*1.8,n.z+i*1.8],[n.x-e*1.8,n.z-i*1.8],[n.x-Math.sin(n.heading)*2.2,n.z-Math.cos(n.heading)*2.2]].find(([o,r])=>!uo(o,r,t))??[n.x,n.z]}const SS=[[-7,30,0],[-64,44,Math.PI/2],[44,-26,-Math.PI/2],[-10,560,Math.PI]],Zr=30,bS=1.7;function wS(n,t,e=20261218){const i=Hc(e+101),s=[];for(let c=0;c<6;c++){const l=c/6*Math.PI*2+.3;s.push([Math.cos(l)*(Wi-3),Math.sin(l)*(Wi-3)])}for(const c of Ue){const[l,h]=c.door;s.push([l*.55,h*.55])}for(const c of[120,220,330])s.push([2.5,c]);for(const c of[.3,.55,.8])s.push([0,Jt.z0+(Jt.z1-Jt.z0)*c]);const o=Ue.find(c=>c.key==="map");s.push([o.door[0]-6,o.door[1]+6]);for(const c of n.lanes)for(const l of[.2,.5,.85])s.push([c.a[0]+(c.b[0]-c.a[0])*l+1.5,c.a[1]+(c.b[1]-c.a[1])*l+1.5]);s.push([gn.x-6,gn.z-2]),s.push([n.yard.x-6,n.yard.z+6]);const r=[],a=(c,l)=>r.every(h=>Math.hypot(h.x-c,h.z-l)>6);for(const[c,l]of s){if(r.length>=Zr)break;for(let h=0;h<24;h++){const u=h===0?0:1+h*.4,p=i()*Math.PI*2,f=c+Math.cos(p)*u,m=l+Math.sin(p)*u;if(t(f,m)&&a(f,m)){r.push({x:f,z:m});break}}}for(let c=0;r.length<Zr&&c<4e3;c++){const l=c%3===0,h=i()*Math.PI*2,u=l?40+i()*100:150+i()*260,p=(l?Hn.x:0)+Math.cos(h)*u,f=(l?Hn.z:0)+Math.sin(h)*u;e0(p,f)>6&&t(p,f)&&a(p,f)&&r.push({x:p,z:f})}return r}function ES(n,t,e,i){const s=[];return n.forEach((o,r)=>{!t.has(r)&&Math.hypot(o.x-e,o.z-i)<bS&&s.push(r)}),s}const Xd=Ue.find(n=>n.key==="api"),$d=Ue.find(n=>n.key==="qa"),TS=Ue.find(n=>n.key==="map"),AS=TS.door,u0=[[-120,20],[140,110],[-40,390],[88,640],[-70,718]],li=[{key:"delivery",emoji:"📦",title:b("타일 배달"),start:[Xd.door[0]+9,Xd.door[1]-2],brief:b("타일 공장에서 지도 타일 상자를 받아 언덕 위 전망대까지 배달해요. 스쿠터를 타면 빨라요!"),stars:[40,60],limit:90},{key:"errors",emoji:"🧩",title:b("꼬인 도형 찾기"),start:[$d.door[0]+9,$d.door[1]+1],brief:b("섬 곳곳에 숨은 주황색 꼬인 도형 5개를 찾아 고쳐 주세요. 미니맵에 가장 가까운 곳이 보여요."),stars:[150,260]},{key:"lanterns",emoji:"🏮",title:b("청사초롱 켜기"),start:[6,546],brief:b("해가 지면 한옥 마을에 청사초롱 8개를 켜 주세요. 등 가까이 가면 켜져요."),stars:[60,100]}],RS=3,CS=2.6;function PS(n,t){return{key:n,startedAt:t,done:new Set}}function d0(n,t){return n==="delivery"?[AS]:n==="errors"?u0:t.lanterns.map(e=>[e.x,e.z])}function IS(n,t){return t<=n.stars[0]?3:t<=n.stars[1]?2:1}function LS(n,t,e,i,s){const o=li.find(l=>l.key===n.key),r=s-n.startedAt;if(o.limit&&r>o.limit)return{kind:"fail",key:n.key,reason:b("시간이 다 됐어요")};const a=d0(n.key,t);let c=!1;return a.forEach(([l,h],u)=>{!n.done.has(u)&&Math.hypot(l-e,h-i)<(n.key==="delivery"?5:CS)&&(n.done.add(u),c=!0)}),n.done.size>=a.length?{kind:"success",key:n.key,seconds:r,stars:IS(o,r)}:c?{kind:"progress",key:n.key,done:n.done.size,total:a.length}:null}function qd(n,t,e,i){let s=null,o=1/0;return d0(n.key,t).forEach((r,a)=>{if(n.done.has(a))return;const c=Math.hypot(r[0]-e,r[1]-i);c<o&&(s=r,o=c)}),s}function DS(n,t){return li.find(e=>Math.hypot(e.start[0]-n,e.start[1]-t)<RS)??null}const xi=360;function Yl(n){const t=(n/xi%1+1)%1,e=-Math.cos(t*Math.PI*2),i=Math.min(1,Math.max(0,(e+.15)/.75)),s=Math.min(1,Math.max(0,(.1-e)/.35)),o=Math.max(0,1-Math.abs(e-.05)/.3);return{phase:t,sun:i,night:s,dusk:o}}const US=xi*.36;function NS(n){const t=xi*.8,i=Math.floor(n/xi)*xi+t;return i>n?i:i+xi}function yi(n,t={}){return new Ge({color:n,...t})}function Ln(n,t,e=!0){const i=new ce(n,t);return i.castShadow=e,i.receiveShadow=!0,i}function zS(n="#4f46e5"){const t=new it,e=yi(n),i=yi("#5eead4"),s=yi("#27272a"),o=Ln(new vt(.7,.18,2),e);o.position.y=.42;const r=Ln(new vt(.6,.04,1.5),s);r.position.set(0,.53,-.1);const a=Ln(new Tt(.42,.42,.5,12,1,!0,-Math.PI/2,Math.PI).rotateZ(Math.PI/2),e);a.position.set(0,.36,-.85);const c=new it,l=Ln(new Tt(.07,.08,1.4,8),e);l.position.y=.95,l.rotation.x=-.18;const h=Ln(new Tt(.05,.05,1,8).rotateZ(Math.PI/2),s);h.position.set(0,1.62,.12);const u=yi("#fff7d6",{emissive:"#fff2b3",emissiveIntensity:.2}),p=Ln(new jt(.14,10,8),u,!1);p.position.set(0,1.25,.2);const f=Ln(new vt(.55,.35,.4),i);f.position.set(0,1.18,.4),c.add(l,h,p,f),c.position.z=.85;const m=new Tt(.3,.3,.2,14).rotateZ(Math.PI/2),v=[.85,-.85].map(y=>{const M=new it;M.add(Ln(m,s)),M.position.set(0,.3,y);const x=Ln(new Tt(.12,.12,.22,8).rotateZ(Math.PI/2),i);return M.add(x),kt(M)});kt(c,{keep:[p]}),c.add(v[0]),v[0].position.set(0,.3,0);const g=new it;g.add(o,r,a),t.add(kt(g),c,v[1]);const d=new So(new Hs({map:Eo(),color:"#fff1b8",transparent:!0,opacity:0,depthWrite:!1,blending:qi}));return d.scale.setScalar(2.4),d.position.set(0,1.25,1.2),t.add(d),t.setSpeed=(y,M)=>{for(const x of v)x.rotation.x+=y*.05;c.rotation.y=-M*.35,t.rotation.z=-M*Math.min(1,Math.abs(y)/20)*.12},t.setHeadlight=y=>{u.emissiveIntensity=.2+y*1.5,d.material.opacity=y*.9,d.visible=y>.01},t}function FS(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(54,50,6,64,64,64);e.addColorStop(0,"#fff3b0"),e.addColorStop(.6,"#f5c242"),e.addColorStop(1,"#b8860b"),t.fillStyle=e,t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#a16207",t.lineWidth=5,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.stroke(),t.lineWidth=4,t.strokeRect(46,46,36,36),t.clearRect(50,50,28,28);for(const[s,o]of[[64,28],[100,64],[64,100],[28,64]])t.fillStyle="#b07d10",t.fillRect(s-5,o-5,10,10);const i=new ni(n);return i.colorSpace=Ze,i}function OS(n){const t=FS(),e=new Ge({map:t,alphaTest:.5,side:Ke,emissive:"#7a5600",emissiveIntensity:.35}),i=new rn(new fn(1.1,1.1),e,n.length);i.castShadow=!0;const s=new Se,o=new ds,r=new k,a=new k,c=new k(0,1,0),l=n.map(p=>Ht(p.x,p.z)),h=new Map;let u=0;return{mesh:i,update(p,f){const m=p-u;u=p,n.forEach((v,g)=>{let d=1,y=0;if(f.has(g)){const M=h.get(g);M===void 0||M<=0?d=0:(h.set(g,M-m),d=M/.35,y=(1-d)*2.2)}o.setFromAxisAngle(c,p*2.4+g),s.compose(r.set(v.x,l[g]+1.1+Math.sin(p*2+g)*.15+y,v.z),o,a.setScalar(d)),i.setMatrixAt(g,s)}),i.instanceMatrix.needsUpdate=!0},pop(p){h.set(p,.35)}}}function kS(){const n=new it,t=[];for(const e of li){const i=Ht(...e.start),s=new ce(new wo(1.6,2.2,32).rotateX(-Math.PI/2),new cn({color:"#facc15",transparent:!0,opacity:.85,depthWrite:!1}));s.position.set(e.start[0],i+.08,e.start[1]);const o=new So(new Hs({map:BS(e.emoji),transparent:!0,depthWrite:!1}));o.scale.set(2.2,2.2,1),o.position.set(e.start[0],i+3.2,e.start[1]);const r=new ce(new Tt(1.6,1.6,6,20,1,!0),new cn({color:"#fde68a",transparent:!0,opacity:.18,side:Ke,depthWrite:!1}));r.position.set(e.start[0],i+3,e.start[1]),s.add(r),r.position.set(0,3,0),n.add(s,o),t.push({key:e.key,ring:s,badge:o,y:i})}return n.update=(e,i)=>{for(const s of t){const o=i===null;s.ring.visible=s.badge.visible=o,s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.y=s.y+3.2+Math.sin(e*2)*.25}},n}function BS(n){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#facc15",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(n,64,64);const i=new ni(t);return i.colorSpace=Ze,i}function HS(){const n=new it,t=new ce(new tn(.7,1.4,4).rotateX(Math.PI),new cn({color:"#facc15"})),e=new ce(new Tt(.5,.5,30,10,1,!0),new cn({color:"#fde047",transparent:!0,opacity:.22,side:Ke,depthWrite:!1}));return e.position.y=15,n.add(t,e),n.place=(i,s,o,r)=>{if(n.visible=o,!o)return;const a=Ht(i,s);n.position.set(i,a+4+Math.sin(r*3)*.3,s),t.rotation.y=r*2,e.position.y=11},n}function VS(){const n=new it,t=yi("#f97316",{emissive:"#c2410c",emissiveIntensity:.5,flatShading:!0}),e=yi("#4f46e5",{emissive:"#312e81",emissiveIntensity:.4}),i=new it,s=u0.map(([o,r])=>{const a=Ht(o,r),c=Ln(new Tt(.08,.1,1.4,6),yi("#71717a"));c.position.set(o,a+.7,r);const l=Ln(new Pf(.45,.16,60,8,2,3),t);l.position.set(o,a+2,r);const h=Ln(new vt(.8,.8,.8),e);return h.position.set(o,a+2,r),h.visible=!1,i.add(c),n.add(l,h),{knot:l,cube:h,y:a}});return n.add(kt(i)),n.update=(o,r,a)=>{s.forEach((c,l)=>{const h=r.has(l);c.knot.visible=!h,c.cube.visible=h,c.knot.rotation.set(o*1.7+l,o*2.3,0);const u=a&&!h?1.25+Math.sin(o*6)*.12:1;c.knot.scale.setScalar(u),c.cube.rotation.y=o*.8,c.knot.position.y=c.y+2+Math.sin(o*2+l)*.15})},n}function GS(){const n=new it,t=Ln(new vt(.75,.55,.75),yi("#d6a565")),e=Ln(new vt(.77,.08,.2),yi("#4f46e5"));e.position.y=.24;const i=Ln(new vt(.5,.06,.5),yi("#a5b4fc"));return i.position.y=.31,n.add(t,e,i),kt(n)}function WS(){const n=new it,t=Eo(),e=yi("#fef3c7",{emissive:"#ffd27a",emissiveIntensity:1}),i=[];for(let s=60;s<Jt.z0-4;s+=34)for(const o of[-1,1]){const r=o*8.2,a=Ht(r,s),c=Ln(new Tt(.09,.12,4,6),yi("#3f3f46"));c.position.set(r,a+2,s);const l=Ln(new jt(.32,10,8),e,!1);l.position.set(r,a+4.1,s);const h=new So(new Hs({map:t,color:"#ffd27a",transparent:!0,opacity:0,depthWrite:!1,blending:qi}));h.scale.setScalar(5),h.position.copy(l.position),i.push(h),n.add(c,l,h)}return kt(n),n.setNight=s=>{e.emissiveIntensity=s*1.8;for(const o of i)o.material.opacity=s*.75,o.visible=s>.01},n}const Yd=[0,-8],XS=[18,384],Kr=[[-120,320],[-80,260],[-40,360],[-20,240],[20,300],[60,340],[100,280]],$S=[-100,468],qS=[-100,447],jl=[-60,649],lr=[0,1,2,3,4,5].map(n=>[-76+n*3,640]),YS=[-68,631.5],mc=[-55,634],tf=[2.5,450],jS=[30,Ii+12.5],ZS=[30,Ii+15.5],KS=[In.x,412],JS=[In.x,In.z1+5],Rs=[[-12,589],[-7,580],[8,580],[9,599],[-2,600]],ef=[-9,594.5],p0=[-22,768],nr=[62,784],QS=[Jt.x,470],Ec=[0,586],hr=[0,545],zs=[{key:"creation",no:0,emoji:"✨",title:b("처음 이레"),motif:b("창세기 1장"),time:"night",start:Yd,intro:b("아무것도 없는 깜깜한 밤. 분수 앞에서 E를 일곱 번 눌러 하루씩 채워 보세요."),outro:b("보기에 참 좋았어요. 일곱째 날에는 모두 쉬었어요."),steps:[{targets:[0,1,2,3,4,5,6].map(()=>Yd),reach:3,act:b("✨ 다음 날"),hint:b("분수 앞에서 하루씩 채워요"),each:"create",effect:"rest"}]},{key:"noah",no:1,emoji:"🌈",title:b("노아의 방주"),motif:b("창세기 6~9장"),time:"any",start:XS,intro:b("하늘이 어두워지고 비가 오기 시작해요. 섬 곳곳의 동물을 한 쌍씩 찾아 서쪽 바닷가의 큰 배로 데려가요."),outro:b("비가 그치고 하늘에 무지개가 떴어요. 다시는 물로 땅을 덮지 않겠다는 약속이에요."),steps:[{targets:Kr,reach:3.5,hint:b("동물을 한 쌍씩 찾아요"),each:"gather"},{targets:[qS],reach:4,act:b("🚪 방주에 태우기"),hint:b("서쪽 바닷가의 방주로 데려가요"),effect:"rainbow"}]},{key:"sea",no:2,emoji:"🌊",title:b("홍해를 건너다"),motif:b("출애굽기 14장"),time:"any",start:[In.x,394],intro:b("앞은 바다, 뒤로는 쫓아오는 사람들. 바닷가 끝에서 지팡이를 높이 들어 보세요."),outro:b("모두 마른 땅을 밟고 건넜어요. 뒤에서 바다가 다시 닫혀요."),steps:[{targets:[KS],reach:3,act:b("🪄 지팡이 들기"),hint:b("바닷가 끝에서 지팡이를 들어요"),effect:"sea-open"},{targets:[JS],reach:4,hint:b("갈라진 바닷길로 건너편 마을까지"),effect:"sea-close"}]},{key:"cana",no:3,emoji:"🫙",title:b("가나의 혼인잔치"),motif:b("요한복음 2장"),time:"any",start:[-52,645],intro:b("연못가에서 혼례 잔치가 한창인데 마실 것이 떨어졌어요. 연못에서 물을 길어 돌항아리 여섯 개를 채워요."),outro:b('잔치를 맡은 이가 놀라요. "가장 좋은 것을 이제야 내놓다니!"'),steps:[{targets:[jl],reach:2.6,act:b("🪣 물 긷기"),hint:b("연못에서 물을 길어요"),effect:"draw"},{targets:lr.slice(0,2),reach:1.9,act:b("🫙 물 붓기"),hint:b("항아리에 물을 부어요"),each:"pour"},{targets:[jl],reach:2.6,act:b("🪣 물 긷기"),hint:b("연못에서 물을 더 길어요"),effect:"draw"},{targets:lr.slice(2,4),reach:1.9,act:b("🫙 물 붓기"),hint:b("항아리에 물을 부어요"),each:"pour"},{targets:[jl],reach:2.6,act:b("🪣 물 긷기"),hint:b("마지막으로 물을 길어요"),effect:"draw"},{targets:lr.slice(4,6),reach:1.9,act:b("🫙 물 붓기"),hint:b("항아리를 가득 채워요"),each:"pour",effect:"wine"},{targets:[mc],reach:2.8,act:b("🍷 맛보게 하기"),hint:b("잔치를 맡은 이에게 한 잔 떠다 줘요"),effect:"wedding"}]},{key:"bread",no:4,emoji:"🍞",title:b("오병이어"),motif:b("요한복음 6장"),time:"any",start:[-6,584],intro:b("마당에 배고픈 이웃이 가득해요. 꼬마 별이가 도시락을 내밀어요. 떡 다섯 개와 물고기 두 마리."),outro:b("모두 배불리 먹고도 열두 바구니가 남았어요."),steps:[{targets:Rs,reach:2.6,act:b("🍞 나누기"),hint:b("돗자리마다 떡과 물고기를 나눠요"),each:"share"},{targets:[ef],reach:3,act:b("🧺 남은 것 모으기"),hint:b("별이에게 돌아가 남은 것을 모아요"),effect:"baskets"}]},{key:"samaritan",no:5,emoji:"🫏",title:b("선한 사마리아인"),motif:b("누가복음 10장"),time:"dusk",start:[-8,386],intro:b("해 질 녘 돌다리 위에 다친 나그네가 쓰러져 있어요. 먼저 지나간 두 사람은 못 본 척 건너갔어요. 나귀와 함께 가 볼까요?"),outro:b('주막 주인에게 엽전 두 닢을 맡겼어요. "모자라면 돌아올 때 더 갚을게요."'),steps:[{targets:[tf],reach:2.8,act:b("🩹 상처 싸매기"),hint:b("돌다리 위 나그네에게 가요"),effect:"bandage"},{targets:[tf],reach:2.8,act:b("🫏 나귀에 태우기"),hint:b("나그네를 나귀에 태워요"),effect:"mount"},{targets:[jS],reach:2.8,act:b("🪙 주막에 맡기기"),hint:b("천천히 걸어 대문 안 주막까지"),effect:"inn"}]},{key:"sheep",no:6,emoji:"🐑",title:b("잃은 양 한 마리"),motif:b("누가복음 15장"),time:"night",start:[-7,744],intro:b("우리에 양이 아흔아홉 마리. 한 마리가 보이지 않아요. 등불을 들고 울음소리를 따라가 보세요."),outro:b("한 마리를 찾았어요. 온 마을이 함께 기뻐해요."),steps:[{targets:[nr],reach:3,hidden:!0,hint:b("메에 소리가 커지는 쪽으로"),effect:"carry"},{targets:[p0],reach:4.5,hint:b("양을 안고 우리로 돌아가요"),effect:"fold"}]},{key:"home",no:7,emoji:"🏮",title:b("돌아온 아들"),motif:b("누가복음 15장"),time:"before-dawn",start:[-3,300],intro:b("멀리 떠났던 아들이 집으로 돌아가요. 무슨 말을 해야 할지 몰라 걸음이 무거워요."),outro:b("아버지는 아무것도 묻지 않고 잔치를 열었어요."),steps:[{targets:[QS],reach:6,hint:b("돌다리를 건너 집으로"),effect:"father-run"},{targets:["father"],reach:2.6,hint:b("아버지가 달려와요"),effect:"embrace"},{targets:[Ec],reach:4,hint:b("아버지와 함께 마당으로"),effect:"feast"}]}],tb=[14.6,598],ir=[13,592.4],gc=[[15.1,1.5,590.6],[11.2,3,591.2],[13.2,4.6,593.6]],jo=[26,602.4],po=[[12.5,602.6],[16,602.9],[19.5,602.6],[31.5,602.8]],nf=[-127.5,668],Ls=[-240,668],sf=[-172,668],Vr=[163,668],eb=[235,668],Hf=[[410,671.5],[420,664.5],[430,671.5]],m0=[436,668],Gr=[72,680],kn=[{key:"path",at:[-60,727],act:b("🌱 길가에 심기"),fate:b("🐦 단단한 길이라 씨가 묻히지 않아요. 새들이 와서 먹어 버렸어요")},{key:"rock",at:[-36,727],act:b("🌱 돌밭에 심기"),fate:b("🪨 싹은 금방 나지만 흙이 얕아요. 해가 뜨자 말라 버려요")},{key:"good",at:[-60,744],act:b("🌱 흙밭에 심기"),fate:b("🌱 부드럽고 깊은 흙이에요. 천천히, 튼튼하게 자라요")},{key:"thorn",at:[-36,744],act:b("🌱 덤불에 심기"),fate:b("🌿 가시덤불이 함께 자라 싹을 덮어 버려요")}],Jr=kn[2],of=4.5,rf=[[-63,742.5],[-60,746.5],[-57,742.5]],Zo=[-150,402],oo=[-150,416],as=6,fr=[{at:[-165,411],hello:b("안녕!")},{at:[-150,422],hello:Bi==="en"?"안녕!":"Hello!"},{at:[-135,409],hello:"¡Hola!"}],nb=[{x:-150,z:402,hx:4.9,hz:4.9},{x:120,z:382,hx:5.6,hz:3.2}],ib=[120,382],af=[115,394],Tc=[125,394],Ac=[[106,400],[109,404],[113,407]],Vi=[{key:"zacchaeus",no:9,emoji:"🌳",title:b("삭개오"),motif:b("누가복음 19장"),time:"dusk",extra:!0,start:[15,578],intro:b("귀한 손님이 등불 행렬과 함께 마을을 지나간대요. 키 작은 삭개오도 꼭 보고 싶어요."),outro:b("가진 것을 나누고, 속여 받은 것은 네 배로 갚았어요. 온 집에 웃음이 돌아왔어요."),steps:[{targets:[tb],reach:2.4,hint:b("구경꾼들 뒤로 가 봐요"),effect:"blocked"},{targets:[ir,ir,ir],reach:4,act:b("🌳 가지 딛고 오르기"),hint:b("느티나무에 올라가요"),each:"climb",effect:"see"},{targets:[ir],reach:4,act:b("👇 내려가기"),hint:b("행렬이 나무 아래 멈췄어요"),effect:"down"},{targets:[jo],reach:2.8,act:b("🚪 집으로 모시기"),hint:b("손님을 집으로 모셔요"),effect:"welcome"},{targets:po,reach:2,act:b("🪙 네 배로 갚기"),hint:b("이웃에게 엽전을 돌려줘요"),each:"repay",effect:"fourfold"}]},{key:"water",no:10,emoji:"🌊",title:b("물 위를 걷다"),motif:b("마태복음 14장"),time:"night",extra:!0,start:[-116,668],intro:b("바람 부는 밤, 배를 타고 호수로 나가요. 저 멀리 물 위에 빛이 보여요."),outro:b("바람이 멎고 물결이 잔잔해졌어요. 모두 무사히 뭍으로 돌아왔어요."),steps:[{targets:[nf],reach:3,act:b("⛵ 배에 타기"),hint:b("서쪽 바닷가의 배로 가요"),effect:"sail"},{targets:[Ls],reach:4,hint:b("불빛을 바라보며 물 위를 걸어요"),effect:"calm",zone:"water"},{targets:[sf],reach:5,act:b("⛵ 배에 오르기"),hint:b("바람이 멎었어요. 함께 배로 돌아가요"),effect:"ashore",zone:"water"}]},{key:"jonah",no:11,emoji:"🐋",title:b("요나와 큰 물고기"),motif:b("요나 1~3장"),time:"any",extra:!0,start:[150,668],intro:b("가라는 곳 말고 반대쪽으로 가는 배를 탔어요. 그런데 하늘이 심상치 않아요."),outro:b("도시 사람들이 귀를 기울이고 마음을 돌이켰어요. 멀리 돌아왔지만 늦지 않았어요."),steps:[{targets:[Vr],reach:3,act:b("⛵ 배에 타기"),hint:b("동쪽 바닷가의 배로 가요"),effect:"storm"},{targets:[eb],reach:2.6,act:b("🐋 물고기 입속으로"),hint:b("폭풍이 몰아쳐요! 뱃머리로 가요"),effect:"swallow",zone:"ship"},{targets:Hf,reach:2.4,act:b("🏮 등불 켜기"),hint:b("깜깜한 뱃속, 하루에 하나씩 등불을 켜요"),each:"lamp",effect:"three-days",zone:"belly"},{targets:[m0],reach:2.8,act:b("🙏 마음 돌이키기"),hint:b("가장 안쪽 빛으로 가요"),effect:"spit",zone:"belly"},{targets:[Gr],reach:4,hint:b("이번에는 가라는 도시로 걸어가요"),effect:"city"}]},{key:"sower",no:12,emoji:"🌱",title:b("씨 뿌리는 사람"),motif:b("마태복음 13장"),time:"any",extra:!0,start:[-48,718],intro:b("마을 뒤 들판에 네 가지 땅이 있어요. 씨앗을 골고루 뿌리고 어떻게 되는지 지켜보세요."),outro:b("좋은 땅에 떨어진 씨는 백 배나 되는 열매를 맺었어요. 마음도 땅과 같대요."),steps:[{targets:kn.map(n=>n.at),reach:of,act:b("🌱 심기"),acts:kn.map(n=>n.act),hint:b("네 땅에 씨를 뿌려요"),each:"sow",effect:"sown"},{targets:[Jr.at],reach:of,act:Jr.act,hidden:!0,wait:6,effect:"field",others:kn.filter(n=>n!==Jr).map(({at:n,act:t})=>({at:n,act:t})),hint:b("남은 씨앗 한 줌, 어느 땅에 심을까요?")},{targets:rf,reach:2.2,act:b("🌾 거두기"),wait:4.5,hint:b("이삭이 누렇게 익으면 거둬요"),each:"reap",effect:"harvest"}]},{key:"babel",no:13,emoji:"🧱",title:b("바벨탑"),motif:b("창세기 11장"),time:"any",extra:!0,start:[-128,412],intro:b("사람들이 모여 하늘에 닿는 탑을 쌓고 있어요. 흔들리는 벽돌이 탑 위에 올 때 E를 눌러 놓아 보세요."),outro:b("탑은 멈췄고, 사람들은 온 땅으로 흩어져 저마다의 말로 살아갔어요."),steps:[{targets:Array.from({length:as},()=>oo),reach:3,act:b("🧱 벽돌 놓기"),hint:b("벽돌이 초록빛일 때 놓아요"),each:"brick",effect:"babble"},{targets:[fr[0].at],reach:3.2,act:b("👋 인사하기"),hidden:!0,wait:3.5,effect:"scatter",others:fr.slice(1).map(n=>({at:n.at,act:b("👋 인사하기")})),hint:b("말이 통하는 이웃을 찾아요")}]},{key:"joseph",no:14,emoji:"🏺",title:b("요셉의 창고"),motif:b("창세기 41~45장"),time:"any",extra:!0,start:[120,403],intro:b("일곱 해는 풍년, 그다음 일곱 해는 흉년이래요. 해마다 몇 자루를 모을지 저울에서 정하고 종을 쳐 보세요."),outro:b("창고 덕분에 모두 배고픈 해를 넘겼어요. 멀어졌던 형제들도 다시 만났어요."),steps:[{targets:[Tc],reach:2.6,act:b("🔔 종 치기"),others:[{at:af,act:b("⚖️ 한 자루 더")}],hint:b("저울에서 양을 정하고 종을 쳐요"),effect:"stored"},{targets:[Tc],reach:2.6,act:b("🔔 종 치기"),others:[{at:af,act:b("⚖️ 한 자루 더")}],hint:b("나눌 양을 정하고 종을 쳐요"),effect:"shared"},{targets:Ac,reach:2.3,act:b("🌾 나눠 주기"),wait:3,hint:b("멀리서 온 형제들에게 곡식을 줘요"),each:"give",effect:"reunion"}]}],Xc=[...zs,...Vi],sb=3;function Ts(n){return n.extra?b("덧붙인 이야기"):n.no===0?b("여는 장"):ie`${n.no}장`}function ci(n){return Xc.find(t=>t.key===n)}function Vf(n,t){if(Vi.some(i=>i.key===n))return!0;const e=zs.findIndex(i=>i.key===n);return zs.slice(0,e).every(i=>t.includes(i.key))}function cf(n){var t;return((t=zs.find(e=>!n.includes(e.key)))==null?void 0:t.key)??null}function sc(n){const t=s=>{const o=s.filter(r=>Vf(r.key,n)&&!n.includes(r.key));return(o.length?o:s).map(r=>r.key)},e=Vi.some(s=>!n.includes(s.key)),i=!e&&cf(n)===null;return new Set([...t(zs),...e||i?t(Vi):[]])}function ob(n,t,e){return Xc.find(i=>Vf(i.key,e)&&Math.hypot(i.start[0]-n,i.start[1]-t)<sb)??null}function rb(n,t){return{key:n,startedAt:t,step:0,done:new Set,since:t}}function mo(n){return ci(n.key).steps[n.step]}function ab(n,t,e,i,s){const o=ci(n.key),r=o.steps[n.step];if(r.act&&!s.act)return null;if(r.act&&(r.others||s.ok===!1)){const u=g0(n,t,e);if(!u||Rc(n,i))return null;if(u.other!==void 0)return{kind:"other",key:n.key,step:n.step,index:u.other,at:r.others[u.other].at};if(s.ok===!1)return{kind:"miss",key:n.key,step:n.step}}if(r.act&&Rc(n,i))return null;let a=!1,c;if(r.targets.forEach((u,p)=>{if(a&&r.act||n.done.has(p))return;const f=u==="father"?s.father:u;f&&Math.hypot(f[0]-t,f[1]-e)<r.reach&&(n.done.add(p),a=!0,c=u==="father"?void 0:u)}),!a)return null;const l=r.targets.length;if(n.done.size<l)return{kind:"step",key:n.key,step:n.step,effect:r.each,done:n.done.size,total:l,at:c};if(n.step===o.steps.length-1)return{kind:"done",key:n.key,seconds:i-n.startedAt,effect:r.effect??r.each,at:c};const h={kind:"step",key:n.key,step:n.step,effect:r.effect??r.each,done:l,total:l,at:c};return n.step+=1,n.done=new Set,n.since=i,h}function jd(n,t,e){const i=mo(n);let s=null,o=1/0;return i.targets.forEach((r,a)=>{if(n.done.has(a)||r==="father")return;const c=t===void 0||e===void 0?a:Math.hypot(r[0]-t,r[1]-e);c<o&&(s=r,o=c)}),s}function Rc(n,t){const{wait:e}=mo(n);return!!e&&t-n.since<e}function g0(n,t,e){var a;const i=mo(n);if(!i.act)return null;let s=null,o=i.reach;const r=(c,l)=>{const h=Math.hypot(c[0]-t,c[1]-e);h<o&&(o=h,s=l)};return i.targets.forEach((c,l)=>{var h;return c!=="father"&&!n.done.has(l)&&r(c,{act:((h=i.acts)==null?void 0:h[l])??i.act})}),(a=i.others)==null||a.forEach((c,l)=>r(c.at,{act:c.act,other:l})),s}function cb(n,t,e,i=1/0){var s;return Rc(n,i)?null:((s=g0(n,t,e))==null?void 0:s.act)??null}function Zd(n){return Math.min(1,Math.max(0,1-n/120))}const lb=11;function Kd(n,t,e,i=lb){const s=t[0]-n[0],o=t[1]-n[1],r=Math.hypot(s,o),a=1.6;if(r<=a)return n;const c=Math.min(r-a,i*e);return[n[0]+s/r*c,n[1]+o/r*c]}function Jd(n,t,e=2.4){const i=[];let s=t;for(const o of n){const r=o[0]-s[0],a=o[1]-s[1],c=Math.hypot(r,a),l=c>e?[s[0]+r/c*e,s[1]+a/c*e]:o;i.push(l),s=l}return i}function oc(n,t,e){const s=Math.floor(n/e)*e+t*e;return s>n?s:s+e}function Wr(n,t){return Math.atan2(n[0]-t[0],n[1]-t[1])}function hb(n,t,e){const i=n-Wr(t,e);return Math.abs(Math.atan2(Math.sin(i),Math.cos(i)))}const x0=.78;function fb(n,t,e,i=x0){const s=t>i?n+e/3.2:n-e/1.6;return Math.min(1,Math.max(0,s))}function ub(n){const t=(n%8-4)/2.2;return t<=0||t>=1?0:(Math.floor(n/8)%2?-1:1)*.6*Math.sin(Math.PI*t)}function ct(n,t={}){return new Ge({color:n,...t})}function K(n,t,e=!0){const i=new ce(n,t);return i.castShadow=e,i.receiveShadow=!0,i}const Mr=n=>n*n*(3-2*n);function db(){const n=new it,t=In.z1-In.z0+8,e=(In.z0+In.z1)/2,i=new it;i.add(K(new fn(In.half*2+1.5,t).rotateX(-Math.PI/2),ct("#cdb98f"),!1)),i.position.set(In.x,t0+.02,e);for(let f=0;f<18;f++){const m=K(new fn(In.half*2,.5).rotateX(-Math.PI/2),ct("#b59f74"),!1);m.position.set(0,.01,-t/2+(f+.5)*(t/18)),i.add(m)}kt(i);const s=7,o=new vr({color:"#1f6fae",transparent:!0,opacity:.82,shininess:90,specular:"#bfe6ff"}),r=new vr({color:"#4fa3d9",transparent:!0,opacity:.85,shininess:60}),a=[-1,1].map(f=>{const m=new it,v=K(new vt(3,s,t).translate(0,s/2,0),o,!1),g=K(new vt(3.1,.25,t).translate(0,s,0),r,!1),d=K(new vt(.35,.4,t).translate(-f*1.45,s+.05,0),ct("#f0f9ff"),!1);return m.add(d),m.add(v,g),kt(m),m.position.set(In.x+f*(In.half+1.6),Ve,e),m}),c=ct("#f59e0b"),l=Array.from({length:12},(f,m)=>{const v=K(new tn(.35,1.1,6).rotateX(Math.PI/2),m%3?c:ct("#f472b6"),!1);return a[m%2].add(v),{f:v,z:-t/2+m*37%100/100*t,y:1.5+m%4*1.2,speed:2+m%5}});n.add(i,...a);let h=0,u=0;const p=()=>{const f=Mr(u);for(const m of a)m.scale.y=Math.max(.001,f);i.scale.x=Math.max(.001,f),n.visible=u>.002};return p(),n.setOpen=f=>h=f?1:0,n.update=(f,m)=>{if(u!==h&&(u=h>u?Math.min(1,u+m/2.4):Math.max(0,u-m/1.6),p()),!!n.visible)for(const v of l)v.z+=v.speed*m,v.z>t/2&&(v.z=-t/2),v.f.position.set(Math.sin(f+v.y)*.6,v.y,v.z)},n}function _0(){const n=new it,t=K(new Tt(.42,.3,.4,12,1,!0),ct("#a16207",{side:Ke}));t.position.y=.2;const e=K(new jn(.42,.05,6,16).rotateX(Math.PI/2),ct("#854d0e"));e.position.y=.4;const i=K(new jt(.36,10,6,0,Math.PI*2,0,Math.PI/2),ct("#fef3c7"));return i.position.y=.3,i.scale.y=.5,n.add(t,e,i),kt(n,{key:"basket"})}function pb(){const n=_0();return n.scale.setScalar(.8),n}function mb(){const n=new it,t=[],e=[],i=new it;Rs.forEach(([r,a],c)=>{const l=Ht(r,a),h=K(new vt(3.4,.06,2.4),ct("#e3cf98"));h.position.set(r,l+.03,a);const u=K(new vt(3.5,.05,2.5),ct("#b45309"),!1);u.position.set(r,l+.01,a),i.add(u,h);for(const d of[-1,1]){const y=qn[(c*2+(d>0?1:0))%qn.length],M=ei(y.kind,y.palette);M.scale.setScalar(.85),M.position.set(r+d*1.05,l-.25,a),M.rotation.y=d>0?-Math.PI/2:Math.PI/2,n.add(M),e.push({c:M,i:c})}const p=new it,f=K(new Tt(.45,.45,.06,14),ct("#fafaf9")),m=K(new vt(.5,.16,.3),ct("#f5f5f4"));m.position.y=.11;const v=K(new Tt(.4,.4,.05,14),ct("#e7e5e4"));v.position.set(.7,0,.2);const g=K(new tn(.15,.6,6).rotateZ(Math.PI/2),ct("#d97706"));g.position.set(.7,.1,.2),p.add(f,m,v,g),kt(p,{key:"meal"}),p.position.set(r-.2,l+.08,a),p.visible=!1,n.add(p),t.push(p)}),n.add(kt(i));const s=new it;for(let r=0;r<12;r++){const a=Math.PI*.15+r/11*Math.PI*.7,c=_0(),l=ef[0]-3.2*Math.cos(a)-1.5,h=ef[1]-3.2*Math.sin(a)+1.5;c.position.set(l,Ht(l,h),h),s.add(c)}kt(s),s.visible=!1,n.add(s);const o=new Set;return n.setShared=(r,a)=>{t[r].visible=a,a?o.add(r):o.delete(r)},n.setBaskets=r=>s.visible=r,n.update=r=>{e.forEach(({c:a,i:c},l)=>a.animate(r+l*.9,{speed:0,grounded:!0,emote:o.has(c)&&Math.sin(r*.7+l)>.6?1:0,riding:!1,landed:9}))},n}function Qd(){const n=new it,t=ct("#f5f5f4"),e=ct("#3f3f46");for(const[s,o,r,a]of[[0,.75,0,.55],[.3,.8,.3,.38],[-.3,.8,.3,.38],[.28,.78,-.32,.38],[-.28,.78,-.32,.38],[0,1.08,0,.4]]){const c=K(new jt(a,10,8),t);c.position.set(s,o,r),n.add(c)}const i=K(new jt(.26,10,8),e);i.position.set(0,.95,.62),i.scale.set(.9,1,1.2);for(const s of[-1,1]){const o=K(new jt(.1,6,4),e);o.position.set(s*.24,1.02,.56),o.scale.set(1.6,.6,.8),n.add(o)}for(const[s,o]of[[.25,.3],[-.25,.3],[.25,-.3],[-.25,-.3]]){const r=K(new Tt(.07,.07,.45,6),e);r.position.set(s,.22,o),n.add(r)}return kt(n,{key:"flock-sheep"}),n.add(i),n}function gb(){const n=new it,[t,e]=p0,i=Ht(t,e),s=ct("#8b5e34"),o=6.5;for(let c=0;c<18;c++){const l=c/18*Math.PI*2;if(c===16)continue;const h=t+Math.cos(l)*o,u=e+Math.sin(l)*o,p=K(new Tt(.12,.14,1.4,6),s);if(p.position.set(h,Ht(h,u)+.7,u),n.add(p),c===15)continue;const f=(c+1)%18/18*Math.PI*2,m=t+Math.cos(f)*o,v=e+Math.sin(f)*o;for(const g of[.55,1.05]){const d=K(new vt(.08,.1,Math.hypot(m-h,v-u)),s);d.position.set((h+m)/2,(Ht(h,u)+Ht(m,v))/2+g,(u+v)/2),d.lookAt(m,d.position.y,v),n.add(d)}}kt(n);const r=[];for(let c=0;c<14;c++){const l=Qd(),h=c*2.4,u=1.2+c%4*1.1;l.position.set(t+Math.cos(h)*u,i,e+Math.sin(h)*u),l.rotation.y=h*1.7,l.scale.setScalar(.85+c%3*.08),n.add(l),r.push(l)}const a=Qd();return n.add(a),n.lost=a,n.setLostAt=c=>{a.parent!==n&&n.add(a),a.scale.setScalar(1),a.rotation.set(0,c==="hill"?2.2:.4,0);const[l,h]=c==="hill"?nr:[t+2.2,e-1.5];a.position.set(l,Ht(l,h),h)},n.setLostAt("hill"),n.update=c=>{r.forEach((l,h)=>{l.position.y=i+Math.max(0,Math.sin(c*2+h))*.05,l.children[l.children.length-1].position.y=.95-Math.max(0,Math.sin(c*.8+h*1.3))*.35}),a.parent===n&&(a.rotation.z=Math.sin(c*6)*.04)},n}function Gf(){const n=new it,t=K(new Tt(.03,.03,.9,5),ct("#6b4a32"),!1);t.rotation.z=Math.PI/2.6,t.position.set(.25,.3,0);const e=K(new Tt(.2,.2,.4,10),ct("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.2}),!1);e.position.set(.6,.05,0);const i=K(new Tt(.205,.205,.12,10),ct("#2563eb",{emissive:"#1d4ed8",emissiveIntensity:.6}),!1);return i.position.set(.6,.18,0),n.add(t,e,i),kt(n,{key:"hand-lantern"})}function xb(){const n=ei("hanbok",{top:"#f8fafc",bottom:"#e2e8f0",accent:"#78716c",skin:"#f3d2b5",hair:"#a8a29e"}),t=new it,e=new Ge({color:"#18181b",transparent:!0,opacity:.88}),i=new ce(new Tt(1,1,.03,24),e);i.position.y=.36;const s=new ce(new Tt(.3,.36,.55,16),e);return s.position.y=.66,t.add(i,s),n.head.add(t),n.position.set(hr[0],Ht(...hr),hr[1]),n.rotation.y=Math.PI,n}function _b(){const n=new it,[t,e]=Ec,i=Ht(t,e),s=K(new vt(7,.18,2),ct("#9a3412"));s.position.set(t,i+.55,e+4),n.add(s);for(const[a,c]of[[-3.2,-.8],[3.2,-.8],[-3.2,.8],[3.2,.8]]){const l=K(new vt(.2,.5,.2),ct("#7c2d12"));l.position.set(t+a,i+.25,e+4+c),n.add(l)}const o=["#fef3c7","#fecaca","#bbf7d0","#fde68a","#e0e7ff","#fed7aa"];for(let a=0;a<12;a++){const c=K(new jt(.28,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),ct("#fafaf9",{side:Ke}));c.position.set(t-3+a%6*1.2,i+.92,e+4+(a<6?-.45:.45));const l=K(new jt(.22,8,6),ct(o[a%o.length]));l.scale.y=.45,l.position.copy(c.position).add(new k(0,-.04,0)),n.add(c,l)}const r=K(new Tt(.02,.02,9,4).rotateZ(Math.PI/2),ct("#57534e"),!1);r.position.set(t,i+3.6,e+4),n.add(r);for(let a=0;a<7;a++){const c=K(new jt(.25,10,8),ct("#dc2626",{emissive:"#f97316",emissiveIntensity:1}),!1);c.scale.y=1.3,c.position.set(t-3.6+a*1.2,i+3.25,e+4),n.add(c)}return kt(n),n.visible=!1,n}function vb(n){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#7c3aed",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(n,64,64);const i=new ni(t);return i.colorSpace=Ze,i}function yb(){const n=new it,t=Xc.map(e=>{const i=Ht(...e.start),s=new ce(new wo(1.6,2.2,32).rotateX(-Math.PI/2),new cn({color:"#a78bfa",transparent:!0,opacity:.9,depthWrite:!1}));s.position.set(e.start[0],i+.08,e.start[1]);const o=new ce(new Tt(1.6,1.6,8,20,1,!0),new cn({color:"#c4b5fd",transparent:!0,opacity:.2,side:Ke,depthWrite:!1}));o.position.y=4,s.add(o);const r=new So(new Hs({map:vb(e.emoji),transparent:!0,depthWrite:!1}));return r.scale.set(2.4,2.4,1),n.add(s,r),{key:e.key,ring:s,badge:r,x:e.start[0],z:e.start[1],y:i}});return n.update=(e,i)=>{for(const s of t){const o=i.has(s.key);s.ring.visible=s.badge.visible=o,o&&(s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.set(s.x,s.y+3.4+Math.sin(e*2)*.25,s.z))}},n}const v0=["cow","sheep","deer","rabbit","dog","hen","duck"],Mb={sheep:b("양"),cow:b("소"),hen:b("닭"),rabbit:b("토끼"),deer:b("사슴"),duck:b("오리"),dog:b("강아지"),donkey:b("나귀")},tp=new Map;function Cc(n){let t=tp.get(n);return t||(t=new Ge({color:n}),tp.set(n,t)),t}function ln(n,t,e,i,s,o=1,r=1,a=1){const c=new ce(new jt(n,12,9),Cc(t));return c.position.set(e,i,s),c.scale.set(o,r,a),c.castShadow=!0,c}function kr(n,t,e,i,s,o){const r=new ce(new Tt(n,n,t,6),Cc(e));return r.position.set(i,s,o),r.castShadow=!0,r}const Sb={sheep:{body:"#f5f5f4",head:"#3f3f46",leg:"#3f3f46",size:1},cow:{body:"#fafaf9",head:"#fafaf9",leg:"#57534e",size:1.25},hen:{body:"#fafaf9",head:"#fafaf9",leg:"#f59e0b",size:.6,bird:!0},rabbit:{body:"#e7e5e4",head:"#e7e5e4",leg:"#d6d3d1",size:.6},deer:{body:"#b45309",head:"#b45309",leg:"#78350f",size:1.05},duck:{body:"#fde047",head:"#fde047",leg:"#f97316",size:.6,bird:!0},dog:{body:"#d6a76c",head:"#d6a76c",leg:"#b07d45",size:.8},donkey:{body:"#a8a29e",head:"#a8a29e",leg:"#57534e",size:1.2}};function Pc(n){const t=new it;t.kind=n;const e=Sb[n],i=new it,s=new it,o=[];if(e.bird){i.add(ln(.42,e.body,0,.62,0,1,.9,1.15)),i.add(ln(.2,e.body,0,.75,-.42,.8,1.1,1)),s.add(ln(.26,e.head,0,0,0));const c=new ce(new tn(.09,.24,6).rotateX(Math.PI/2),Cc(n==="duck"?"#f97316":"#f59e0b"));c.position.set(0,-.03,.27),c.castShadow=!0,n==="duck"&&c.scale.set(1.8,.6,1),s.add(c),n==="hen"&&s.add(ln(.08,"#dc2626",0,.24,.02,.8,1.2,1.6)),s.position.set(0,1.08,.3);for(const l of[-.15,.15])o.push(kr(.04,.35,e.leg,l,.18,0))}else{i.add(ln(.55,e.body,0,.78,0,.95,.85,1.3)),s.add(ln(.36,e.head,0,0,0)),s.position.set(0,1.12,.68);for(const[c,l]of[[.28,.38],[-.28,.38],[.28,-.38],[-.28,-.38]])o.push(kr(.08,.5,e.leg,c,.25,l));if(n==="sheep"){for(const[c,l,h]of[[.3,.85,.3],[-.3,.85,.3],[.3,.85,-.32],[-.3,.85,-.32],[0,1.1,0]])i.add(ln(.38,"#f5f5f4",c,l,h));s.add(ln(.12,"#3f3f46",.27,.06,-.05,1.6,.6,.8),ln(.12,"#3f3f46",-.27,.06,-.05,1.6,.6,.8))}if(n==="cow"){i.add(ln(.22,"#292524",.36,.92,.1,.5,1,1.2),ln(.2,"#292524",-.3,.8,-.3,.5,1,1)),s.add(ln(.2,"#fda4af",0,-.12,.28,1.3,.8,.8));for(const c of[-1,1]){const l=new ce(new tn(.06,.22,6),Cc("#fef3c7"));l.position.set(c*.22,.32,-.05),l.rotation.z=-c*.5,l.castShadow=!0,s.add(l)}}if(n==="rabbit"){for(const c of[-1,1])s.add(ln(.09,"#e7e5e4",c*.12,.42,-.05,.9,3.2,.7));i.add(ln(.14,"#fafaf9",0,.85,-.68))}if(n==="deer"){for(const c of[-1,1]){const l=kr(.03,.45,"#78350f",c*.18,.45,-.05);l.rotation.z=-c*.35;const h=kr(.025,.2,"#78350f",c*.3,.6,.05);h.rotation.x=.6,s.add(l,h)}for(const[c,l]of[[.25,.1],[-.2,-.2],[.1,-.4],[-.3,.25]])i.add(ln(.06,"#fef3c7",c,1.18,l))}if(n==="dog"){for(const l of[-1,1])s.add(ln(.12,"#92400e",l*.3,.02,-.02,.6,1.5,.9));s.add(ln(.08,"#18181b",0,-.02,.36));const c=kr(.05,.4,e.body,0,1.05,-.75);c.rotation.x=-.6,i.add(c)}if(n==="donkey"){for(const c of[-1,1])s.add(ln(.08,"#78716c",c*.14,.45,-.08,.9,3,.7));s.add(ln(.2,"#d6d3d1",0,-.1,.3,1.1,.8,.9)),i.add(ln(.12,"#44403c",0,1.25,.25,.6,.8,2.6))}if(n!=="sheep")for(const c of[-1,1])s.add(ln(.05,"#18181b",c*.16,.08,.3))}if(e.bird)for(const c of[-1,1])s.add(ln(.04,"#18181b",c*.13,.06,.2));kt(i,{key:`${n}|body`}),kt(s,{key:`${n}|head`}),i.add(s);const r=new it;r.add(i,...o),t.add(r),t.scale.setScalar(e.size);const a=Math.random()*6;return t.animate=(c,l)=>{if(r.visible=!h0(t),!r.visible)return;const h=Math.min(1,l);i.position.y=Math.abs(Math.sin(c*9+a))*.08*h+Math.sin(c*1.5+a)*.015,s.rotation.x=Math.sin(c*.9+a)*.12*(1-h),o.forEach((u,p)=>u.rotation.x=Math.sin(c*9+a+(p%2?Math.PI:0)+(p>1?Math.PI:0))*.5*h)},t}function bb(n){const t=new it;return t.animals=[Pc(n),Pc(n)],t.animals[0].position.x=-.65,t.animals[1].position.set(.65,0,-.35),t.add(...t.animals),t}const sr=(n,t,e=0,i=0)=>n.animate(t,{speed:i,grounded:!0,emote:e,riding:!1,landed:9});function xc(n,t){const e=new So(new Hs({map:Eo(),color:n,transparent:!0,depthWrite:!1,blending:qi}));return e.scale.set(t,t,1),e}function wb(n,t,e){const i=document.createElement("canvas");i.width=128,i.height=256;const s=i.getContext("2d");s.fillStyle=t,s.fillRect(0,0,128,256),s.strokeStyle="#b91c1c",s.lineWidth=12,s.strokeRect(6,6,116,244),s.fillStyle=e,s.font='bold 76px "Pretendard", "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",[...n].forEach((r,a,c)=>s.fillText(r,64,128+(a-(c.length-1)/2)*92));const o=new ni(i);return o.colorSpace=Ze,o}function Eb(){const n=new it,t=Ht(0,0),e=[],i=()=>{const z=new it;return z.visible=!1,e.push(z),n.add(z),z},s=(z,D,O,G,F,$=1)=>(D.position.set(O,G,F),D.userData.s=$,D.scale.setScalar($),z.add(D),D),o=i(),r=new it;r.add(xc("#fff7d6",9),K(new jt(.55,16,12),new cn({color:"#fffbeb"}),!1)),s(o,r,0,t+9,0);const a=i(),c=new it;for(let z=0;z<4;z++){const D=z/4*Math.PI*2+.4,O=new it;for(const[G,F,$,V]of[[0,0,0,1.3],[1.2,-.2,.2,.95],[-1.2,-.25,-.1,.9],[.3,.5,-.4,.85]]){const et=K(new jt(V,12,9),ct("#ffffff",{emissive:"#e0f2fe",emissiveIntensity:.35}),!1);et.position.set(G,F,$),O.add(et)}O.position.set(Math.cos(D)*9,0,Math.sin(D)*9),c.add(O)}kt(c),s(a,c,0,t+12.5,0);const l=K(new Tt(.25,1.3,3.6,18,1,!0),new Ge({color:"#7dd3fc",transparent:!0,opacity:.55,side:Ke,depthWrite:!1}),!1);s(a,l,0,t+2.6,0);const h=i(),u=Ue.map(z=>Math.atan2(z.door[1],z.door[0])),p=z=>u.some(D=>Math.abs(Math.atan2(Math.sin(z-D),Math.cos(z-D)))<.22)||Math.abs(Math.atan2(Math.sin(z-Math.PI/2),Math.cos(z-Math.PI/2)))<.2,f=["#f472b6","#facc15","#a78bfa","#fb7185","#ffffff","#fb923c"];for(let z=0;z<40;z++){const D=z/40*Math.PI*2;if(p(D))continue;const O=z%3===0?14.6:13.4+z%2*.9,G=Math.cos(D)*O,F=Math.sin(D)*O,$=new it;if(z%3===0){const V=K(new Tt(.12,.16,1.2,6),ct("#8b5e34"));V.position.y=.6;const et=K(new jt(.85,10,8),ct(z%2?"#4ade80":"#22c55e"));et.position.y=1.6,$.add(V,et)}else{const V=K(new Tt(.03,.03,.5,4),ct("#16a34a"),!1);V.position.y=.25;const et=K(new jt(.2,8,6),ct(f[z%f.length]),!1);et.position.y=.55,$.add(V,et)}kt($,{key:`day3|${z%3===0?`tree${z%2}`:`flower${z%f.length}`}`}),s(h,$,G,Ht(G,F),F,z%3===0?1:1.3)}const m=i(),v=new it,g=new it;g.add(K(new jt(1.2,16,12),new cn({color:"#fbbf24"}),!1),xc("#fde68a",6)),g.position.x=7;const d=new it;d.add(K(new jt(.85,16,12),new cn({color:"#e0e7ff"}),!1),xc("#c7d2fe",3.5)),d.position.x=-7,v.add(g,d),s(m,v,0,t+14,0);const y=i(),M=[];for(let z=0;z<3;z++){const D=K(new tn(.22,.8,6).rotateZ(-Math.PI/2),ct(["#f97316","#38bdf8","#facc15"][z]));s(y,D,0,t+1,0),M.push(D)}const x=[];for(let z=0;z<6;z++){const D=new it;D.add(K(new jt(.22,8,6),ct("#fafaf9"),!1));for(const O of[-1,1]){const G=K(new vt(.6,.04,.26),ct("#f5f5f4"),!1);G.position.x=O*.35,D.add(G)}s(y,D,0,t+8,0),x.push(D)}const T=i(),w=[],A=["cow","sheep","rabbit","deer","dog","hen","duck","donkey"];A.forEach((z,D)=>{const O=-Math.PI/2+.75+D/(A.length-1)*(Math.PI*2-1.5),G=Math.cos(O)*7.6,F=Math.sin(O)*7.6,$=Pc(z);$.rotation.y=Math.atan2(-G,-F)+Math.PI,s(T,$,G,Ht(G,F),F,$.scale.x),w.push($)});const L=i(),_=K(new wo(5.4,6.2,48).rotateX(-Math.PI/2),new cn({color:"#fcd34d",transparent:!0,opacity:.5,depthWrite:!1}),!1);s(L,_,0,t+.06,0);const E=new Array(7).fill(-99);let N=0;return n.setDay=(z,D=!1)=>{e.forEach((O,G)=>{const F=G<z;F&&!O.visible&&(E[G]=D?-99:N),O.visible=F}),r.visible=z<4},n.update=z=>{N=z,e.forEach((D,O)=>{if(!D.visible)return;const G=Mr(Math.min(1,(z-E[O])/1.4));D.children.forEach((F,$)=>F.scale.setScalar(Math.max(.001,(F.userData.s??1)*Mr(Math.min(1,Math.max(0,G*1.6-$/Math.max(1,D.children.length)*.6))))))}),c.rotation.y=z*.05,l.scale.y=(l.userData.s??1)*(.9+Math.sin(z*5)*.08)*Math.min(1,l.scale.x),v.rotation.z=z*.25,M.forEach((D,O)=>{const G=(z*.45+O/3)%1*Math.PI,F=O*2.1+Math.floor(z*.45+O/3)*1.3;D.position.set(Math.cos(F)*(Math.cos(G)*2.4),t+.9+Math.sin(G)*1.6,Math.sin(F)*(Math.cos(G)*2.4)),D.rotation.set(0,-F,Math.cos(G)*.9)}),x.forEach((D,O)=>{const G=z*.5+O/x.length*Math.PI*2;D.position.set(Math.cos(G)*10,t+8+Math.sin(z+O)*.6,Math.sin(G)*10),D.rotation.y=-G,D.children[1].rotation.z=Math.sin(z*10+O)*.5,D.children[2].rotation.z=-Math.sin(z*10+O)*.5}),w.forEach(D=>D.animate(z,0)),_.material.opacity=.35+Math.sin(z*1.5)*.15},n.setDay(0),n}function Tb(){const n=new it,[t,e]=$S,i=new it,s=ct("#7c4a26"),o=K(new vt(20,1.4,6.4),ct("#5b3418"));o.position.y=.4;const r=K(new vt(22,1.6,7.6),s);r.position.y=1.9;const a=K(new vt(22.2,.35,7.8),ct("#a16207"));a.position.y=2.85;const c=K(new vt(11,2.6,3.6),ct("#b45309"));c.position.set(0,4.1,1.6);const l=K(Wc(6.6,2.6,1.6),ct("#57534e",{side:Ke}));l.position.set(0,5.4,1.6);const h=K(new vt(8,.7,.05),ct("#292524"),!1);h.position.set(0,4.4,-.22),i.add(o,r,a,c,l,h),kt(i),i.position.set(t,Ve-.3,e),n.add(i);const u=Ve-.3+2.7,p=e-17,f=Ht(t,p),m=Math.hypot(e-3.8-p,u-f),v=K(new vt(2.6,.2,m),ct("#a16207"));v.position.set(t,(u+f)/2,(e-3.8+p)/2),v.rotation.x=-Math.atan2(u-f,e-3.8-p),n.add(v),n.pairs=v0.map(z=>bb(z)),n.add(...n.pairs),n.deck=z=>new k(t-8.4+z*2.8,u,e-1.8),n.resetPair=(z,D)=>{const O=n.pairs[z];if(D)O.position.copy(n.deck(z)),O.rotation.y=Math.PI;else{const[G,F]=Kr[z];O.position.set(G,Ht(G,F),F),O.rotation.y=z*1.3}},n.pairs.forEach((z,D)=>n.resetPair(D,!1));const g=900,d=new Float32Array(g*6),y=(z,D)=>z+Math.random()*(D-z);for(let z=0;z<g;z++){const D=y(-35,35),O=y(0,30),G=y(-35,35);d.set([D,O,G,D+.05,O-.9,G],z*6)}const M=new un;M.setAttribute("position",new An(d,3));const x=new Ip(M,new Tf({color:"#c7d2fe",transparent:!0,opacity:.55}));x.frustumCulled=!1,x.visible=!1,n.add(x);const T=new it,w=["#ef4444","#f97316","#facc15","#22c55e","#3b82f6","#6366f1","#a855f7"],A=w.map(z=>new cn({color:z,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));w.forEach((z,D)=>{const O=new ce(new jn(62-D*1.5,.75,6,96,Math.PI),A[D]);T.add(O)}),T.position.set(0,Ve-8,500),T.visible=!1,n.add(T);let L=-99;const _=new it;_.add(K(new jt(.35,10,8),ct("#ffffff"),!1));const E=K(new vt(.05,.05,.5),ct("#65a30d"),!1);E.position.set(0,-.05,.45),_.add(E);for(const z of[-1,1]){const D=K(new vt(.9,.05,.35),ct("#fafaf9"),!1);D.position.x=z*.5,_.add(D)}_.visible=!1,n.add(_);let N=0;return n.setRain=z=>x.visible=z,n.setRainbow=(z,D=!1)=>{T.visible=_.visible=z,L=D?-99:N},n.update=(z,D,O)=>{if(N=z,i.rotation.z=Math.sin(z*.6)*.012,i.position.y=Ve-.3+Math.sin(z*.8)*.06,x.visible){x.position.set(O.x,O.y-6,O.z);const G=M.attributes.position,F=G.array,$=26*Math.min(D,.1);for(let V=0;V<g;V++){let et=F[V*6+1]-$;et<0&&(et+=30),F[V*6+1]=et,F[V*6+4]=et-.9}G.needsUpdate=!0}if(T.visible){const G=Mr(Math.min(1,(z-L)/3));A.forEach($=>$.opacity=.42*G);const F=z*.6;_.position.set(t+Math.cos(F)*7,u+7+Math.sin(z*1.3)*.5,e+Math.sin(F)*7),_.rotation.y=-F,_.children[2].rotation.z=Math.sin(z*9)*.5,_.children[3].rotation.z=-Math.sin(z*9)*.5}},n}function Ab(){const n=[[0,0],[.38,0],[.55,.25],[.62,.7],[.55,1.15],[.4,1.35],[.44,1.48],[.4,1.5]].map(([i,s])=>new yt(i,s)),t=new it;t.add(K(new zc(n,16),ct("#a8a29e")));const e=K(new jn(.6,.04,6,18).rotateX(Math.PI/2),ct("#78716c"),!1);return e.position.y=.85,t.add(e),kt(t,{key:"stone-jar"}),t.surface=K(new Di(.38,16).rotateX(-Math.PI/2),new Ge({color:"#60a5fa"}),!1),t.surface.position.y=1.4,t.surface.visible=!1,t.add(t.surface),t}function Rb(){const n=new it;n.add(K(new Tt(.28,.22,.4,10),ct("#92400e")));const t=K(new Di(.25,10).rotateX(-Math.PI/2),ct("#60a5fa"),!1);t.position.y=.17;const e=K(new jn(.27,.02,4,12,Math.PI),ct("#57534e"),!1);return e.position.y=.2,n.add(t,e),kt(n,{key:"bucket"})}function y0(){const n=new it;n.add(K(new Tt(.14,.09,.2,10),ct("#f5f5f4")));const t=K(new Di(.12,10).rotateX(-Math.PI/2),ct("#9f1239"),!1);return t.position.y=.09,n.add(t),kt(n,{key:"cup"})}function Cb(){const n=new it,t=lr.map(([x,T])=>{const w=Ab();return w.position.set(x,Ht(x,T),T+1),n.add(w),w}),e=new Ge({color:"#60a5fa"}),i=new Ge({color:"#881337"});t.forEach(x=>x.surface.material=e);const[s,o]=YS,r=Ht(s,o),a=new it;for(const[x,T]of[[-1.1,"#dc2626"],[1.1,"#1d4ed8"]]){const w=K(new vt(2.2,.7,1.4),ct(T));w.position.set(x,.35,0),a.add(w)}const c=K(new vt(4.6,.12,1.6),ct("#7c2d12"));c.position.y=.76,a.add(c);for(const[x,T]of[[-1.9,"#ef4444"],[1.9,"#3b82f6"]]){const w=K(new Tt(.08,.08,.6,8),ct(T),!1);w.position.set(x,1.12,-.4);const A=xc("#fdba74",.9);A.position.set(x,1.55,-.4),a.add(w,A)}const l=new it,h=["#b91c1c","#fbbf24","#fef3c7","#16a34a","#f97316"];for(let x=0;x<5;x++){const T=K(new Tt(.28,.2,.18,10),ct("#f5f5f4"));T.position.set(-1.4+x*.7,.92,.15);const w=K(new tn(.22,.35,8),ct(h[x]));w.position.set(-1.4+x*.7,1.15,.15),l.add(T,w)}for(const x of[-.5,.5]){const T=y0();T.position.set(x,.92,-.35),l.add(T)}kt(a),kt(l),l.visible=!1,a.add(l),a.position.set(s,r,o),n.add(a);const u={top:"#15803d",bottom:"#dc2626",accent:"#facc15",skin:"#f6d7bf",hair:"#1f2937"},p={top:"#1e40af",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#f1cfb1",hair:"#111827"},f=ei("hanbok",u),m=ei("hanbok",p);f.position.set(s-.9,r,o-1.6),m.position.set(s+.9,r,o-1.6),(x=>{for(const T of[-1,1]){const w=K(new Di(.09,10),new cn({color:"#ef4444"}),!1);w.position.set(T*.2,.05,.43),x.head.add(w)}})(f);const g=[2,5,7].map((x,T)=>{const w=qn[x%qn.length],A=ei(w.kind,w.palette);return A.position.set(s-3.4+T*3.4+0,r,o+(T===1?-3.2:1.6)),A.rotation.y=T===1?0:Math.PI,T!==1&&(A.position.x=s+(T===0?-3.2:3.2)),A}),d=qn[3%qn.length],y=ei(d.kind,d.palette);y.position.set(mc[0]+.8,Ht(...mc),mc[1]),y.rotation.y=-Math.PI/2,n.add(f,m,y,...g);let M=!1;return n.setFilled=(x,T)=>t[x].surface.visible=T,n.setWine=x=>t.forEach(T=>T.surface.material=x?i:e),n.setFeast=x=>{M=x,l.visible=x},n.update=x=>{sr(f,x,M&&Math.sin(x*.6)>.4?2:0),sr(m,x+1,M&&Math.sin(x*.6+1)>.4?2:0),sr(y,x+2,M&&Math.sin(x*.8)>.7?1:0),g.forEach((T,w)=>sr(T,x+w*1.7,M&&Math.sin(x*.7+w*2)>.5?1:0))},n}function Pb(){const n=new it,t=qn[1%qn.length],e=ei("hanbok",{...t.palette,top:"#d6d3d1",bottom:"#a8a29e"}),i=K(new jn(.42,.07,6,18).rotateX(Math.PI/2),ct("#ffffff"),!1);i.position.y=.12,e.head.add(i),n.add(e),n.donkey=Pc("donkey");const s=K(new vt(.9,.18,1),ct("#b91c1c"));s.position.y=1.32,n.donkey.add(s),n.add(n.donkey);const o=[0,4].map(d=>{const y=qn[d%qn.length],M=ei(y.kind,y.palette);return M.visible=!1,n.add(M),M});let r=-99;const[a,c]=ZS,l=Ht(a,c),h=K(new Tt(.08,.1,4.6,6),ct("#6b4a32"));h.position.set(a+4.5,l+2.3,c);const u=K(new fn(1.1,2.2),new Ge({map:wb(b("주막"),"#fafaf9","#1c1917"),side:Ke}),!1);u.position.set(a+4.5+.65,l+3.3,c),u.rotation.y=Math.PI/2;const p=K(new vt(3.2,.45,2),ct("#a16207"));p.position.set(a-5,l+.22,c-1.5),n.add(h,u,p);const f=qn[6%qn.length],m=ei(f.kind==="robot"?"hanbok":f.kind,{...f.palette,top:"#fef3c7",bottom:"#78716c"});m.position.set(a,l,c),m.rotation.y=Math.PI,n.add(m);let v="lying",g=0;return n.setStage=d=>{if(v=d,i.visible=d!=="lying",e.rotation.set(0,0,0),d==="lying"||d==="bandaged"){const[y,M]=tf,x=Ht(y,M);e.position.set(y,x+(d==="lying"?.35:-.25),M),d==="lying"?e.rotation.set(-Math.PI/2,0,.3):e.rotation.y=-.6}d==="inn"&&(e.position.set(p.position.x,l+.1,p.position.z),e.rotation.y=Math.PI,n.donkey.position.set(h.position.x+1.2,l,c+1.5),n.donkey.rotation.y=-Math.PI/2,g=1),n.donkey.visible=d==="riding"||d==="inn"},n.startPassers=()=>r=-1,n.setStage("lying"),n.update=(d,y,M,x)=>{r===-1&&(r=d),o.forEach((T,w)=>{const A=(d-r-w*1.2)/13;if(T.visible=A>0&&A<1,!T.visible)return;const L=444+A*86;T.position.set(-4+w*.8,Ht(-4,L),L),T.rotation.y=0,sr(T,d,0,4)}),y&&v!=="inn"?(n.donkey.visible=!0,n.donkey.position.set(y[0],Ht(y[0],y[1]),y[1]),n.donkey.rotation.y=M,n.donkey.animate(d,x)):n.donkey.animate(d,0),v==="riding"&&(e.position.copy(n.donkey.position).add(new k(0,1.05,0)),e.rotation.set(0,n.donkey.rotation.y,0)),e.animate(d,{speed:0,grounded:!0,emote:g&&Math.sin(d*.7)>.6?1:0,riding:v==="riding"||v==="bandaged"||v==="inn",landed:9}),sr(m,d+3,v==="inn"&&Math.sin(d*.5)>.7?1:0)},n}const la=(n,t,e=0,i=0)=>n.animate(t,{speed:i,grounded:!0,emote:e,riding:!1,landed:9});function ha(n){const t=qn[n%6];return ei(t.kind,t.palette)}function xo(n,t,e=1){const i=new So(new Hs({map:Eo(),color:n,transparent:!0,opacity:e,depthWrite:!1,blending:qi}));return i.scale.set(t,t,1),i}const Ib=new vr({color:"#3a7ba6",emissive:"#143a57",shininess:70,specular:"#9fc7e6"}),Lb=new Ge({color:"#e0f2fe",emissive:"#5b7f97"});function M0(n){const t=new it,e=K(new jt(1,16,10),Ib,!1);e.scale.set(1.5*n,.95*n,4.6*n);const i=K(new jt(1,12,6),Lb,!1);return i.scale.set(.34*n,.13*n,2.3*n),i.position.set(.25*n,.88*n,0),t.add(e,i),t}const ep=606.6;function Db(){const n=new it,[t,e]=[13,590],i=Ht(t,e),s=ct("#8a6748");for(const[y,M,x]of gc){const T=y-t,w=x-e,A=Math.hypot(T,w)+.5,L=K(new Tt(.3,.42,A,7).rotateX(Math.PI/2).translate(0,0,A/2),s);L.position.set(t,i+M-.42,e),L.rotation.y=Math.atan2(T,w);const _=K(new Tt(.75,.6,.24,9),ct("#a17c56"));_.position.set(y,i+M-.12,x),n.add(L,_)}kt(n);const o=new it,a=[...po.slice(0,3),[14.3,601.4],[22,603.2],[po[3][0],po[3][1]]].map(([y,M],x)=>{const T=ha(x);return T.scale.setScalar(1.25),T.position.set(y,Ht(y,M),M),o.add(T),T}),c=Array.from({length:6},(y,M)=>{const x=ha(M+2),T=Gf();return T.position.set(.35,.85,.2),x.add(T),o.add(x),{c:x,stop:9.5+Math.floor(M/2)*5+M%2*1.2,z:ep+(M%2?1.3:-.7)}}),l=new it,h=xo("#fff3c4",5.5);h.position.y=2;const u=xo("#fbbf24",13,.45);u.position.y=2.2,l.add(u,h),o.add(l),n.add(o);const p=new it,f=K(new vt(2.6,.14,1.1),ct("#9a3412"));f.position.y=.5,p.add(f);for(const y of[-1.1,1.1]){const M=K(new vt(.16,.45,.9),ct("#7c2d12"));M.position.set(y,.22,0),p.add(M)}for(let y=0;y<5;y++){const M=K(new jt(.22,10,6),ct(["#fef3c7","#fecaca","#bbf7d0","#fde68a","#fed7aa"][y]));M.scale.y=.5,M.position.set(-1+y*.5,.64,y%2?.2:-.2),p.add(M)}kt(p),p.position.set(jo[0],Ht(...jo),jo[1]-1.1),n.add(p);const m=ct("#eab308",{emissive:"#a16207",emissiveIntensity:.35}),v=po.map(([y,M])=>{const x=new it;for(let T=0;T<4;T++){const w=K(new Tt(.3,.3,.09,14),m);w.position.set(T%2*.12,.06+T*.1,T%3*.05),x.add(w)}return kt(x,{key:"coin-pile"}),x.position.set(y+.7,Ht(y,M),M+.5),x.visible=!1,n.add(x),x});let g="before",d=0;return n.setActive=y=>o.visible=y,n.setRepaid=(y,M)=>v[y].visible=M,n.setStage=y=>{g=y,y==="before"&&(d=0),(y==="stopped"||y==="home")&&(d=1),p.visible=y==="home"},n.setActive(!1),n.setStage("before"),n.update=(y,M)=>{if(!o.visible)return;g==="passing"&&(d=Math.min(1,d+M/9));const x=g==="passing"&&d<1;c.forEach(({c:L,stop:_,z:E},N)=>{const z=_+(1-d)*48;L.visible=g!=="before",L.position.set(z,Ht(z,E),E),L.rotation.y=x?-Math.PI/2:Math.PI,la(L,y+N*.4,!x&&Math.sin(y*.8+N)>.6?1:0,x?5:0)}),l.visible=g!=="before";const T=g==="home"?jo[0]+1.8:17+(1-d)*48,w=g==="home"?jo[1]+.4:ep,A=1-Math.exp(-M*3);x?l.position.set(T,Ht(T,w),w):l.position.lerp(new k(T,Ht(T,w),w),A),h.scale.setScalar(5.5+Math.sin(y*2.4)*.4),a.forEach((L,_)=>{const E=_<3?v[_].visible:_===5?v[3].visible:!1,N=g==="before"||g==="passing";L.rotation.y=N?0:Math.PI,la(L,y+_*1.3,E||g==="passing"&&Math.sin(y*1.2+_)>.5?1:0)})},n}function lf(n,t=1){const e=new it,i=new da;i.moveTo(-3,1.1),i.quadraticCurveTo(.5,1.7,4.2,0),i.quadraticCurveTo(.5,-1.7,-3,-1.1),i.closePath();const s=K(new pa(i,{depth:1.1,bevelEnabled:!1}).rotateX(-Math.PI/2),ct(n));s.position.y=-.35;const o=K(new kc(i).rotateX(-Math.PI/2),ct("#e7d3b0"));o.scale.set(.88,1,.8),o.position.y=.77;const r=K(new Tt(.1,.13,6,7),ct("#6b4a32"));r.position.set(.2,3.7,0);const a=K(new fn(2.6,3.4,6,1),ct("#fdf6e3",{side:Ke})),c=a.geometry.attributes.position;for(let l=0;l<c.count;l++)c.setZ(l,.45*Math.cos(c.getX(l)/2.6*Math.PI));return a.geometry.computeVertexNormals(),a.rotation.y=Math.PI/2,a.position.set(.35,4.3,0),e.add(s,o,r,a),kt(e),e.scale.setScalar(t),e}function Ub(){const n=new it,t=lf("#0e7490");t.position.set(nf[0]-12,Ve,nf[1]+2),t.rotation.y=Math.PI,n.add(t);const e=new it,i=lf("#0e7490");i.position.set(sf[0]+5,Ve,sf[1]),i.rotation.y=Math.PI;const s=[0,5].map((d,y)=>{const M=ha(d);return M.position.set(-1.4+y*2.6,.77,y?.35:-.3),M.rotation.y=Math.PI/2,M.scale.setScalar(.85),i.add(M),M}),o=Gf();o.position.set(.3,.9,.2),s[1].add(o),e.add(i);const r=new it,a=xo("#ffffff",8),c=xo("#fde68a",17,.4);a.position.y=3.4,c.position.y=5;const l=new ce(new fn(22,22).rotateX(-Math.PI/2),new cn({map:Eo(),color:"#fff1c2",transparent:!0,opacity:.55,depthWrite:!1,blending:qi}));l.position.y=.06;const h=new ce(new Tt(.7,1.5,9,18,1,!0),new cn({color:"#fff7d6",transparent:!0,opacity:.12,side:Ke,depthWrite:!1,blending:qi}));h.position.y=4.2,r.add(l,c,a,h),r.position.set(Ls[0]-2.5,Ve,Ls[1]),e.add(r);const u=Array.from({length:22},(d,y)=>{const M=new ce(new fn(1.7,.5).rotateX(-Math.PI/2),new cn({color:"#fde68a",transparent:!0,opacity:.5,depthWrite:!1}));return M.position.set(Ls[0]+3+y*2.8,Ve+.07,Ls[1]+Math.sin(y*2.3)*.9),e.add(M),M}),p=Array.from({length:26},(d,y)=>{const M=M0(.9+y%3*.2),x=y%2?1:-1;return M.position.set(-250+y%13*7.2+y%3,Ve,668+x*(8.5+y*7%5*4)),e.add(M),M}),f=[0,1].map(()=>{const d=new ce(new wo(.75,.9,28).rotateX(-Math.PI/2),new cn({color:"#e0f2fe",transparent:!0,depthWrite:!1}));return e.add(d),d});e.traverse(d=>{const y=d.material;y!=null&&y.transparent&&(d.renderOrder=2)}),n.add(e);let m=0,v=0,g=!1;return n.setActive=d=>{t.visible=d&&!g,e.visible=d&&g},n.setStage=d=>{g=d!=="shore",v=d==="calm"?1:0,d!=="calm"&&(m=0),n.setActive(!0)},n.setStage("shore"),n.update=(d,y,M,x)=>{if(t.position.y=Ve+Math.sin(d*1.2)*.1,!e.visible)return;m+=(v-m)*Math.min(1,y*1.2);const T=1-.85*m;i.position.y=Ve+Math.sin(d*1.6)*.28*T,i.rotation.x=Math.sin(d*1.3)*.14*T,s.forEach((w,A)=>la(w,d+A,m>.5?1:0)),a.scale.setScalar(7.4+Math.sin(d*2)*.4),h.scale.x=h.scale.z=1+Math.sin(d*1.7)*.07,u.forEach((w,A)=>{w.material.opacity=.22+.3*(.5+.5*Math.sin(d*3-A*.7))+m*.2,w.scale.x=.7+.4*Math.sin(d*2+A)}),p.forEach((w,A)=>{const L=.5+.5*Math.sin(d*1.5+A*1.9);w.scale.y=Math.max(.02,(.25+L*1.15)*T),w.position.y=Ve-.35*(1-L)}),f.forEach((w,A)=>{const L=(d*.8+A*.5)%1;w.position.set(M.x,Ve+.09,M.z),w.scale.setScalar(.7+L*(1.6+x*1.6)),w.material.opacity=(1-L)*(.55+x*.4)})},n}function Nb(){const n=new it,t=ct("#3f6f94"),e=ct("#dbe7ee"),i=K(new jt(1,26,18),t);i.scale.set(9.5,4.6,4.8);const s=K(new jt(1,22,12,0,Math.PI*2,Math.PI/2,Math.PI/2),e);s.scale.set(9.2,4.75,4.6),s.position.set(-.4,.15,0);const o=K(new jt(1,20,14),new cn({color:"#3b0d1c"}),!1);o.scale.set(1.5,2.1,3),o.position.set(-8.3,.9,0);const r=K(new jn(1,.13,8,30).rotateY(Math.PI/2),e,!1);r.scale.set(1,2.3,3.2),r.position.set(-8.6,.9,0),n.add(i,s,o,r);for(const a of[-1,1]){const c=K(new jt(.75,14,10),ct("#ffffff"),!1);c.position.set(-6.1,2.7,a*3.15);const l=K(new jt(.4,12,8),new cn({color:"#111827"}),!1);l.position.set(-6.55,2.8,a*3.6);const h=K(new tn(1.5,4.4,5),t);h.scale.z=.3,h.position.set(-1.5,-.2,a*5.4),h.rotation.x=a*1.9,n.add(c,l,h)}n.tail=new it,kt(n);for(const a of[-1,1]){const c=K(new tn(1.6,5.4,5),t);c.scale.z=.35,c.rotation.set(a*.95,0,-.95),c.position.set(2,1.4,a*1.9),n.tail.add(c)}return kt(n.tail),n.tail.position.set(8.6,.8,0),n.add(n.tail),n}function zb(){const n=new it,t=lf("#7c2d12",1.15);t.position.set(Vr[0]+12.5,Ve,Vr[1]+2),n.add(t);const{ship:e,belly:i}=Is,s=new it,o=ct("#8b5a34"),r=new da;r.moveTo(-8.4,2.9),r.lineTo(4,3.3),r.quadraticCurveTo(8,2.6,9.6,0),r.quadraticCurveTo(8,-2.6,4,-3.3),r.lineTo(-8.4,-2.9),r.closePath();const a=K(new pa(r,{depth:2.6,bevelEnabled:!1}).rotateX(-Math.PI/2),o);a.position.y=e.y-2.65;const c=K(new kc(r).rotateX(-Math.PI/2),ct("#d9b98a"));c.position.y=e.y,s.add(a,c);for(let j=0;j<9;j++){const st=K(new vt(.07,.02,5.6),ct("#b48d5c"),!1);st.position.set(-7.6+j*1.55,e.y+.01,0),s.add(st)}for(const j of[-1,1]){const st=K(new vt(12.4,.16,.16),o);st.position.set(-2.2,e.y+.95,j*3.05),st.rotation.y=j*-.03,s.add(st);for(let gt=0;gt<6;gt++){const Xt=K(new vt(.14,.95,.14),o);Xt.position.set(-8.2+gt*2.4,e.y+.47,j*(2.9+gt*.07)),s.add(Xt)}}const l=K(new Tt(.16,.22,10,8),ct("#6b4a32"));l.position.set(1.4,e.y+5,-2.5);const h=K(new Tt(.3,.3,4.6,8).rotateZ(Math.PI/2),ct("#f5ead0"));h.position.set(1.4,e.y+8.6,-2.5),s.add(l),kt(s),s.add(h);const u=[2,1].map((j,st)=>{const gt=ha(j);return gt.position.set(-5.2,e.y,st?1.9:-1.9),gt.rotation.y=Math.PI/2,s.add(gt),gt});s.position.set(e.x,0,e.z);const p=Nb(),f=Array.from({length:22},(j,st)=>{const gt=M0(1.4+st%3*.35),Xt=st/22*Math.PI*2,J=15+st*5%4*6;return gt.position.set(e.x+Math.cos(Xt)*J*1.2,Ve,e.z+Math.sin(Xt)*J),gt.rotation.y=.3*Math.sin(st),gt}),m=new it;m.add(s,...f),n.add(m,p);const v=new it,g=new Ge({color:"#8f3f58",emissive:"#4a1a2c",emissiveIntensity:.9,side:Yn}),d=9,y=36,M=K(new Tt(d,d,y,26,1,!0).rotateZ(Math.PI/2),g,!1);v.add(M);for(const j of[-1,1]){const st=K(new jt(d,26,16),g,!1);st.position.x=j*(y/2),v.add(st)}v.children.slice(1).forEach((j,st)=>{const gt=st?1:-1;j.geometry.dispose(),j.geometry=new jt(d,26,12,0,Math.PI*2,0,Math.PI/2).rotateZ(-gt*(Math.PI/2))}),v.name="belly";const x=4;v.position.set(i.x,i.y+x,i.z);const T=new it,w=ct("#e7c3b4",{emissive:"#5b3a35",emissiveIntensity:.8});for(let j=0;j<7;j++){const st=K(new jn(d-.25,.32,7,34,Math.PI*1.3).rotateZ(-Math.PI*.15).rotateY(Math.PI/2),w,!1);st.position.set(-18+j*6,x,0),T.add(st)}const A=K(new fn(y+13,16.2).rotateX(-Math.PI/2),ct("#7a3349",{emissive:"#3b1523",emissiveIntensity:.9}),!1);A.position.y=0,T.add(A);for(let j=0;j<9;j++){const st=K(new Di(.9+j%3*.5,18).rotateX(-Math.PI/2),new vr({color:"#4a7fa0",emissive:"#16303f",shininess:90,transparent:!0,opacity:.75}),!1);st.position.set(-17+j*4.2,.02,Math.sin(j*2.1)*5.4),T.add(st)}const L=K(new Tt(.75,.75,1.7,12).rotateX(Math.PI/2),ct("#a16207",{emissive:"#3f2606",emissiveIntensity:.6}));L.position.set(-9.5,.75,-5.4);const _=K(new vt(4,.12,.3),ct("#d6b27a",{emissive:"#4a3820",emissiveIntensity:.6}));_.position.set(3.5,.12,4.9),_.rotation.y=.5,T.add(L,_),kt(T),T.position.set(i.x,i.y,i.z);const E=Hf.map(([j,st])=>{const gt=st>i.z?1:-1,Xt=new it,J=K(new Tt(.09,.12,2.6,7),ct("#6b4a32",{emissive:"#2a1c12",emissiveIntensity:.8}),!1);J.position.y=1.3;const Mt=ct("#6b7280",{emissive:"#1f2937",emissiveIntensity:.6}),Rt=ct("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.3}),Q=K(new Tt(.42,.42,.85,12),Mt,!1);Q.position.y=2.7;const dt=xo("#ffb347",9,.8);dt.position.y=2.7,dt.visible=!1;const Et=new ce(new Di(4.2,28).rotateX(-Math.PI/2),new cn({map:Eo(),color:"#f59e0b",transparent:!0,opacity:.55,depthWrite:!1,blending:qi}));return Et.position.set(0,.05,-gt*.9),Et.visible=!1,Xt.add(J,Q,dt,Et),Xt.position.set(j-i.x,0,st-i.z+gt*1.1),T.add(Xt),{shade:Q,off:Mt,on:Rt,shine:dt,pool:Et}}),N=new it,z=xo("#fff3c4",4),D=xo("#fbbf24",12,.5);N.add(D,z),N.position.set(m0[0]-i.x+3,2.4,0),T.add(N),n.add(v,T);const O=new it,G=Array.from({length:5},(j,st)=>{const gt=ha(st+1),Xt=Math.PI*(.62+st*.19),J=Gr[0]+Math.cos(Xt)*4.6,Mt=Gr[1]+Math.sin(Xt)*2.9*(st%2?-1:1);return gt.position.set(J,Ht(J,Mt),Mt),gt.rotation.y=Math.atan2(Gr[0]-J,Gr[1]-Mt),O.add(gt),gt});n.add(O);let F="pier",$=!1,V=0;const et=()=>{t.visible=$&&F==="pier",m.visible=$&&F==="storm",p.visible=$&&(F==="storm"||F==="ashore"),v.visible=T.visible=$&&F==="belly",O.visible=$&&(F==="ashore"||F==="city")};return n.setActive=j=>{$=j,et()},n.setStage=j=>{F=j,V=0,(j==="pier"||j==="storm")&&E.forEach((st,gt)=>n.setLamp(gt,!1)),et()},n.setLamp=(j,st)=>{const gt=E[j];gt.shade.material=st?gt.on:gt.off,gt.shine.visible=gt.pool.visible=st},n.setActive(!1),n.update=(j,st)=>{if($){if(F==="pier"&&(t.position.y=Ve+Math.sin(j*1.2)*.12),F==="storm"&&(V=Math.min(1,V+st/3.5),p.position.set(e.x+20,Ve-6*(1-Mr(V))+.6+Math.sin(j*1.1)*.35,e.z),p.rotation.set(0,0,0),h.rotation.z=Math.sin(j*2.3)*.08,u.forEach((gt,Xt)=>la(gt,j+Xt*.7,1)),f.forEach((gt,Xt)=>{const J=.5+.5*Math.sin(j*1.9+Xt*2.1);gt.scale.y=.3+J*1.1,gt.position.y=Ve-.5*(1-J)})),F==="ashore"&&(V=Math.min(1,V+st/14),p.position.set(Vr[0]+26+V*60,Ve+.3-V*5+Math.sin(j*1.4)*.3,Vr[1]-4),p.rotation.y=Math.min(1,V*5)*Math.PI),p.tail.rotation.z=Math.sin(j*2)*.25,v.visible){const gt=1+Math.sin(j*1.3)*.015;v.scale.set(1,gt,gt),z.scale.setScalar(4+Math.sin(j*2.6)*.6),E.forEach((Xt,J)=>Xt.shine.visible&&Xt.shine.scale.setScalar(9+Math.sin(j*5+J*2)*.5))}O.visible&&G.forEach((gt,Xt)=>la(gt,j+Xt*.9,F==="city"||Math.sin(j*.7+Xt)>.7?1:0))}},n}const Ic=(n,t,e=0,i=0)=>n.animate(t,{speed:i,grounded:!0,emote:e,riding:!1,landed:9});function hf(n){const t=qn[n%6],e=ei(t.kind,t.palette);return e.scale.setScalar(1.2),e}function S0(n,t,e,i,s=3.4){const o=t[0]-n.position.x,r=t[1]-n.position.z,a=Math.hypot(o,r);if(a<.1)return!1;const c=Math.min(a,s*i);return n.position.x+=o/a*c,n.position.z+=r/a*c,n.position.y=Ht(n.position.x,n.position.z),n.rotation.y=Math.atan2(o,r),Ic(n,e,0,s),!0}const fa=(n,[t,e])=>n.position.set(t,Ht(t,e),e),ti=(n,t)=>(Math.sin(n*127.1+t*311.7)*43758.5453%1+1)%1;function Fb(n,t,e,i){const s=new wo(.01,e,28,4).rotateX(-Math.PI/2),o=s.attributes.position;for(let a=0;a<o.count;a++)o.setY(a,Ht(n+o.getX(a),t+o.getZ(a))+.07);s.computeVertexNormals();const r=K(s,ct(i),!1);return r.position.set(n,0,t),r}function Ko(n,t,e,i){const s=new Ge({color:"#4d9a45"}),o=new Ge({color:"#7cb342"}),r=new rn(new tn(.09,1,5).translate(0,.5,0),s,t.length),a=new rn(new jt(.15,6,5).scale(1,2.1,1),o,t.length),c=[s.color.clone(),o.color.clone()],l=[new Qt(i).multiplyScalar(.85),new Qt(i)];r.castShadow=a.castShadow=!0,n.add(r,a);const h=new Set,u=new Se,p=new ds,f=new Si,m=new k,v=new k;let g="";const d={set(y,M,x=0){const T=`${y.toFixed(3)}|${M.toFixed(2)}|${x.toFixed(2)}|${h.size}`;if(T!==g){g=T,r.visible=y>.01,a.visible=y>.55,s.color.copy(c[0]).lerp(l[0],M),o.color.copy(c[1]).lerp(l[1],M),t.forEach(([w,A],L)=>{const _=h.has(L)?.12:Math.max(.001,y*e*(.8+ti(L,5)*.4));f.set(x*(.9+ti(L,6)*.5)+(ti(L,7)-.5)*.16,ti(L,8)*6,(ti(L,9)-.5)*.16),p.setFromEuler(f),m.set(w,Ht(w,A)+.05,A),r.setMatrixAt(L,u.compose(m,p,v.set(1,_,1)));const E=new k(0,_,0).applyQuaternion(p).add(m),N=h.has(L)?.001:Math.max(.001,(y-.5)*2);a.setMatrixAt(L,u.compose(E,p,v.set(N,N,N)))});for(const w of[r,a])w.instanceMatrix.needsUpdate=!0,w.computeBoundingSphere()}},setCut(y,M=!1){y||h.clear(),t.forEach(([x,T],w)=>(M||y&&Math.hypot(y[0]-x,y[1]-T)<2.2)&&h.add(w)),g=""}};return d.set(0,0),d}function Ob(){const n=new it,t=K(new jt(.2,8,6),ct("#57534e"));t.scale.set(.8,.85,1.4),t.position.y=.26;const e=K(new jt(.13,8,6),ct("#44403c"));e.position.set(0,.42,.24);const i=K(new tn(.05,.16,5).rotateX(Math.PI/2),ct("#f59e0b"));i.position.set(0,.41,.42);const s=K(new vt(.16,.04,.3),ct("#292524"));return s.position.set(0,.3,-.36),n.add(t,e,i,s),kt(n,{key:"field-bird"})}function kb(){const n=new it,t=new it,e={path:"#d6c3a0",rock:"#b8b0a3",thorn:"#8a7a52",good:"#6b4a2f"},i=of+.6,s=(g,d,y,M=i-1)=>Array.from({length:d},(x,T)=>{const w=T*2.39996+y,A=M*Math.sqrt((T+.6)/d);return[g[0]+Math.cos(w)*A,g[1]+Math.sin(w)*A]});for(const g of kn){const[d,y]=g.at;if(t.add(Fb(d,y,i,e[g.key])),g.key==="path")for(let M=0;M<10;M++){const[x,T]=[d-4+M*.9,y+(M%2?.35:-.35)],w=K(new Di(.22,8).rotateX(-Math.PI/2),ct("#bfa77d"),!1);w.scale.x=1.5,w.position.set(x,Ht(x,T)+.1,T),t.add(w)}if(g.key==="rock"&&s(g.at,26,1.1,i-.4).forEach(([M,x],T)=>{const w=.22+ti(T,1)*.4,A=K(new Cf(w,0),ct(T%3?"#8d8880":"#a8a29e"));A.position.set(M,Ht(M,x)+w*.45,x),A.rotation.set(T,T*2,0),t.add(A)}),g.key==="good")for(let M=-3;M<=3;M++){const x=Math.sqrt(Math.max(0,(i-.5)**2-(M*1.25)**2))*2,T=K(new Tt(.2,.2,x,6).rotateZ(Math.PI/2),ct("#59391f"),!1);T.position.set(d,Ht(d,y+M*1.25)+.02,y+M*1.25),t.add(T)}}kt(t),n.add(t);const o=new it,[r,a]=kn.find(g=>g.key==="thorn").at;s([0,0],34,.4,i-.5).forEach(([g,d],y)=>{for(let M=0;M<3;M++){const x=K(new tn(.09,1.2,4).translate(0,.6,0),ct(y%2?"#3f5d2a":"#55652f"));x.position.set(g,Ht(r+g,a+d),d),x.rotation.set((ti(y,M)-.5)*1.8,0,(ti(M,y)-.5)*1.8),o.add(x)}}),kt(o),o.position.set(r,0,a),n.add(o);const c={path:Ko(n,s(kn[0].at,14,2),.3,"#d6b25e"),rock:Ko(n,s(kn[1].at,18,2),.8,"#a98a4f"),good:Ko(n,s(Jr.at,26,2),1.5,"#e8b93a"),thorn:Ko(n,s(kn[3].at,18,2),1,"#8a8a4a")},l=Ko(n,s(Jr.at,80,4),1.6,"#eec04a"),h=new it;for(const[g,d]of s(kn[0].at,24,3,i-1.6)){const y=K(new jt(.09,6,4),ct("#e9c46a"),!1);y.position.set(g,Ht(g,d)+.12,d),h.add(y)}kt(h),n.add(h);const u=Array.from({length:4},()=>Ob());n.add(...u);const p=rf.map(g=>{const d=new it;for(let M=0;M<9;M++){const x=K(new Tt(.05,.05,1.5,5).translate(0,.75,0),ct("#e3b341"));x.rotation.set((ti(M,3)-.5)*.6,0,(ti(M,4)-.5)*.6),d.add(x)}const y=K(new Tt(.26,.26,.16,10),ct("#b45309"));return y.position.y=.72,d.add(y),kt(d,{key:"sheaf"}),fa(d,g),n.add(d),d}),f={path:-1,rock:-1,thorn:-1,good:-1};let m=-1;n.reset=g=>{for(const d of kn)f[d.key]=g?99:-1;m=g?99:-1,l.setCut(null),c.good.setCut(null),p.forEach(d=>d.visible=!1)},n.sow=g=>{const d=kn.find(y=>y.at===g);d&&f[d.key]<0&&(f[d.key]=0)},n.ripen=()=>m=0,n.reap=g=>{const d=rf.indexOf(g);d<0||(p[d].visible=!0,l.setCut(g),c.good.setCut(g))},n.reset(!1);const v=(g,d,y)=>Mr(Math.min(1,Math.max(0,(g-d)/y)));return n.update=(g,d)=>{for(const E of kn)f[E.key]>=0&&(f[E.key]+=d);m>=0&&(m+=d);const y=f.path;h.visible=y>=0&&y<3.4;const[M,x]=kn[0].at;u.forEach((E,N)=>{const z=v(y,.8+N*.15,1),D=v(y,4+N*.12,1.3);if(E.visible=y>.8&&D<1,!E.visible)return;const O=N*1.7+.4,G=(1-z)*9+D*14,F=M+Math.cos(O)*(1.7+G),$=x+Math.sin(O)*(1.7+G);E.position.set(F,Ht(M,x)+.1+(1-z)*6+D*8,$),E.rotation.set(z===1&&D===0?Math.max(0,Math.sin(g*9+N))*.7:0,-O-Math.PI/2+(D?Math.PI:0),0)}),c.path.set(0,0);const T=f.rock;c.rock.set(v(T,.2,1.4),v(T,2.4,1.6),v(T,2.8,1.8)*1.1);const w=f.thorn;c.thorn.set(v(w,.4,2)*.6*(1-.35*v(w,3,2)),v(w,3,2),v(w,3,2)*.5),o.scale.y=.55+1.1*v(w,1.2,3.2);const A=v(f.good,.6,5),L=v(m,.2,3),_=v(m,1.6,2.6);c.good.set(A*(.5+.5*L),_),l.set(L,_)},n}const go=1.35,ff=n=>6.6-n*.62;function Bb(n){const t=ff(n),e=new it,i=K(new vt(t,go-.08,t),ct(n%2?"#c9774a":"#b9653c"));i.position.y=go/2,e.add(i);for(const o of[.36,.72,1.08]){const r=K(new vt(t+.04,.05,t+.04),ct("#8a4526"),!1);r.position.y=o,e.add(r)}for(const o of[0,1,2,3]){const r=Math.round(t/1.3);for(let a=0;a<r;a++){const c=K(new vt(.05,.32,.05),ct("#8a4526"),!1),l=(a+.5-r/2)*1.3,[h,u]=o<2?[l,(o?1:-1)*t*.502]:[(o===2?1:-1)*t*.502,l];c.position.set(h,[.2,.54,.9][a%3],u),e.add(c)}}const s=K(new vt(t+.22,.12,t+.22),ct("#e2b48b"));return s.position.y=go-.06,e.add(s),kt(e,{key:`babel-${n}`})}function Hb(){const n=new it,t=Ht(...Zo),e=new it;e.position.set(Zo[0],t,Zo[1]),n.add(e);const i=K(new vt(9.5,.9,9.5),ct("#d6c6a8"));i.position.y=.05;const s=new it;s.add(i);for(let D=0;D<24;D++){const O=K(new vt(.8,.36,.42),ct(D%3?"#c06a3e":"#a95730"));O.position.set(7+D%4*.86,.2+Math.floor(D/8)*.38,2+Math.floor(D/4)%2*.5),s.add(O)}const o=K(new jt(1.5,14,8,0,Math.PI*2,0,Math.PI/2),ct("#a8623c"));o.position.set(-8,0,2);const r=K(new Tt(.55,.55,.3,12).rotateX(Math.PI/2),ct("#3b1d10"),!1);r.position.set(-8,.45,3.35),s.add(o,r);const a=K(new vt(.5,17,.5),ct("#7c5a3a"));a.position.set(-5.8,8.2,-1),s.add(a),kt(s),e.add(s);const c=Array.from({length:as},(D,O)=>{const G=Bb(O);return e.add(G),G}),l=D=>.5+D*go;let h=0,u=[];const p=()=>c.forEach((D,O)=>{D.visible=O<h,D.position.set(u[O]??0,l(O),0),D.rotation.set(0,0,0)}),f=new it,m=K(new vt(12,.36,.36),ct("#8b6843"));m.position.set(-.4,0,-1);const v=K(new vt(.2,.2,1.4),ct("#8b6843"));v.position.set(0,0,-.4),f.add(kt(new it().add(m))),e.add(f);const g=new it;g.add(v);const d=K(new Tt(.05,.05,2,6),ct("#d6c6a8"),!1);d.position.y=-1,g.add(d),f.add(g);const y=new ce(new vt(1,go-.1,1),new Ge({color:"#c9774a"}));y.castShadow=!0,y.position.y=-2-go/2,g.add(y);const M=new Qt("#c9774a"),x=new Qt("#4ade80"),T=new it;n.add(T);const w=[[-157,410.5],[-143.5,410],[-155,413],[-145,413.5],[-160,405],[-140,405]],A=w.map((D,O)=>{const G=hf(O);return fa(G,D),T.add(G),G}),L=D=>{const{at:O}=fr[D%3];return[O[0]+(D<3?-.9:.9),O[1]-1.6]};let _=!1,E=null,N=l(0)+4.4;n.setActive=D=>{T.visible=f.visible=D},n.reset=D=>{h=D?as:0,u=D?[.1,-.25,.2,-.1,.35,.1]:[],_=!1,E=null,N=l(h)+4.4,A.forEach((O,G)=>{fa(O,w[G]),O.rotation.y=Math.atan2(Zo[0]-w[G][0],Zo[1]-w[G][1])}),p()},n.aim=(D,O)=>{g.position.x=D,y.material.color.copy(O?x:M)},n.drop=(D,O)=>{const G=c[h];G&&(E={f:G,t:0,from:f.position.y-2-go,x:D,landed:O,y0:l(h)},G.visible=!0,O&&(u[h]=D*.4,h+=1))},n.scatter=()=>_=!0;const z=[new k,new k,new k];return Object.defineProperty(n,"speakers",{value:z}),n.setActive(!1),n.reset(!1),n.update=(D,O)=>{if(E){const F=E;F.t+=O;const $=14*F.t*F.t;if(F.landed){const V=Math.max(F.y0,F.from-$),et=Math.min(1,F.t/.45);F.f.position.set(F.x+((u[h-1]??0)-F.x)*et,V,0),V===F.y0&&et===1&&(E=null)}else{const V=Math.sign(F.x)||1;F.f.position.set(F.x+V*F.t*5,F.from-$,0),F.f.rotation.z=-V*F.t*3,F.f.position.y<-3&&(E=null)}E||p()}if(!T.visible)return;N+=(l(Math.min(h,as-1))+4.4-N)*Math.min(1,O*2.5),f.position.y=N;const G=Math.min(h,as-1);y.visible=h<as&&(!E||E.t>.7),y.scale.set(ff(G),1,ff(G)),A.forEach((F,$)=>{_&&S0(F,L($),D,O)||(_&&(F.rotation.y=0),Ic(F,D+$*.7,!_&&Math.sin(D*1.4+$*2)>.3||_&&$<3&&Math.sin(D*1.6+$)>0?1:0))}),z.forEach((F,$)=>F.set(A[$].position.x,A[$].position.y+3,A[$].position.z))},n}function Zl(){const n=new it,t=K(new jt(.5,10,7),ct("#d8b984"));t.scale.set(1,.82,.8),t.position.y=.4;const e=K(new tn(.2,.28,8),ct("#c9a56b"));e.position.y=.88;const i=K(new jn(.15,.04,5,10).rotateX(Math.PI/2),ct("#92400e"));return i.position.y=.8,n.add(t,e,i),kt(n,{key:"grain-sack"})}function Vb(){const n=new it,[t,e]=ib,i=Ht(t,e),s=new it;s.position.set(t,i,e);const o=ct("#e7d3a8"),r=(Q,dt,Et,bt,de,pt,lt=o)=>{const I=K(new vt(Q,dt,Et),lt);I.position.set(bt,de,pt),s.add(I)};r(11,5,6,0,2.5,0),r(11.8,.5,6.8,0,5.2,0,ct("#c79a5b")),r(2.6,3.2,.2,0,1.6,3.05,ct("#5b3a21")),r(3.2,.4,.4,0,3.4,3.1,ct("#a16207"));for(const Q of[-3.7,3.7])r(1.2,1.2,.2,Q,3.1,3.02,ct("#7c5a3a"));for(const Q of[-3.6,0,3.6]){const dt=K(new Tt(1.6,1.7,3,16),ct("#f0dfb8"));dt.position.set(Q,6.8,0);const Et=K(new jt(1.65,16,8,0,Math.PI*2,0,Math.PI/2),ct("#b7793a"));Et.position.set(Q,8.3,0),s.add(dt,Et)}kt(s),n.add(s);const[a,c]=af,l=new it;l.position.set(a,Ht(a,c),c-1.8);const h=new it,u=K(new Tt(.6,.75,.22,14),ct("#7c5a3a"));u.position.y=.11;const p=K(new Tt(.1,.13,2.9,8),ct("#8b6843"));p.position.y=1.5,h.add(u,p),kt(h);const f=new it;f.position.y=2.9;const m=K(new vt(4.4,.14,.14),ct("#a16207"));f.add(m);const v=[-2.1,2.1].map(Q=>{const dt=new it;dt.position.x=Q;const Et=K(new Tt(.03,.03,1.5,5),ct("#d6c6a8"),!1);Et.position.y=-.75;const bt=K(new Tt(.95,.7,.16,16),ct("#d4a24a"));return bt.position.y=-1.55,dt.add(Et,bt),kt(dt,{key:"scale-pan"}),f.add(dt),dt});l.add(h,f),n.add(l);const g=[[-.4,0,.2],[.4,0,.2],[0,0,-.4],[-.2,.6,0],[.3,.62,.05]].map(([Q,dt,Et])=>{const bt=Zl();return bt.scale.setScalar(.72),bt.position.set(Q,-1.5+dt,Et),v[0].add(bt),bt}),[d,y]=Tc,M=new it;for(const Q of[-1,1]){const dt=K(new vt(.24,3,.24),ct("#7c2d12"));dt.position.set(Q,1.5,0),M.add(dt)}const x=K(new vt(2.7,.26,.4),ct("#9a3412"));x.position.y=3,M.add(x),kt(M),M.position.set(d,Ht(d,y),y-1.8);const T=new it,w=K(new Tt(.42,.62,1,16),ct("#ca8a04",{emissive:"#713f12",emissiveIntensity:.3}));w.position.y=-.8,T.add(w),T.position.y=2.95,M.add(T),n.add(M);const A=28,L=new it;L.position.set(t+7.2,i,e+2),n.add(L);const E=Zl().children.map(Q=>Q).map(Q=>{const dt=new rn(Q.geometry,Q.material,A);return dt.castShadow=dt.receiveShadow=!0,dt.count=0,L.add(dt),dt}),N=Q=>Array.from({length:70},(dt,Et)=>[Q+Et%7*1.05+ti(Et,1)*.3,378+Math.floor(Et/7)*1.5+ti(Et,2)*.3]),z=new it,D=[N(100),N(137)].map(Q=>{const[dt,Et]=[Q[0][0]+3.2,385],bt=new fn(8.6,16.5,4,8).rotateX(-Math.PI/2),de=bt.attributes.position;for(let lt=0;lt<de.count;lt++)de.setY(lt,Ht(dt+de.getX(lt),Et+de.getZ(lt))+.06);const pt=K(bt,ct("#8a6a42"),!1);return pt.position.set(dt,0,Et),z.add(pt),Ko(n,Q,1.4,"#e8b93a")});kt(z),n.add(z);const O=new it;n.add(O);const F=[[130,398.5],[133,399.5],[136,398.5]].map((Q,dt)=>{const Et=hf(dt+1);return fa(Et,Q),Et.rotation.y=-Math.PI/2-.5,O.add(Et),Et}),$=[[86,408],[84,411],[87,414]],V=Ac.map((Q,dt)=>{const Et=hf(dt+3);O.add(Et);const bt=Zl();return bt.scale.setScalar(.8),bt.position.set(0,1.75,-.1),bt.visible=!1,Et.add(bt),{c:Et,s:bt}});let et=!1,j=!1,st=0,gt=!1,Xt=!1,J=0,Mt=0,Rt=1;return n.setScale=Q=>{Rt=Q,g.forEach((dt,Et)=>dt.visible=Et<Q)},n.setStock=(Q,dt)=>{const Et=new Se,bt=Math.min(A,Math.max(0,Q));for(const de of E){de.count=bt;for(let pt=0;pt<bt;pt++){const lt=Math.floor(pt/dt);de.setMatrixAt(pt,Et.makeRotationY(ti(pt,3)*.8).setPosition(lt*1.12,pt%dt*.72,(ti(pt,2)-.5)*.16))}de.instanceMatrix.needsUpdate=!0,de.computeBoundingSphere()}},n.setLean=Q=>j=Q,n.setMood=Q=>et=Q,n.ring=()=>J=1,n.callBrothers=()=>gt=!0,n.give=(Q,dt)=>{const Et=Ac.indexOf(Q);Et>=0&&(V[Et].s.visible=!0),Xt=dt},n.setActive=Q=>O.visible=Q,n.reset=Q=>{et=!1,j=!1,st=0,gt=Xt=!1,n.setScale(1),n.setStock(Q?7:0,1),V.forEach(({c:dt,s:Et},bt)=>{fa(dt,$[bt]),Et.visible=!1})},n.setActive(!1),n.reset(!1),n.update=(Q,dt)=>{st+=((j?1:0)-st)*Math.min(1,dt*1.6),Math.abs(st-(j?1:0))<.01&&(st=j?1:0);for(const Et of D)Et.set(1-.72*st,1-.35*st,st*.7);Mt+=(Rt*.05-Mt)*Math.min(1,dt*5),f.rotation.z=Mt;for(const Et of v)Et.rotation.z=-Mt;J=Math.max(0,J-dt*.45),T.rotation.x=Math.sin(Q*9)*.5*J,O.visible&&(F.forEach((Et,bt)=>{Ic(Et,Q+bt,et?0:Math.sin(Q*1.1+bt*2)>.4?1:0),Et.rotation.x=et?.22:0}),V.forEach(({c:Et},bt)=>{Et.visible=gt,!(!gt||S0(Et,Gb[bt],Q,dt,6))&&(Et.rotation.y=Math.PI/2+.4,Ic(Et,Q+bt*.8,Xt?2:0))}))},n}const Gb=Ac.map(([n,t])=>[n-1.3,t]),Wb=3.6;function np(n,t){return Wb*Math.sin(Math.PI*2*n/(4.4-.2*t))}function Xb(n,t=!1){return Math.min(2.6,(t?1.5:1.2)+.3*n)}const ip=44032,Kl="aeiou",$b="bcdfghjklmnpqrstvwxyz";function qb(n,t){const e=n.toLowerCase(),i=Kl.includes(e)?Kl:$b;if(!i.includes(e))return n;const s=i[(i.indexOf(e)+(i===Kl?2:7+t%5))%i.length];return n===e?s:s.toUpperCase()}function Yb(n,t){if(t<=0)return n;const e=[...n].map((i,s)=>{const o=i.charCodeAt(0)-ip;if((s*7+3)%10/10>=t)return i;if(o<0||o>11171)return qb(i,s);const a=(Math.floor(o/588)+5+s)%19,c=(Math.floor(o%588/28)+4+s*3)%21;return String.fromCharCode(ip+a*588+c*28+(o%28&&t>.6?0:o%28))});return t>=.8?e.join("").split(" ").reverse().join(" "):e.join("")}const Bn={good:10,lean:3,eaten:6},Lc=7,jb=5,Zb=(Bn.eaten-Bn.lean)*Lc;function Kb(n){if(Bn.good-n<Bn.eaten)return{stock:[n],end:"hungry",say:ie`한 해에 ${Bn.good-n}자루만 남아 이웃이 배고파요. ${Bn.eaten}자루는 먹어야 해요`};const t=Array.from({length:Lc},(i,s)=>n*(s+1)),e=n*Lc;return e<Zb?{stock:t,end:"short",say:ie`${e}자루로는 모자라요. 흉년에는 해마다 ${Bn.eaten-Bn.lean}자루씩, 일곱 해가 부족해요`}:{stock:t,end:"ok",say:ie`창고에 ${e}자루가 모였어요`}}function Jb(n,t){if(Bn.lean+n<Bn.eaten)return{stock:[t-n],end:"little",say:ie`거둔 ${Bn.lean}자루에 ${n}자루를 더해도 모자라요. ${Bn.eaten}자루는 있어야 해요`};const e=[];let i=t;for(let s=1;s<=Lc;s++){if(i<n)return{stock:[...e,0],end:"out",say:ie`${s}년째에 창고가 비었어요. 조금씩 아껴서 나눠야 해요`};i-=n,e.push(i)}return{stock:e,end:"ok",say:b("일곱 해를 모두 넘겼어요")}}const b0={tour:["walk","building","scooter"],story:["walk","chapter"]},Qb=6;function t2(n,t){return{done:new Set,walked:0,last:[n,t],building:null}}function e2(n,t,e){const i=Math.hypot(e.x-n.last[0],e.z-n.last[1]);n.last=[e.x,e.z],i<3&&(n.walked+=i),n.walked>=Qb&&n.done.add("walk"),e.nearBuilding&&n.done.add("building"),e.riding&&n.done.add("scooter"),e.inStory&&n.done.add("chapter");const s=b0[t].find(o=>!n.done.has(o))??null;if(s==="building"&&!n.building){const o=r=>{const a=r.door[0]-e.x,c=r.door[1]-e.z,l=-a*Math.sin(e.yaw)-c*Math.cos(e.yaw),h=a*Math.cos(e.yaw)-c*Math.sin(e.yaw);return Math.hypot(a,c)-.1*h+(l>0?0:1e3)};n.building=[...Ue].sort((r,a)=>o(r)-o(a))[0]}return s}function n2(n,t,e){return n==="walk"?b(t?"왼쪽 원을 밀어서 걸어 보세요":"W를 눌러 앞으로 걸어 보세요"):n==="building"?ie`노란 표시를 따라 ${(e==null?void 0:e.place)??b("건물")} 앞으로 가 보세요`:b(n==="scooter"?t?"스쿠터 옆에서 타기를 눌러 보세요":"스쿠터 옆에서 E를 눌러 타 보세요":t?"보라색 표시에서 시작 버튼을 눌러요":"보라색 표시로 가서 E로 시작해요")}const Qr=[{key:"qa",emoji:"🧩",place:b("검수소"),title:b("꼬인 도형 풀기"),brief:b("꼭짓점을 끌어 꼬인 선을 풀고 검수 도장을 받아 보세요."),stamp:b(`검수
통과`),real:b("실제 프로젝트는 PostGIS가 꼬인 자리를 찾아 주고(ST_IsValidDetail), 버튼 한 번으로 고쳐요(ST_MakeValid). 검사를 통과한 버전만 배포할 수 있어요.")},{key:"sql",emoji:"📚",place:b("도서관"),title:b("빨리 찾기"),brief:b("한 계정의 최근 발송 이력 20건을 두 가지 방법으로 찾아 보세요."),stamp:`281
→ 23`,real:b("PostgreSQL 16에 합성 데이터 3만 건을 넣고 잰 값이에요. 조회 조건도 함께 고쳤고, 두 방법의 결과 20건은 순서까지 같았어요.")},{key:"twin",emoji:"🔧",place:b("관제센터"),title:b("터진 관 막기"),brief:b("물이 새는 관을 보고 잠글 밸브를 골라 보세요. 단수되는 집은 적을수록 좋아요."),stamp:b(`누수
차단`),real:b("실제 데모에서는 관을 고르면 잠글 밸브와 단수되는 건물을 바로 계산해 보여줘요. 상수·가스·전력 세 가지 망이 있어요.")}],rc=n=>Qr.some(t=>t.key===n),ki=[640,360],sp=24,i2=6,s2=6e3,ac=[{name:b("창고 건물"),points:[[170,90],[470,270],[470,90],[170,270]]},{name:b("길모퉁이 땅"),points:[[150,130],[330,60],[500,130],[230,300],[430,290]]}];function o2(n,t,e,i){const s=t[0]-n[0],o=t[1]-n[1],r=i[0]-e[0],a=i[1]-e[1],c=s*a-o*r;if(Math.abs(c)<1e-9)return null;const l=((e[0]-n[0])*a-(e[1]-n[1])*r)/c,h=((e[0]-n[0])*o-(e[1]-n[1])*s)/c;return l>=0&&l<=1&&h>=0&&h<=1?[n[0]+s*l,n[1]+o*l]:null}function r2(n,t,e){const i=e[0]-t[0],s=e[1]-t[1],o=i*i+s*s,r=o?Math.max(0,Math.min(1,((n[0]-t[0])*i+(n[1]-t[1])*s)/o)):0;return Math.hypot(n[0]-t[0]-i*r,n[1]-t[1]-s*r)}function op(n){const t=n.length,e=s=>n[(s+1)%t];for(let s=0;s<t;s++)for(let o=s+2;o<t;o++){if(s===0&&o===t-1)continue;const r=o2(n[s],e(s),n[o],e(o));if(r)return{ok:!1,reason:"cross",at:r}}for(let s=0;s<t;s++)for(let o=0;o<t;o++)if(o!==s&&(o+1)%t!==s&&r2(n[s],n[o],e(o))<i2)return{ok:!1,reason:"touch",at:n[s]};const i=Math.abs(n.reduce((s,o,r)=>s+o[0]*e(r)[1]-e(r)[0]*o[1],0))/2;return i<s2?{ok:!1,reason:"flat",at:[n.reduce((s,o)=>s+o[0],0)/t,n.reduce((s,o)=>s+o[1],0)/t]}:{ok:!0,area:i}}function rp(n,t,e){const i=(s,o)=>Math.max(sp,Math.min(o-sp,s));return n.map((s,o)=>o===t?[i(e[0],ki[0]),i(e[1],ki[1])]:s)}const Jo=281,Jl=23,a2=47,c2=n=>Math.min(Jo,n+a2),l2=[{title:b("상태"),columns:"status",right:!1,note:b("‘발송 완료’만 모으면 모든 계정의 이력이 섞여 있어요. 우리 계정을 또 골라내야 해요.")},{title:b("계정 → 상태 → 최신순"),columns:"account_no, status, sent_at DESC, id DESC",right:!0,note:b("우리 계정의 ‘발송 완료’ 자리로 바로 가서, 최신순으로 20건만 읽고 멈췄어요. 따로 정렬할 일도 없어요.")},{title:b("최신순"),columns:"sent_at DESC",right:!1,note:b("최신순이지만 다른 계정 이력이 사이사이 끼어 있어요. 우리 것 20건이 나올 때까지 계속 넘겨야 해요.")}],Wf=[{id:"W-SRC",label:b("배수지"),kind:"source"},{id:"V-W1",label:b("간선밸브"),kind:"valve"},{id:"W-J1",label:b("분기 맨홀"),kind:"junction"},{id:"V-W2",label:b("북측밸브"),kind:"valve"},{id:"V-W3",label:b("남측밸브"),kind:"valve"},{id:"W-B1",label:b("시청 별관"),kind:"building",homes:180},{id:"W-B2",label:b("복합문화센터"),kind:"building",homes:120},{id:"W-B3",label:b("중앙오피스텔"),kind:"building",homes:310},{id:"W-B4",label:b("남부주상복합"),kind:"building",homes:240}],ta=[{id:"PW-1",from:"W-SRC",to:"V-W1"},{id:"PW-2",from:"V-W1",to:"W-J1"},{id:"PW-3",from:"W-J1",to:"V-W2"},{id:"PW-4",from:"W-J1",to:"V-W3"},{id:"PW-5",from:"V-W2",to:"W-B1"},{id:"PW-6",from:"V-W2",to:"W-B2"},{id:"PW-7",from:"V-W3",to:"W-B3"},{id:"PW-8",from:"V-W3",to:"W-B4"}],Ql=[{pipe:"PW-5",brief:b("시청 별관으로 가는 관이 터졌어요. 어느 밸브를 잠글까요?")},{pipe:"PW-2",brief:b("이번에는 가운데 굵은 관이 터졌어요. 물은 양쪽에서 새요.")}],ap=n=>Wf.find(t=>t.id===n).kind,w0=n=>ta.find(t=>t.id===n);function E0(n,t,e){const i=new Set(n),s=new Set,o=n.filter(r=>!t(r));for(;o.length;){const r=o.shift();for(const a of ta){if(a.id===e||a.from!==r&&a.to!==r)continue;s.add(a.id);const c=a.from===r?a.to:a.from;i.has(c)||(i.add(c),t(c)||o.push(c))}}return{nodes:i,pipes:s}}function h2(n){const{from:t,to:e}=w0(n),i=E0([t,e],s=>ap(s)==="valve").nodes;return new Set([...i].filter(s=>ap(s)==="valve"))}function Dc(n,t){const{from:e,to:i}=w0(n),s=E0(["W-SRC"],a=>t.has(a),n),o=new Set(s.pipes);[e,i].some(a=>s.nodes.has(a)&&!t.has(a))&&o.add(n);const r=Wf.filter(a=>a.kind==="building"&&!s.nodes.has(a.id));return{wet:o,dry:r.map(a=>a.id),homes:r.reduce((a,c)=>a+c.homes,0)}}function f2(n,t){const e=h2(n),i=Dc(n,t),s=Dc(n,e).homes;return{verdict:i.wet.has(n)?"leak":i.homes>s?"wide":[...e].some(r=>!t.has(r))?"back":"ok",homes:i.homes,best:s}}const u2="http://www.w3.org/2000/svg";function Be(n,t,e,i){const s=document.createElementNS(u2,n);for(const[o,r]of Object.entries(t))s.setAttribute(o,String(r));return i!==void 0&&(s.textContent=i),e==null||e.append(s),s}function d2(n,t){let e=null;n.innerHTML=`
    <div class="room-head"><span class="emoji" aria-hidden="true"></span><div><span class="d-label"></span><h2 id="room-title" tabindex="-1"></h2></div>
      <button type="button" class="room-close" data-close aria-label="${b("체험 닫기")}">✕</button></div>
    <p class="room-brief"></p>
    <div class="room-stage"></div>
    <p class="room-say" role="status"></p>
    <div class="room-acts"></div>`;const i=M=>n.querySelector(M),s=i(".room-stage"),o=i(".room-acts"),r=(M,x="")=>{i(".room-say").textContent=M,i(".room-say").className=`room-say ${x}`};function a(M,x,T="btn-primary",w=o){const A=document.createElement("button");return A.type="button",A.className=T,A.textContent=M,A.addEventListener("click",x),w.append(A),A}function c(M){i(".room-brief").textContent=M,s.replaceChildren(),o.replaceChildren(),i("h2").focus()}function l(M=0){const x=ac[M];c(ie`${M+1}/${ac.length} · ${x.name} — 꼭짓점을 끌어서 꼬인 선을 풀어 주세요.`);let T=x.points;const w=Be("svg",{viewBox:`0 0 ${ki[0]} ${ki[1]}`,class:"floor",role:"group","aria-label":ie`꼬인 도형: ${x.name}`}),A=Be("g",{class:"grid"},w);for(let $=40;$<ki[0];$+=40)Be("line",{x1:$,y1:0,x2:$,y2:ki[1]},A);for(let $=40;$<ki[1];$+=40)Be("line",{x1:0,y1:$,x2:ki[0],y2:$},A);const L=Be("polygon",{"fill-rule":"evenodd"},w),_=Be("g",{class:"mark"},w);Be("circle",{r:20},_),Be("path",{d:"M-7 -7L7 7M7 -7L-7 7"},_);const E=T.map(($,V)=>{const et=Be("g",{class:"dot",tabindex:0,role:"button","aria-label":ie`꼭짓점 ${V+1}. 방향키로 옮겨요`},w);return Be("circle",{r:15},et),Be("text",{"text-anchor":"middle",dy:6},et,String(V+1)),et.addEventListener("keydown",j=>{const st={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]};st[j.key]&&(j.preventDefault(),T=rp(T,V,[T[V][0]+st[j.key][0],T[V][1]+st[j.key][1]]),z())}),et}),N=a(b("도장 받기"),()=>{if(op(T).ok){if(M+1<ac.length)return l(M+1);d(b("두 도형 모두 검수를 통과했어요!"))}});function z(){const $=op(T);L.setAttribute("points",T.map(V=>V.join(",")).join(" ")),w.classList.toggle("good",$.ok),E.forEach((V,et)=>V.setAttribute("transform",`translate(${T[et].join(" ")})`)),_.style.display=$.ok?"none":"",$.ok||_.setAttribute("transform",`translate(${$.at.map(Math.round).join(" ")})`),N.disabled=!$.ok,N.textContent=$.ok?M+1<ac.length?b("통과! 다음 도형 →"):b("검수 도장 받기"):b("선을 풀면 통과"),$.ok?r(b("선이 풀렸어요. 이제 면적을 제대로 잴 수 있어요."),"ok"):r({cross:b("빨간 표시에서 선이 서로 지나가요. 이대로는 면적도 틀리게 나와요."),touch:b("꼭짓점이 다른 선에 붙어 있어요. 조금 더 떼어 주세요."),flat:b("너무 납작해요. 조금 더 펼쳐 주세요.")}[$.reason],"bad")}let D=null;const O=$=>{const V=w.getBoundingClientRect();return[($.clientX-V.left)/V.width*ki[0],($.clientY-V.top)/V.height*ki[1]]},G=($,V)=>Math.hypot(T[V][0]-$[0],T[V][1]-$[1]);w.addEventListener("pointerdown",$=>{const V=O($),et=T.map((j,st)=>st).sort((j,st)=>G(V,j)-G(V,st))[0];G(V,et)>60||(D=et,w.setPointerCapture($.pointerId),E[et].classList.add("held"))}),w.addEventListener("pointermove",$=>{D!==null&&(T=rp(T,D,O($)),z())});const F=()=>{D=null,E.forEach($=>$.classList.remove("held"))};w.addEventListener("pointerup",F),w.addEventListener("pointercancel",F),s.append(w),z()}const h=40;function u(M){const x=Math.ceil(M/h),T=Be("svg",{viewBox:`0 0 ${h*16} ${x*16}`,class:"shelf","aria-hidden":"true"}),w=Array.from({length:M},(A,L)=>Be("rect",{x:L%h*16+1.5,y:Math.floor(L/h)*16+1.5,width:13,height:13,rx:2.5},T));return{svg:T,fill:A=>w.forEach((L,_)=>L.classList.toggle("read",_<A))}}function p(M,x){const T=document.createElement("div");T.className="lane",T.innerHTML=`<div class="lane-top"><b>${M}</b><span class="n"></span></div>`;const w=u(x);return T.append(w.svg),s.append(T),{fill(A){w.fill(A),T.querySelector(".n").textContent=ie`${A}칸 읽음`}}}function f(){c(b("도서관에 이력 3만 건이 있어요. ACC-00001 계정의 ‘발송 완료’ 중 가장 최근 20건을 찾아 주세요. (한 칸 = 읽은 버퍼 1개)"));let M=0;const x=p(b("① 책장을 처음부터 넘기기"),Jo);x.fill(0),r(b("먼저 색인 없이 찾아 봐요. 버튼을 눌러 책장을 넘기세요."));const T=a(b("📖 넘기기"),()=>{if(M=c2(M),x.fill(M),M<Jo){r(M>Jo/2?b("20건쯤은 이미 봤지만 멈출 수 없어요. 더 최근 것이 뒤에 있을지도 몰라요."):b("아직이에요. 다른 계정 이력이 잔뜩 섞여 있어요."));return}T.remove(),r(ie`${Jo}칸을 다 읽고, 모은 것을 최신순으로 정렬하고서야 20건을 골랐어요. 이번엔 색인 카드를 골라 보세요.`,"bad"),w()});function w(){const A=document.createElement("div");A.className="cards",A.setAttribute("role","group"),A.setAttribute("aria-label",b("색인 카드 고르기"));for(const L of l2){const _=a("",()=>{if(r(L.note,L.right?"ok":"bad"),!L.right)return _.classList.add("wrong");A.remove(),p(b("② 색인 카드로 찾기"),Jl).fill(Jl),a(b("결과 보기"),()=>d(ie`같은 20건인데 읽은 양이 ${Jo}칸에서 ${Jl}칸으로 줄었어요!`)).focus()},"index-card",A);_.innerHTML=`<small>${b("색인")}</small><b>${L.title}</b><code>${L.columns}</code>`}s.append(A),A.firstElementChild.focus()}}const m={"W-SRC":[52,140],"V-W1":[160,140],"W-J1":[262,140],"V-W2":[370,72],"V-W3":[370,208],"W-B1":[560,36],"W-B2":[560,106],"W-B3":[560,176],"W-B4":[560,246]},v={"W-SRC":[180,30],"V-W1":[180,98],"W-J1":[180,164],"V-W2":[92,224],"V-W3":[268,224],"W-B1":[47,316],"W-B2":[136,316],"W-B3":[224,316],"W-B4":[313,316]};function g(M=0){const{pipe:x,brief:T}=Ql[M];c(`${M+1}/${Ql.length} · ${T}`);const w=innerWidth<620,A=w?v:m,L=new Set,_=Be("svg",{viewBox:w?"0 0 360 350":"0 0 640 282",class:"pipes",role:"group","aria-label":b("상수관 그림. 밸브를 누르면 잠기고 열려요")}),E=ta.map(F=>Be("line",{x1:A[F.from][0],y1:A[F.from][1],x2:A[F.to][0],y2:A[F.to][1],class:F.id===x?"pipe broken":"pipe"},_)),N=ta.find(F=>F.id===x),z=Be("g",{class:"burst",transform:`translate(${(A[N.from][0]+A[N.to][0])/2} ${(A[N.from][1]+A[N.to][1])/2})`},_);Be("circle",{r:15},z),Be("text",{"text-anchor":"middle",dy:6},z,"💥");const D=[];for(const F of Wf){const[$,V]=A[F.id],et=Be("g",{class:`node ${F.kind}`,transform:`translate(${$} ${V})`},_);if(F.kind==="building"){const j=w?82:124;Be("rect",{x:-j/2,y:-26,width:j,height:52,rx:9},et),Be("text",{"text-anchor":"middle",dy:-4,class:"name"},et,F.label);const st=Be("text",{"text-anchor":"middle",dy:15,class:"state"},et);D.push(()=>{const gt=Dc(x,L).dry.includes(F.id);et.classList.toggle("dry",gt),st.textContent=gt?ie`단수 ${F.homes}세대`:ie`${F.homes}세대`})}else if(F.kind==="valve"){et.setAttribute("tabindex","0"),et.setAttribute("role","switch"),et.setAttribute("aria-label",ie`${F.label} 잠그기`),Be("circle",{r:30,class:"hit"},et),Be("circle",{r:19},et);const j=Be("path",{d:"M-9 0H9M0 -9V9",class:"wheel"},et),st=w&&F.id!=="V-W1"?$<180?-26:26:0,gt=w?Be("text",{class:"name","text-anchor":st<0?"end":"start",x:st||26,dy:5},et):Be("text",{class:"name","text-anchor":"middle",dy:F.id==="V-W3"?38:-28},et),Xt=()=>{L.delete(F.id)||L.add(F.id),O()};et.addEventListener("click",Xt),et.addEventListener("keydown",J=>{J.key!=="Enter"&&J.key!==" "||(J.preventDefault(),Xt())}),D.push(()=>{const J=L.has(F.id);et.classList.toggle("shut",J),et.setAttribute("aria-checked",String(J)),j.setAttribute("transform",J?"rotate(45)":""),gt.textContent=J?ie`${F.label} 잠금`:F.label})}else Be("circle",{r:F.kind==="source"?22:9},et),F.kind==="source"&&(Be("text",{"text-anchor":"middle",dy:7,class:"pic"},et,"💧"),Be("text",{class:"name","text-anchor":w?"start":"middle",x:w?30:0,dy:w?5:-30},et,F.label))}function O(){const{wet:F,homes:$}=Dc(x,L);ta.forEach((V,et)=>E[et].classList.toggle("wet",F.has(V.id))),z.classList.toggle("leaking",F.has(x));for(const V of D)V();r(L.size?ie`지금 ${$?ie`${$}세대가 단수예요`:b("단수된 집은 없어요")}. ${F.has(x)?b("물은 아직 새고 있어요."):b("새던 물은 멈췄어요.")}`:b("밸브를 눌러 잠가 보세요."))}const G=a(b("이대로 수리 시작"),()=>{const F=f2(x,L);if(F.verdict==="leak")return r(b("아직 물이 새고 있어요. 배수지에서 터진 곳까지 오는 길을 막아야 해요."),"bad");if(F.verdict==="wide")return r(ie`물은 멈췄지만 ${F.homes}세대가 단수예요. 터진 곳에 더 가까운 밸브만 잠그면 ${F.best}세대로 줄어요.`,"bad");if(F.verdict==="back")return r(b("위쪽 물은 멈췄지만, 아래쪽 관에 남은 물이 거꾸로 흘러나와요. 양쪽을 모두 막아 주세요."),"bad");if(M+1<Ql.length){r(ie`딱 맞아요! 단수를 ${F.best}세대로 막았어요.`,"ok"),_.classList.add("done"),G.remove(),a(b("다음 관 →"),()=>g(M+1)).focus();return}d(b("두 곳 모두 막았어요! 굵은 관은 네 건물이 다 단수라 우회 급수가 필요해요."))});s.append(_),O()}function d(M){const x=e,T=Ue.find(L=>L.key===x.key);c("");const w=document.createElement("div");w.className="room-end",w.innerHTML='<span class="stamp" aria-hidden="true"></span><div><strong></strong><p></p></div>',w.querySelector(".stamp").textContent=x.stamp,w.querySelector("strong").textContent=M,w.querySelector("p").textContent=x.real,s.append(w),r("");const A=document.createElement("a");A.className="btn-primary",A.href=T.href,A.target="_blank",A.rel="noreferrer",A.textContent=T.href.includes("duduri97.github.io")?b("진짜 데모 열기 ↗"):b("진짜 저장소 열기 ↗"),A.addEventListener("click",()=>t.project(x.key)),o.append(A),a(b("다시 해 보기"),()=>y(x),"btn-ghost"),a(b("섬으로 돌아가기"),()=>n.close(),"btn-ghost"),A.focus(),t.solved(x.key)}function y(M){({qa:l,sql:f,twin:g})[M.key]()}return i("[data-close]").addEventListener("click",()=>n.close()),n.addEventListener("close",()=>{e=null,s.replaceChildren(),o.replaceChildren(),t.closed()}),{open(M){e||(e=Qr.find(x=>x.key===M),i(".emoji").textContent=e.emoji,i(".d-label").textContent=ie`${e.place} · 30초 체험`,i("h2").textContent=e.title,y(e),n.showModal(),i("h2").focus(),t.started(M))},get current(){return(e==null?void 0:e.key)??null}}}const p2=n=>n<.8?[1080,1350]:[1600,1e3],cc=n=>String(n).padStart(2,"0"),m2=n=>`portfolio-world-${n.getFullYear()}${cc(n.getMonth()+1)}${cc(n.getDate())}-${cc(n.getHours())}${cc(n.getMinutes())}.png`,g2=n=>`${n.getFullYear()}. ${n.getMonth()+1}. ${n.getDate()}.`,As=44,x2=150,Xr='"Pretendard Variable", Pretendard, sans-serif';function _2(n,t,e){const{width:i,height:s}=n,o=document.createElement("canvas");o.width=i+As*2,o.height=s+As+x2;const r=o.getContext("2d");r.fillStyle="#fffdf7",r.fillRect(0,0,o.width,o.height),r.drawImage(n,As,As);const a=As+s;return r.textBaseline="middle",r.fillStyle="#18181b",r.font=`800 50px ${Xr}`,r.fillText(t,As+4,a+56),r.fillStyle="#71717a",r.font=`500 27px ${Xr}`,r.fillText(`${g2(e)}  ·  duduri97.github.io/world`,As+4,a+106),r.save(),r.translate(o.width-As-104,a+32),r.rotate(-.16),r.globalAlpha=.9,r.strokeStyle=r.fillStyle="#4f46e5",r.lineWidth=6,r.beginPath(),r.arc(0,0,84,0,Math.PI*2),r.fillStyle="rgba(255, 253, 247, 0.88)",r.fill(),r.stroke(),r.lineWidth=2,r.beginPath(),r.arc(0,0,73,0,Math.PI*2),r.stroke(),r.fillStyle="#4f46e5",r.textAlign="center",r.font=`800 32px ${Xr}`,r.fillText("WORLD",0,-8),r.font=`700 19px ${Xr}`,r.fillText("duduri97",0,24),r.restore(),o}function v2(n,t){let e="",i=!1;return n.addEventListener("close",()=>{URL.revokeObjectURL(e),n.replaceChildren(),i?t.retake():t.closed(),i=!1}),n.addEventListener("click",s=>{s.target===n&&n.close()}),{get open(){return n.open},async show(s,o){var u,p;const r=new Date;await((u=document.fonts)==null?void 0:u.load(`800 50px ${Xr}`,o).catch(()=>{}));const a=await new Promise(f=>_2(s,o,r).toBlob(f,"image/png"));if(!a)return t.failed();e=URL.createObjectURL(a);const c=m2(r);n.innerHTML=`
        <div class="room-head"><div><span class="d-label">duduri97 · Portfolio World</span><h2 id="photo-title" tabindex="-1">${b("📷 기념사진")}</h2></div>
          <button type="button" class="room-close" data-close aria-label="${b("사진 닫기")}">✕</button></div>
        <img class="photo" src="${e}" alt="">
        <p class="photo-note">${b("사진은 이 브라우저 안에서만 만들어지고, 어디에도 보내지 않아요.")}</p>
        <div class="room-acts"><a class="btn-primary" download="${c}" href="${e}">${b("사진 저장")}</a><button type="button" class="btn-ghost" data-share hidden>${b("공유하기")}</button><button type="button" class="btn-ghost" data-again>${b("다시 찍기")}</button></div>`,n.querySelector("img").alt=ie`포트폴리오 월드에서 찍은 기념사진. 장소는 ${o}`,n.querySelector("[data-close]").addEventListener("click",()=>n.close()),n.querySelector("[data-again]").addEventListener("click",()=>{i=!0,n.close()}),n.querySelector("[download]").addEventListener("click",()=>t.kept("save"));const l=n.querySelector("[data-share]"),h={files:[new File([a],c,{type:"image/png"})],title:"Portfolio World",url:`https://duduri97.github.io/world/${Bi==="en"?"?lang=en":""}`};l.hidden=!((p=navigator.canShare)!=null&&p.call(navigator,h)),l.addEventListener("click",()=>{navigator.share(h).then(()=>t.kept("share"),()=>{})}),n.showModal(),n.querySelector("h2").focus()}}}const zi=(n,t)=>{var e,i;return(i=(e=window.portalBeacon)==null?void 0:e.trackWorld)==null?void 0:i.call(e,n,t)},wt=n=>document.getElementById(n),Yo=matchMedia("(prefers-reduced-motion: reduce)").matches,Oi=matchMedia("(pointer: coarse)").matches,eo=Oi||Math.min(innerWidth,innerHeight)<600,_c=wt("d-menu");document.addEventListener("click",n=>{_c.open&&!_c.contains(n.target)&&(_c.open=!1)});function y2(){try{const n=document.createElement("canvas");return!!(n.getContext("webgl2")||n.getContext("webgl"))}catch{return!1}}lm(document.body);document.documentElement.dataset.ready="";y2()?M2():(wt("intro").hidden=!0,wt("nogl").hidden=!1);function ss(n,t){try{const e=localStorage.getItem(n);return e?JSON.parse(e):t}catch{return t}}function os(n,t){try{localStorage.setItem(n,JSON.stringify(t))}catch{}}function M2(){const n=wt("world"),t=new nM({canvas:n,antialias:!eo,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,eo?1.25:1.75)),t.shadowMap.enabled=!eo,t.shadowMap.type=hp,t.outputColorSpace=Ze;const e=xM(),i=ZM(),s=Math.min(8,t.capabilities.getMaxAnisotropy()),o=qM(e,{anisotropy:s,lowPower:eo}),{scene:r,ground:a,sun:c,hemi:l,sea:h}=o,u=gS(i,{anisotropy:s,lowPower:eo});r.add(u.group);const p=WS();r.add(p);const f=[a,u.ground,u.group.getObjectByName("bridge-deck")],m=new kd(Hd(e,i)),v=new kd([...Hd(e,i),...nb]);let g=m;function d(){g=nt==="story"?v:m,uo(_.x,_.z,g)&&!uo(_.x,_.z,m)&&(_=qo(..._.x<0?oo:Tc))}const y=new gi(55,1,.3,2e3),M="duduri97-world-visited",x="duduri97-world-char",T="duduri97-world-coins",w="duduri97-world-missions",A=new URLSearchParams(location.hash.slice(1)).get("at"),L=Ue.find(S=>S.key===A);let _=qo(...L?L.door:uM),E=0,N=.36,z=Oi?17:15,D=null,O=[],G=null,F=!1,$=0,V=!1,et=!1,j=null,st=ss(x,"hanbok");st in l0||(st="hanbok");let gt=0,Xt=0,J=-1,Mt=!0;const Rt=new Set,Q={x:0,y:0},dt=new Set(ss(M,[])),Et="duduri97-world-trials",bt=new Set(ss(Et,[]).filter(rc));let de=dt.size>=Ue.length;const pt=new Set(ss(T,[])),lt=ss(w,{});let I=null;const Yt=wt("btn-lang");Yt.textContent=Bi==="ko"?"EN":"한국어",Yt.setAttribute("aria-label",Bi==="ko"?"English":"한국어"),Yt.lang=Bi==="ko"?"en":"ko",Yt.addEventListener("click",()=>{rm(Bi==="ko"?"en":"ko");const S=new URL(location.href);S.searchParams.delete("lang"),location.replace(S)});let mt=0,Dt=0,St=US,Zt=null,zt=ic(_.x,_.z),U=-10;const C="duduri97-world-mode",Z="duduri97-world-story";let nt=ss(C,"tour")==="story"?"story":"tour";const ot=ss(Z,[]).filter(S=>Xc.some(R=>R.key===S));let B=null,Ct=[...hr],At="wait",Vt=0,le=null,xt=0,$t=0,oe=!1,re=0,Gt=0,ye=0,me=0,Oe=!1,W=1,Lt=0,rt=1,ht=null;const Ft="duduri97-world-guide";let Ut=!L&&!dt.size&&!ot.length&&!ss(Ft,0)?t2(_.x,_.z):null,he=null,Le=null,ze=ei(st);r.add(ze);const Te=GS();Te.visible=!1;function Zn(S){st=S,os(x,S),r.remove(ze),ze=ei(S),r.add(ze),ze.add(Te,en),document.querySelectorAll(".pick-item").forEach(R=>R.setAttribute("aria-checked",String(R.dataset.char===S)))}ze.add(Te),Te.position.set(0,1.25,-.62);const en=new it;ze.add(en);const Vs=pb();Vs.position.set(.55,.55,.25);const Gs=Gf();Gs.position.set(.35,.85,.2);const ui=Rb();ui.position.set(.55,.45,.25);const ps=y0();ps.position.set(.45,.9,.35);const ms=db(),Kn=mb(),bn=gb(),Ui=xb(),bi=_b(),Er=yb(),gs=Eb(),vn=Tb(),wi=Cb(),Ei=Pb(),ii=Db(),xs=Ub(),si=zb(),P=kb(),X=Hb(),Y=Vb();r.add(ms,Kn,bn,Ui,bi,Er,gs,vn,wi,Ei,ii,xs,si,P,X,Y);const tt=[];u.group.traverse(S=>{const R=S.material;(R==null?void 0:R.name)==="big-tree-leaf"&&!tt.includes(R)&&tt.push(R)});let q=[],_t=[],Pt=null,Wt=0;function Ot(S,R){S==="creation"&&gs.setDay(R?7:0,!0),S==="noah"&&(q=[],_t=[],vn.pairs.forEach((H,ut)=>vn.resetPair(ut,R)),vn.setRain(!1),vn.setRainbow(R,!0)),S==="cana"&&(lr.forEach((H,ut)=>wi.setFilled(ut,R)),wi.setWine(R),wi.setFeast(R)),S==="samaritan"&&(Ei.setStage(R?"inn":"lying"),Pt=null),S==="zacchaeus"&&(ii.setActive(!1),ii.setStage(R?"home":"before"),po.forEach((H,ut)=>ii.setRepaid(ut,R)),le=null),S==="water"&&(xs.setStage("shore"),xt=0),S==="jonah"&&(si.setActive(!1),si.setStage("pier"),vn.setRain(!1)),S==="sower"&&P.reset(R),S==="babel"&&(X.setActive(!1),X.reset(R),Gt=mt,ye=me=0,Oe=!1),S==="joseph"&&(Y.setActive(!1),Y.reset(R),W=1,Lt=0,ht=null)}for(const S of["creation","noah","cana","samaritan",...Vi.map(R=>R.key)])Ot(S,ot.includes(S));ot.includes("bread")&&(Rs.forEach((S,R)=>Kn.setShared(R,!0)),Kn.setBaskets(!0)),ot.includes("sheep")&&bn.setLostAt("fold"),ot.includes("home")&&(bi.visible=!0,At="feast");const fe=co.map(S=>{const R=qn[S.look],H=ei(R.kind,R.palette);return H.position.set(S.x,Ht(S.x,S.z),S.z),H.rotation.y=S.heading,r.add(H),H}),pe=co.map(S=>{const R=document.createElement("div");return R.className="lm-label npc",R.innerHTML=`<b>💬</b>${S.name}`,wt("labels").appendChild(R),R}),ee=fr.map(()=>{const S=document.createElement("div");return S.className="lm-label npc say",S.style.display="none",wt("labels").appendChild(S),S});let ne=null,xe=SS.map(([S,R,H],ut)=>_S(ut,S,R,H));const nn=xe.map((S,R)=>{const H=zS(["#4f46e5","#0d9488","#e11d48","#d97706"][R%4]);return r.add(H),H});let te=null,Ae=0;const Kt=wS(i,(S,R)=>!uo(S,R,m));d();const dn=OS(Kt);r.add(dn.mesh);const De=kS();r.add(De);const Jn=VS();r.add(Jn);const Ni=HS();r.add(Ni),lt.lanterns&&i.lanterns.forEach((S,R)=>u.setLantern(R,!0));const Dn=Ue.map(S=>{const R=document.createElement("div");return R.className="lm-label",R.innerHTML=`<b>${S.no}</b>${S.place} <small>${S.name}</small>`,wt("labels").appendChild(R),R});function Gn(){if(wt("quest-count").textContent=`${dt.size}/${Ue.length}`,wt("quest-list").innerHTML=Ue.map(S=>`<li class="${dt.has(S.key)?"done":""}"><button type="button" data-go="${S.key}"><span class="n">${dt.has(S.key)?"✓":S.no}</span>${S.emoji} ${S.place}<span class="go">${bt.has(S.key)?b("🏅 체험"):dt.has(S.key)?b("봤어요"):b("가기 →")}</span></button></li>`).join(""),Dn.forEach((S,R)=>S.classList.toggle("done",dt.has(Ue[R].key))),wt("mode-switch").textContent=b(nt==="story"?"🗺️ 미니 미션":"📖 이야기 여정"),nt==="story"){wt("side-title").textContent=b("📖 이야기 여정"),wt("side-count").textContent=`${zs.filter(ft=>ot.includes(ft.key)).length}/${zs.length}`;const S=ft=>{const at=(B==null?void 0:B.key)===ft.key,ae=ot.includes(ft.key),Bt=Vf(ft.key,ot),ke=at?b("진행 중"):ae?ft.motif:Bt?b("시작점 →"):"🔒";return`<li class="story ${at?"now":""} ${ae?"done":""} ${Bt?"":"locked"}"><button type="button" data-chapter="${ft.key}" ${Bt?"":"disabled"}>${ae?"✓":ft.emoji} ${ft.extra?"":`${Ts(ft)} `}${ft.title}<span class="stars">${ke}</span></button></li>`},R=Vi.filter(ft=>ot.includes(ft.key)).length;wt("side-list").innerHTML=`${zs.map(S).join("")}<li class="story-more"><span>${b("덧붙인 이야기")}</span><small>${R}/${Vi.length} · ${b("순서 없이")}</small></li>${Vi.map(S).join("")}`;const H=wt("side-list").querySelector(".now"),ut=wt("quest");H&&(ut.scrollTop+=Math.max(0,H.getBoundingClientRect().bottom-ut.getBoundingClientRect().bottom+12))}else{const S=li.filter(R=>lt[R.key]).length;wt("side-title").textContent=b("미니 미션"),wt("side-count").textContent=`${S}/${li.length}`,wt("side-list").innerHTML=li.map(R=>{const H=(I==null?void 0:I.key)===R.key,ut=lt[R.key]?"★".repeat(lt[R.key])+"☆".repeat(3-lt[R.key]):"";return`<li class="${H?"now":""}"><button type="button" data-mission="${R.key}">${R.emoji} ${R.title}<span class="stars">${H?b("진행 중"):ut||b("시작점 →")}</span></button></li>`}).join("")}wt("coin-count").textContent=`🪙 ${pt.size}/${Zr}`}wt("quest-list").addEventListener("click",S=>{const R=S.target.closest("button[data-go]");R&&En(R.dataset.go)}),wt("side-list").addEventListener("click",S=>{const R=S.target.closest("button[data-chapter]");if(R&&!B){const ft=ci(R.dataset.chapter);ji(ft.start[0],ft.start[1],`${ft.emoji} ${Ts(ft)} ${ft.title}`);return}const H=S.target.closest("button[data-mission]");if(!H||I)return;const ut=li.find(ft=>ft.key===H.dataset.mission);ji(ut.start[0],ut.start[1],`${ut.emoji} ${ut.title}`)});function We(S){S!==nt&&(I&&xa(),B&&jc(!1),nt=S,d(),os(C,S),document.querySelectorAll(".mode-item").forEach(R=>R.setAttribute("aria-checked",String(R.dataset.mode===S))),G=null,S==="story"&&Un(),Gn())}function Un(){var H;const S=cf(ot)??((H=Vi.find(ut=>!ot.includes(ut.key)))==null?void 0:H.key);if(!S)return;const R=ci(S);G={x:R.start[0],z:R.start[1],label:`${R.emoji} ${Ts(R)} ${R.title}`}}wt("mode-switch").addEventListener("click",()=>{We(nt==="story"?"tour":"story"),wt("intro").hidden&&(nt==="story"?Xe("story",b("이야기 여정"),b("📖 여덟 장면을 걸어요"),b("보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요.")):_e(b("🗺️ 미니 미션으로 바꿨어요"),1500),n.focus())}),wt("quest").addEventListener("click",S=>{innerWidth<=760&&!S.target.closest("button")&&wt("quest").classList.toggle("open")});function wn(S,R){return Vd(_.x,_.z,S,R)}function Rn(S,R){return us(S,R)>0||R>60}function En(S){const R=Ue.find(H=>H.key===S);R&&(te!==null&&To(),O=Rn(_.x,_.z)?[...Vd(_.x,_.z,0,24),...zd(0,24,S)]:zd(_.x,_.z,S),D=O.shift()??null,G={x:R.door[0],z:R.door[1],label:`${R.emoji} ${R.place}`},F=!0,$=0,n.focus())}function ji(S,R,H){te!==null&&To(),O=wn(S,R),D=O.shift()??null,G={x:S,z:R,label:H},F=!0,$=0,n.focus()}const Zi=()=>wt("toast").hidden=!0;function _e(S,R=3500){const H=wt("toast");H.textContent=S,H.hidden=!1,clearTimeout(H._h),H._h=window.setTimeout(()=>H.hidden=!0,R)}let Xf=0;function Xe(S,R,H,ut="",ft=2900){const at=wt("banner");at.className=`banner ${S}`,wt("banner-kicker").textContent=R,wt("banner-title").textContent=H,wt("banner-sub").textContent=ut,at.hidden=!0,at.offsetWidth,at.hidden=!1,clearTimeout(Xf),Xf=window.setTimeout(()=>at.hidden=!0,ft)}function $f(S){var ae;const R=wt("card");if(!S){R.hidden=!0,R.innerHTML="";return}const H=S.href.includes("duduri97.github.io"),ut=Qr.find(Bt=>Bt.key===S.key),ft=ut&&!bt.has(S.key),at=ut?`<button type="button" class="${ft?"btn-primary":"btn-ghost"}" data-try>${ut.emoji} ${b(ft?"30초 체험":"30초 체험 다시")}</button>`:"";R.innerHTML=`
      <div class="card-top"><span class="emoji" aria-hidden="true">${S.emoji}</span><div><span class="d-label">${S.no} · ${S.place}</span><h2>${S.name}</h2></div></div>
      <p>${S.line}</p>
      <span class="stat">${S.stat}</span>
      <div class="actions">
        ${ft?at:""}
        <a class="${ft?"btn-ghost":"btn-primary"}" href="${S.href}" target="_blank" rel="noreferrer" data-open>${b(H?"데모 열기 ↗":"저장소 열기 ↗")}</a>
        ${H?`<a class="btn-ghost" href="https://github.com/duduri97/${S.repo}" target="_blank" rel="noreferrer">GitHub</a>`:""}
        ${ft?"":at}
      </div>
      ${Oi?"":`<span class="hint">${ut?"<kbd>E</kbd> "+b("체험")+" · ":""}<kbd>Enter</kbd> ${b(H?"데모 열기 · 계속 걸으면 닫혀요":"저장소 열기 · 계속 걸으면 닫혀요")}</span>`}`,R.hidden=!1,zi("world_card_opened",S.key),G&&Math.hypot(G.x-S.door[0],G.z-S.door[1])<2&&(G=null),dt.has(S.key)||(dt.add(S.key),os(M,[...dt]),Gn(),(ae=window.portalBeacon)==null||ae.trackAction(),!de&&dt.size>=Ue.length?(de=!0,_e(b("🎉 프로젝트 5곳을 모두 둘러봤어요! 고마워요."),5e3)):_e(ie`${S.emoji} ${S.place} 발견! (${dt.size}/${Ue.length})`,2200))}wt("card").addEventListener("click",S=>{j&&S.target.closest("[data-open]")&&zi("world_project_opened",j.key),j&&S.target.closest("[data-try]")&&qf(j.key)});const Ws=d2(wt("room"),{started:S=>zi("world_try_started",S),solved:S=>{zi("world_try_completed",S),bt.add(S),os(Et,[...bt]),Gn()},project:S=>zi("world_project_opened",S),closed:()=>{j&&$f(j),n.focus(),bt.size===Qr.length&&!ss(Et+"-all",0)&&(os(Et+"-all",1),_e(b("🏅 체험 세 곳을 모두 풀었어요! 고마워요."),5e3))}});function qf(S){!rc(S)||Ws.current||(Rt.clear(),Q.x=Q.y=0,D=null,O=[],Ws.open(S))}let Ti=null;const Tr=v2(wt("photo-room"),{kept:S=>{zi("world_photo_saved",S),S==="save"&&_e(b("📷 사진을 저장했어요"),1800)},retake:()=>$c(),closed:()=>n.focus(),failed:()=>_e(b("사진을 만들지 못했어요. 다시 찍어 주세요."),2600)});function $c(){!wt("intro").hidden||Ws.current||Tr.open||Ti!==null||(Rt.clear(),Q.x=Q.y=0,D=null,O=[],wt("bigmap").hidden||Ys(!1),te!==null?(xe[te]={...xe[te],speed:0},E=xe[te].heading+.5):(gt=1,Xt=mt+3),Ti=Dt+1.4,_e(b("📷 하나, 둘, 셋!"),1200))}function T0(){Ti=null;const[S,R]=p2(n.clientWidth/Math.max(1,n.clientHeight)),H=document.createElement("canvas");H.width=S,H.height=R;const ut=t.getPixelRatio();if(t.setPixelRatio(1),t.setSize(S,R,!1),y.aspect=S/R,y.updateProjectionMatrix(),Ni.visible=!1,t.render(r,y),H.getContext("2d").drawImage(n,0,0,S,R),t.setPixelRatio(ut),nl(),t.render(r,y),!Yo){const ft=wt("flash");ft.hidden=!1,window.setTimeout(()=>ft.hidden=!0,350)}Tr.show(H,b(ic(_.x,_.z)))}wt("btn-photo").addEventListener("click",$c);function Yf(S){Ut&&(Ut=null,he=null,os(Ft,1),wt("guide").hidden=!0,S&&(zi("world_guide_completed",nt),nt==="tour"&&_e(b("👍 이제 자유롭게 다녀요. 남쪽 돌다리를 건너면 한옥 마을이에요 🏯"),4500)))}function A0(){if(!Ut||wt("intro").hidden===!1)return;const S=e2(Ut,nt,{x:_.x,z:_.z,yaw:E,nearBuilding:!!j,riding:te!==null,inStory:!!B});if(!S)return Yf(!0);const R=!I&&!B;if(S!==he||wt("guide").hidden===R){he=S;const H=b0[nt];wt("guide-n").textContent=`${H.indexOf(S)+1}/${H.length}`,wt("guide-text").textContent=n2(S,Oi,Ut.building),wt("guide").hidden=!R}}function jf(){var R;if(!Ut||I||B)return null;if(he==="building")return((R=Ut.building)==null?void 0:R.door)??null;if(he!=="scooter")return null;const S=[...xe].sort((H,ut)=>Math.hypot(H.x-_.x,H.z-_.z)-Math.hypot(ut.x-_.x,ut.z-_.z))[0];return[S.x,S.z]}wt("guide-skip").addEventListener("click",()=>{Yf(!1),n.focus()});function R0(S){ne={npc:S,line:0},wt("talk-name").textContent=S.name,wt("talk-line").textContent=S.lines[0],wt("talk").hidden=!1,wt("card").hidden=!0}function C0(){if(ne){if(ne.line+=1,ne.line>=ne.npc.lines.length)return qc();wt("talk-line").textContent=ne.npc.lines[ne.line]}}function qc(){ne=null,wt("talk").hidden=!0,j&&(wt("card").hidden=!1)}function P0(S){te=S.id,D=null,O=[],gt=0,_={..._,x:S.x,z:S.z,y:S.y,vy:0,grounded:!0,heading:S.heading},E=S.heading+Math.PI,_e(b("🛴 스쿠터 탑승! W 가속 · S 브레이크 · A/D 방향 · H 경적"),2600)}function To(){if(te===null)return;const S=xe[te];xe[te]={...S,speed:0};const[R,H]=MS(S,g);_=qo(R,H),_.heading=S.heading,te=null}function Zf(){if(ne)return{label:b("다음"),run:C0};if(B){const S=te===null&&!ht&&mt>=ye?cb(B,_.x,_.z,Dt):null;if(S)return{label:S,run:()=>ru(!0)}}else if(nt==="story"&&!I&&te===null){const S=ob(_.x,_.z,ot);if(S)return{label:ie`${S.emoji} ${S.extra?S.title:Ts(S)} 시작`,run:()=>U0(S.key),start:!0}}if(!I&&!B&&nt==="tour"){const S=DS(_.x,_.z);if(S)return{label:ie`${S.emoji} ${S.title} 시작`,run:()=>I0(S.key),start:!0}}if(te===null){const S=KM(_.x,_.z);if(S)return{label:`💬 ${S.name}`,run:()=>R0(S)};if(j&&!B&&!I&&rc(j.key)){const{key:H}=j;return{label:ie`${Qr.find(ut=>ut.key===H).emoji} 체험`,run:()=>qf(H)}}const R=yS(xe,_.x,_.z);return R?{label:b("🛴 타기"),run:()=>P0(R)}:null}return{label:b("내리기"),run:To}}function Yc(){var S;(S=Zf())==null||S.run()}let di=null;function Kf(){try{di??=new AudioContext;const S=di.currentTime;for(const[R,H]of[[660,0],[880,.14]]){const ut=di.createOscillator(),ft=di.createGain();ut.type="square",ut.frequency.value=R,ft.gain.setValueAtTime(1e-4,S+H),ft.gain.exponentialRampToValueAtTime(.05,S+H+.02),ft.gain.exponentialRampToValueAtTime(1e-4,S+H+.12),ut.connect(ft).connect(di.destination),ut.start(S+H),ut.stop(S+H+.13)}}catch{}_e(b("빵빵! 🛴"),900)}function Xs(S){te===null&&(gt=S,Xt=mt+(S===2?3.2:2))}function I0(S){const R=li.find(H=>H.key===S);I=PS(S,mt),G=null,D=null,O=[],S==="delivery"&&(Te.visible=!0),S==="lanterns"&&(i.lanterns.forEach((H,ut)=>u.setLantern(ut,!1)),Yl(St).night<.6&&(Zt=NS(St)+xi*.06,_e(b("🌇 해가 지는 중이에요…"),2200))),Xe("start","MISSION",`${R.emoji} ${R.title}`,R.brief),Gn(),_a()}function xa(){(I==null?void 0:I.key)==="delivery"&&(Te.visible=!1),(I==null?void 0:I.key)==="lanterns"&&!lt.lanterns&&i.lanterns.forEach((S,R)=>u.setLantern(R,!1)),(I==null?void 0:I.key)==="lanterns"&&lt.lanterns&&i.lanterns.forEach((S,R)=>u.setLantern(R,!0)),I=null,Gn(),_a()}function _a(){const S=wt("run");if(S.classList.toggle("story",!!B),B){const H=ci(B.key);S.hidden=!1,S.innerHTML=`<span>${H.emoji} ${H.extra?"":`${Ts(H)} `}${H.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">${b("그만두기")}</button>`,wt("run-p").textContent=nu(),wt("run-stop").addEventListener("click",()=>{_e(b("이야기를 멈췄어요. 보라색 표시에서 다시 시작할 수 있어요."),2200),jc(!1),n.focus()});return}if(!I){S.hidden=!0,S.innerHTML="";return}const R=li.find(H=>H.key===I.key);S.hidden=!1,S.innerHTML=`<span>${R.emoji} ${R.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">${b("그만두기")}</button>`,wt("run-stop").addEventListener("click",()=>{_e(b("미션을 멈췄어요."),1500),xa(),n.focus()})}function L0(){var ae;if(!I)return;const S=li.find(Bt=>Bt.key===I.key),R=new Set(I.done),H=LS(I,i,_.x,_.z,mt),ut=mt-I.startedAt,ft=wt("run-t");if(ft){const Bt=S.limit?Math.max(0,S.limit-ut):ut;ft.textContent=`${Math.floor(Bt/60)}:${String(Math.floor(Bt%60)).padStart(2,"0")}`,ft.classList.toggle("low",!!S.limit&&Bt<15)}const at=wt("run-p");if(at&&(at.textContent=I.key==="delivery"?b("→ 전망대"):`${I.done.size}/${I.key==="errors"?5:i.lanterns.length}`),I.key==="lanterns")for(const Bt of I.done)R.has(Bt)||u.setLantern(Bt,!0);if(H)if(H.kind==="progress")_e(I.key==="errors"?ie`🧩 꼬인 도형을 고쳤어요 (${H.done}/${H.total})`:ie`🏮 청사초롱을 켰어요 (${H.done}/${H.total})`,1600);else if(H.kind==="success"){const Bt=lt[H.key]??0;lt[H.key]=Math.max(Bt,H.stars),os(w,lt),Xe("ok","MISSION CLEAR",`${"★".repeat(H.stars)}${"☆".repeat(3-H.stars)}`,ie`${S.title} 성공! ${Math.round(H.seconds)}초`),(ae=window.portalBeacon)==null||ae.trackAction(),xa()}else Xe("fail","MISSION FAILED",b("아쉬워요!"),ie`${H.reason}. 시작점에서 다시 도전해요.`),xa()}function D0(){en.remove(Vs,Gs,ui,ps),bn.lost.parent===en&&bn.setLostAt(ot.includes("sheep")?"fold":"hill")}function va(S,R,H){_=qo(S,R),D=null,O=[],Rt.clear(),H&&(E=Wr([S,R],H),_.heading=E+Math.PI),wa=!0}function Jf(S,R){Wl()!==R&&(fM(R),xt=0,R?va(...Is[R].spawn,R==="water"?Ls:[Is[R].x+200,Is[R].z]):va(...S.start,[0,S.start[1]]))}function Qf(S){if(S==="sea")Gl(!1),ms.setOpen(!1);else if(S==="bread"){const R=ot.includes("bread");Rs.forEach((H,ut)=>Kn.setShared(ut,R)),Kn.setBaskets(R)}else if(S==="sheep")bn.setLostAt(ot.includes("sheep")?"fold":"hill");else if(S!=="home")Ot(S,ot.includes(S));else{const R=ot.includes("home");bi.visible=R,At=R?"feast":"wait",Ct=[...hr]}}function U0(S){var ut;const R=ci(S);te!==null&&To(),Le&&Ot(Le.key,!0),Le=null,B=rb(S,Dt),G=null,D=null,O=[],Qf(S),S==="bread"&&(Rs.forEach((ft,at)=>Kn.setShared(at,!1)),Kn.setBaskets(!1),en.add(Vs)),S==="sheep"&&(bn.setLostAt("hill"),en.add(Gs)),(S==="creation"||S==="cana")&&Ot(S,!1),R.extra&&Ot(S,!1),S==="zacchaeus"&&ii.setActive(!0),S==="jonah"&&si.setActive(!0),S==="babel"&&X.setActive(!0),S==="joseph"&&Y.setActive(!0),S==="noah"&&(Ot("noah",!1),vn.setRain(!0)),S==="samaritan"&&(Ot("samaritan",!1),Pt=[_.x-1.6,_.z-1.6],Ei.startPassers()),S==="home"&&(bi.visible=!1,At="wait",Ct=[...hr]);const H=Yl(St);R.time==="night"&&H.night<.6?(Zt=oc(St,.86,xi),_e(b("🌙 밤이 되는 중이에요…"),2200)):R.time==="dusk"&&!(H.dusk>.4&&H.phase>.5)?(Zt=oc(St,.73,xi),_e(b("🌇 해가 지는 중이에요…"),2200)):R.time==="before-dawn"&&!(H.phase>.05&&H.phase<.18)&&(Zt=oc(St,.1,xi),_e(b("🌌 새벽이 오기 전, 어두운 밤이에요…"),2200)),Vt=mt+1.5,Xe("story",ie`${Ts(R)} · 이야기 여정`,`${R.emoji} ${R.title}`,R.intro,4200),(ut=window.portalBeacon)==null||ut.trackAction(),zi("world_story_started",S),Gn(),_a()}function jc(S){if(!B)return;const R=B.key;B=null,S&&zi("world_story_completed",R),D0(),Jf(ci(R),null),!S||R==="water"?Qf(R):ci(R).extra&&(Le={key:R,until:mt+9}),Gn(),_a()}function tu(S){try{di??=new AudioContext;const R=di.currentTime,H=di.createOscillator(),ut=di.createGain();H.type="sawtooth",H.frequency.setValueAtTime(520,R),H.frequency.linearRampToValueAtTime(430,R+.45);const ft=di.createOscillator(),at=di.createGain();ft.frequency.value=22,at.gain.value=30,ft.connect(at).connect(H.frequency),ut.gain.setValueAtTime(1e-4,R),ut.gain.exponentialRampToValueAtTime(Math.max(2e-4,.05*S),R+.05),ut.gain.exponentialRampToValueAtTime(1e-4,R+.5),H.connect(ut).connect(di.destination),H.start(R),ft.start(R),H.stop(R+.52),ft.stop(R+.52)}catch{}}function eu(){if(!B||le!==null)return null;const S=mo(B);return S.hidden||Zc()?null:S.targets.includes("father")?Ct:jd(B,_.x,_.z)}const Zc=()=>(B==null?void 0:B.key)==="babel"&&B.step===0&&Math.hypot(_.x-oo[0],_.z-oo[1])<4;let Ao=0;function nu(){if(!B)return"";const S=mo(B);if(B.key==="sheep"&&B.step===0){const R=Zd(Math.hypot(nr[0]-_.x,nr[1]-_.z));return R>.88?b("바로 옆이에요!"):R>.7?b("메에— 아주 가까워요"):R>.45?b("메에— 소리가 커져요"):R>.2?b("메에… 멀리서 들려요"):b("소리가 안 들려요")}if(B.key==="creation")return ie`${S.hint} (${B.done.size}/7일)`;if(B.key==="noah"&&B.step===0)return ie`${S.hint} (${B.done.size}/7쌍)`;if(B.key==="cana"&&B.step<6){const R=Math.floor(B.step/2)*2+(B.step%2===1?B.done.size:0);return ie`${S.hint} · 항아리 ${R}/6`}if(B.key==="bread"&&B.step===0)return ie`${S.hint} (${B.done.size}/${S.targets.length}) · 떡 5 · 물고기 2`;if(B.key==="water"&&B.step===1)return xt>.05?b("가라앉고 있어요! 불빛 쪽으로 눈을 돌려요"):S.hint;if(B.key==="sower"&&Rc(B,Dt))return B.step===1?b("🌱 씨앗마다 어떻게 되는지 지켜봐요"):b("🌾 이삭이 익어 가요…");if(B.key==="babel"&&B.step===0)return ie`${S.hint} (${B.done.size}/${as}층)`;if(B.key==="joseph"&&B.step<2){if(ht){const R=Math.min(ht.run.stock.length,Math.floor((Dt-ht.from)/Jc)+1);return ie`${ht.lean?b("🍂 흉년"):b("🌾 풍년")} ${R}년째 · 창고 ${Math.max(0,ht.run.stock[R-1])}자루`}return B.step===0?ie`거둔 ${Bn.good}자루 중 ${W}자루 모으기 · 한 해에 ${Bn.eaten}자루는 먹어요`:ie`거둔 ${Bn.lean}자루에 ${W}자루 보태기 · 한 해에 ${Bn.eaten}자루 필요 · 창고 ${Lt}`}return S.targets.length>1?`${S.hint} (${B.done.size}/${S.targets.length})`:S.hint}function N0(S){if(S.kind==="other"){if(S.key==="sower"&&_e(kn.find(R=>R.at===S.at).fate,3400),S.key==="babel"){const{hello:R}=fr.find(H=>H.at===S.at);Xs(1),_e(ie`${R} 👋 말은 달라도 반갑게 손을 흔들어요. 말이 통하는 이웃은 어디 있을까요?`,3200)}S.key==="joseph"&&(W=W%jb+1,Y.setScale(W));return}S.key==="babel"&&(X.drop(ya(),!1),me+=1,ye=mt+.9,_e(b("🧱 앗, 비껴갔어요. 초록빛일 때 다시 놓아 봐요"),1800)),S.key==="joseph"&&ou(S.step===1)}const iu=()=>(B==null?void 0:B.key)==="babel"&&B.step===0?B.done.size:0,ya=()=>np(mt-Gt,iu()),Kc=()=>Math.abs(ya())<Xb(me,Oi),Jc=.55,su=S=>S?Jb(W,Lt):Kb(W);function ou(S){ht={run:su(S),lean:S,from:Dt},Zi(),S||(rt=W),Y.ring(),Y.setMood(ht.run.end==="hungry"||ht.run.end==="little")}function z0(){if(!ht)return;const{run:S,lean:R,from:H}=ht,ut=Math.floor((Dt-H)/Jc);Y.setStock(S.stock[Math.min(ut,S.stock.length-1)],rt),!(Dt-H<Math.max(3,S.stock.length)*Jc+.4)&&(ht=null,S.end!=="ok"?(_e(ie`🏺 ${S.say}. 저울을 바꾸고 다시 종을 쳐 봐요`,4600),Y.setMood(!1),Y.setStock(R?Lt:0,rt)):R?(Y.callBrothers(),Xe("story",b("요셉의 창고"),b("👣 먼 길을 온 사람들"),b("흉년을 피해 곡식을 구하러 왔어요. 그런데… 낯익은 얼굴이에요."))):(Lt=S.stock[S.stock.length-1],W=1,Y.setScale(1),Y.setLean(!0),Xe("story",b("요셉의 창고"),b("🍂 흉년이 왔어요"),ie`창고에 ${Lt}자루가 있어요. 이제 해마다 얼마씩 나눌까요?`)))}function F0(S){var H,ut;if(S.kind==="other"||S.kind==="miss")return N0(S);const R=ci(S.key);switch(S.effect){case"create":case"rest":{const ft=S.kind==="step"?S.done:7;gs.setDay(ft),ft===1&&(Zt=oc(St,.3,xi));const at=[[b("💡 빛이 생겼어요"),b("깜깜한 어둠 속에 첫 빛이 비쳐요")],[b("☁️ 하늘과 물"),b("위로는 구름, 아래로는 물이 나뉘어요")],[b("🌱 땅과 풀과 나무"),b("분수 둘레에 풀꽃과 나무가 자라요")],[b("☀️ 해와 달"),b("낮과 밤을 비출 빛이 걸렸어요")],[b("🐟 물고기와 새"),b("물에는 물고기, 하늘에는 새가 날아요")],[b("🐄 들짐승과 사람"),b("동물들이 모이고, 사람도 함께 있어요")]];ft<7?Xe("story",ie`${[b("첫"),b("둘"),b("셋"),b("넷"),b("다섯"),b("여섯")][ft-1]}째 날`,at[ft-1][0],at[ft-1][1],2400):Xs(1);break}case"gather":{const ft=Kr.findIndex(at=>at===S.at);if(ft>=0&&!q.includes(ft)){q.push(ft);const at=vn.pairs[ft].position;_t.push([at.x,at.z]),_e(ie`🐾 ${Mb[v0[ft]]} 한 쌍이 따라와요 (${q.length}/${Kr.length})`,2e3)}q.length===Kr.length&&Xe("story",b("노아의 방주"),b("🐾 일곱 쌍이 다 모였어요"),b("서쪽 바닷가의 방주로 데려가요."),2800);break}case"rainbow":q.forEach(ft=>vn.resetPair(ft,!0)),q=[],_t=[],vn.setRain(!1),vn.setRainbow(!0);break;case"draw":en.add(ui),_e(b("🪣 물을 길었어요"),1400);break;case"pour":case"wine":{const ft=lr.findIndex(at=>at===S.at);ft>=0&&wi.setFilled(ft,!0),(S.effect==="wine"||S.kind==="step"&&S.done===S.total)&&en.remove(ui),S.effect==="wine"&&(wi.setWine(!0),en.add(ps),Xe("story",b("가나의 혼인잔치"),b("🍷 물이 포도주가 되었어요"),b("한 잔 떠서 잔치를 맡은 이에게 가져가요.")));break}case"wedding":en.remove(ps),wi.setFeast(!0);break;case"bandage":Ei.setStage("bandaged"),_e(b("🩹 상처를 씻고 싸맸어요"),1800);break;case"mount":Ei.setStage("riding"),_e(b("🫏 나그네를 나귀에 태웠어요. 천천히 걸어요"),2400);break;case"inn":Ei.setStage("inn"),Pt=null;break;case"sea-open":Gl(!0),ms.setOpen(!0),Xe("story",b("홍해를 건너다"),b("🌊 바다가 갈라졌어요!"),b("양옆에 물이 벽처럼 섰어요. 마른 땅을 밟고 건너요."));break;case"sea-close":Gl(!1),ms.setOpen(!1);break;case"share":{let ft=0;Rs.forEach(([at,ae],Bt)=>{Math.hypot(at-_.x,ae-_.z)<Math.hypot(Rs[ft][0]-_.x,Rs[ft][1]-_.z)&&(ft=Bt)}),Kn.setShared(ft,!0),S.kind==="step"&&_e(ie`🍞 나눴어요 (${S.done}/${S.total}) · 바구니는 그대로 떡 5개, 물고기 2마리`,2200);break}case"baskets":Kn.setBaskets(!0),en.remove(Vs);break;case"carry":en.add(bn.lost),bn.lost.position.set(0,1.55,-.35),bn.lost.rotation.set(0,Math.PI/2,0),bn.lost.scale.setScalar(.62),tu(1),Xe("story",b("잃은 양 한 마리"),b("🐑 찾았다!"),b("어깨에 메고 우리로 돌아가요."));break;case"fold":en.remove(Gs),bn.setLostAt("fold");break;case"father-run":At="run",_e(b("🏮 저 멀리 대문에서 누군가 달려와요"),2600);break;case"embrace":At="walk",Xs(1),Xe("story",b("돌아온 아들"),b("🤗 아버지가 꼭 안아 줘요"),b('"어서 오너라. 잔치를 열자꾸나."'));break;case"feast":At="feast",bi.visible=!0,i.lanterns.forEach((ft,at)=>u.setLantern(at,!0));break;case"blocked":_e(b("👀 키 큰 이웃들에 가려 하나도 안 보여요. 저 느티나무라면…"),3200);break;case"climb":case"see":le=S.kind==="step"?S.done-1:null,D=null,O=[],S.effect==="climb"?_e(ie`🌳 영차! (${(le??0)+1}/3)`,1e3):(ii.setStage("passing"),E=Wr([gc[2][0],gc[2][2]],[22,606]),N=.42,Xe("story",b("삭개오"),b("🏮 등불 행렬이 보여요!"),b("환한 빛이 마을 길을 따라 다가와요.")));break;case"down":le=null,va(16.8,596.3,[40,597.5]),ii.setStage("stopped"),Xe("story",b("삭개오"),b('"어서 내려오너라"'),b('"오늘은 네 집에 머물고 싶구나."'));break;case"welcome":ii.setStage("home"),_e(b("🍚 손님을 맞아 밥상을 차렸어요. 이제 이웃에게 갚을 차례예요"),2800);break;case"repay":case"fourfold":{const ft=po.findIndex(at=>at===S.at);ft>=0&&ii.setRepaid(ft,!0),S.kind==="step"&&_e(ie`🪙 한 닢은 네 닢으로 (${S.done}/${S.total})`,1600);break}case"sail":xs.setStage("sea"),$t=mt,oe=!1,Xe("story",b("물 위를 걷다"),b("✨ 물 위에 빛이 있어요"),b("불빛을 화면 가운데 두고 걸어요. 눈을 돌리면 가라앉아요."),4200);break;case"calm":xt=0,xs.setStage("calm"),Xe("story",b("물 위를 걷다"),b("🤝 두려워하지 않아도 돼요"),b("바람이 멎었어요. 함께 배로 돌아가요."));break;case"ashore":break;case"storm":si.setStage("storm"),vn.setRain(!0),Xe("story",b("요나와 큰 물고기"),b("⛈️ 폭풍이 몰아쳐요!"),b("뱃머리 앞으로 커다란 물고기가 떠올라요."));break;case"swallow":si.setStage("belly"),vn.setRain(!1),Xe("story",b("요나와 큰 물고기"),b("🐋 물고기 뱃속"),b("깜깜하지만 다친 데는 없어요. 등불을 켜 볼까요?"));break;case"lamp":case"three-days":{const ft=Hf.findIndex(at=>at===S.at);ft>=0&&si.setLamp(ft,!0),_e(S.effect==="three-days"?b("🏮 셋째 날. 안쪽에서 따뜻한 빛이 비쳐요"):ie`🏮 ${S.kind==="step"&&S.done===2?b("둘째"):b("첫째")} 날이 지나요`,2e3);break}case"spit":si.setStage("ashore"),Xe("story",b("요나와 큰 물고기"),b("🏖️ 다시 땅을 밟았어요"),b("물고기가 바닷가에 내려 주고 돌아가요."));break;case"city":si.setStage("city");break;case"sow":case"sown":S.at&&P.sow(S.at),S.kind==="step"&&_e(((H=kn.find(ft=>ft.at===S.at))==null?void 0:H.fate)??"",3400);break;case"field":P.ripen(),Xe("story",b("씨 뿌리는 사람"),b("🌱 부드럽고 깊은 흙이에요"),b("뿌리가 깊이 내리고, 이삭이 자라요."),3e3);break;case"reap":case"harvest":S.at&&P.reap(S.at),S.kind==="step"&&_e(ie`🌾 ${[b("서른"),b("예순")][S.done-1]} 배! (${S.done}/${S.total})`,1500);break;case"brick":case"babble":X.drop(np(mt-Gt,S.kind==="step"&&S.effect==="brick"?S.done-1:as-1),!0),Gt=mt,ye=mt+.9,me=0,S.effect==="babble"?(X.scatter(),Xe("story",b("바벨탑"),b("🗣️ 서로 말이 안 통해요!"),b("벽돌을 달라는 말도 못 알아들어 일이 멈췄어요. 말이 통하는 이웃을 찾아봐요."),3400)):S.kind==="step"&&S.done===3&&_e(b("👂 어? 이웃들 말이 조금 이상하게 들려요"),2600);break;case"scatter":Xs(1);break;case"stored":case"shared":ou(S.effect==="shared");break;case"give":case"reunion":S.at&&Y.give(S.at,S.effect==="reunion"),S.kind==="step"&&_e(ie`🌾 곡식을 나눠 줬어요 (${S.done}/${S.total})`,1500);break}if(S.kind==="step"&&B&&R.extra&&Jf(R,mo(B).zone??null),S.kind==="done"){ot.includes(S.key)||ot.push(S.key),os(Z,ot),jc(!0);const ft=!R.extra&&cf(ot)===null;Xe("ok",ie`${Ts(R)} 끝 · 모티브: ${R.motif}`,`${R.emoji} ${R.title}`,R.outro,5200),(ut=window.portalBeacon)==null||ut.trackAction(),ft?window.setTimeout(()=>_e(b("📖 처음 이레부터 잔치까지, 이야기 여정을 모두 마쳤어요. 함께 걸어 줘서 고마워요!"),6e3),5400):Vi.every(at=>ot.includes(at.key))&&R.extra?window.setTimeout(()=>_e(b("📖 덧붙인 이야기 여섯 편도 모두 만났어요. 고마워요!"),5e3),5400):Un()}}function ru(S=!1){if(!B)return;const R=B.key==="babel"&&B.step===0?Kc():B.key==="joseph"&&B.step<2?su(B.step===1).end==="ok":void 0,H=ab(B,_.x,_.z,Dt,{act:S,father:Ct,ok:R});if(H&&F0(H),!B)return;const ut=wt("run-p");ut&&(ut.textContent=nu());const ft=wt("run-t");if(ft){const at=Dt-B.startedAt;ft.textContent=`${Math.floor(at/60)}:${String(Math.floor(at%60)).padStart(2,"0")}`}if(B.key==="sheep"&&B.step===0&&mt>Vt){const at=Zd(Math.hypot(nr[0]-_.x,nr[1]-_.z));Vt=mt+2.6-at*1.4,at>.15&&tu(at*at)}}function O0(){z0(),!((B==null?void 0:B.key)!=="babel"||B.step>0)&&(X.aim(ya(),Kc()),!Oe&&Math.hypot(_.x-oo[0],_.z-oo[1])<3&&(Oe=!0,E=Wr(oo,Zo)))}const k0=[b("벽돌 좀 주세요!"),b("더 높이 올려요!"),b("여기로 가져와요!")];function B0(){const S=(B==null?void 0:B.key)??(Le==null?void 0:Le.key);ee.forEach((R,H)=>{const ut=X.speakers[H],ft=nt==="story"&&S==="babel"?ol(ut.x,ut.y,ut.z,60):null;if(R.style.display=ft?"":"none",!ft)return;const at=(B==null?void 0:B.key)==="babel"&&B.step===0,ae=at?Yb(k0[H],B.done.size/as):fr[H].hello;R.textContent!==ae&&(R.textContent=ae),R.style.transform=`translate(${ft[0]}px, ${ft[1]-(at&&H===2?34:0)}px) translate(-50%, -100%)`})}function H0(S){if((B==null?void 0:B.key)!=="water"||B.step!==1)return;const R=[_.x,_.z],H=mt-$t,ut=Yo?0:ub(H);E+=ut*S,ut&&!oe&&(oe=!0,_e(b(Oi?"💨 바람이 불어요! 화면을 끌어 불빛을 다시 봐요":"💨 바람이 불어요! 마우스로 끌어 불빛을 다시 봐요"),3e3)),xt=fb(xt,hb(E,R,Ls),S,Oi?1.05:x0),xt>=1&&(xt=0,$t=mt,va(...Is.water.spawn,Ls),_e(b("🤝 손을 내밀어 건져 주었어요. 불빛을 보며 다시 걸어 봐요"),3400))}const au={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",KeyQ:"q",KeyZ:"q",KeyC:"c"};addEventListener("keydown",S=>{var H;if(wt("intro").hidden===!1||Ws.current||Tr.open||Ti!==null||S.target.closest("input, textarea, summary, a, button")&&S.code!=="Escape"&&(S.code==="Space"||S.code==="Enter")||!wt("bigmap").hidden&&S.code!=="KeyM"&&S.code!=="Escape")return;const R=au[S.code];R?(Rt.add(R),R!=="q"&&R!=="c"&&(D=null,O=[],gt&&(gt=0)),S.preventDefault()):S.code==="Space"?(et=!0,S.preventDefault()):S.code==="KeyE"&&!S.repeat?Yc():S.code==="KeyH"&&!S.repeat?Kf():S.code==="Digit1"&&!S.repeat?Xs(1):S.code==="Digit2"&&!S.repeat?Xs(2):S.code==="KeyP"&&!S.repeat?$c():S.code==="KeyM"&&!S.repeat?Ys():S.code==="KeyR"&&!S.repeat?(V=!V,wt("btn-run").setAttribute("aria-pressed",String(V)),_e(b(V?"🏃 달리기 켜짐":"🚶 걷기"),1200)):S.code==="Enter"&&j?(H=wt("card").querySelector("[data-open]"))==null||H.click():S.code==="Escape"&&(_c.open=!1,wt("bigmap").hidden||Ys(!1),ne&&qc()),S.shiftKey&&Rt.add("shift")}),addEventListener("keyup",S=>{const R=au[S.code];R&&Rt.delete(R),S.shiftKey||Rt.delete("shift")}),addEventListener("blur",()=>Rt.clear());const cu=new sd;let oi=null,Qc=!1;if(n.addEventListener("pointerdown",S=>{n.setPointerCapture(S.pointerId),oi={id:S.pointerId,x:S.clientX,y:S.clientY,moved:!1}}),n.addEventListener("pointermove",S=>{if(!oi||oi.id!==S.pointerId)return;const R=S.clientX-oi.x,H=S.clientY-oi.y;!oi.moved&&Math.hypot(R,H)<5||(oi.moved=!0,Qc=!0,n.classList.add("dragging"),E-=R*.006,N=Math.min(1.25,Math.max(.08,N+H*.004)),oi.x=S.clientX,oi.y=S.clientY)}),n.addEventListener("pointerup",S=>{if(!oi||oi.id!==S.pointerId)return;const R=!oi.moved;if(oi=null,Qc=!1,n.classList.remove("dragging"),!R||te!==null)return;const H=n.getBoundingClientRect();cu.setFromCamera(new yt((S.clientX-H.left)/H.width*2-1,-((S.clientY-H.top)/H.height)*2+1),y);const ut=cu.intersectObjects(f,!1)[0];ut&&(O=[],D=[ut.point.x,ut.point.z],F=!1,$=0)}),n.addEventListener("wheel",S=>{S.preventDefault(),z=Math.min(40,Math.max(5,z*(1+Math.sign(S.deltaY)*.1)))},{passive:!1}),Oi){document.querySelector(".intro-keys").innerHTML=[b("왼쪽 원으로 이동"),b("노란 버튼: 타기·대화"),b("끌어서 시점"),b("지도 눌러 크게")].map(at=>`<li>${at}</li>`).join("");const S=wt("joy"),R=wt("joy-knob");let H=null;const ut=at=>{const ae=S.getBoundingClientRect();let Bt=(at.clientX-(ae.left+ae.width/2))/(ae.width/2),ke=(at.clientY-(ae.top+ae.height/2))/(ae.height/2);const pn=Math.hypot(Bt,ke);pn>1&&(Bt/=pn,ke/=pn),Q.x=Bt,Q.y=-ke,R.style.transform=`translate(${Bt*34}px, ${ke*34}px)`,D=null,gt=0};S.addEventListener("pointerdown",at=>{H=at.pointerId,S.setPointerCapture(at.pointerId),ut(at)}),S.addEventListener("pointermove",at=>at.pointerId===H&&ut(at));const ft=()=>{H=null,Q.x=Q.y=0,R.style.transform=""};S.addEventListener("pointerup",ft),S.addEventListener("pointercancel",ft),wt("btn-jump").addEventListener("click",()=>te!==null?Kf():et=!0),wt("btn-run").addEventListener("click",()=>{V=!V,wt("btn-run").setAttribute("aria-pressed",String(V))}),wt("btn-act").addEventListener("click",Yc),wt("btn-emote").addEventListener("click",()=>Xs(gt===1?2:1))}const Ma=-580,Sa=-580,lu=1160,V0=1450,Je=eo?1:1.4,$s=document.createElement("canvas");$s.width=Math.round(lu*Je),$s.height=Math.round(V0*Je),(function(){const R=$s.getContext("2d"),H=at=>(at-Ma)*Je,ut=at=>(at-Sa)*Je;R.fillStyle="#9ed8e6",R.fillRect(0,0,$s.width,$s.height);const ft=(at,ae,Bt,ke)=>{R.beginPath();for(let pn=0;pn<=160;pn++){const Wn=pn/160*Math.PI*2,Nn=Bt(Wn)-ke,Cn=at+Nn*Math.cos(Wn),Ji=ae-Nn*Math.sin(Wn);pn?R.lineTo(H(Cn),ut(Ji)):R.moveTo(H(Cn),ut(Ji))}R.closePath()};for(const[at,ae]of[[0,"#efe0bd"],[8,"#cfe7b5"]])ft(0,0,Bt=>ma(Bt)/Qn,at),R.fillStyle=ae,R.fill(),ft(Hn.x,Hn.z,Df,at),R.fillStyle=ae,R.fill();R.fillStyle="#bfe0a2";for(const at of e.parks)R.fillRect(H(at.x-at.hx),ut(at.z-at.hz),at.hx*2*Je,at.hz*2*Je);R.strokeStyle="#ffffff";for(const at of e.roads)R.lineWidth=Math.max(2,at.width*Je),R.beginPath(),at.horizontal?(R.moveTo(H(at.from),ut(at.at)),R.lineTo(H(at.to),ut(at.at))):(R.moveTo(H(at.at),ut(at.from)),R.lineTo(H(at.at),ut(at.to))),R.stroke();R.fillStyle="rgba(113, 113, 122, 0.4)";for(const at of e.buildings)R.fillRect(H(at.x-at.hx),ut(at.z-at.hz),at.hx*2*Je,at.hz*2*Je);R.strokeStyle="#f8f5ee",R.lineCap="round",R.lineWidth=4*Je;for(const at of Ue)R.beginPath(),R.moveTo(H(0),ut(0)),R.lineTo(H(at.door[0]),ut(at.door[1])),R.stroke();R.lineWidth=6*Je,R.beginPath(),R.moveTo(H(0),ut(0)),R.lineTo(H(0),ut(Jt.z0)),R.stroke(),R.fillStyle="#d6cdbb",R.fillRect(H(Jt.x-Jt.half),ut(Jt.z0),Jt.half*2*Je,(Jt.z1-Jt.z0)*Je),R.beginPath(),R.arc(H(0),ut(0),Wi*Je,0,Math.PI*2),R.fillStyle="#f8f5ee",R.fill(),R.strokeStyle="#e2cfa8";for(const at of i.lanes)R.lineWidth=at.width*Je,R.beginPath(),R.moveTo(H(at.a[0]),ut(at.a[1])),R.lineTo(H(at.b[0]),ut(at.b[1])),R.stroke();R.fillStyle="#4b5563";for(const at of i.houses)R.fillRect(H(at.x-at.hx),ut(at.z-at.hz),at.hx*2*Je,at.hz*2*Je);R.fillStyle="#6fb7c4",R.beginPath(),R.ellipse(H(Fe.x),ut(Fe.z),Fe.rx*Je,Fe.rz*Je,0,0,Math.PI*2),R.fill(),R.fillStyle="#b4432f",R.fillRect(H(i.pavilion.x-4),ut(i.pavilion.z-4),8*Je,8*Je)})();const tl=wt("minimap"),qt=tl.getContext("2d"),qs=120;function G0(){if(I){const R=qd(I,i,_.x,_.z);if(R)return{pts:wn(R[0],R[1]),label:""}}if(B){const R=eu();return R?{pts:B.key==="sea"?[R]:wn(R[0],R[1]),label:""}:null}if(G)return D?{pts:[D,...O],label:G.label}:{pts:wn(G.x,G.z),label:G.label};const S=jf();return S&&{pts:wn(S[0],S[1]),label:""}}function W0(){const S=tl.width,R=S/2/qs,H=Math.cos(E),ut=Math.sin(E),ft=(ue,Ye)=>{const He=(ue-_.x)*R,je=(Ye-_.z)*R;return[S/2+He*H-je*ut,S/2+He*ut+je*H]},at=([ue,Ye],He)=>{const je=ue-S/2,vs=Ye-S/2,It=Math.hypot(je,vs),ge=S/2-He;return It>ge?[S/2+je/It*ge,S/2+vs/It*ge]:[ue,Ye]};qt.setTransform(1,0,0,1,0,0),qt.fillStyle="#9ed8e6",qt.fillRect(0,0,S,S),qt.save(),qt.translate(S/2,S/2),qt.rotate(E),qt.scale(R/Je,R/Je),qt.translate(-(_.x-Ma)*Je,-(_.z-Sa)*Je),qt.drawImage($s,0,0),qt.restore();const ae=G0();if(ae){const ue=[ft(_.x,_.z),...ae.pts.map(([He,je])=>ft(He,je))];for(const[He,je]of[[9,"rgba(66, 32, 6, 0.55)"],[5,"#facc15"]])qt.lineWidth=He,qt.strokeStyle=je,qt.lineJoin="round",qt.lineCap="round",qt.beginPath(),ue.forEach(([vs,It],ge)=>ge?qt.lineTo(vs,It):qt.moveTo(vs,It)),qt.stroke();const Ye=at(ue[ue.length-1],14);qt.beginPath(),qt.arc(Ye[0],Ye[1],9,0,Math.PI*2),qt.fillStyle="#facc15",qt.fill(),qt.lineWidth=3,qt.strokeStyle="#422006",qt.stroke()}qt.fillStyle="#eab308",Kt.forEach((ue,Ye)=>{if(pt.has(Ye)||Math.hypot(ue.x-_.x,ue.z-_.z)>qs)return;const[He,je]=ft(ue.x,ue.z);qt.beginPath(),qt.arc(He,je,4.5,0,Math.PI*2),qt.fill()});for(const ue of xe){if(ue.id===te||Math.hypot(ue.x-_.x,ue.z-_.z)>qs)continue;const[Ye,He]=ft(ue.x,ue.z);qt.fillStyle="#0d9488",qt.fillRect(Ye-5,He-5,10,10)}for(const ue of co){if(Math.hypot(ue.x-_.x,ue.z-_.z)>qs)continue;const[Ye,He]=ft(ue.x,ue.z);qt.beginPath(),qt.arc(Ye,He,5,0,Math.PI*2),qt.fillStyle="#ffffff",qt.fill(),qt.lineWidth=2.5,qt.strokeStyle="#7c3aed",qt.stroke()}const Bt=(ue,Ye,He,je=16)=>{qt.beginPath(),qt.arc(ue[0],ue[1],je,0,Math.PI*2),qt.fillStyle=Ye,qt.fill(),qt.lineWidth=3,qt.strokeStyle="#ffffff",qt.stroke(),qt.fillStyle="#ffffff",qt.font=`bold ${je+1}px sans-serif`,qt.textAlign="center",qt.textBaseline="middle",qt.fillText(He,ue[0],ue[1]+1)};if(!I&&nt==="tour")for(const ue of li)Math.hypot(ue.start[0]-_.x,ue.start[1]-_.z)<qs*1.6&&Bt(at(ft(...ue.start),18),"#eab308",ue.emoji,13);if(!B&&nt==="story")for(const ue of sc(ot)){const Ye=ci(ue);Math.hypot(Ye.start[0]-_.x,Ye.start[1]-_.z)<qs*(Ye.extra?1:2.5)&&Bt(at(ft(...Ye.start),18),"#7c3aed",Ye.emoji,13)}(B==null?void 0:B.key)==="home"&&At!=="wait"&&Bt(at(ft(...Ct),14),"#78716c","🏠",10);for(const ue of Ue)Bt(at(ft(ue.x,ue.z),20),dt.has(ue.key)?"#059669":"#4f46e5",String(ue.no));const ke=at(ft(_.x,_.z-qs*3),13),pn=wt("map-n");pn.style.left=`${ke[0]/S*100}%`,pn.style.top=`${ke[1]/S*100}%`;const Wn=Math.sin(_.heading),Nn=Math.cos(_.heading),Cn=Wn*H-Nn*ut,Ji=Wn*ut+Nn*H;qt.save(),qt.translate(S/2,S/2),qt.rotate(Math.atan2(Cn,-Ji)),qt.beginPath(),qt.moveTo(0,-17),qt.lineTo(12,12),qt.lineTo(0,6),qt.lineTo(-12,12),qt.closePath(),qt.fillStyle=te!==null?"#0d9488":"#18181b",qt.fill(),qt.strokeStyle="#ffffff",qt.lineWidth=3,qt.stroke(),qt.restore()}tl.addEventListener("click",()=>Ys(!0));const _s=wt("bigmap-canvas"),Qe=_s.getContext("2d"),ba=_s.width/lu,Ki=(S,R)=>[(S-Ma)*ba,(R-Sa)*ba];function X0(){Qe.drawImage($s,0,0,_s.width,_s.height),Qe.font="700 16px Pretendard, sans-serif",Qe.textAlign="center",Qe.fillStyle="rgba(24, 24, 27, 0.75)";const[S,R]=Ki(Hn.x+95,Hn.z-150);Qe.fillText(b("🏯 한옥 마을"),S,R);const[H,ut]=Ki(Jt.x+30,(Jt.z0+Jt.z1)/2);Qe.fillText(b("돌다리"),H,ut);const ft=(Bt,ke,pn,Wn)=>{Qe.beginPath(),Qe.arc(Bt[0],Bt[1],Wn,0,Math.PI*2),Qe.fillStyle=ke,Qe.fill(),Qe.lineWidth=3,Qe.strokeStyle="#fff",Qe.stroke(),Qe.fillStyle="#fff",Qe.font=`bold ${Wn}px sans-serif`,Qe.textBaseline="middle",Qe.fillText(pn,Bt[0],Bt[1]+1)};if(nt==="tour")for(const Bt of li)ft(Ki(...Bt.start),"#eab308",Bt.emoji,15);else for(const Bt of sc(ot))ft(Ki(...ci(Bt).start),"#7c3aed",ci(Bt).emoji,15);for(const Bt of Ue)ft(Ki(Bt.x,Bt.z),dt.has(Bt.key)?"#059669":"#4f46e5",String(Bt.no),15);const[at,ae]=Ki(_.x,_.z);Qe.beginPath(),Qe.arc(at,ae,8,0,Math.PI*2),Qe.fillStyle="#18181b",Qe.fill(),Qe.lineWidth=3,Qe.strokeStyle="#facc15",Qe.stroke()}function Ys(S=wt("bigmap").hidden){wt("bigmap").hidden=!S,S?X0():n.focus()}wt("bigmap-close").addEventListener("click",()=>Ys(!1)),wt("bigmap").addEventListener("click",S=>{S.target===wt("bigmap")&&Ys(!1)}),_s.addEventListener("click",S=>{const R=_s.getBoundingClientRect(),H=(S.clientX-R.left)/R.width*_s.width,ut=(S.clientY-R.top)/R.height*_s.height;Ys(!1);for(const ae of Ue){const[Bt,ke]=Ki(ae.x,ae.z);if(Math.hypot(H-Bt,ut-ke)<22)return En(ae.key)}if(nt==="story")for(const ae of sc(ot)){const Bt=ci(ae),[ke,pn]=Ki(...Bt.start);if(Math.hypot(H-ke,ut-pn)<22&&!B)return ji(Bt.start[0],Bt.start[1],`${Bt.emoji} ${Ts(Bt)} ${Bt.title}`)}for(const ae of li){const[Bt,ke]=Ki(...ae.start);if(nt==="tour"&&Math.hypot(H-Bt,ut-ke)<22&&!I)return ji(ae.start[0],ae.start[1],`${ae.emoji} ${ae.title}`)}const ft=H/ba+Ma,at=ut/ba+Sa;uo(ft,at,g)||ji(ft,at,b("📍 고른 곳"))});const $0=new Qt("#d4eaf7"),q0=new Qt("#f7c59f"),Y0=new Qt("#1b2140"),el=new Qt,j0=h.material,Z0=new Qt("#7cc6e2"),K0=new Qt("#1e3a5f"),J0=new Qt("#4b5563");let hu="";function Q0(){const S=Yl(St);el.copy($0).lerp(q0,S.dusk*.85).lerp(Y0,S.night).lerp(J0,re*.8*(1-S.night)),r.background.copy(el),r.fog.color.copy(el),c.intensity=.15+2.3*S.sun*(1-.65*re),c.color.set("#fff6e8").lerp(new Qt("#ffb070"),S.dusk),l.intensity=.5+1.4*S.sun*(1-.35*re),l.color.set("#ffffff").lerp(new Qt("#7d8ad6"),S.night),l.groundColor.set("#a9c99a").lerp(new Qt("#2b3350"),S.night),j0.color.copy(Z0).lerp(K0,S.night),u.setNight(S.night),p.setNight(S.night);for(const H of nn)H.setHeadlight(S.night);const R=S.night>.5?b("🌙 밤"):S.dusk>.4?S.phase<.5?b("🌅 새벽"):b("🌇 노을"):b("☀️ 낮");return R!==hu&&(hu=R,wt("clock").textContent=R),S.night}function nl(){const S=n.getBoundingClientRect();t.setSize(S.width,S.height,!1),y.aspect=S.width/Math.max(1,S.height),y.fov=y.aspect<.8?70:55,y.updateProjectionMatrix()}addEventListener("resize",()=>{nl(),(Ws.current||Tr.open)&&t.render(r,y)}),nl();const fu=new k,uu=new k,pi=new k;let wa=!0,il=0,du=0;const pu=new vx;cr.far=eo?95:150;const sl=new sd,mu=[];r.traverse(S=>{["buildings","landmark","houses","gate","pavilion","belly"].includes(S.name)&&mu.push(S)});function tm(S){const R=Ti===null?0:y.aspect<.8?1.7:.7;Ao+=((Zc()?1:0)-Ao)*(Yo?1:Math.min(1,S*2.5));const H=Ti!==null?7.5:Ao>.01?z+(Math.max(z,21)-z)*Ao:te!==null?Math.max(z,16):le!==null?Math.min(z,9):Wl()==="belly"?Math.min(z,11):z,ut=Ti!==null?.14:te!==null?Math.min(N,.32):N+(Math.min(N,.12)-N)*Ao,ft=Ao*(2.4+iu()*.75),at=_.x+Math.sin(E)*Math.cos(ut)*H,ae=_.z+Math.cos(E)*Math.cos(ut)*H;let Bt=_.y+1.7+Math.sin(ut)*H;const ke=new k(_.x,_.y+1.6,_.z),pn=new k(at,Bt,ae),Wn=pn.distanceTo(ke);sl.set(ke,pn.sub(ke).normalize()),sl.far=Wn;const Nn=sl.intersectObjects(mu,!0)[0],Cn=Nn?Math.max(2.2,Nn.distance-.7)/Wn:1,Ji=_.x+(at-_.x)*Cn,ue=_.z+(ae-_.z)*Cn;Bt=_.y+1.7+(Bt-_.y-1.7)*Cn,Bt=Math.max(Bt,Ht(Ji,ue)+1.2),pi.set(Ji,Bt,ue);const Ye=wa||Yo?1:1-Math.exp(-S*10);fu.lerp(pi,Ye),uu.lerp(pi.set(_.x,_.y+1.6+ft+R,_.z),wa?1:1-Math.exp(-S*14)),y.position.copy(fu),y.lookAt(uu),wa=!1}function ol(S,R,H,ut){pi.set(S,R,H);const ft=pi.distanceTo(y.position);return pi.project(y),pi.z<1&&ft<ut&&Math.abs(pi.x)<1.1&&Math.abs(pi.y)<1.1?[(pi.x+1)/2*n.clientWidth,(1-pi.y)/2*n.clientHeight]:null}let gu="";function rl(){const S=pu.getDelta();if(Ws.current||Tr.open){requestAnimationFrame(rl);return}const R=Math.min(.05,S),H=pu.elapsedTime;mt+=R;const ut=Math.min(.5,S);Dt+=ut,Zt!==null?(St=Math.min(Zt,St+Math.min(1,S)*xi*.12),St>=Zt&&(Zt=null)):Yo||(St+=R),re+=(((B==null?void 0:B.key)==="jonah"&&Wl()==="ship"?1:0)-re)*Math.min(1,R*1.5),du=Q0(),Rt.has("q")&&(E+=R*1.8),Rt.has("c")&&(E-=R*1.8);const ft=Ti!==null?0:1,at=ft*((Rt.has("f")?1:0)-(Rt.has("b")?1:0)+Q.y),ae=ft*((Rt.has("r")?1:0)-(Rt.has("l")?1:0)+Q.x);let Bt=0;if(te!==null){const It=vS(xe[te],{throttle:Math.max(-1,Math.min(1,at)),steer:Math.max(-1,Math.min(1,ae))},R,g);if(xe[te]=It,It.bumped&&Math.abs(It.speed)>2&&_e(b("쿵! 💥"),700),_={..._,x:It.x,z:It.z,y:It.y,heading:It.heading,moving:Math.abs(It.speed)>.2,grounded:!0,vy:0},Bt=Math.abs(It.speed),Ae+=(ae-Ae)*Math.min(1,R*8),!Qc&&!Rt.has("q")&&!Rt.has("c")&&Math.abs(It.speed)>1){const ge=It.heading+Math.PI,we=Math.atan2(Math.sin(ge-E),Math.cos(ge-E));E+=we*Math.min(1,R*2.5)}}else if(le!==null){const[It,ge,we]=gc[le],sn=1-Math.exp(-R*9),Pn=Ht(ir[0],ir[1])+ge;_={..._,x:_.x+(It-_.x)*sn,z:_.z+(we-_.z)*sn,y:_.y+(Pn-_.y)*sn,vy:0,grounded:!0,moving:!1},le===2&&(_.heading=.35),et=!1,D=null}else{const It=V||Rt.has("shift")||Math.hypot(Q.x,Q.y)>.95;let[ge,we]=TM({forward:at,right:ae,run:It,yaw:E});if(ge===0&&we===0&&D){const Pn=RM(_,D,It||F);Pn?[ge,we]=Pn:D=O.shift()??null}xt>0&&(ge*=1-.7*xt,we*=1-.7*xt);const sn=[_.x,_.z];_=AM(_,ge,we,et&&!gt,R,g),et=!1,D&&Math.hypot(_.x-sn[0],_.z-sn[1])<.01?($+=R,$>.6&&(D=null,O=[])):$=0,Bt=Math.hypot(ge,we)*(_.moving?1:0),Bt>.5&&gt&&(gt=0)}Ti!==null&&te===null&&(_.heading=E),gt&&mt>Xt&&(gt=0),_.grounded&&!Mt&&(J=H),Mt=_.grounded;const ke=te!==null?xe[te]:null;ze.position.set(_.x,_.y+(ke?.55:0)-xt*1.5,_.z);const pn=_.heading-ze.rotation.y;ze.rotation.y+=Math.atan2(Math.sin(pn),Math.cos(pn))*Math.min(1,R*(ke?20:12)),ke&&ze.position.add(pi.set(-Math.sin(ke.heading)*.25,0,-Math.cos(ke.heading)*.25)),ze.animate(H,{speed:Bt,grounded:_.grounded,emote:gt,riding:!!ke,landed:H-J}),xe.forEach((It,ge)=>{const we=nn[ge];we.position.set(It.x,It.y,It.z),we.rotation.y=It.heading,we.setSpeed(It.speed*R*20,ge===te?Ae:0)}),cr.x=_.x,cr.z=_.z,co.forEach((It,ge)=>{const we=fe[ge],Pn=Math.hypot(_.x-It.x,_.z-It.z)<6?Math.atan2(_.x-It.x,_.z-It.z):It.heading,Ea=Math.atan2(Math.sin(Pn-we.rotation.y),Math.cos(Pn-we.rotation.y));we.rotation.y+=Ea*Math.min(1,R*4),we.animate(H+ge*1.7,{speed:0,grounded:!0,emote:(ne==null?void 0:ne.npc)===It?1:0,riding:!1,landed:9})}),ne&&Math.hypot(_.x-ne.npc.x,_.z-ne.npc.z)>a0+2&&qc();const Wn=ES(Kt,pt,_.x,_.z);if(Wn.length){for(const ge of Wn)pt.add(ge),dn.pop(ge);os(T,[...pt]),Gn();const It=wt("coin-count");It.classList.remove("bump"),It.offsetWidth,It.classList.add("bump"),pt.size>=Zr?Xe("ok","COLLECTION",b("🪙 엽전 30개 완성!"),b("섬 구석구석을 다 돌아봤네요. 고마워요!")):_e(ie`🪙 엽전 ${pt.size}/${Zr}`,900)}L0(),ru(),H0(R),O0(),dn.update(H,pt),De.visible=nt==="tour",De.update(H,(I==null?void 0:I.key)??(B?"delivery":null)),Jn.update(H,(I==null?void 0:I.key)==="errors"?I.done:lt.errors?new Set([0,1,2,3,4]):new Set,(I==null?void 0:I.key)==="errors");const Nn=I?qd(I,i,_.x,_.z):eu()??jf();Ni.place((Nn==null?void 0:Nn[0])??0,(Nn==null?void 0:Nn[1])??0,!!Nn&&(I==null?void 0:I.key)!=="errors",H);const Cn=nt==="story";if(Kn.visible=bn.visible=Cn,bi.visible=Cn&&(At==="feast"||ot.includes("home")),Er.update(H,B||!Cn?new Set:sc(ot)),ms.update(H,R),gs.visible=vn.visible=wi.visible=Ei.visible=Cn,Cn)if(gs.update(H),wi.update(H),vn.update(H,R,ze.position),q.length&&(_t=Jd(_t,[_.x,_.z],2.6),q.forEach((It,ge)=>{const we=vn.pairs[It],[sn,Pn]=_t[ge],Ea=Math.hypot(sn-we.position.x,Pn-we.position.z);Ea>.001&&(we.rotation.y=Math.atan2(sn-we.position.x,Pn-we.position.z)),we.position.set(sn,Ht(sn,Pn),Pn),we.animals.forEach(em=>em.animate(H,Ea/Math.max(R,.001)/4))})),vn.pairs.forEach((It,ge)=>{q.includes(ge)||It.animals.forEach(we=>we.animate(H,0))}),(B==null?void 0:B.key)==="samaritan"&&Pt){const It=Pt;Pt=Jd([Pt],[_.x,_.z],2.2)[0];const ge=Math.hypot(Pt[0]-It[0],Pt[1]-It[1]);ge>.001&&(Wt=Math.atan2(Pt[0]-It[0],Pt[1]-It[1])),Ei.update(H,Pt,Wt,ge/Math.max(R,.001)/4)}else Ei.update(H,null,0,0);ii.visible=xs.visible=si.visible=P.visible=X.visible=Y.visible=Cn,Le&&mt>Le.until&&(Ot(Le.key,!0),Le=null);const Ji=le!==null?.12:(B==null?void 0:B.key)==="zacchaeus"&&B.step>=3?.3:1;for(const It of tt){It.opacity+=(Ji-It.opacity)*Math.min(1,R*6);const ge=It.opacity<.98;It.transparent!==ge&&(It.transparent=ge,It.depthWrite=!ge,It.needsUpdate=!0)}Cn&&(ii.update(H,R),xs.update(H,R,ze.position,xt),si.update(H,R),P.update(H,ut),X.update(H,ut),Y.update(H,ut),Kn.update(H),bn.update(H));const ue=Cn&&((B==null?void 0:B.key)==="home"||At==="feast");if(Ui.visible=ue,ue){const It=Ct;let ge=0;const we=Math.min(.5,S);At==="run"?Ct=Kd(Ct,[_.x,_.z],we):At==="walk"&&Math.hypot(Ct[0]-_.x,Ct[1]-_.z)>2.4?Ct=Kd(Ct,[_.x,_.z],we,8):At==="feast"&&(Ct=[Ec[0]-2.5,Ec[1]+2]),ge=Math.hypot(Ct[0]-It[0],Ct[1]-It[1])/Math.max(we,.001),Ui.position.set(Ct[0],Ht(Ct[0],Ct[1]),Ct[1]);const sn=ge>.3?Math.atan2(Ct[0]-It[0],Ct[1]-It[1]):At==="wait"?Math.PI:Math.atan2(_.x-Ct[0],_.z-Ct[1]),Pn=Math.atan2(Math.sin(sn-Ui.rotation.y),Math.cos(sn-Ui.rotation.y));Ui.rotation.y+=Pn*Math.min(1,R*8),Ui.animate(H,{speed:ge,grounded:!0,emote:(B==null?void 0:B.key)==="home"&&B.step===2&&ge<.3?1:0,riding:!1,landed:9})}if(c.position.set(_.x+60,_.y+110,_.z+40),c.target.position.set(_.x,_.y,_.z),!Yo){for(const It of o.animated)It.update(H,R);for(const It of u.animated)It.update(H,R)}tm(R);const Ye=ne?null:_M(_.x,_.z);Ye!==j&&(j=Ye,$f(Ye)),A0();const He=ic(_.x,_.z);He!==zt&&He!=="바다"&&(zt=He,wt("region").textContent=b(He),mt-U>6&&(He==="한옥 마을"||He==="돌다리"||He==="전망 언덕"||He==="프로젝트 캠퍼스"||He==="바닷길")&&(U=mt,!I&&!B?Xe("region","AREA",b(He),He==="한옥 마을"?b("기와지붕 사이로 청사초롱이 걸린 마을"):""):He==="바닷길"&&Xe("region","AREA",b("🌊 바닷길"),b("양옆으로 바닷물이 벽처럼 섰어요"))));const je=Zf(),vs=je?je.label:"";if(vs!==gu){gu=vs,wt("prompt").hidden=!je||Oi,wt("prompt").innerHTML=je?`<kbd>E</kbd>${je.label}`:"";const It=wt("btn-act");It.hidden=!je,It.textContent=je!=null&&je.start?b("시작"):je?je.label.replace(/^\S+\s/,"").slice(0,Bi==="ko"?6:16)||je.label:""}Ti!==null&&Dt>Ti?T0():t.render(r,y),Ue.forEach((It,ge)=>{const we=Zc()?null:ol(It.x,Ht(It.x,It.z)+(It.key==="map"?23:13),It.z,460),sn=Dn[ge];sn.style.display=we?"":"none",we&&(sn.style.transform=`translate(${we[0]}px, ${we[1]}px) translate(-50%, -100%)`)}),co.forEach((It,ge)=>{const sn=Math.hypot(_.x-It.x,_.z-It.z)<16?ol(It.x,Ht(It.x,It.z)+3,It.z,60):null,Pn=pe[ge];Pn.style.display=sn&&(ne==null?void 0:ne.npc)!==It?"":"none",sn&&(Pn.style.transform=`translate(${sn[0]}px, ${sn[1]}px) translate(-50%, -100%)`)}),B0(),il+=R,il>.06&&(il=0,W0()),requestAnimationFrame(rl)}window.__world={ready:!1,player:()=>({x:_.x,z:_.z,y:_.y}),nearby:()=>(j==null?void 0:j.key)??null,visited:()=>[...dt],go:En,warp:S=>{const R=Ue.find(H=>H.key===S);R&&(te!==null&&To(),_=qo(R.door[0],R.door[1]),D=null,O=[],E=Math.atan2(R.door[0]-R.x,R.door[1]-R.z))},warpTo:(S,R)=>{te!==null&&To(),_=qo(S,R),D=null,O=[]},character:()=>st,riding:()=>te!==null,act:Yc,coins:()=>pt.size,mission:()=>(I==null?void 0:I.key)??null,region:()=>ic(_.x,_.z),night:()=>du,camera:()=>({x:y.position.x,y:y.position.y,z:y.position.z}),nextCoin:()=>{const S=Kt.findIndex((R,H)=>!pt.has(H));return S<0?null:[Kt[S].x,Kt[S].z]},mode:()=>nt,setMode:We,story:()=>B?{key:B.key,step:B.step}:null,storyDone:()=>[...ot],storyTarget:()=>B?mo(B).targets.includes("father")?Ct:jd(B,_.x,_.z):null,father:()=>Ct,lookAt:(S,R)=>{E=Wr([_.x,_.z],[S,R])},sunk:()=>xt,crane:()=>({off:ya(),good:mt>=ye&&Kc()}),sacks:()=>W,trial:()=>Ws.current,trialsDone:()=>[...bt].filter(rc)},document.querySelectorAll(".mode-item").forEach(S=>{S.setAttribute("aria-checked",String(S.dataset.mode===nt)),S.addEventListener("click",()=>We(S.dataset.mode))}),document.querySelectorAll(".pick-item").forEach(S=>{S.addEventListener("click",()=>Zn(S.dataset.char))}),Zn(st),Gn(),requestAnimationFrame(rl);const Ar=wt("enter");Ar.disabled=!1,Ar.textContent=b("들어가기"),Ar.focus(),Ar.addEventListener("click",()=>{var S;wt("intro").hidden=!0;for(const R of["quest","minimap-wrap"])wt(R).hidden=!1;Oi?wt("touch").hidden=!1:wt("help").hidden=!1,n.focus(),window.__world.ready=!0,zi("world_language_used",Bi),(S=window.portalBeacon)==null||S.trackAction(),nt==="story"?(Un(),Xe("story",b("이야기 여정"),b("📖 여덟 장면을 걸어요"),b("보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요."),4e3)):L||Xe("region","WELCOME",b("프로젝트 캠퍼스"),b("스쿠터를 타고 섬을 둘러보세요 🛴"))}),L&&Ar.click()}
